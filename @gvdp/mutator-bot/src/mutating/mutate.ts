import * as crypto from 'node:crypto';
import * as fs from 'node:fs';
import Parser from 'tree-sitter';
import JavaScript from 'tree-sitter-javascript';
import treeSitterTypescript from 'tree-sitter-typescript';
import { executeScript } from '../util/execute.js';
import { getCoLocatedTestCode } from '../util/files.js';
import { logger } from '../util/logger.js';
const log = logger('mutate');

const typescript = treeSitterTypescript.typescript; // TypeScript grammar

const TEST_COMMAND = process.env.TEST_COMMAND || 'pnpm test';
const DATE = process.env.TEST_DATE || new Date().toISOString();

const parsersForFileExtension: Record<string, Parser.Language> = {
  js: JavaScript,
  ts: typescript,
};

// the first matching type wins, so operator types must come before the text based binary types:
// `a === b && c` would otherwise match binary_=== on its text instead of its own && operator
const mutationTypes: Record<string, MutationType> = {
  'logical_&&': {
    nodeType: 'binary_expression',
    operator: {
      from: '&&',
      to: '||',
    },
  },
  'logical_||': {
    nodeType: 'binary_expression',
    operator: {
      from: '||',
      to: '&&',
    },
  },
  'binary_===': {
    nodeType: 'binary_expression',
    replacement: {
      stringToReplace: '===',
      replacement: '!==',
    },
  },
  'binary_!==': {
    nodeType: 'binary_expression',
    replacement: {
      stringToReplace: '!==',
      replacement: '===',
    },
  },
  ternary: {
    nodeType: 'ternary_expression',
    replaceFn: (text: string) => {
      const ternarySplit = text.split(' ? ');

      if (ternarySplit.length !== 2) {
        throw new Error(`No ? found in statement ${text}`);
      }

      const condition = ternarySplit[0].trim();
      const results = ternarySplit[1].trim();
      const resultSplit = results.split(' : ');

      if (resultSplit.length !== 2) {
        throw new Error(`No : found in statement ${text}`);
      }

      const ifTrue = resultSplit[0].trim();
      const ifFalse = resultSplit[1].trim();
      return `${condition} ? ${ifFalse} : ${ifTrue}`;
    },
  },
};

const ignored_types = ['namespace_import', 'import_clause', 'type_annotation'];

const getParserForFile = (fileName: string) => {
  const extension = fileName.split('.')[fileName.split('.').length - 1];
  // log.info('getting parser for', fileName, extension);
  const parser = parsersForFileExtension[extension];
  if (!parser) {
    throw new Error(`No parser available for .${extension} file`);
  }

  return parser;
};

export const mutateSourceFile = (mutation: Mutation, sourceCode: string) => {
  const parser = new Parser();

  log.info(`mutating id: ${mutation.id}`);

  parser.setLanguage(getParserForFile(mutation.fileName));

  const tree = parser.parse(sourceCode);
  const cursor = tree.rootNode.walk();
  cursor.reset(tree.rootNode);

  const node = tree.rootNode.descendantForPosition(mutation.startPosition, mutation.endPosition);
  const mutationType = mutationTypes[mutation.type];

  const originalStatement = node.text;
  let mutatedStatement = node.text;
  if (mutationType.replacement) {
    mutatedStatement = mutatedStatement.replace(
      mutationType.replacement.stringToReplace,
      mutationType.replacement.replacement,
    );
  }

  if (mutationType.operator) {
    const operatorNode = node.childForFieldName('operator');
    if (!operatorNode) {
      throw new Error(`No operator found in statement ${originalStatement}`);
    }

    const operatorStart = operatorNode.startIndex - node.startIndex;
    const operatorEnd = operatorNode.endIndex - node.startIndex;
    mutatedStatement =
      mutatedStatement.slice(0, operatorStart) + mutationType.operator.to + mutatedStatement.slice(operatorEnd);
  }

  if (mutationType.replaceFn) {
    log.info({ mutatedStatement }, 'mutating replace');
    mutatedStatement = mutationType.replaceFn(mutatedStatement);
  }

  log.debug(
    {
      originalStatement,
      mutatedStatement,
    },
    'replacing statement',
  );
  const mutatedSourceCode =
    sourceCode.slice(0, mutation.startIndex) + mutatedStatement + sourceCode.slice(mutation.endIndex);

  return { mutatedStatement, mutatedSourceCode, originalStatement };
};

export const getAllNodesInTree = (tree: Parser.Tree) => {
  log.debug('start tree walk');
  const nodes = [];
  const cursor = tree.walk();
  cursor.gotoFirstChild();
  let reachedRoot = false;
  do {
    log.trace(`visit current node "${cursor.nodeText}" => ${cursor.currentNode.type}`);
    if (cursor.currentNode.type !== cursor.nodeText) {
      log.trace(`save node ${cursor.currentNode.type}`);
      nodes.push({
        type: cursor.currentNode.type,
        nodeText: cursor.nodeText,
        operator: cursor.currentNode.childForFieldName('operator')?.type,
        startPosition: cursor.currentNode.startPosition,
        endPosition: cursor.currentNode.endPosition,
        startIndex: cursor.currentNode.startIndex,
        endIndex: cursor.currentNode.endIndex,
      });
    } else {
      log.trace(`ignoring ${cursor.currentNode.type}`);
    }
    if (cursor.gotoFirstChild()) {
      log.trace('going to child');
      continue;
    }

    if (cursor.gotoNextSibling()) {
      log.trace('going to sibling');
      continue;
    }

    let retracing = true;
    do {
      log.trace('retracing');
      if (!cursor.gotoParent()) {
        log.warn('no more parents to go up to, reached root');
        retracing = false;
        reachedRoot = true;
      }

      if (cursor.gotoNextSibling()) {
        retracing = false;
      }
    } while (retracing);
    log.trace(`go to next loop ${reachedRoot}`);
  } while (!reachedRoot);

  return nodes;
};

