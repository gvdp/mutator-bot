import test from 'ava';
import { now } from './date.js';

const originalTestDate = process.env.TEST_DATE;
const originalDateNow = Date.now;

test.afterEach.always(() => {
  if (originalTestDate === undefined) {
    delete process.env.TEST_DATE;
  } else {
    process.env.TEST_DATE = originalTestDate;
  }
  Date.now = originalDateNow;
});

test.serial('now returns TEST_DATE when it is set', (t) => {
  process.env.TEST_DATE = '2022-01-01T00:00:00.000Z';
  t.is(now(), '2022-01-01T00:00:00.000Z');
});

test.serial('now returns a fresh ISO timestamp on every call when TEST_DATE is not set', (t) => {
  delete process.env.TEST_DATE;
  let time = Date.parse('2024-05-06T07:08:09.000Z');
  Date.now = () => time;
  t.is(now(), '2024-05-06T07:08:09.000Z');
  time += 1000;
  t.is(now(), '2024-05-06T07:08:10.000Z');
});
