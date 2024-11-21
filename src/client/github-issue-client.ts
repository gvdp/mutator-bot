import { ScriptUtil } from './../util/execute.js';
import fs from 'node:fs';
import { getIssueBody } from '../issues/issue-body.js';
// import { executeScript } from '../util/execute';

const repoUrl = 'https://github.com/' + process.env.GITHUB_REPOSITORY;
const sha = process.env.GITHUB_SHA;

const DASHBOARD_TITLE = 'Mutation testing dashboard';

export class GithubIssueClient implements BaseClient {
  scriptUtil: ScriptUtil;

  constructor(scriptUtil: ScriptUtil) {
    this.scriptUtil = scriptUtil;
  }

  getDashboardIssue = async () => {
    const issues = await this.getIssues();

    return issues.find(
      (issue) =>
        issue.state === 'OPEN' && issue.title.includes(DASHBOARD_TITLE),
    );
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
      return [];
    }

    const issueStrings = issueList.split('\n');
    return issueStrings
      .slice(0, issueStrings.length - 1)
      .map(this.mapStringToIssue);
  };

  mapStringToIssue = (issue: string): Issue => ({
    id: issue.split('\t')[0],
    state: issue.split('\t')[1] as IssueState,
    title: issue.split('\t')[2],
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

  createDashboardIssue = async () => {
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(
      tmpfile,
      `
      # Mutation Dashboard
    
    `,
    );

    const createdIssue = await this.scriptUtil.executeScript(
      `gh issue create --title "${DASHBOARD_TITLE}" --body-file "${tmpfile}"`,
    );

    if (createdIssue === false) {
      throw new Error('creating dashboard issue failed');
    }

    return createdIssue;
  };

  // todo: this should only contain the create functionality, determining the body and the title etc. should be generic
  create = async (mutation: Mutation) => {
    console.log('creating issue for', mutation);
    const body = getIssueBody(mutation, { repoUrl, sha });
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, body);

    const createdIssue = await this.scriptUtil.executeScript(
      `gh issue create --title "Mutation survived in ${mutation.fileName} (${mutation.id})" --body-file "${tmpfile}" --assignee gvdp`,
    );
    fs.rmSync(tmpfile);

    return typeof createdIssue === 'string'
      ? createdIssue.replaceAll('\n', '')
      : '';
  };

  updateDashboardIssue = async (issueKey: string, dbContent: string) => {
    // const body = getIssueBody(mutation, { repoUrl, sha });
    // // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, dbContent);

    await this.scriptUtil.executeScript(
      `gh issue edit ${issueKey} --body-file ${tmpfile}`,
    );

    fs.rmSync(tmpfile);
  };

  update = async (mutation: Mutation, issueKey: string) => {
    const body = getIssueBody(mutation, { repoUrl, sha });
    // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, body);

    await this.scriptUtil.executeScript(
      `gh issue edit ${issueKey} --body-file ${tmpfile}`,
    );

    fs.rmSync(tmpfile);
  };
}
