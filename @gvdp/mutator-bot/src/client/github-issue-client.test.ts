import sinon from 'sinon';
import { GithubIssueClient } from './github-issue-client.js';
import test, { ExecutionContext } from 'ava';
import { ScriptUtil } from '../util/execute.js';
import fs from 'node:fs';

test.afterEach(() => {
  sinon.restore();
});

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

test('should update dashboard issue if it already exists', async (t: ExecutionContext) => {
  const scriptUtilStub = sinon.createStubInstance(ScriptUtil, {
    executeScript: sinon
      .stub<[string], Promise<string>>()
      .withArgs('gh issue list --state open')
      .resolves(
        'abcdef\tOPEN\tMutation testing dashboard\tsomething\t2022-01-01T00:00:00.000Z\n',
      ),
  });

  const client = new GithubIssueClient(scriptUtilStub);

  await client.createOrUpdateDashboardIssue(`content`);

  t.true(
    scriptUtilStub.executeScript.calledWith(
      'gh issue edit abcdef --body-file .tmp-issue-body',
    ),
    `not called as expected: ${scriptUtilStub.executeScript
      .getCalls()
      .map((call) => JSON.stringify(call))
      .join('\n')}`,
  );
});

test('should create dashboard issue if the existing one is closed', async (t: ExecutionContext) => {
  const scriptUtilStub = sinon.createStubInstance(ScriptUtil, {
    executeScript: sinon
      .stub<[string], Promise<string>>()
      .withArgs('gh issue list --state open')
      .resolves(
        'abcdef\tCLOSED\tMutation testing dashboard\tsomething\t2022-01-01T00:00:00.000Z\n',
      ),
  });
  sinon.stub(fs, 'writeFileSync').callsFake(() => {});
  sinon.stub(fs, 'rmSync').callsFake(() => {});

  const client = new GithubIssueClient(scriptUtilStub);

  await client.createOrUpdateDashboardIssue(`content`);

  t.true(
    scriptUtilStub.executeScript.calledWith('gh issue create', [
      '--title',
      'Mutation testing dashboard',
      '--body-file',
      '.tmp-issue-body',
      '--assignee',
      'gvdp',
    ]),
    `not called as expected: ${scriptUtilStub.executeScript
      .getCalls()
      .map((call) => call.args)
      .join('\n')}`,
  );
});

// test.only('find dashboard issue', async (t: ExecutionContext) => {
//   const scriptUtilStub = sinon.createStubInstance(ScriptUtil, {
//     executeScript: sinon
//       .stub<[string], Promise<string>>()
//       .withArgs('gh issue list --state open')
//       .resolves(
//         `abcdef\tOPEN\tMutation d dashboard\tsomething\t2022-01-01T00:00:00.000Z
// abcdef\tCLOSED\tMutation testing dashboard\tsomething\t2022-01-01T00:00:00.000Z
// abcdef\tOPEN\tMutation testing dashboard\telse\t2022-01-01T00:00:00.000Z`,
//       ),
//   });
//   sinon.stub(fs, 'writeFileSync').callsFake(() => {});
//   sinon.stub(fs, 'rmSync').callsFake(() => {});

//   const client = new GithubIssueClient(scriptUtilStub);

//   const issue = await client.getDashboardIssue();

//   t.deepEqual(issue, {
//     id: 'abcdef',
//     openedDate: new Date('2022-01-01T00:00:00.000Z'),
//     state: 'OPEN',
//     title: 'Mutation testing dashboard',
//   });
// });

test('passes on script error', async (t: ExecutionContext) => {
  const scriptUtilStub = sinon.createStubInstance(ScriptUtil, {
    executeScript: Promise.reject(new Error('WRONG')),
  });
  const client = new GithubIssueClient(scriptUtilStub);
  await t.throwsAsync(async () => {
    await client.listOpenIssues();
  });
});