export const identifyMutations = (sourceCode: string, fileName: string, getRepoUrl: () => string) => {
  log.info(`identifying mutations in ${fileName}`);

  const parser = new Parser();
  parser.setLanguage(getParserForFile(fileName));
  const tree = parser.parse(sourceCode);

  const mutations: Mutation[] = [];
  const unMatchedNodes: { type: string; text: string }[] = [];
  const allNodes = getAllNodesInTree(tree);
  const packageName = '@gvdp/mutator-bot'; // todo: get package from package.json or similar

  allNodes.forEach((node) => {
    if (node.type !== node.nodeText && !ignored_types.includes(node.type)) {
      const mutationType = Object.entries(mutationTypes).find(([_key, { nodeType, replacement, operator }]) => {
        if (node.type !== nodeType) {
          return false;
        }
        if (operator) {
          return node.operator === operator.from;
        }
        return replacement ? node.nodeText.includes(replacement.stringToReplace) : true;
      });

      if (mutationType) {
        log.debug({ node }, `node  ${node.startPosition.row}`);
        const line = node.startPosition.row;
        const mutationInfo: Mutation = {
          type: mutationType[0],
          text: node.nodeText,
          fileName,
          line,
          startIndex: node.startIndex,
          endIndex: node.endIndex,
          startPosition: node.startPosition,
          endPosition: node.endPosition,
          codeLocationLink: `${getRepoUrl()}/${packageName}/${fileName}#L${line}-L${line + 5}`,
        };

        const id = getMutationHash(mutationInfo);

        mutations.push({ id, ...mutationInfo });
        log.info({ id, fileName: mutationInfo.fileName, type: mutationInfo.type }, 'identified mutation');
      } else {
        unMatchedNodes.push({
          type: node.type,
          text: node.nodeText,
        });
      }
    } else {
      // log.debug('ignoring', cursor.currentNode.type);
    }
  });

  if (mutations.length > 0) {
    log.info(`found ${mutations.length} mutations`);
  } else {
    log.info(`no mutations in ${fileName}`);
  }

  return { mutations, unMatchedNodes };
};

export const getHash = (str: string) => crypto.createHash('md5').update(str).digest('hex');

// an empty string means the source file has no co-located test file, so adding one later is detected as a change
export const getTestFileHash = (fileName: string, getTestCode: (fileName: string) => string | undefined) => {
  const testCode = getTestCode(fileName);
  return testCode === undefined ? '' : getHash(testCode);
};

const getMutationHash = (mutation: Mutation) =>
  getHash(`${mutation.startIndex}-${mutation.fileName}-${mutation.type}-${mutation.text}`);

export const verifyTestSucceedsWithoutMutation = async () => {
  log.info('Verifying test suite succeeds without mutations');
  const testSucceeded = await executeScript(TEST_COMMAND);
  if (!testSucceeded) {
    throw new Error('Test suite fails before starting mutations.');
  }
};

export const runMutation = async (mutation: Mutation) => {
  log.info(`running mutation ${mutation.id}`);
  const { fileName } = mutation;

  const sourceCode = fs.readFileSync(fileName, 'utf8');
  const { mutatedStatement, mutatedSourceCode } = mutateSourceFile(mutation, sourceCode);

  if (!mutatedSourceCode) {
    return mutation;
  }

  fs.writeFileSync(fileName, mutatedSourceCode); // Todo: return this so its a pure function and doesnt write to disk

  log.info(`running tests for mutation ${mutation.id}`);
  const testSucceeded = await executeScript(TEST_COMMAND, false);
  log.info(`testSucceeded ${testSucceeded}`);

  mutation.mutationTested = {
    tested: true,
    sourceFileHash: getHash(sourceCode),
    testFileHash: getTestFileHash(fileName, getCoLocatedTestCode),
    date: DATE,
    testCommand: TEST_COMMAND,
  };

  mutation.mutatedStatement = mutatedStatement;
  // Todo: could also create a git worktree which we can throw away here, so we dont need to revert the file
  fs.writeFileSync(fileName, sourceCode);

  if (testSucceeded) {
    log.info('test succeeded, added surviving mutation');
    return { ...mutation, mutationSurvived: true };
  }

  log.info('some test failed, mutation was killed');

  return { ...mutation, mutationSurvived: false };
};

export const getMutationsForFiles = (
  sourceFiles: string[],
  getCodeFromFile: (fileName: string) => string,
  getRepoUrl: () => string,
): MutationState['mutations'] =>
  sourceFiles.reduce((mutationMap, fileName) => {
    const sourceCode = getCodeFromFile(fileName);
    const identified = identifyMutations(sourceCode, fileName, getRepoUrl);

    const mutations = identified.mutations.map((mut) => ({
      ...mut,
      fileName,
    }));

    const newMutationMap = Object.fromEntries(mutations.map((mutation) => [mutation.id, mutation]));
    return {
      ...mutationMap,
      ...newMutationMap,
    };
  }, {});

export const getUnmatchedNodesForFiles = (
  sourceFiles: string[],
  getCodeFromFile: (fileName: string) => string,
  getRepoUrl: () => string,
) =>
  sourceFiles.reduce((unmatched: { type: string; text: string }[], fileName) => {
    log.info(`identifying unmatched nodes for ${fileName}`);
    const sourceCode = getCodeFromFile(fileName);
    const identified = identifyMutations(sourceCode, fileName, getRepoUrl);
    log.info(`pushing to unmatched ${unmatched.length} ${identified.unMatchedNodes.length}`);
    return [...unmatched, ...identified.unMatchedNodes];
  }, []);
