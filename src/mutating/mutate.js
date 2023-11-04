import crypto from 'node:crypto';
import fs from 'node:fs';
import Parser from 'tree-sitter';
import JavaScript from 'tree-sitter-javascript';
import TreeSitterTypescript from 'tree-sitter-typescript';
import { executeScript } from '../util/execute.js';
import { getCodeFromFile } from '../util/files.js';

const TEST_COMMAND = process.env.TEST_COMMAND || 'pnpm test:mutation';

const parsersForFileExtension = {
  js: JavaScript,
  ts: TreeSitterTypescript.typescript,
};

const getParserForFile = (fileName) => {
  const extension = fileName.split('.')[fileName.split('.').length - 1];
  // console.log('getting parser for', fileName, extension);
  const parser = parsersForFileExtension[extension];
  if (!parser) {
    throw new Error(`No parser available for .${extension} file`);
  }

  return parser;
};

export const mutateSourceFile = (mutation, sourceCode) => {
  const parser = new Parser();

  console.log('mutating', mutation);

  parser.setLanguage(getParserForFile(mutation.fileName));

  const tree = parser.parse(sourceCode);
  const cursor = tree.rootNode.walk();
  cursor.reset(tree.rootNode);
  cursor.gotoFirstChildForIndex(mutation.index);

  const mutationType = mutationTypes[mutation.type];
  const originalStatement = cursor.nodeText;
  const mutatedStatement = cursor.nodeText.replace(
    mutationType.stringToReplace,
    mutationType.replacement,
  );
  // could this be done by tree-sitter itself instead of a js find-replace? Probably the same outcome
  const mutatedSourceCode = sourceCode.replace(
    originalStatement,
    mutatedStatement,
  );
  return { mutatedStatement, mutatedSourceCode, originalStatement };
};

export const identifyMutations = (sourceCode, fileName) => {
  console.log('identifyng mutations in', fileName);
  const parser = new Parser();

  parser.setLanguage(getParserForFile(fileName));

  const tree = parser.parse(sourceCode);
  const mutations = [];

  const cursor = tree.walk();
  cursor.gotoFirstChild();
  const unMatchedNodes = [];
  do {
    const mutationType = Object.entries(mutationTypes).find(
      ([_key, { nodeType, stringToReplace }]) =>
        cursor.currentNode.type === nodeType &&
        cursor.nodeText.includes(stringToReplace),
    );

    if (mutationType) {
      console.log('cursor.currentNode', cursor.currentNode.startPosition.row);
      const mutationInfo = {
        type: mutationType[0],
        text: cursor.nodeText,
        fileName,
        line: cursor.currentNode.startPosition.row,
        index: cursor.currentNode.startIndex, // todo: This is an index in the sourceTree, would also be good to have a lineNumber here
      };

      const id = getMutationHash(mutationInfo);

      mutations.push({ id, ...mutationInfo });
      console.log('identified mutation', id, mutationInfo);
    } else {
      // console.debug(
      //   'no mutation found for node',
      //   cursor.currentNode.type,
      //   cursor.nodeText,
      // );
      unMatchedNodes.push({
        type: cursor.currentNode.type,
        text: cursor.nodeText,
      });
    }

    if (cursor.gotoFirstChild()) {
      continue;
    }

    if (cursor.gotoNextSibling()) {
      continue;
    }

    do {
      cursor.gotoParent();
    } while (
      !cursor.currentNode.nextSibling &&
      cursor.currentNode !== tree.rootNode
    );

    cursor.gotoNextSibling();
  } while (cursor.currentNode !== tree.rootNode);

  if (mutations.length > 0) {
    console.log('found', mutations.length, 'mutations');
  }
  return { mutations, unMatchedNodes };
};

const getMutationHash = (mutation) =>
  crypto
    .createHash('md5')
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`,
    )
    .digest('hex');

export const verifyTestSucceedsWithoutMutation = async () => {
  console.log('verifying test suite execution');
  const testSucceeded = await executeScript(TEST_COMMAND);
  if (!testSucceeded) {
    throw new Error('Test suite fails before starting mutations.');
  }
};

export const runMutationForFile = async (mutation) => {
  console.log('running mutation', mutation);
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

  console.log('running tests for mutation', mutation);
  const testSucceeded = await executeScript(TEST_COMMAND);
  console.log('testSucceeded', testSucceeded);
  mutation.mutationTested = true;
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

const mutationTypes = {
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

export const getMutationsForFiles = (sourceFiles) =>
  sourceFiles.reduce((mutationMap, fileName) => {
    const sourceCode = getCodeFromFile(fileName);
    const identified = identifyMutations(sourceCode, fileName);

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

export const getUnmatchedNodesForFiles = (sourceFiles) =>
  sourceFiles.reduce((unmatched, fileName) => {
    const sourceCode = getCodeFromFile(fileName);
    const identified = identifyMutations(sourceCode, fileName);
    console.log(
      'pushing to unmatched',
      unmatched.length,
      identified.unMatchedNodes.length,
    );
    return [...unmatched, ...identified.unMatchedNodes];
  }, []);
