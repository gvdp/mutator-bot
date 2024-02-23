import sinon from 'sinon';
import { GithubIssueClient } from './github-issue-client';
import test from 'ava';
import * as execute from '../../util/execute';

test('should list github issues', async (t) => {
  sinon
    .stub(execute, 'executeScript')
    .resolves(
      'abcdef\tOPEN\tMutation survived\tsomething\t2022-01-01T00:00:00.000Z\n',
    );

  const client = new GithubIssueClient();

  t.deepEqual(await client.listOpenIssues(), [
    {
      id: 'abcdef',
      state: 'OPEN',
      title: 'Mutation survived',
      openedDate: new Date('2022-01-01T00:00:00.000Z'),
    },
  ]);
});
