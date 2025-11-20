import fs from 'node:fs';
import { ScriptUtil } from '../util/execute.js';
import { logger } from '../util/logger.js';
const log = logger('github-issue-client');

const DASHBOARD_TITLE = 'Mutation testing dashboard';

export class GithubIssueClient implements BaseClient {
  scriptUtil: ScriptUtil;

  constructor(scriptUtil: ScriptUtil) {
    this.scriptUtil = scriptUtil;
  }

  async getDashboardCompletedTasks() {
    const dbIssue = await this.getDashboardIssue();
    log.debug({ dbIssue }, 'fetched dashboard issue for completed tasks');
    if (!dbIssue) {
      return [];
    }

    const issueBody = await this.scriptUtil.executeScript(`gh issue view ${dbIssue.id} --json body`);
    const lines = issueBody.split(/\r?\n|\r/);

    log.debug({ lines }, 'issue body lines');

    const completedTaskLines = lines.filter((line) => line.match(/- \[x\] .*/));
    if (!completedTaskLines) {
      return [];
    }

    log.info({ completedTaskLines }, 'completed tasks lines');

    return completedTaskLines.map((line) => ({
      line,
      mutationId: line.match(/<!-- mutation-id: (.*) -->/)?.[1] || '',
    }));
  }

  async createOrUpdateDashboardIssue(dashboardContent: string) {
    log.debug({ dashboardContent }, 'generated content');

    const dbIssue = await this.getDashboardIssue();

    log.debug({ dbIssue }, 'fetched dashboard issue');

    if (!dbIssue) {
      log.info('no dashboard issue found, creating new one');
      const newdbIssue = await this.createDashboardIssue(dashboardContent);
      await this.updateIssue(dashboardContent, newdbIssue);
      return;
    }
    log.info('dashboard issue found, updating existing');

    await this.updateIssue(dashboardContent, dbIssue.id);
  }

  private getDashboardIssue = async () => {
    const issues = await this.getOpenIssues();

    log.info(
      {
        issues: issues.map((issue) => ({
          ...issue,
          stateLength: issue.state.length,
          stateChars: [...issue.state].map((c) => c.charCodeAt(0)),
          stateZeroWidthChars: /[\u200B-\u200D\uFEFF]/.test(issue.state),
          isOpen: issue.state === 'OPEN',
        })),
        DASHBOARD_TITLE,
      },
      'finding dashboard issue',
    );

    const dashboardTitle = String(DASHBOARD_TITLE);

    const foundIssue = issues.find((issue) => {
      const stateOpen = issue.state === 'OPEN';
      const includesDashboard = issue.title === dashboardTitle;
      log.debug(
        {
          title: issue.title,
          state: issue.state,
          stateLength: issue.state.length,
          stateChars: [...issue.state].map((c) => c.charCodeAt(0)),
          stateZeroWidthChars: /[\u200B-\u200D\uFEFF]/.test(issue.state),
          stateType: typeof issue.state,
          nonStrictEquality: issue.state == 'OPEN',
          open: 'OPEN',
          openLength: 'OPEN'.length,
          openChars: [...'OPEN'].map((c) => c.charCodeAt(0)),
          openZeroWidthChars: /[\u200B-\u200D\uFEFF]/.test('OPEN'),
          both: stateOpen && includesDashboard,
          dashboardTitleCopy: dashboardTitle,
          areTheyTheSame: DASHBOARD_TITLE === dashboardTitle,
          // Check if DASHBOARD_TITLE is being corrupted
          dashboardTitleType: typeof DASHBOARD_TITLE,
          DASHBOARD_TITLE,
          stateOpen,
          includesDashboard,
          stateIsStringObject: (issue.state as unknown) instanceof String,
          stateConstructor: issue.state.constructor.name,
          strictEqualityDirect: issue.state === 'OPEN',
          castStringEqual: String(issue.state) === 'OPEN',
          interpolatedStringEqual: `${issue.state}` === 'OPEN',
        },
        'checking if issue is dashboard issue',
      );
      return stateOpen && includesDashboard;
    });
    log.info({ foundIssue }, 'found');
    return foundIssue;
  };

  private getOpenIssues = async () => {
    const issueList = await this.scriptUtil.executeScript('gh issue list --state open');

    const issueStrings = issueList
      .replace(/\r\n/g, '\n') // Normalize Windows line endings
      .replace(/\r/g, '\n') // Normalize old Mac line endings (rare)
      .split('\n');
    log.debug(
      {
        issueStrings,
        lgth: issueStrings.length,
        sliced: issueStrings.slice(0, issueStrings.length - 1),
      },
      'issueStrings',
    );
    return (
      issueStrings
        // .slice(0, issueStrings.length - 1)
        .map(this.mapStringToIssue)
    );
  };

  mapStringToIssue = (issue: string): Issue => ({
    id: issue.split('\t')[0],
    state: issue.split('\t')[1].trim() as IssueState,
    title: issue.split('\t')[2].replaceAll('\t', '').trim(),
    openedDate: new Date(issue.split('\t')[4]),
  });

  listOpenIssues = async () => {
    return (await this.getOpenIssues()).filter((issue) => issue.title.includes('Mutation survived'));
  };

  listAllIssues = async () => {
    const issueList = await this.scriptUtil.executeScript('gh issue list --state all');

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

  private createDashboardIssue = async (content: string) => {
    return this.createIssue(DASHBOARD_TITLE, content);
  };

  createIssue = async (title: string, body: string) => {
    // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, body);

    const createdIssue = await this.scriptUtil.executeScript(`gh issue create`, [
      '--title',
      title,
      '--body-file',
      tmpfile,
      '--assignee',
      'gvdp',
    ]);
    fs.rmSync(tmpfile);

    return createdIssue.replaceAll('\n', '');
  };

  updateIssue = async (body: string, issueKey: string) => {
    // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, body);

    await this.scriptUtil.executeScript(`gh issue edit ${issueKey} --body-file ${tmpfile}`);

    fs.rmSync(tmpfile);
  };
}
