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
  // parser.setLanguage(JavaScript);

  console.log('mutating', mutation);

  // Todo: is this costly? If so group files by type and only switch when necessary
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
  do {
    const mutationType = Object.entries(mutationTypes).find(
      ([_key, { nodeType, stringToReplace }]) =>
        cursor.currentNode.type === nodeType &&
        cursor.nodeText.includes(stringToReplace),
    );

    if (mutationType) {
      const mutationInfo = {
        type: mutationType[0],
        text: cursor.nodeText,
        fileName,
        index: cursor.currentNode.startIndex, // This is an index in the sourceTree, would also be good to have a lineNumber here
      };

      const id = getMutationHash(mutationInfo);

      mutations.push({ id, ...mutationInfo });
      console.log('identified mutation', id, mutationInfo);
    }
    // todo: log which nodes dont match a defined type so the mutationTypes can be expanded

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
  return mutations;
};

const getMutationHash = (mutation) =>
  crypto
    .createHash('md5')
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`,
    )
    .digest('hex');

export const verifyTestSucceedsWithoutMutation = async () => {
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
};

export const getMutationsForFiles = (sourceFiles) =>
  sourceFiles.reduce((mutations, fileName) => {
    const sourceCode = getCodeFromFile(fileName);
    const mutationsForThisFile = identifyMutations(sourceCode, fileName).map(
      (mut) => ({
        ...mut,
        fileName,
        mutationTested: false,
      }),
    );
    const mutationMap = Object.fromEntries(
      mutationsForThisFile.map((mutation) => [mutation.id, mutation]),
    );
    return {
      ...mutations,
      ...mutationMap,
    };
  }, {});
