import * as crypto from 'node:crypto';
import * as fs from 'node:fs';
import Parser from 'tree-sitter';
import JavaScript from 'tree-sitter-javascript';
import treeSitterTypescript from 'tree-sitter-typescript';
import { executeScript } from '../util/execute.js';
import { logger } from '../util/logger.js';
const log = logger('mutate');

const typescript = treeSitterTypescript.typescript; // TypeScript grammar

const TEST_COMMAND = process.env.TEST_COMMAND || 'pnpm test';
const DATE = process.env.TEST_DATE || new Date().toISOString();

const parsersForFileExtension: Record<string, Parser.Language> = {
  js: JavaScript,
  ts: typescript,
};

const mutationTypes: Record<string, MutationType> = {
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
      const resultSplit = text.split(' : ');
      if (ternarySplit.length !== 2) {
        throw new Error(`No ? found in statement ${text}`);
      }
      if (resultSplit.length !== 2) {
        throw new Error(`No : found in statement ${text}`);
      }
      const condition = text.split('?')[0].trim();
      const results = text.split('?')[1].trim();
      const ifTrue = results.split(':')[0].trim();
      const ifFalse = results.split(':')[1].trim();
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

  log.info(`mutating ${mutation.id}`);

  parser.setLanguage(getParserForFile(mutation.fileName));

  const tree = parser.parse(sourceCode);
  const cursor = tree.rootNode.walk();
  cursor.reset(tree.rootNode);

  const node = tree.rootNode.descendantForPosition(
    mutation.startPosition,
    mutation.endPosition,
  );
  const mutationType = mutationTypes[mutation.type];

  const originalStatement = node.text;
  let mutatedStatement = node.text;
  if (mutationType.replacement) {
    mutatedStatement = mutatedStatement.replace(
      mutationType.replacement.stringToReplace,
      mutationType.replacement.replacement,
    );
  }

  if (mutationType.replaceFn) {
    log.info({ mutatedStatement }, 'mutating replace');
    mutatedStatement = mutationType.replaceFn(mutatedStatement);
  }

  log.info({ originalStatement, mutatedStatement });
  // could this be done by tree-sitter itself instead of a js find-replace? Probably the same outcome
  // todo: if we keep the start and end position, probably better to do a slice so we dont replace more instances
  //sourceCode = sourceCode.slice(0, pos.startIndex) +
  //  newText +
  //  sourceCode.slice(pos.endIndex);
  const mutatedSourceCode = sourceCode.replace(
    originalStatement,
    mutatedStatement,
  );
  return { mutatedStatement, mutatedSourceCode, originalStatement };
};

export const getAllNodesInTree = (tree: Parser.Tree) => {
  log.info('start tree walk');
  const nodes = [];
  const cursor = tree.walk();
  cursor.gotoFirstChild();
  let reachedRoot = false;
  do {
    log.debug(
      `visit current node "${cursor.nodeText}" => ${cursor.currentNode.type}`,
    );
    if (cursor.currentNode.type !== cursor.nodeText) {
      log.debug(`save node ${cursor.currentNode.type}`);
      nodes.push({
        type: cursor.currentNode.type,
        nodeText: cursor.nodeText,
        startPosition: cursor.currentNode.startPosition,
        endPosition: cursor.currentNode.endPosition,
        startIndex: cursor.currentNode.startIndex,
        endIndex: cursor.currentNode.endIndex,
      });
    } else {
      log.debug(`ignoring ${cursor.currentNode.type}`);
    }
    if (cursor.gotoFirstChild()) {
      log.debug('going to child');
      continue;
    }

    if (cursor.gotoNextSibling()) {
      log.debug('going to sibling');
      continue;
    }

    let retracing = true;
    do {
      log.debug('retracing');
      if (!cursor.gotoParent()) {
        log.warn('no more parents to go up to, reached root');
        retracing = false;
        reachedRoot = true;
      }

      if (cursor.gotoNextSibling()) {
        retracing = false;
      }
    } while (retracing);
    log.debug(`go to next loop ${reachedRoot}`);
  } while (!reachedRoot);

  return nodes;
};

export const identifyMutations = (
  sourceCode: string,
  fileName: string,
  getRepoUrl: () => string,
) => {
  log.info(`identifying mutations in ${fileName}`);

  const parser = new Parser();
  parser.setLanguage(getParserForFile(fileName));
  const tree = parser.parse(sourceCode);

  const mutations: Mutation[] = [];
  const unMatchedNodes: { type: string; text: string }[] = [];
  const allNodes = getAllNodesInTree(tree);
  const packageName = '@gvdp/mutator-bot'; // todo: get package from package.json or similar
  // todo: calculate package root for monorepos
  allNodes.forEach((node) => {
    if (node.type !== node.nodeText && !ignored_types.includes(node.type)) {
      const mutationType = Object.entries(mutationTypes).find(
        ([_key, { nodeType, replacement }]) =>
          node.type === nodeType &&
          (replacement
            ? node.nodeText.includes(replacement.stringToReplace)
            : true),
      );

      if (mutationType) {
        log.debug({ node }, `node  ${node.startPosition.row}`);
        const line = node.startPosition.row;
        const mutationInfo: Mutation = {
          type: mutationType[0],
          text: node.nodeText,
          fileName,
          line,
          index: node.startIndex,
          startPosition: node.startPosition,
          endPosition: node.endPosition,
          codeLocationLink: `${getRepoUrl()}/${packageName}/${fileName}#L${line}-L${line + 5}`,
        };

        const id = getMutationHash(mutationInfo);

        mutations.push({ id, ...mutationInfo });
        log.info(
          { id, fileName: mutationInfo.fileName, type: mutationInfo.type },
          'identified mutation',
        );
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

const getHash = (str: string) =>
  crypto.createHash('md5').update(str).digest('hex');

const getMutationHash = (mutation: Mutation) =>
  getHash(
    `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`,
  );

export const verifyTestSucceedsWithoutMutation = async () => {
  log.info('verifying test suite execution');
  const testSucceeded = await executeScript(TEST_COMMAND);
  if (!testSucceeded) {
    throw new Error('Test suite fails before starting mutations.');
  }
};

export const runMutationForFile = async (mutation: Mutation) => {
  log.info(`running mutation ${mutation.id}`);
  const { fileName } = mutation;

  const sourceCode = fs.readFileSync(fileName, 'utf8');
  const { mutatedStatement, mutatedSourceCode } = mutateSourceFile(
    mutation,
    sourceCode,
  );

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

    const newMutationMap = Object.fromEntries(
      mutations.map((mutation) => [mutation.id, mutation]),
    );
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
  sourceFiles.reduce(
    (unmatched: { type: string; text: string }[], fileName) => {
      log.info(`identifying unmatched nodes for ${fileName}`);
      const sourceCode = getCodeFromFile(fileName);
      const identified = identifyMutations(sourceCode, fileName, getRepoUrl);
      log.info(
        `pushing to unmatched ${unmatched.length} ${identified.unMatchedNodes.length}`,
      );
      return [...unmatched, ...identified.unMatchedNodes];
    },
    [],
  );
