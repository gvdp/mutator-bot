import crypto from 'node:crypto';
import fs from 'node:fs';
import Parser from 'tree-sitter';
import JavaScript from 'tree-sitter-javascript';
import { executeScript } from '../util/execute.js';

const parser = new Parser();
parser.setLanguage(JavaScript);
const MAX_ITERATIONS = 500;

// Todo: make sure this command actually works in the target repo, if it fails anyway all mutations will be automatically killed
const TEST_COMMAND = process.env.TEST_COMMAND || 'pnpm test:mutation';

export const mutateSourceFile = (mutation, sourceCode) => {
  console.log('mutating', mutation);
  const tree = parser.parse(sourceCode);
  const cursor = tree.rootNode.walk();
  cursor.reset(tree.rootNode);
  cursor.gotoFirstChildForIndex(mutation.index);

  if (mutation.type === 'binary_expression') {
    const originalStatement = cursor.nodeText;
    const mutatedStatement = cursor.nodeText.replace('===', '!=='); // Todo: make this change dependend on the type of identified mutation
    const mutatedSourceCode = sourceCode.replace(
      originalStatement,
      mutatedStatement,
    );
    console.log('mutated source code', mutatedStatement);
    return { mutatedStatement, mutatedSourceCode, originalStatement };
  } else {
    console.log('no possible mutation for ', mutation, 'should be skipped');
    return {};
  }
};

export const identifyMutations = (sourceCode) => {
  console.log('identifyng mutations in', sourceCode);

  const tree = parser.parse(sourceCode);
  const mutations = [];

  const cursor = tree.walk();
  cursor.gotoFirstChild();
  let count = 0;
  do {
    // Console.debug(
    //   `cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `,
    //   cursor.nodeText,
    //   " \n ----- \n "
    // );

    if (cursor.currentNode.type === 'binary_expression') {
      const mutationInfo = {
        type: cursor.currentNode.type,
        text: cursor.nodeText,
        index: cursor.currentNode.startIndex, // This is an index in the sourceTree, would also be good to have a lineNumber here
      };
      const id = getMutationHash(mutationInfo);

      mutations.push({ id, ...mutationInfo });
      // Mutations[`${id}`] = {
      //   id,
      //   ...mutationInfo,
      // };
      console.log('identified mutation', mutationInfo);
    }
    // Console.debug("children ", cursor.currentNode.childCount);

    // console.debug("next sibling ", !!cursor.currentNode.nextSibling);
    if (cursor.gotoFirstChild()) {
      // Console.debug("walking to child");
      continue;
    }

    if (cursor.gotoNextSibling()) {
      // Console.debug("walking to sibling");
      continue;
    }

    do {
      // Console.debug("walking to parent");
      cursor.gotoParent();
      // Console.debug(
      //   `cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `,
      //   cursor.nodeText,
      //   " \n ----- \n "
      // );

      if (cursor.currentNode.nextSibling) {
        console.debug(
          'has siblings ?',
          Boolean(cursor.currentNode.nextSibling),
        );
      }
    } while (
      count++ < MAX_ITERATIONS &&
      !cursor.currentNode.nextSibling &&
      cursor.currentNode !== tree.rootNode
    );

    cursor.gotoNextSibling();
    // Todo: check how many nodes there are in any file s
  } while (count++ < MAX_ITERATIONS && cursor.currentNode !== tree.rootNode);

  console.debug('loop took', count, 'iterations found mutations', mutations);
  return mutations;
};

const getMutationHash = (mutation) =>
  crypto
    .createHash('md5')
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`,
    )
    .digest('hex');

export const runMutationForFile = async (mutations, mutation) => {
  const { fileName } = mutation;

  const sourceCode = fs.readFileSync(fileName, 'utf8');
  const { mutatedStatement, mutatedSourceCode } = mutateSourceFile(
    mutation,
    sourceCode,
  );

  if (!mutatedSourceCode) {
    return mutations;
  }

  fs.writeFileSync(fileName, mutatedSourceCode); // Todo: return this so its a pure function and doesnt write to disk

  console.log('running tests for mutation', mutation);
  const testSucceeded = await executeScript(TEST_COMMAND);
  mutations[`${mutation.id}`] = {
    ...mutations[`${mutation.id}`],
    mutationTested: true,
    mutatedStatement,
  };

  if (testSucceeded) {
    console.log('test succeeded, added surviving mutation');
    // Todo: use a hash here instead of the index
    mutations[`${mutation.id}`] = {
      ...mutations[`${mutation.id}`],
      mutationSurvived: true,
    };
  } else {
    console.log('some test failed, mutation was killed');

    if (mutation.issueCreated) {
      // Todo: this should happen separate from this method
      const issueKey = mutation.issueCreated
        .split('issues/')[1]
        .replaceAll(/\n/g, '');
      console.log('mutation was killed now, closing issue', issueKey);
      await executeScript(`gh issue close ${issueKey}`);
    }

    mutations[`${mutation.id}`] = {
      ...mutations[`${mutation.id}`],
      mutationSurvived: false,
      issueCreated: undefined,
    };
  }

  // Todo: could also create a git worktree which we can throw away here, so we dont need to revert the file
  fs.writeFileSync(fileName, sourceCode);

  return mutations;
};
