import { closeIssues, createIssuesForSurvivingMutations } from './issues.js';
import anyTest, { TestFn } from 'ava';
import sinon, { SinonSpy } from 'sinon';

const test = anyTest as TestFn<{ client: BaseClient; close: SinonSpy }>;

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

test.beforeEach((t) => {
  t.context.close = sinon.spy();
  const client = {
    close: t.context.close,
    listOpenIssues: sinon.stub().resolves([]),
    listAllIssues: sinon.stub().resolves([]),
    createIssue: sinon.stub().resolves(`issueKey`),
    updateIssue: sinon.spy(),
    createOrUpdateDashboardIssue: sinon.spy(),
    getDashboardCompletedTasks: sinon.spy(),
  };
  t.context.close.resetHistory();
  t.context.client = client;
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
    t.context.close.calledOnceWith('644'),
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    `actual calls: \n ${t.context.close.getCalls().join('\n')}`,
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
    t.context.close.calledOnceWith('issueKey'),
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    `actual calls: \n ${t.context.close.getCalls().join('\n')}`,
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

  t.true(t.context.close.notCalled);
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

  t.true(t.context.close.notCalled);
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
    (t.context.client.createIssue as SinonSpy).calledOnce,
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    `actual calls: \n ${(t.context.client.createIssue as SinonSpy).getCalls().join('\n')}`,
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

  t.context.client.listAllIssues = sinon.stub().resolves([
    {
      issueKey: 'issue1',
      openedDate: new Date(),
    },
    {
      issueKey: 'issue2',
      openedDate: new Date(),
    },
    {
      issueKey: 'issue3',
      openedDate: new Date(),
    },
  ]);

  const newMutations = await createIssuesForSurvivingMutations(mutations, t.context.client, CONFIG);

  t.true((t.context.client.createIssue as SinonSpy).notCalled);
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

  t.context.client.listAllIssues = sinon.stub().resolves([
    {
      issueKey: 'issue1',
      openedDate: new Date(),
    },
    {
      issueKey: 'issue2',
      openedDate: new Date(),
    },
    {
      issueKey: 'issue3',
      openedDate: new Date(),
    },
  ]);

  t.context.client.getDashboardCompletedTasks = sinon.stub().resolves([
    {
      mutationId: '9b0226a283dd6e97c241e65bdf76a866',
      taskId: 'someTaskId',
    },
  ]);
  const newMutations = await createIssuesForSurvivingMutations(mutations, t.context.client, CONFIG);

  t.true(
    (t.context.client.createIssue as SinonSpy).calledOnce,
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    `actual calls: \n ${(t.context.client.createIssue as SinonSpy).getCalls().join('\n')}`,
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
  const issues = ['issue1', 'issue2', 'issue3'].map((id) => ({ id, openedDate: new Date(), state: 'OPEN' }));
  t.context.client.listOpenIssues = sinon.stub().resolves(issues);
  t.context.client.listAllIssues = sinon.stub().resolves(issues);

  const withDefaults = await createIssuesForSurvivingMutations(structuredClone(mutations), t.context.client, CONFIG);

  t.true((t.context.client.createIssue as SinonSpy).notCalled);
  t.is(withDefaults['9b0226a283dd6e97c241e65bdf76a866'].issueCreated, undefined);

  const newMutations = await createIssuesForSurvivingMutations(mutations, t.context.client, {
    maxConcurrentOpenIssues: 10,
    maxIssuesPerWeek: 10,
  });

  t.true((t.context.client.createIssue as SinonSpy).calledOnce);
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

  t.context.client.listAllIssues = sinon.stub().resolves([
    {
      id: 'issue1',
      openedDate: new Date(),
      state: 'CLOSED',
    },
  ]);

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
