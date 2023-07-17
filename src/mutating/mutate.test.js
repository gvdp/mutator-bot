import { identifyMutations, mutateSourceFile } from './mutate.js';
/* global it, expect */

const EXPECTED_MUTATION = {
  id: 'a509a3fe94ee53beea5c94aea0dc0b2e',
  index: 10,
  text: '1 === 2',
  type: 'binary_expression',
};

it('should identify binary mutation', () => {
  const mutations = identifyMutations(`const a = 1 === 2`, 'test.js');
  expect(mutations).toEqual([EXPECTED_MUTATION]);
});

it('should return modified source code', () => {
  const mutation = mutateSourceFile(
    { ...EXPECTED_MUTATION, fileName: 'test.js' },
    `const a = 1 === 2`,
  );

  expect(mutation).toEqual({
    mutatedSourceCode: 'const a = 1 !== 2',
    mutatedStatement: 'const a = 1 !== 2',
    originalStatement: 'const a = 1 === 2',
  });
});
