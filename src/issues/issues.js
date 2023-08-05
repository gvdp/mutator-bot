// Todo: fix these imports so the .js is not needed
import { close, create, list, update } from './client.js';

const closeObsoleteIssues = async (mutations) => {
  const existingIssues = await list();

  console.log('existingIssues', existingIssues);

  /* eslint-disable no-await-in-loop */
  for (const issue of existingIssues) {
    const mutationWithIssueKeyExists = Object.keys(mutations).some(
      (mutationKey) => issue.includes(mutationKey),
    );
    console.log(issue, mutationWithIssueKeyExists);

    if (!issue) {
      continue;
    }

    const issueKey = issue.split('\t')[0];
    const mutationKey = Object.keys(mutations).find((mutationKey) =>
      issue.includes(mutationKey),
    );

    if (mutationWithIssueKeyExists) {
      // Todo: this should be in a separate method, has nothing to do with obsolete issues

      console.log(
        `issue ${issueKey} exists for mutation`,
        mutations[mutationKey],
      );
      console.log('updating issue with latest form of body');
      await update(mutations[mutationKey], issueKey);
    } else {
      console.log('issue has key which does not exist as mutation, deleting');
      await close(issueKey);

      delete mutations[mutationKey].issueCreated;
    }
    // Todo: remove these from mutations json too?
  }
  /* eslint-enable no-await-in-loop */

  return mutations;
};

const closeIssuesWithKilledMutations = async (mutations) => {
  /* eslint-disable no-await-in-loop */

  for (const mutation of Object.values(mutations).filter(
    ({ issueCreated, mutationSurvived }) => Boolean(issueCreated) && !mutationSurvived,
  )) {
    console.log('mutation was killed, closing related issue', mutation);
    const issueKey = mutation.issueCreated
      .replaceAll('\n', '')
      .split('/')
      .pop();
    await close(issueKey);
    delete mutation.issueCreated;
  }
  /* eslint-enable no-await-in-loop */

  return mutations;
};

export const updateIssuesForMutations = async (mutations) => {
  const mutationsAfterIssueCreation = await createIssuesForSurvivingMutations(
    mutations,
  );

  const mutationsWithoutObsoleteIssues = await closeObsoleteIssues(
    mutationsAfterIssueCreation,
  );
  return closeIssuesWithKilledMutations(mutationsWithoutObsoleteIssues);
};

const createIssuesForSurvivingMutations = async (mutations) => {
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

    console.log('creating issue for', mutation);

    // Todo: limit to max number of issues
    const issueCreated = await create(mutation);
    mutations[mutation.id] = { ...mutation, issueCreated };

    if (issueCreated) {
      // Todo: configure limit of how many issues to create
      console.log('created issue', issueCreated);
      break;
    } else {
      throw new Error('Creating issue failed');
    }
  }
  /* eslint-enable no-await-in-loop */

  return mutations;
};
