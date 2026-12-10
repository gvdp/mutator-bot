import { getDashboardContent } from './dashboard.js';
import test from 'ava';

// todo: make a mock factory to create this object from, so we dont need to define startIndex etc here
const MUTATION: Mutation = {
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
  mutationSurvived: false,
  issueCreated: undefined,
  codeLocationLink: 'https://github.com/username/repo/blob/sha/test/source.js#L10',
};

test('creates a text for dashboard content', (t) => {
  t.snapshot(
    getDashboardContent({
      mutations: {
        test: MUTATION,
        rateLimited: {
          ...MUTATION,
          mutationSurvived: true,
          maxIssuesPerWeekReached: true,
        },
        notTested: {
          ...MUTATION,
          mutationTested: undefined,
        },
        markedUntestedAgain: {
          ...MUTATION,
          id: 'b1c2d3e4f5a60718293a4b5c6d7e8f90',
          text: 'val > 3',
          mutationTested: { ...MUTATION.mutationTested!, tested: false },
          mutationSurvived: true,
          issueCreated: 'https://github.com/username/repo/issues/1',
        },
      },
      config: {
        maxConcurrentOpenIssues: 0,
        maxIssuesPerWeek: 0,
        mutationsToTestInOneRun: 0,
      },
    }),
  );
});
