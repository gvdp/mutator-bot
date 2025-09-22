import test from 'ava';
import { getMutationState } from './state.js';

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
