import { env } from '../environment';
import { DummyIssueClient } from './dummy-issue-client';
import { GithubIssueClient } from './github-issue-client';

export const getClient: () => BaseClient = () =>
  env.CREATE_ISSUES ? new GithubIssueClient() : new DummyIssueClient();
