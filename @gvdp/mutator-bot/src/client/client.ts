import { env } from '../../environment.js';
import { ScriptUtil } from '../util/execute.js';
import { DummyIssueClient } from './dummy-issue-client.js';
import { GithubIssueClient } from './github-issue-client.js';

export const getClient: () => BaseClient = () =>
  env.CREATE_ISSUES
    ? new GithubIssueClient(new ScriptUtil())
    : new DummyIssueClient();
