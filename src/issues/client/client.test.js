import { env } from '../../environment';
import { getClient } from './client';
import { DummyIssueClient } from './dummy-issue-client';
import { GithubIssueClient } from './github-issue-client';

/* global it, expect, jest, describe */

jest.mock('../../environment');

describe('client', () => {
  it('should get dummyClient by default', () => {
    env.CREATE_ISSUES = false;
    expect(getClient()).toBeInstanceOf(DummyIssueClient);
  });

  it('should get githubclient when create issues is true', () => {
    env.CREATE_ISSUES = true;
    expect(getClient()).toBeInstanceOf(GithubIssueClient);
  });
});
