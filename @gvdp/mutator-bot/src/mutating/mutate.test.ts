import test from 'ava';
import { getAllNodesInTree, identifyMutations, mutateSourceFile } from './mutate.js';
import Parser from 'tree-sitter';
import JavaScript from 'tree-sitter-javascript';

const longSourceCode = `const isThree = (val) => {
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

test('should walk the source code tree', (t) => {
  const parser = new Parser();

  parser.setLanguage(JavaScript); // or any other language you want to test

  const tree = parser.parse(longSourceCode);

  const nodes = getAllNodesInTree(tree);

  t.is(nodes.length, 190);
});

test('identifies mutations', (t) => {
  const mutations = identifyMutations(longSourceCode, 'fileName.test.ts', () => 'repo-url/');
  t.deepEqual(mutations.mutations[0], {
    codeLocationLink: 'repo-url//@gvdp/mutator-bot/fileName.test.ts#L1-L6',
    fileName: 'fileName.test.ts',
    id: '8c3c7ccbdd3436654f2aa3606ab1430f',
    startIndex: 36,
    endIndex: 45,
    startPosition: {
      column: 9,
      row: 1,
    },
    endPosition: {
      column: 18,
      row: 1,
    },
    line: 1,
    text: 'val === 3',
    type: 'binary_===',
  });
});

test('returns mutated source code', (t) => {
  const smallSourceCode = `const isThree = (val) => {
  return val === 3;
};
`;

  const expectedMutatedsmallSourceCode = `const isThree = (val) => {
  return val !== 3;
};
`;
  const mutated = mutateSourceFile(
    {
      codeLocationLink: 'repo-url//@gvdp/mutator-bot/fileName.test.ts#L1-L6',
      fileName: 'fileName.test.ts',
      id: '8c3c7ccbdd3436654f2aa3606ab1430f',
      startIndex: 36,
      endIndex: 45,
      startPosition: {
        column: 9,
        row: 1,
      },
      endPosition: {
        column: 18,
        row: 1,
      },
      line: 1,
      text: 'val === 3',
      type: 'binary_===',
    },
    smallSourceCode,
  );
  t.deepEqual(mutated.mutatedSourceCode, expectedMutatedsmallSourceCode);
});

test('mutates ternary expression', (t) => {
  const smallSourceCode = `const isThree = (val) => {
  return val ? 3 : 2;
};
`;

  const expectedMutatedsmallSourceCode = `const isThree = (val) => {
  return val ? 2 : 3;
};
`;
  const mutated = mutateSourceFile(
    {
      codeLocationLink: 'repo-url//@gvdp/mutator-bot/fileName.test.ts#L1-L6',
      fileName: 'fileName.test.ts',
      id: '8c3c7ccbdd3436654f2aa3606ab1430f',
      startIndex: 36,
      endIndex: 47,
      endPosition: {
        column: 20,
        row: 1,
      },
      startPosition: {
        column: 9,
        row: 1,
      },
      line: 1,
      text: 'val === 3',
      type: 'ternary',
    },
    smallSourceCode,
  );
  t.deepEqual(mutated.mutatedSourceCode, expectedMutatedsmallSourceCode);
});
