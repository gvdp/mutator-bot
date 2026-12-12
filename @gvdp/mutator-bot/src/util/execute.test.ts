import test from 'ava';
import { executeScript } from './execute.js';

test('executeScript returns the stdout of a succeeding script', async (t) => {
  t.is(await executeScript('node -p 42'), '42');
});

test('executeScript returns false for a failing script instead of throwing', async (t) => {
  t.false(await executeScript('node -e process.exit(1)'));
});
