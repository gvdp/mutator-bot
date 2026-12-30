// Test-only helper: builds a complete Mutation so tests only spell out the fields they care about.
export const mutationFactory = (overrides: Partial<Mutation> = {}): Mutation => ({
  id: '9b0226a283dd6e97c241e65bdf76a866',
  type: 'binary_expression',
  text: 'val === 3',
  startIndex: 10,
  endIndex: 17,
  line: 10,
  fileName: 'test/source.js',
  mutationTested: {
    tested: true,
    sourceFileHash: 'sha',
    date: '2023-10-01T00:00:00Z',
    testCommand: 'npm test',
  },
  mutatedStatement: 'const isThree = (val) => {\n  return val !== 3;\n};',
  codeLocationLink: 'https://github.com/username/repo/blob/sha/test/source.js#L10',
  ...overrides,
});
