import sinon from 'sinon';
import * as env from '../../environment';
import { getClient } from './client.js';
import { DummyIssueClient } from './dummy-issue-client';
import { GithubIssueClient } from './github-issue-client';
import test from 'ava';

test('should get dummyClient by default', (t) => {
  sinon.stub(env, 'env').value({ CREATE_ISSUES: false });
  t.true(getClient() instanceof DummyIssueClient);
});

test('should get githubclient when create issues is true', (t) => {
  sinon.stub(env, 'env').value({ CREATE_ISSUES: true });
  t.true(getClient() instanceof GithubIssueClient);
});
