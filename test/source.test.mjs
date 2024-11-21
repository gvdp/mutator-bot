import test from 'ava';
import source from './source.js';

test('should return 3', (t) => {
  t.true(source.isThree(3));
});
