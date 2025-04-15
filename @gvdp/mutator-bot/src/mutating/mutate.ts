import * as crypto from 'node:crypto';
import * as fs from 'node:fs';
import Parser from 'tree-sitter';
import JavaScript from 'tree-sitter-javascript';
import treeSitterTypescript from 'tree-sitter-typescript';
import { executeScript } from '../util/execute.js';
// import { getCodeFromFile } from '../util/files.js';

const typescript = treeSitterTypescript.typescript; // TypeScript grammar

const TEST_COMMAND = process.env.TEST_COMMAND || 'pnpm test';

// todo: make this Github and/or env variable independent
const repoUrl = 'https://github.com/' + process.env.GITHUB_REPOSITORY;
const sha = process.env.GITHUB_SHA;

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

export const mutateSourceFile = (mutation: Mutation, sourceCode: string) => {
  const parser = new Parser();

  console.log('mutating', mutation.id);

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

export const identifyMutations = (sourceCode: string, fileName: string) => {
  console.log('identifying mutations in', fileName);
  const parser = new Parser();

  parser.setLanguage(getParserForFile(fileName));

  const tree = parser.parse(sourceCode);
  const mutations = [];

  const cursor = tree.walk();
  cursor.gotoFirstChild();
  const unMatchedNodes = [];
  let loop = 0;
  do {
    if (
      cursor.currentNode.type !== cursor.nodeText &&
      !ignored_types.includes(cursor.currentNode.type)
    ) {
      const mutationType = Object.entries(mutationTypes).find(
        ([_key, { nodeType, stringToReplace }]) =>
          cursor.currentNode.type === nodeType &&
          cursor.nodeText.includes(stringToReplace),
      );

      if (mutationType) {
        console.log('cursor.currentNode', cursor.currentNode.startPosition.row);
        const line = cursor.currentNode.startPosition.row;
        const mutationInfo: Mutation = {
          type: mutationType[0],
          text: cursor.nodeText,
          fileName,
          line,
          index: cursor.currentNode.startIndex,
          codeLocationLink: `${repoUrl}/blob/${sha}/${fileName}#L${line}-L${line + 5}`,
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
    } else {
      // console.debug('ignoring', cursor.currentNode.type);
    }

    if (cursor.gotoFirstChild()) {
      loop++;
      continue;
    }

    if (cursor.gotoNextSibling()) {
      loop++;
      continue;
    }
    let parentLoop = 0;
    do {
      cursor.gotoParent();
      if (parentLoop >= 1000) {
        console.warn(`stuck in goto parentloop in ${fileName}, breaking out`);
      }
    } while (
      !cursor.currentNode.nextSibling &&
      cursor.currentNode !== tree.rootNode &&
      parentLoop++ < 1000
    );

    cursor.gotoNextSibling();
    if (loop === 1000) {
      console.warn(
        `exiting loop for ${fileName} because of too many interations, maybe not all nodes have been correctly traversed`,
      );
    }
  } while (cursor.currentNode !== tree.rootNode && loop++ < 1000);

  if (mutations.length > 0) {
    console.log('found', mutations.length, 'mutations');
  } else {
    console.log('no mutations in', fileName);
  }
  return { mutations, unMatchedNodes };
};

const getMutationHash = (mutation: Mutation) =>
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

export const getMutationsForFiles = (
  sourceFiles: string[],
  getCodeFromFile: (fileName: string) => string,
): MutationState =>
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

export const getUnmatchedNodesForFiles = (
  sourceFiles: string[],
  getCodeFromFile: (fileName: string) => string,
) =>
  sourceFiles.reduce(
    (unmatched: { type: string; text: string }[], fileName) => {
      console.log('identifying unmatched nodes for ', fileName);
      const sourceCode = getCodeFromFile(fileName);
      const identified = identifyMutations(sourceCode, fileName);
      console.log(
        'pushing to unmatched',
        unmatched.length,
        identified.unMatchedNodes.length,
      );
      return [...unmatched, ...identified.unMatchedNodes];
    },
    [],
  );
