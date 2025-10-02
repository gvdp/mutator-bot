import { ScriptUtil } from '../util/execute.js';
import fs from 'node:fs';
import { logger } from '../util/logger.js';
const log = logger('github-issue-client');

const DASHBOARD_TITLE = 'Mutation testing dashboard';

export class GithubIssueClient implements BaseClient {
  scriptUtil: ScriptUtil;

  constructor(scriptUtil: ScriptUtil) {
    this.scriptUtil = scriptUtil;
  }

  getDashboardIssue = async () => {
    const issues = await this.getIssues();

    log.info({ issues, DASHBOARD_TITLE }, 'finding dashboard issue');

    const foundIssue = issues.find((issue) => {
      log.debug(
        {
          title: issue.title,
          state: issue.state,
          matchesDashboard:
            issue.state === 'OPEN' && issue.title.includes(DASHBOARD_TITLE),
          stateOpen: issue.state === 'OPEN',
          includesDashboard: issue.title.includes(DASHBOARD_TITLE),
          DASHBOARD_TITLE,
        },
        'checking if issue is dashboard issue',
      );
      return issue.state === 'OPEN' && issue.title.includes(DASHBOARD_TITLE);
    });
    log.info({ foundIssue }, 'found');
    return foundIssue;
  };

  listOpenIssues = async () => {
    return (await this.getIssues()).filter((issue) =>
      issue.title.includes('Mutation survived'),
    );
  };

  private getIssues = async () => {
    const issueList = await this.scriptUtil.executeScript(
      'gh issue list --state open',
    );

    const issueStrings = issueList.split('\n');
    log.info({ issueStrings }, 'issueStrings');
    return issueStrings
      .slice(0, issueStrings.length - 1)
      .map(this.mapStringToIssue);
  };

  mapStringToIssue = (issue: string): Issue => ({
    id: issue.split('\t')[0],
    state: issue.split('\t')[1] as IssueState,
    title: issue.split('\t')[2].replaceAll('\t', ''),
    openedDate: new Date(issue.split('\t')[4]),
  });

  listAllIssues = async () => {
    const issueList = await this.scriptUtil.executeScript(
      'gh issue list --state all',
    );

    const issueStrings = issueList.split('\n');
    return issueStrings
      .slice(0, issueStrings.length - 1)
      .map(this.mapStringToIssue)
      .filter((issue) => issue.title.includes('Mutation survived'));
  };

  close = async (issueKey: string) => {
    // todo: add comment to explain why the issue was closed
    await this.scriptUtil.executeScript(`gh issue close ${issueKey}`);
  };

  createDashboardIssue = async (content: string) => {
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, content);

    try {
      return this.scriptUtil.executeScript(`gh issue create`, [
        '--title',
        DASHBOARD_TITLE,
        '--body-file',
        tmpfile,
      ]);
    } catch (e) {
      throw new Error(
        `creating dashboard issue failed: ${(e as Error).message}`,
      );
    }
  };

  createIssue = async (title: string, body: string) => {
    // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, body);

    const createdIssue = await this.scriptUtil.executeScript(
      `gh issue create`,
      ['--title', title, '--body-file', tmpfile, '--assignee', 'gvdp'],
    );
    fs.rmSync(tmpfile);

    return createdIssue.replaceAll('\n', '');
  };

  updateIssue = async (body: string, issueKey: string) => {
    // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, body);

    await this.scriptUtil.executeScript(
      `gh issue edit ${issueKey} --body-file ${tmpfile}`,
    );

    fs.rmSync(tmpfile);
  };
}
