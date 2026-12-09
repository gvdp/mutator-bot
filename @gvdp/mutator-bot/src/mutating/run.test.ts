import * as crypto from 'node:crypto';
import sinon from 'sinon';
import { determineMutationsToRun, runMutationFinding, runMutations } from './run.js';
import test from 'ava';

// this is not a strict unit test because it uses a lot of dependent and stubbed functions, maybe it needs to have a different name

const originalDateNow = Date.now;

test.before(() => {
  const now = new Date('2022-01-01T00:00:00.000Z'); // simulate like it is now "2 april 2022"
  Date.now = () => now.getTime();
});

test.after(() => {
  Date.now = originalDateNow;
});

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

test.serial('should find all mutations and return state from input files', async (t) => {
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
        startIndex: 10,
        endIndex: 17,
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
        startIndex: 10,
        endIndex: 17,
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

  const actual = await runMutationFinding(
    {
      someId: {
        codeLocationLink: 'https://github.com/undefined/blob/undefined/source-file.js#L0-L5',
        line: 1,
        fileName: 'source-file.js',
        id: 'someId',
        startIndex: 10,
        endIndex: 17,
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
        codeLocationLink: 'https://github.com/undefined/blob/undefined/source-file.js#L0-L5',
        line: 2,
        fileName: 'source-file.js',
        id: '5b8d26595627c631b6860b6a2947a5d9',
        startIndex: 10,
        endIndex: 17,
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
  );

  t.deepEqual(actual, expected);
});

test.serial('should not run any mutations when there is no input', async (t) => {
  const actual = await runMutations(
    {
      mutations: {},
      config: {
        maxConcurrentOpenIssues: 3,
        maxIssuesPerWeek: 3,
        mutationsToTestInOneRun: 3,
      },
    },
    [],
  );

  t.deepEqual(actual, {
    mutations: {},
    config: {
      lastRun: '2022-01-01T00:00:00.000Z',
      maxConcurrentOpenIssues: 3,
      maxIssuesPerWeek: 3,
      mutationsToTestInOneRun: 3,
      mutationsTestedInLastRun: 0,
    },
  });
});
test.serial('should determine which mutations to run', (t) => {
  const MUTATION = {
    codeLocationLink: 'repo-url/@gvdp/mutator-bot/other-file.js#L0-L5',
    fileName: 'other-file.js',
    id: '3cfa7ef50c367dad04dfd3cd5e7b97ed',
    startIndex: 10,
    endIndex: 17,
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
  };
  const actual = determineMutationsToRun(
    {
      mutations: {
        '3cfa7ef50c367dad04dfd3cd5e7b97ed': MUTATION,
        bbb: {
          ...MUTATION,
          id: 'bbb',
          mutationTested: {
            tested: false,
            sourceFileHash: 'hash',
            date: new Date().toDateString(),
            testCommand: 'npm test',
          },
        },
        ccccc: {
          ...MUTATION,
          id: 'ccccc',
          mutationTested: {
            tested: false,
            sourceFileHash: 'hash',
            date: new Date().toDateString(),
            testCommand: 'npm test',
          },
        },
        aaa: {
          ...MUTATION,
          id: 'aaa',
          mutationTested: {
            tested: true,
            sourceFileHash: 'hash',
            date: new Date().toDateString(),
            testCommand: 'npm test',
          },
        },
      },
      config: {
        maxConcurrentOpenIssues: 3,
        maxIssuesPerWeek: 3,
        mutationsToTestInOneRun: 3,
      },
    },
    [
      {
        mutationId: 'aaa',
      },
      {
        mutationId: 'ddddd',
      },
    ],
  );

  t.deepEqual(
    actual.map((mutation) => mutation.id),
    [MUTATION.id, 'bbb', 'ccccc'],
  );
});

const md5 = (str: string) => crypto.createHash('md5').update(str).digest('hex');

// an edit after the mutated statement keeps the mutation id
const EDITED_SOURCE = 'const a = 1 === 2\n// edit';

// two source files that were both tested; `edits` changes the code on disk before find-mutations runs again
const findMutationsAfterChanges = async (edits: Record<string, string> = {}) => {
  const files: Record<string, string> = {
    'source-file.js': 'const a = 1 === 2',
    'source-file.test.js': 'test a',
    'other-file.js': 'const b = 1 === 3',
    'other-file.test.js': 'test b',
  };
  const getCode = (fileName: string) => files[fileName];
  const getTestCode = (fileName: string) => files[fileName.replace('.js', '.test.js')];
  const getRepoUrl = () => 'repo-url';
  const sourceFiles = ['source-file.js', 'other-file.js'];

  const { mutations: found } = await runMutationFinding({}, sourceFiles, getCode, getRepoUrl);
  const tested = Object.fromEntries(
    Object.entries(found).map(([id, mutation]) => [
      id,
      {
        ...mutation,
        mutationTested: {
          tested: true,
          sourceFileHash: md5(files[mutation.fileName]),
          testFileHash: md5(getTestCode(mutation.fileName)),
          date: '2022-01-01T00:00:00.000Z',
          testCommand: 'pnpm test',
        },
        mutationSurvived: true,
        issueCreated: `issue-${mutation.fileName}`,
      },
    ]),
  );

  Object.assign(files, edits);
  const state = await runMutationFinding(tested, sourceFiles, getCode, getRepoUrl, getTestCode);
  const byFile = (fileName: string) => Object.values(state.mutations).find((mut) => mut.fileName === fileName)!;
  return { state, source: byFile('source-file.js'), other: byFile('other-file.js') };
};

test.serial('marks mutations untested again when their source file changed, so they are run again', async (t) => {
  const { state, source, other } = await findMutationsAfterChanges({ 'source-file.js': EDITED_SOURCE });

  t.false(source.mutationTested?.tested);
  t.true(other.mutationTested?.tested);
  t.deepEqual(
    determineMutationsToRun(state, []).map((mutation) => mutation.id),
    [source.id],
  );
});

test.serial('marks mutations untested again when their co-located test file changed', async (t) => {
  const { source, other } = await findMutationsAfterChanges({ 'other-file.test.js': 'test b better' });

  t.true(source.mutationTested?.tested);
  t.false(other.mutationTested?.tested);
});

test.serial('keeps mutations tested when their source and test file are unchanged', async (t) => {
  const { state, source, other } = await findMutationsAfterChanges();

  t.true(source.mutationTested?.tested);
  t.true(other.mutationTested?.tested);
  t.deepEqual(determineMutationsToRun(state, []), []);
});

test.serial('keeps survived and issue fields of a mutation marked untested again', async (t) => {
  const { source } = await findMutationsAfterChanges({ 'source-file.js': EDITED_SOURCE });

  t.false(source.mutationTested?.tested);
  t.true(source.mutationSurvived);
  t.is(source.issueCreated, 'issue-source-file.js');
});

test.serial('only compares the source file for mutations tested before test file hashes were stored', async (t) => {
  const getCode = () => 'const a = 1 === 2';
  const { mutations: found } = await runMutationFinding({}, ['source-file.js'], getCode, () => 'repo-url');
  const [id] = Object.keys(found);
  const legacy = {
    [id]: {
      ...found[id],
      mutationTested: { tested: true, sourceFileHash: md5(getCode()), date: 'date', testCommand: 'pnpm test' },
    },
  };

  const getTestCode = () => 'test';
  const { mutations } = await runMutationFinding(legacy, ['source-file.js'], getCode, () => 'repo-url', getTestCode);

  t.true(mutations[id].mutationTested?.tested);
});
