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

test('identifies logical mutations on the operator of each nested expression', (t) => {
  const sourceCode = `const isValid = (a, b, c, d) => a && b || c && d;
`;
  const { mutations } = identifyMutations(sourceCode, 'fileName.test.ts', () => 'repo-url/');

  t.deepEqual(
    mutations.map(({ type, text }) => ({ type, text })),
    [
      { type: 'logical_||', text: 'a && b || c && d' },
      { type: 'logical_&&', text: 'a && b' },
      { type: 'logical_&&', text: 'c && d' },
    ],
  );
});

test('identifies a logical mutation for an && expression containing comparisons', (t) => {
  const sourceCode = `const isDashboard = (issue) => issue.state === 'OPEN' && issue.title === 'dashboard';
`;
  const { mutations } = identifyMutations(sourceCode, 'fileName.test.ts', () => 'repo-url/');

  t.deepEqual(
    mutations.map(({ type, text }) => ({ type, text })),
    [
      { type: 'logical_&&', text: "issue.state === 'OPEN' && issue.title === 'dashboard'" },
      { type: 'binary_===', text: "issue.state === 'OPEN'" },
      { type: 'binary_===', text: "issue.title === 'dashboard'" },
    ],
  );
});

test('does not report ignored node types as unmatched', (t) => {
  const sourceCode = `import * as fs from 'fs';
import path from 'path';
const name: string = path.join('a', 'b');
`;
  const { unMatchedNodes } = identifyMutations(sourceCode, 'fileName.test.ts', () => 'repo-url/');

  t.deepEqual(
    unMatchedNodes.filter(({ type }) => ['namespace_import', 'import_clause', 'type_annotation'].includes(type)),
    [],
  );
});

const mutateLogical = (sourceCode: string, text: string, type: string) => {
  const startIndex = sourceCode.indexOf(text);
  const { mutations } = identifyMutations(sourceCode, 'fileName.test.ts', () => 'repo-url/');
  const mutation = mutations.find((mut) => mut.type === type && mut.startIndex === startIndex && mut.text === text);
  if (!mutation) {
    throw new Error(`no ${type} mutation found for ${text}`);
  }
  return mutateSourceFile(mutation, sourceCode).mutatedSourceCode;
};

test('mutates only the own operator of a logical && expression', (t) => {
  const sourceCode = `const isValid = (a, b, c) => a && b && c;
`;

  t.is(
    mutateLogical(sourceCode, 'a && b && c', 'logical_&&'),
    `const isValid = (a, b, c) => a && b || c;
`,
  );
  t.is(
    mutateLogical(sourceCode, 'a && b', 'logical_&&'),
    `const isValid = (a, b, c) => a || b && c;
`,
  );
});

test('mutates logical || expression', (t) => {
  const sourceCode = `const getValue = (a) => a || 'default';
`;

  t.is(
    mutateLogical(sourceCode, "a || 'default'", 'logical_||'),
    `const getValue = (a) => a && 'default';
`,
  );
});
