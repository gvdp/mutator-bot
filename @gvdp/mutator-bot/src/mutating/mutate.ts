import * as crypto from 'node:crypto';
import * as fs from 'node:fs';
import Parser from 'tree-sitter';
import JavaScript from 'tree-sitter-javascript';
import treeSitterTypescript from 'tree-sitter-typescript';
import { executeScript } from '../util/execute.js';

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
    stringToReplace: '===',
    replacement: '!==',
  },
  'binary_!==': {
    nodeType: 'binary_expression',
    stringToReplace: '!==',
    replacement: '===',
  },
};

const ignored_types = ['namespace_import', 'import_clause'];

const getParserForFile = (fileName: string) => {
  const extension = fileName.split('.')[fileName.split('.').length - 1];
  // console.log('getting parser for', fileName, extension);
  const parser = parsersForFileExtension[extension];
  if (!parser) {
    throw new Error(`No parser available for .${extension} file`);
  }

  return parser;
};

const mutateSourceFile = (mutation: Mutation, sourceCode: string) => {
  const parser = new Parser();

  console.log('mutating', mutation.id);

  parser.setLanguage(getParserForFile(mutation.fileName));

  const tree = parser.parse(sourceCode);
  const cursor = tree.rootNode.walk();
  cursor.reset(tree.rootNode);
  cursor.gotoFirstChildForIndex(mutation.index);

  const mutationType = mutationTypes[mutation.type];
  // todo: this nodeText seems to be the entire file, it should just be the 1 statement, so it will be more clear in the issue
  const originalStatement = cursor.nodeText;
  const mutatedStatement = cursor.nodeText.replace(
    mutationType.stringToReplace,
    mutationType.replacement,
  );

  console.log(
    'originalStatement - mutatedStatement',
    originalStatement,
    mutatedStatement,
  );
  // could this be done by tree-sitter itself instead of a js find-replace? Probably the same outcome
  const mutatedSourceCode = sourceCode.replace(
    originalStatement,
    mutatedStatement,
  );
  return { mutatedStatement, mutatedSourceCode, originalStatement };
};

export const getAllNodesInTree = (tree: Parser.Tree) => {
  console.log('start tree walk');
  const nodes = [];
  const cursor = tree.walk();
  cursor.gotoFirstChild();
  let reachedRoot = false;
  do {
    console.debug(
      'visit current node "',
      cursor.nodeText,
      '" => ',
      cursor.currentNode.type,
    );
    if (cursor.currentNode.type !== cursor.nodeText) {
      console.debug('save node', cursor.currentNode.type);
      nodes.push({
        type: cursor.currentNode.type,
        nodeText: cursor.nodeText,
        startPosition: cursor.currentNode.startPosition,
        endPosition: cursor.currentNode.endPosition,
        startIndex: cursor.currentNode.startIndex,
        endIndex: cursor.currentNode.endIndex,
      });
    } else {
      console.debug('ignoring', cursor.currentNode.type);
    }
    if (cursor.gotoFirstChild()) {
      console.debug('going to child');
      continue;
    }

    if (cursor.gotoNextSibling()) {
      console.debug('going to sibling');
      continue;
    }

    let retracing = true;
    do {
      console.debug('retracing');
      if (!cursor.gotoParent()) {
        console.warn('no more parents to go up to, reached root');
        retracing = false;
        reachedRoot = true;
      }

      if (cursor.gotoNextSibling()) {
        retracing = false;
      }
    } while (retracing);
    console.debug('go to next loop', reachedRoot);
  } while (!reachedRoot);

  return nodes;
};

const identifyMutations = (
  sourceCode: string,
  fileName: string,
  getRepoUrl: () => string,
) => {
  console.log('identifying mutations in', fileName);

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
        ([_key, { nodeType, stringToReplace }]) =>
          node.type === nodeType && node.nodeText.includes(stringToReplace),
      );

      if (mutationType) {
        console.log('node', mutationType, node.startPosition.row);
        const line = node.startPosition.row;
        const mutationInfo: Mutation = {
          type: mutationType[0],
          text: node.nodeText,
          fileName,
          line,
          index: node.startIndex,
          codeLocationLink: `${getRepoUrl()}/${packageName}/${fileName}#L${line}-L${line + 5}`,
        };

        const id = getMutationHash(mutationInfo);

        mutations.push({ id, ...mutationInfo });
        console.log(
          'identified mutation',
          id,
          mutationInfo.fileName,
          mutationInfo.type,
        );
      } else {
        unMatchedNodes.push({
          type: node.type,
          text: node.nodeText,
        });
      }
    } else {
      // console.debug('ignoring', cursor.currentNode.type);
    }
  });

  if (mutations.length > 0) {
    console.log('found', mutations.length, 'mutations');
  } else {
    console.log('no mutations in', fileName);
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
  console.log('verifying test suite execution');
  const testSucceeded = await executeScript(TEST_COMMAND);
  if (!testSucceeded) {
    throw new Error('Test suite fails before starting mutations.');
  }
};

export const runMutationForFile = async (mutation: Mutation) => {
  console.log('running mutation', mutation.id);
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

  console.log('running tests for mutation', mutation.id);
  const testSucceeded = await executeScript(TEST_COMMAND, false);
  console.log('testSucceeded', testSucceeded);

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
    console.log('test succeeded, added surviving mutation');
    return { ...mutation, mutationSurvived: true };
  }

  console.log('some test failed, mutation was killed');

  return { ...mutation, mutationSurvived: false };
};

export const getMutationsForFiles = (
  sourceFiles: string[],
  getCodeFromFile: (fileName: string) => string,
  getRepoUrl: () => string,
): MutationState =>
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
      console.log('identifying unmatched nodes for ', fileName);
      const sourceCode = getCodeFromFile(fileName);
      const identified = identifyMutations(sourceCode, fileName, getRepoUrl);
      console.log(
        'pushing to unmatched',
        unmatched.length,
        identified.unMatchedNodes.length,
      );
      return [...unmatched, ...identified.unMatchedNodes];
    },
    [],
  );
