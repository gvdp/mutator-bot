import test from 'ava';
import { getAllNodesInTree } from './mutate.js';
import Parser from 'tree-sitter';
import JavaScript from 'tree-sitter-javascript';

const sourceCode = `const isThree = (val) => {
  return val === 3;
};

const isFour = (val) => {
  return val === 4;
};

const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};
const isFive = (val) => {
  return val === 5;
};

export default { isThree };
`;

test('should not run when there are no source files', (t) => {
  const parser = new Parser();

  parser.setLanguage(JavaScript); // or any other language you want to test

  const tree = parser.parse(sourceCode);

  const nodes = getAllNodesInTree(tree);

  t.is(nodes.length, 190);
});
