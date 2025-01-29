/* eslint-disable ava/no-skip-test */
import sinon from 'sinon';
import * as env from '../../environment.js';
import { getClient } from './client.js';
import { DummyIssueClient } from './dummy-issue-client.js';
import { GithubIssueClient } from './github-issue-client.js';
import test from 'ava';

// todo: skipped until I find a good way to stub the env with esm
test.skip('should get dummyClient by default', (t) => {
  sinon.stub(env, 'env').value({ CREATE_ISSUES: false });
  t.true(getClient() instanceof DummyIssueClient);
});

// todo: skipped until I find a good way to stub the env with esm
test.skip('should get githubclient when create issues is true', (t) => {
  sinon.stub(env, 'env').value({ CREATE_ISSUES: true });
  t.true(getClient() instanceof GithubIssueClient);
});
