import { updateIssuesForMutations } from './issues.js';
import test from 'ava';
import sinon from 'sinon';
// import * as client from '../client/client.js';

const MUTATION: Mutation = {
  id: '9b0226a283dd6e97c241e65bdf76a866',
  type: 'binary_expression',
  text: 'val === 3',
  index: 36,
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

test('should delete issue if it exists but now the mutation does not survive anymore', async (t) => {
  const closeSpy = sinon.spy();
  const client = {
    close: closeSpy,
    listOpenIssues: sinon.stub().resolves([]),
    listAllIssues: sinon.stub().resolves([]),
    createIssue: sinon.spy(),
    updateIssue: sinon.spy(),
    createDashboardIssue: sinon.spy(),
    getDashboardIssue: sinon.spy(),
  };

  const newMutations = await updateIssuesForMutations(
    {
      '9b0226a283dd6e97c241e65bdf76a866': {
        ...MUTATION,
        mutationSurvived: false,
        issueCreated: `https://github.com/gvdp/what-to-do/issues/644\n`,
      },
    },
    client,
  );

  // expect(mockClose).toHaveBeenCalledWith('644');
  t.deepEqual(newMutations, {
    '9b0226a283dd6e97c241e65bdf76a866': MUTATION,
  });
});
