import fs from 'node:fs';
import path from 'node:path';
import test from 'ava';
import { getMutationState, saveMutationState } from './state.js';

test('returns empty mutation state for unexisting file', (t) => {
  process.env.MUTATION_FILE = 'test.json';

  const state = getMutationState();

  t.deepEqual(state, {});
});

test('returns saved mutation state for existing file', (t) => {
  process.env.MUTATION_FILE = 'state-test.json';

  const state = getMutationState();

  t.deepEqual(state, {
    test: true,
  });
});

test('loads back the same mutation state it saved', (t) => {
  process.env.MUTATION_FILE = 'state-roundtrip-test.json';
  const mutationFilePath = path.resolve(process.cwd(), 'state-roundtrip-test.json');
  const mutationState: MutationState = {
    mutations: {
      abc: {
        fileName: 'src/example.ts',
        type: 'boolean',
        text: 'true',
        id: 'abc',
        startIndex: 10,
        endIndex: 14,
        line: 2,
        codeLocationLink: 'https://example.com/src/example.ts#L2',
      },
    },
    config: {
      maxConcurrentOpenIssues: 3,
      maxIssuesPerWeek: 2,
      mutationsToTestInOneRun: 5,
    },
  };

  try {
    saveMutationState(mutationState);
    const loadedState = getMutationState();

    t.deepEqual(loadedState, mutationState);
  } finally {
    fs.rmSync(mutationFilePath, { force: true });
  }
});
