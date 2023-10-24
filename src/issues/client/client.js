import { DummyIssueClient } from './dummy-issue-client';
import { GithubIssueClient } from './github-issue-client';

const CREATE_ISSUES = process.env.CREATE_ISSUES === 'true';

export const client = CREATE_ISSUES
  ? new GithubIssueClient()
  : new DummyIssueClient();
