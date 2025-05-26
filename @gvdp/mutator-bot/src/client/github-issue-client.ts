import { ScriptUtil } from '../util/execute.js';
import fs from 'node:fs';

const DASHBOARD_TITLE = 'Mutation testing dashboard';

export class GithubIssueClient implements BaseClient {
  scriptUtil: ScriptUtil;

  constructor(scriptUtil: ScriptUtil) {
    this.scriptUtil = scriptUtil;
  }

  getDashboardIssue = async () => {
    const issues = await this.getIssues();

    console.log('finding dashboard issue', issues, DASHBOARD_TITLE);

    const foundIssue = issues.find((issue) => {
      console.log('issue.state', issue.state, issue.state === 'OPEN');
      console.log(
        'issue.title',
        issue.title,
        issue.title.includes(DASHBOARD_TITLE),
      );
      return issue.state === 'OPEN' && issue.title.includes(DASHBOARD_TITLE);
    });
    console.log('foundIssue', foundIssue);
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

    if (typeof issueList !== 'string') {
      console.log('typeof issueList', typeof issueList);
      return [];
    }

    const issueStrings = issueList.split('\n');
    console.log('issueStrings', issueStrings);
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
    if (typeof issueList !== 'string') {
      return [];
    }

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

    const createdIssue = await this.scriptUtil.executeScript(
      `gh issue create`,
      ['--title', DASHBOARD_TITLE, '--body-file', tmpfile],
    );

    if (createdIssue === false) {
      throw new Error('creating dashboard issue failed');
    }

    return createdIssue;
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

    return typeof createdIssue === 'string'
      ? createdIssue.replaceAll('\n', '')
      : '';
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
