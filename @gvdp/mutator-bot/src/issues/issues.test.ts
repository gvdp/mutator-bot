import { closeIssues, createIssuesForSurvivingMutations } from './issues.js';
import anyTest, { TestFn } from 'ava';
import sinon, { SinonStubbedInstance } from 'sinon';

const test = anyTest as TestFn<{ client: SinonStubbedInstance<BaseClient> }>;

const MUTATION: Mutation = {
  id: '9b0226a283dd6e97c241e65bdf76a866',
  type: 'binary_expression',
  text: 'val === 3',
  startIndex: 10,
  endIndex: 17,
  line: 1,
  fileName: 'test/source.js',
  mutationTested: {
    tested: true,
    sourceFileHash: 'sha',
    date: '2023-10-01T00:00:00Z',
    testCommand: 'npm test',
  },
  mutatedStatement: 'const isThree = (val) => {\n  return val !== 3;\n};',
  mutationSurvived: false,
  codeLocationLink: 'test',
};

const CONFIG = { maxConcurrentOpenIssues: 3, maxIssuesPerWeek: 3 };

// BaseClient is an interface, and DummyIssueClient declares most of its methods as arrow-function
// properties, which sinon.createStubInstance does not stub. So every BaseClient member is stubbed here.
const stubClient = (): SinonStubbedInstance<BaseClient> => ({
  close: sinon.stub<[string], Promise<void>>().resolves(),
  listOpenIssues: sinon.stub<[], Promise<Issue[]>>().resolves([]),
  listAllIssues: sinon.stub<[], Promise<Issue[]>>().resolves([]),
  createIssue: sinon.stub<[string, string], Promise<string>>().resolves('issueKey'),
  updateIssue: sinon.stub<[string, string], Promise<void>>().resolves(),
  createOrUpdateDashboardIssue: sinon.stub<[string], Promise<void>>().resolves(),
  getDashboardCompletedTasks: sinon.stub<[], Promise<{ line: string; mutationId: string }[]>>().resolves([]),
});

const issue = (id: string, state: IssueState, openedDate = new Date()): Issue => ({
  id,
  state,
  title: `Mutation survived in test/source.js (${id})`,
  openedDate,
});

test.beforeEach((t) => {
  t.context.client = stubClient();
});

test('should delete issue if it exists but now the mutation does not survive anymore', async (t) => {
  const newMutations = await closeIssues(
    {
      '9b0226a283dd6e97c241e65bdf76a866': {
        ...MUTATION,
        mutationSurvived: false,
        issueCreated: `644`,
      },
    },
    t.context.client,
  );

  t.true(
    t.context.client.close.calledOnceWith('644'),
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    `actual calls: \n ${t.context.client.close.getCalls().join('\n')}`,
  );

  t.deepEqual(newMutations, {
    '9b0226a283dd6e97c241e65bdf76a866': MUTATION,
  });
});

test('should close issues', async (t) => {
  const mutations = {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      issueCreated: 'issueKey',
      mutationSurvived: false,
    },
  };

  const newMutations = await closeIssues(mutations, t.context.client);

  t.true(
    t.context.client.close.calledOnceWith('issueKey'),
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    `actual calls: \n ${t.context.client.close.getCalls().join('\n')}`,
  );
  t.deepEqual(newMutations, {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      mutationSurvived: false,
    },
  });
});

test('should not close issue when mutation still survives', async (t) => {
  const mutations = {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      issueCreated: 'issueKey',
      mutationSurvived: true,
    },
  };

  const newMutations = await closeIssues(mutations, t.context.client);

  t.true(t.context.client.close.notCalled);
  t.deepEqual(newMutations, mutations);
});

test('should not close anything for killed mutation without issue', async (t) => {
  const mutations = {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      mutationSurvived: false,
    },
  };

  const newMutations = await closeIssues(mutations, t.context.client);

  t.true(t.context.client.close.notCalled);
  t.deepEqual(newMutations, mutations);
});

