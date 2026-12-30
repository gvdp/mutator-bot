import { getDashboardContent } from './dashboard.js';
import test from 'ava';
import { mutationFactory } from '../test-utils/mutation-factory.js';

const MUTATION = mutationFactory({ mutationSurvived: false });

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

const CONFIG: MutationState['config'] = {
  maxConcurrentOpenIssues: 0,
  maxIssuesPerWeek: 0,
  mutationsToTestInOneRun: 0,
};

const getSection = (content: string, heading: string) => {
  const start = content.indexOf(`#### ${heading}\n`);
  const end = content.indexOf('\n#', start + 1);
  return content.slice(start, end);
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

test('lists a survived mutation with an open issue only under "Issue created"', (t) => {
  const content = getDashboardContent({
    mutations: {
      openIssue: {
        ...MUTATION,
        text: 'open issue mutation',
        mutationSurvived: true,
        issueCreated: 'https://github.com/username/repo/issues/2',
      },
    },
    config: CONFIG,
  });

  t.true(getSection(content, 'Issue created').includes('open issue mutation - ISSUE CREATED'));
  t.false(getSection(content, 'Issue closed').includes('open issue mutation'));
});

test('lists a survived mutation with a closed issue only under "Issue closed"', (t) => {
  const content = getDashboardContent({
    mutations: {
      closedIssue: {
        ...MUTATION,
        text: 'closed issue mutation',
        mutationSurvived: true,
        issueCreated: 'https://github.com/username/repo/issues/3',
        issueClosed: true,
      },
    },
    config: CONFIG,
  });

  t.true(getSection(content, 'Issue closed').includes('closed issue mutation - ISSUE CLOSED'));
  t.false(getSection(content, 'Issue created').includes('closed issue mutation'));
});
