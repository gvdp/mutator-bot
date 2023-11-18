import { config } from '../config.js';
import { getClient } from './client/client';
import { differenceInDays } from 'date-fns';

const closeObsoleteIssues = async (mutations: MutationState) => {
  const client = getClient();

  const existingIssues = await client.listOpenIssues();

  console.log('existingIssues', existingIssues);

  /* eslint-disable no-await-in-loop */
  for (const issue of existingIssues) {
    const mutationWithIssueKeyExists = Object.keys(mutations).some(
      (mutationKey) => issue.title.includes(mutationKey),
    );
    console.log(issue, mutationWithIssueKeyExists);

    const issueKey = issue.id;

    if (!mutationWithIssueKeyExists) {
      console.log('issue has key which does not exist as mutation, deleting');
      await client.close(issueKey);
    }
    // Todo: remove these from mutations json too?
  }
  /* eslint-enable no-await-in-loop */

  return mutations;
};

const closeIssuesWithKilledMutations = async (mutations: MutationState) => {
  const client = getClient();

  /* eslint-disable no-await-in-loop */

  for (const mutation of Object.values(mutations).filter(
    ({ issueCreated, mutationSurvived }) =>
      Boolean(issueCreated) && !mutationSurvived,
  )) {
    console.log('mutation was killed, closing related issue', mutation);
    console.log('client', client);
    const issueKey = `${mutation.issueCreated}`.includes('\n')
      ? mutation.issueCreated?.replaceAll('\n', '').split('/').pop()
      : mutation.issueCreated;

    if (!issueKey) {
      throw new Error('Issue key not found');
    }
    await client.close(issueKey);
    delete mutation.issueCreated;
  }
  /* eslint-enable no-await-in-loop */

  return mutations;
};

const updateExistingIssueBodies = async (mutations: MutationState) => {
  const client = getClient();

  const existingIssues = await client.listOpenIssues();
  console.log('existingIssues', existingIssues);
  /* eslint-disable no-await-in-loop */
  for (const issue of existingIssues) {
    const issueKey = issue.id;
    const mutationKey = Object.keys(mutations).find((mutationKey) =>
      issue.title.includes(mutationKey),
    );

    if (!mutationKey) {
      console.error(`no mutation found for ${issueKey} in the current state`);
      continue;
    }

    console.log(`issue ${issueKey} exists for mutation`, mutationKey);
    mutations[mutationKey].issueCreated = issueKey;
    console.log('updating issue with latest form of body');
    await client.update(mutations[mutationKey], issueKey);
  }
  /* eslint-enable no-await-in-loop */

  return mutations;
};

export const closeIssues = async function (mutations: MutationState) {
  mutations = await closeIssuesWithKilledMutations(mutations);

  return closeObsoleteIssues(mutations);
};
export const updateIssuesForMutations = async (mutations: MutationState) => {
  mutations = await closeIssues(mutations);

  mutations = await updateExistingIssueBodies(mutations);

  mutations = await createIssuesForSurvivingMutations(mutations);

  return mutations;
};

const createIssuesForSurvivingMutations = async (mutations: MutationState) => {
  const client = getClient();

  console.log('processing mutation results, creating issues if needed');

  const existingOpenIssues = await client.listOpenIssues();
  const existingAllIssues = await client.listAllIssues();

  const issuesCreatedThisWeek = existingAllIssues.filter(
    ({ openedDate }) => differenceInDays(new Date(), openedDate) <= 7,
  );
  console.log('issuesCreatedThisWeek', issuesCreatedThisWeek);

  /* eslint-disable no-await-in-loop */
  let createdIssues = 0;
  for (const mutation of Object.values(mutations).filter(
    ({ mutationSurvived }) => mutationSurvived,
  )) {
    console.log(`mutation ${mutation.id} survived`);
    console.log('checking if issue needs to be created');
    console.table({
      'existingOpenIssues.length': existingOpenIssues.length,
      'createdIssues,': createdIssues,
      'issuesCreatedThisWeek.length': issuesCreatedThisWeek.length,
      'config.maxConcurrentOpenIssues': config.maxConcurrentOpenIssues,
      'config.maxIssuesPerWeek': config.maxIssuesPerWeek,
    });
    if (
      existingOpenIssues.length + createdIssues >=
      config.maxConcurrentOpenIssues
    ) {
      console.log('max number of issues created, exiting');
      break;
    }

    if (issuesCreatedThisWeek.length >= config.maxIssuesPerWeek) {
      console.log(
        `Already created ${issuesCreatedThisWeek.length} number of issues created, exiting`,
      );
      break;
    }

    if (mutation.issueCreated) {
      console.log('issue', mutation.issueCreated, 'already exists');
      continue;
    }

    if (!mutation.id) {
      console.error('no id found for mutation', mutation);
      continue;
    }
    const issueCreated = await client.create(mutation);
    mutations[mutation.id] = { ...mutation, issueCreated };

    if (issueCreated) {
      createdIssues++;
      console.log('created issue', issueCreated);
    } else {
      throw new Error('Creating issue failed');
    }
  }
  /* eslint-enable no-await-in-loop */

  return mutations;
};
