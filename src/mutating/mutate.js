import Parser from 'tree-sitter';
import JavaScript from 'tree-sitter-javascript';
import crypto from 'crypto';

const parser = new Parser();
parser.setLanguage(JavaScript);
const max_iterations = 500;

export const mutateSourceFile = (mutation, sourceCode) => {
  console.log('mutating', mutation);
  const tree = parser.parse(sourceCode);
  const cursor = tree.rootNode.walk();
  cursor.reset(tree.rootNode);
  cursor.gotoFirstChildForIndex(mutation.index);

  const originalStatement = cursor.nodeText;
  const mutatedStatement = cursor.nodeText.replace('===', '!=='); // todo: make this change dependend on the type of identified mutation
  const mutatedSourceCode = sourceCode.replace(
    originalStatement,
    mutatedStatement
  );
  console.log('mutated source code', mutatedStatement);
  return { mutatedStatement, mutatedSourceCode, originalStatement };
};

export const identifyMutations = (sourceCode) => {
  console.log('identifyng mutations in ', sourceCode);

  const tree = parser.parse(sourceCode);
  const mutations = [];

  const cursor = tree.walk();
  cursor.gotoFirstChild();
  let count = 0;
  do {
    // console.debug(
    //   `cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `,
    //   cursor.nodeText,
    //   " \n ----- \n "
    // );

    if (cursor.currentNode.type === 'binary_expression') {
      const mutationInfo = {
        type: cursor.currentNode.type,
        text: cursor.nodeText,
        index: cursor.currentNode.startIndex, // this is an index in the sourceTree, would also be good to have a lineNumber here
      };
      const id = getMutationHash(mutationInfo);

      mutations.push({ id, ...mutationInfo });
      // mutations[`${id}`] = {
      //   id,
      //   ...mutationInfo,
      // };
      console.log('identified mutation', mutationInfo);
    }
    // console.debug("children ", cursor.currentNode.childCount);

    // console.debug("next sibling ", !!cursor.currentNode.nextSibling);
    if (cursor.gotoFirstChild()) {
      // console.debug("walking to child");
      continue;
    }
    if (cursor.gotoNextSibling()) {
      // console.debug("walking to sibling");
      continue;
    }

    do {
      // console.debug("walking to parent");
      cursor.gotoParent();
      // console.debug(
      //   `cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `,
      //   cursor.nodeText,
      //   " \n ----- \n "
      // );

      // console.debug("has siblings ?", !!cursor.currentNode.nextSibling);
      if (!!cursor.currentNode.nextSibling) {
      }
    } while (
      count++ < max_iterations &&
      !cursor.currentNode.nextSibling &&
      cursor.currentNode !== tree.rootNode
    );

    cursor.gotoNextSibling();
    // todo: check how many nodes there are in any file s
  } while (count++ < max_iterations && cursor.currentNode !== tree.rootNode);

  console.debug('loop took ', count, ' iterations found mutations', mutations);
  return mutations;
};

const getMutationHash = (mutation) =>
  crypto
    .createHash('md5')
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`
    )
    .digest('hex');
