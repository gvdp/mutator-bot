import { sub } from 'date-fns';
import { logger } from '../util/logger.js';
const log = logger('dumym-issue-client');
export class DummyIssueClient implements BaseClient {
  getDashboardCompletedTasks(): Promise<
    { line: string; mutationId: string }[]
  > {
    return Promise.resolve([]);
  }

  createOrUpdateDashboardIssue(): Promise<void> {
    return Promise.resolve();
  }

  createDashboardIssue = (content: string) => {
    return Promise.resolve(content);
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
    log.info({ issueKey }, 'closing dummy issue');
  };

  createIssue = async (title: string, body: string) => {
    log.info({ title, body }, 'creating issue');

    return title;
  };

  updateIssue = async (body: string, issueKey: string) => {
    log.info({ issueKey, body }, 'updating dummy issue');
  };
}
