import { env } from '../environment';
import { ScriptUtil } from '../util/execute';
import { DummyIssueClient } from './dummy-issue-client';
import { GithubIssueClient } from './github-issue-client';

export const getClient: () => BaseClient = () =>
  env.CREATE_ISSUES
    ? new GithubIssueClient(new ScriptUtil())
    : new DummyIssueClient();
