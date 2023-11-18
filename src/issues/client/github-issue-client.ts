import fs from 'node:fs';
import { executeScript } from '../../util/execute.js';
import { getIssueBody } from '../issue-body';

const repoUrl = 'https://github.com/' + process.env.GITHUB_REPOSITORY;
const sha = process.env.GITHUB_SHA;

export class GithubIssueClient implements BaseClient {
  listOpenIssues = async () => {
    const issueList = await executeScript('gh issue list --state open');

    if (typeof issueList !== 'string') {
      return [];
    }

    const issueStrings = issueList.split('\n');
    return issueStrings
      .slice(0, issueStrings.length - 1)
      .map(this.mapStringToIssue)
      .filter((issue) => issue.title.includes('Mutation survived'));
  };

  mapStringToIssue = (issue: string): Issue => ({
    id: issue.split('\t')[0],
    state: issue.split('\t')[1] as IssueState,
    title: issue.split('\t')[2],
    openedDate: new Date(issue.split('\t')[4]),
  });

  listAllIssues = async () => {
    const issueList = await executeScript('gh issue list --state all');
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
    await executeScript(`gh issue close ${issueKey}`);
  };

  create = async (mutation: Mutation) => {
    console.log('creating issue for', mutation);
    const body = getIssueBody(mutation, { repoUrl, sha });
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, body);

    const createdIssue = await executeScript(
      `gh issue create --title "Mutation survived in ${mutation.fileName} (${mutation.id})" --body-file "${tmpfile}" --assignee gvdp`,
    );
    fs.rmSync(tmpfile);

    return typeof createdIssue === 'string'
      ? createdIssue.replaceAll('\n', '')
      : '';
  };

  update = async (mutation: Mutation, issueKey: string) => {
    const body = getIssueBody(mutation, { repoUrl, sha });
    // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, body);

    await executeScript(`gh issue edit ${issueKey} --body-file ${tmpfile}`);

    fs.rmSync(tmpfile);
  };
}
