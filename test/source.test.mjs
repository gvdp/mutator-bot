import test from 'ava';
import { isThree } from './source.js';

test('should return 3', (t) => {
  t.true(isThree(3));
});
