import test from 'ava';
import { getClient } from './client.js';
import { DummyIssueClient } from './dummy-issue-client.js';
import { GithubIssueClient } from './github-issue-client.js';

test('should get dummyClient by default', (t) => {
  t.true(getClient({ CREATE_ISSUES: false }) instanceof DummyIssueClient);
});

test('should get githubclient when create issues is true', (t) => {
  t.true(getClient({ CREATE_ISSUES: true }) instanceof GithubIssueClient);
});
