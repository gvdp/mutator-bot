// Todo: this will become an interface , could be issues in Github, Gitlab, anything ...
import fs from 'node:fs';
import { getMutationState } from '../state/state.js';
import { executeScript } from '../util/execute.js';
import { getIssueBody } from './issue-body.js';

// Todo: replace env variables with envalid
const CREATE_ISSUES = process.env.CREATE_ISSUES === 'true';

export const list = async () => {
  if (CREATE_ISSUES) {
    const issueList = await executeScript('gh issue list --state open');
    // Todo: return objects here instead of just strings
    return issueList
      .split('\n')
      .filter((issue) => issue.includes('Mutation survived'));
  } else {
    const mutations = getMutationState();

    return Object.values(mutations)
      .filter(({ issueCreated }) => Boolean(issueCreated))
      .map(({ issueCreated }) => issueCreated);
  }
};

export const close = async (issueKey) => {
  if (CREATE_ISSUES) {
    await executeScript(`gh issue close ${issueKey}`);
  }
};

export const create = async (mutation) => {
  console.log('creating issue for', mutation);
  const body = getIssueBody(mutation);
  const tmpfile = '.tmp-issue-body';
  fs.writeFileSync(tmpfile, body);

  const createdIsse = CREATE_ISSUES
    ? await executeScript(
        `gh issue create --title "Mutation survived in ${mutation.fileName} (${mutation.id})" --body-file "${tmpfile}" --assignee gvdp`,
      )
    : `Dummy issue ${mutation.id}`;
  fs.rmSync(tmpfile);

  return createdIsse.replaceAll('\n', '');
};

export const update = async (mutation, issueKey) => {
  if (CREATE_ISSUES) {
    const body = getIssueBody(mutation);
    // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work

    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, body);

    await executeScript(`gh issue edit ${issueKey} --body-file ${tmpfile}`);

    fs.rmSync(tmpfile);
  }
};
