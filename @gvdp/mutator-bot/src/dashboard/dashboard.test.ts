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

const CONFIG = {
  maxConcurrentOpenIssues: 0,
  maxIssuesPerWeek: 0,
  mutationsToTestInOneRun: 0,
};

const rateLimitedSection = (content: string) =>
  content.split('#### Rate limited (max issues per week reached)')[1]?.split('### Not tested Mutations')[0] ?? '';

const issueCreatedSection = (content: string) =>
  content.split('#### Issue created')[1]?.split('#### Issue closed')[0] ?? '';

test('a survived mutation without issue that is not rate limited is not listed as rate limited', (t) => {
  const content = getDashboardContent({
    mutations: {
      notLimited: { ...MUTATION, id: 'not-limited', mutationSurvived: true },
      limitedFalse: { ...MUTATION, id: 'limited-false', mutationSurvived: true, maxIssuesPerWeekReached: false },
      limited: { ...MUTATION, id: 'limited', mutationSurvived: true, maxIssuesPerWeekReached: true },
    },
    config: CONFIG,
  });

  const rateLimited = rateLimitedSection(content);
  t.true(rateLimited.includes('<!-- mutation-id: limited -->'));
  t.false(rateLimited.includes('not-limited'));
  t.false(rateLimited.includes('limited-false'));
});

test('a rate limited survived mutation with an issue is only listed under issue created', (t) => {
  const content = getDashboardContent({
    mutations: {
      withIssue: {
        ...MUTATION,
        id: 'with-issue',
        mutationSurvived: true,
        issueCreated: 'https://github.com/username/repo/issues/1',
        maxIssuesPerWeekReached: true,
      },
      limited: { ...MUTATION, id: 'limited', mutationSurvived: true, maxIssuesPerWeekReached: true },
    },
    config: CONFIG,
  });

  const rateLimited = rateLimitedSection(content);
  t.true(issueCreatedSection(content).includes('(https://github.com/username/repo/issues/1)'));
  t.true(rateLimited.includes('<!-- mutation-id: limited -->'));
  t.false(rateLimited.includes('with-issue'));
});
