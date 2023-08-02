// Todo: fix these imports so the .js is not needed
import fs from 'node:fs';
import { executeScript } from '../util/execute.js';
import { getIssueBody } from './issue-body.js';

// Todo: replace env variables with envalid
const CREATE_ISSUES = process.env.CREATE_ISSUES === 'true';

export const closeObsoleteIssues = async (mutations) => {
  // Todo: or list all the issues, but reopen them if the mutation is still present / present again
  const existingIssues = await executeScript('gh issue list --state open');
  console.log('existingIssues', existingIssues.split('\n'));
  /* eslint-disable no-await-in-loop */

  for (const issue of existingIssues.split('\n')) {
    const mutationWithIssueKeyExists = Object.keys(mutations).some(
      (mutationKey) => issue.includes(mutationKey),
    );
    console.log(issue, mutationWithIssueKeyExists);

    if (!issue) {
      continue;
    }

    if (mutationWithIssueKeyExists) {
      const mutationKey = Object.keys(mutations).find((mutationKey) =>
        issue.includes(mutationKey),
      );

      const issueKey = issue.split('\t')[0];

      console.log(
        `issue ${issueKey} exists for mutation`,
        mutations[mutationKey],
      );
      const body = getIssueBody(mutations[mutationKey]);
      console.log('updating issue with latest form of body', body);

      // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
      const tmpfile = '.tmp-issue-body';
      fs.writeFileSync(tmpfile, body);
      await executeScript(`gh issue edit ${issueKey} --body-file ${tmpfile}`);
      fs.rmSync(tmpfile);
    } else {
      console.log('issue has key which does not exist as mutation, deleting');
      const issueKey = issue.split('\t')[0];
      await executeScript(`gh issue close ${issueKey}`);
    }
    // Todo: remove these from mutations json too?
  }
  /* eslint-enable no-await-in-loop */
};

export const createIssuesForSurvivingMutations = async (mutations) => {
  console.log('processing mutation results, creating issues if needed');

  /* eslint-disable no-await-in-loop */

  // Todo: remove outdated issues if needed
  // todo: only create max number of issues, but more clever than just slicing
  for (const mutation of Object.values(mutations).filter(
    ({ mutationSurvived }) => mutationSurvived,
  )) {
    if (mutation.issueCreated) {
      console.log('issue', mutation.issueCreated, 'already exists');
      continue;
    }

    console.log('creating issue for', mutation, getIssueBody(mutation));
    // Todo: limit to max number of issues
    // todo: update existing issue if needed

    const body = getIssueBody(mutation);
    const tmpfile = '.tmp-issue-body';
    fs.writeFileSync(tmpfile, body);

    const issueCreated = CREATE_ISSUES
      ? await executeScript(
          `gh issue create --title "Mutation survived in ${mutation.fileName} (${mutation.id})" --body-file "${tmpfile}" --assignee gvdp`,
        )
      : `Dummy issue ${mutation.id}`;
    fs.rmSync(tmpfile);

    mutations[mutation.id] = { ...mutation, issueCreated };
    if (issueCreated) {
      // Todo: configure limit of how many issues to create
      console.log('created issue', issueCreated);
      break;
    } else {
      throw new Error('Creating github issue failed');
    }
  }
  /* eslint-enable no-await-in-loop */

  return mutations;
};
