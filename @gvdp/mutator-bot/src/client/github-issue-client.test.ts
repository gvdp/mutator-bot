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
    executeScript: Promise.resolve('abcdef\tOPEN\tMutation survived\tsomething\t2022-01-01T00:00:00.000Z'),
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
      .resolves('abcdef\tOPEN\tMutation testing dashboard\tsomething\t2022-01-01T00:00:00.000Z'),
  });

  const client = new GithubIssueClient(scriptUtilStub);

  await client.createOrUpdateDashboardIssue(`content`);

  t.true(
    scriptUtilStub.executeScript.calledWith('gh issue edit abcdef --body-file .tmp-issue-body'),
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
      .resolves('abcdef\tCLOSED\tMutation testing dashboard\tsomething\t2022-01-01T00:00:00.000Z'),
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

test('fetches completed tasks from dashboard issue with correct ids', async (t: ExecutionContext) => {
  const dashboardContent = ` 
    #### Rate limited (max issues per week reached)
    
    - [x] **binary_expression** test/source.js (L10) : val === 3 <!-- mutation-id: 9b0226a283dd6e97c241e65bdf76a866 -->
    
    ### Not tested Mutations: 1
    
    Last test - undefined // tested: undefined/0
    
    - [ ] **binary_expression** test/source.js (L10) : val === 3 <!-- mutation-id: 9b0226a283dd6e97c241e65bdf76a866 -->
    
    ### Killed Mutations: 1
    
    
    <details><summary>test/source.js (1)</summary>
    
    - **binary_expression** test/source.js (2023-10-01T00:00:00Z) : val === 3
    
    
    </details>
    
            
      `;

  const executeScriptStub = sinon.stub<[string], Promise<string>>();
  executeScriptStub
    .withArgs('gh issue list --state open')
    .resolves('abcdef\tOPEN\tMutation testing dashboard\tsomething\t2022-01-01T00:00:00.000Z');
  executeScriptStub.withArgs('gh issue view abcdef --json body').resolves(dashboardContent);

  const scriptUtilStub = sinon.createStubInstance(ScriptUtil, {
    executeScript: executeScriptStub,
  });
  const client = new GithubIssueClient(scriptUtilStub);

  const tasks = await client.getDashboardCompletedTasks();

  t.deepEqual(tasks, [
    {
      line: '    - [x] **binary_expression** test/source.js (L10) : val === 3 <!-- mutation-id: 9b0226a283dd6e97c241e65bdf76a866 -->',
      mutationId: '9b0226a283dd6e97c241e65bdf76a866',
    },
  ]);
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
