import { ScriptUtil } from '../util/execute.js';
import { DummyIssueClient } from './dummy-issue-client.js';
import { GithubIssueClient } from './github-issue-client.js';

export const getClient = (env: { CREATE_ISSUES: boolean }): BaseClient => {
  return env.CREATE_ISSUES
    ? new GithubIssueClient(new ScriptUtil())
    : new DummyIssueClient();
};
