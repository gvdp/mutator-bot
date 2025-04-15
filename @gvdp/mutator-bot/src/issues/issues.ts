import { config } from '../../config.js';
import { differenceInDays } from 'date-fns';
import { getIssueBody, getIssueTitle } from './issue-body.js';

// // todo: make this Github and/or env variable independent
// const repoUrl = 'https://github.com/' + process.env.GITHUB_REPOSITORY;
// const sha = process.env.GITHUB_SHA;

const closeObsoleteIssues = async (
  mutations: MutationState,
  client: BaseClient,
) => {
  const existingIssues = await client.listOpenIssues();

  console.log('existingIssues', existingIssues);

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

  return mutations;
};

const closeIssuesWithKilledMutations = async (
  mutations: MutationState,
  client: BaseClient,
) => {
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

  return mutations;
};

const updateExistingIssueBodies = async (
  mutations: MutationState,
  client: BaseClient,
) => {
  const existingIssues = await client.listOpenIssues();
  console.log('existingIssues', existingIssues);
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
    const body = getIssueBody(mutations[mutationKey]);
    await client.updateIssue(body, issueKey);
  }

  return mutations;
};

export const closeIssues = async function (
  mutations: MutationState,
  client: BaseClient,
) {
  mutations = await closeIssuesWithKilledMutations(mutations, client);

  return closeObsoleteIssues(mutations, client);
};
export const updateIssuesForMutations = async (
  mutations: MutationState,
  client: BaseClient,
) => {
  mutations = await closeIssues(mutations, client);

  mutations = await updateExistingIssueBodies(mutations, client);

  mutations = await createIssuesForSurvivingMutations(mutations, client);

  return mutations;
};

const createIssuesForSurvivingMutations = async (
  mutations: MutationState,
  client: BaseClient,
) => {
  // const client = getClient();

  console.log('processing mutation results, creating issues if needed');

  const existingOpenIssues = await client.listOpenIssues();
  const existingAllIssues = await client.listAllIssues();

  const issuesCreatedThisWeek = existingAllIssues.filter(
    ({ openedDate }) => differenceInDays(new Date(), openedDate) <= 7,
  );
  console.log('issuesCreatedThisWeek', issuesCreatedThisWeek);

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

    const body = getIssueBody(mutation);
    const title = getIssueTitle(mutation);

    const issueCreated = await client.createIssue(body, title);
    mutations[mutation.id] = { ...mutation, issueCreated };

    if (issueCreated) {
      createdIssues++;
      console.log('created issue', issueCreated);
    } else {
      throw new Error('Creating issue failed');
    }
  }

  return mutations;
};
