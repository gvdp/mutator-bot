import { identifyMutations, mutateSourceFile } from './mutate.js';
/* global it, expect */

const EXPECTED_MUTATION = {
  id: 'bfc02cd572db0fb838bd1d8a8b29238a',
  index: 10,
  text: '1 === 2',
  type: 'binary_===',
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
