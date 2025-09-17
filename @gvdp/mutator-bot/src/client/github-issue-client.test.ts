import sinon from 'sinon';
import { GithubIssueClient } from './github-issue-client.js';
import test, { ExecutionContext } from 'ava';
import { ScriptUtil } from '../util/execute.js';

test('should list github issues', async (t: ExecutionContext) => {
  const scriptUtilStub = sinon.createStubInstance(ScriptUtil, {
    executeScript: Promise.resolve(
      'abcdef\tOPEN\tMutation survived\tsomething\t2022-01-01T00:00:00.000Z\n',
    ),
  });

  const client = new GithubIssueClient(scriptUtilStub);

  t.deepEqual(await client.listOpenIssues(), [
    {
      id: 'abcdef',
      state: 'OPEN',
      title: 'Mutation survived',
      openedDate: new Date('2022-01-01T00:00:00.000Z'),
    },
  ]);
});

test('should get open dashboard issue', async (t: ExecutionContext) => {
  const scriptUtilStub = sinon.createStubInstance(ScriptUtil, {
    executeScript: sinon
      .stub<[string], Promise<string>>()
      .withArgs('gh issue list --state open')
      .resolves(
        'abcdef\tOPEN\tMutation testing dashboard\tsomething\t2022-01-01T00:00:00.000Z\n',
      ),
  });

  const client = new GithubIssueClient(scriptUtilStub);

  t.deepEqual(await client.getDashboardIssue(), {
    id: 'abcdef',
    state: 'OPEN',
    title: 'Mutation testing dashboard',
    openedDate: new Date('2022-01-01T00:00:00.000Z'),
  });
});

test('passes on script error', async (t: ExecutionContext) => {
  const scriptUtilStub = sinon.createStubInstance(ScriptUtil, {
    executeScript: Promise.reject(new Error('WRONG')),
  });
  const client = new GithubIssueClient(scriptUtilStub);
  await t.throwsAsync(async () => {
    await client.listOpenIssues();
  });
});

test('should not get dashboard issue if the status is closed', async (t: ExecutionContext) => {
  const scriptUtilStub = sinon.createStubInstance(ScriptUtil, {
    executeScript: sinon
      .stub<[string], Promise<string>>()
      .withArgs('gh issue list --state open')
      .resolves(
        'abcdef\tCLOSED\tMutation testing dashboard\tsomething\t2022-01-01T00:00:00.000Z\n',
      ),
  });

  const client = new GithubIssueClient(scriptUtilStub);

  t.deepEqual(await client.getDashboardIssue(), undefined);
});