test('should create issues if mutation survived and no issue exists yet', async (t) => {
  const mutations = {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      mutationSurvived: true,
    },
  };

  const newMutations = await createIssuesForSurvivingMutations(mutations, t.context.client, CONFIG);

  t.true(
    t.context.client.createIssue.calledOnce,
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    `actual calls: \n ${t.context.client.createIssue.getCalls().join('\n')}`,
  );
  t.deepEqual(newMutations, {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      mutationSurvived: true,
      issueCreated: 'issueKey',
    },
  });
});

test('should not create issues if mutation survived but config of max issues per week reached', async (t) => {
  const mutations = {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      mutationSurvived: true,
    },
  };

  const issuesThisWeek: Issue[] = [issue('issue1', 'CLOSED'), issue('issue2', 'CLOSED'), issue('issue3', 'CLOSED')];
  t.context.client.listAllIssues.resolves(issuesThisWeek);

  const newMutations = await createIssuesForSurvivingMutations(mutations, t.context.client, CONFIG);

  t.true(t.context.client.createIssue.notCalled);
  t.deepEqual(newMutations, {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      mutationSurvived: true,
      maxIssuesPerWeekReached: true,
    },
  });
});

test('should create issue if mutation survived and issue is marked to override config of max issues per week reached', async (t) => {
  const mutations = {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      mutationSurvived: true,
    },
  };

  const issuesThisWeek: Issue[] = [issue('issue1', 'CLOSED'), issue('issue2', 'CLOSED'), issue('issue3', 'CLOSED')];
  t.context.client.listAllIssues.resolves(issuesThisWeek);

  const completedTasks: { line: string; mutationId: string }[] = [
    {
      line: '- [x] <!-- mutation-id: 9b0226a283dd6e97c241e65bdf76a866 --> test/source.js',
      mutationId: '9b0226a283dd6e97c241e65bdf76a866',
    },
  ];
  t.context.client.getDashboardCompletedTasks.resolves(completedTasks);

  const newMutations = await createIssuesForSurvivingMutations(mutations, t.context.client, CONFIG);

  t.true(
    t.context.client.createIssue.calledOnce,
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    `actual calls: \n ${t.context.client.createIssue.getCalls().join('\n')}`,
  );
  t.deepEqual(newMutations, {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      mutationSurvived: true,
      issueCreated: 'issueKey',
    },
  });
});

test('should create issues beyond the default limits when the passed-in config allows more', async (t) => {
  const mutations = {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      mutationSurvived: true,
    },
  };
  const issues: Issue[] = ['issue1', 'issue2', 'issue3'].map((id) => issue(id, 'OPEN'));
  t.context.client.listOpenIssues.resolves(issues);
  t.context.client.listAllIssues.resolves(issues);

  const withDefaults = await createIssuesForSurvivingMutations(structuredClone(mutations), t.context.client, CONFIG);

  t.true(t.context.client.createIssue.notCalled);
  t.is(withDefaults['9b0226a283dd6e97c241e65bdf76a866'].issueCreated, undefined);

  const newMutations = await createIssuesForSurvivingMutations(mutations, t.context.client, {
    maxConcurrentOpenIssues: 10,
    maxIssuesPerWeek: 10,
  });

  t.true(t.context.client.createIssue.calledOnce);
  t.deepEqual(newMutations, {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      mutationSurvived: true,
      issueCreated: 'issueKey',
    },
  });
});

test('should mark mutation as closed when associated issue has been closed', async (t) => {
  const mutations = {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      issueCreated: 'issue1',
      mutationSurvived: true,
    },
  };

  const allIssues: Issue[] = [issue('issue1', 'CLOSED')];
  t.context.client.listAllIssues.resolves(allIssues);

  const newMutations = await createIssuesForSurvivingMutations(mutations, t.context.client, CONFIG);

  t.deepEqual(newMutations, {
    '9b0226a283dd6e97c241e65bdf76a866': {
      ...MUTATION,
      issueClosed: true,
      mutationSurvived: true,
      issueCreated: 'issue1',
    },
  });
});
