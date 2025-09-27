import sinon from 'sinon';
import { runMutationFinding } from './run.js';
import test from 'ava';

// this is not a strict unit test because it uses a lot of dependent and stubbed functions, maybe it needs to have a different name

test.beforeEach(() => {
  // needed in conjunction with test.serial to prevent subs leaking between (parallel) tests
  sinon.restore();
});

test.serial('should not run when there are no source files', async (t) => {
  t.deepEqual(await runMutationFinding({}, [], sinon.stub(), sinon.stub()), {
    config: {
      maxConcurrentOpenIssues: 3,
      maxIssuesPerWeek: 3,
      mutationsToTestInOneRun: 3,
    },
    mutations: {},
  });
});

test.serial(
  'should return and save mutation state for all files',
  async (t) => {
    const getCodeFromFile = (fileName: string) => {
      if (fileName === 'source-file.js') return 'const a = 1 === 2';
      if (fileName === 'other-file.js') return 'const b = 1 === 3';
      return '';
    };
    const getRepoUrl = () => {
      return 'repo-url';
    };

    const date = new Date();

    const expected: MutationState = {
      config: {
        maxConcurrentOpenIssues: 3,
        maxIssuesPerWeek: 3,
        mutationsToTestInOneRun: 3,
      },
      mutations: {
        '3cfa7ef50c367dad04dfd3cd5e7b97ed': {
          codeLocationLink: 'repo-url/@gvdp/mutator-bot/other-file.js#L0-L5',
          fileName: 'other-file.js',
          id: '3cfa7ef50c367dad04dfd3cd5e7b97ed',
          index: 10,
          line: 0,
          startPosition: {
            column: 10,
            row: 0,
          },
          endPosition: {
            column: 17,
            row: 0,
          },
          text: '1 === 3',
          type: 'binary_===',
        },
        '5b8d26595627c631b6860b6a2947a5d9': {
          codeLocationLink: 'repo-url/@gvdp/mutator-bot/source-file.js#L0-L5',
          fileName: 'source-file.js',
          id: '5b8d26595627c631b6860b6a2947a5d9',
          index: 10,
          line: 0,
          endPosition: {
            column: 17,
            row: 0,
          },
          startPosition: {
            column: 10,
            row: 0,
          },
          mutationTested: {
            tested: false,
            sourceFileHash: 'hash',
            date: date.toISOString(),
            testCommand: 'npm test',
          },
          text: '1 === 2',
          type: 'binary_===',
        },
      },
    };
    t.deepEqual(
      await runMutationFinding(
        {
          someId: {
            codeLocationLink:
              'https://github.com/undefined/blob/undefined/source-file.js#L0-L5',
            line: 1,
            fileName: 'source-file.js',
            id: 'someId',
            index: 10,
            mutationTested: {
              tested: false,
              sourceFileHash: 'hash',
              date: date.toISOString(),
              testCommand: 'npm test',
            },

            text: '1 === 2',
            type: 'binary_===',
          },
          '5b8d26595627c631b6860b6a2947a5d9': {
            codeLocationLink:
              'https://github.com/undefined/blob/undefined/source-file.js#L0-L5',
            line: 2,
            fileName: 'source-file.js',
            id: '5b8d26595627c631b6860b6a2947a5d9',
            index: 10,
            mutationTested: {
              tested: false,
              sourceFileHash: 'hash',
              date: date.toISOString(),
              testCommand: 'npm test',
            },
            startPosition: {
              column: 10,
              row: 0,
            },
            endPosition: {
              column: 17,
              row: 0,
            },
            text: '1 === 2',
            type: 'binary_===',
          },
        },
        ['source-file.js', 'other-file.js'],
        getCodeFromFile,
        getRepoUrl,
      ),
      expected,
    );
  },
);
