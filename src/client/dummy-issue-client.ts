import { getIssueBody } from '../issues/issue-body.js';
import { sub } from 'date-fns';

export class DummyIssueClient implements BaseClient {
  createDashboardIssue = () => {
    return Promise.resolve('10');
  };

  updateDashboardIssue = (issueKey: string, dbContent: string) => {
    console.log('updating', issueKey, dbContent);
    return Promise.resolve();
  };

  getDashboardIssue = () => {
    return Promise.resolve({
      title: 'Dummy issue 1',
      state: 'OPEN' as IssueState,
      id: '1',
      openedDate: new Date(),
    });
  };

  listOpenIssues = async () => {
    return [
      {
        title: 'Dummy issue 1',
        state: 'OPEN' as IssueState,
        id: '1',
        openedDate: new Date(),
      },
    ];
  };

  listAllIssues = async () => {
    return [
      {
        title: 'Dummy issue 1',
        state: 'CLOSED' as IssueState,
        id: '1',
        openedDate: sub(new Date(), { days: 10 }),
      },
      {
        title: 'Dummy issue 2',
        state: 'CLOSED' as IssueState,
        id: '2',
        openedDate: new Date(),
      },
      {
        title: 'Dummy issue 3',
        state: 'CLOSED' as IssueState,
        id: '3',
        openedDate: new Date(),
      },
    ];
  };

  close = async (issueKey: string) => {
    console.log('closing dummy issue', issueKey);
  };

  create = async (mutation: Mutation) => {
    console.log('creating issue for', mutation.id);

    const createdIssue = `Dummy issue ${mutation.id}`;

    return createdIssue.replaceAll('\n', '');
  };

  update = async (mutation: Mutation, issueKey: string) => {
    console.log(
      'updating dummy issue',
      issueKey,
      'with',
      getIssueBody(mutation, {}),
    );
  };
}
