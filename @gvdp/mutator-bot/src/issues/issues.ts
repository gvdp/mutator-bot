// todo: this config should come frome the state, not an import
import { config } from '../../config.js';
import { differenceInDays } from 'date-fns';
import { getIssueBody, getIssueTitle } from './issue-body.js';
import { logger } from '../util/logger.js';
const log = logger('issues');

const closeObsoleteIssues = async (
  mutations: MutationState['mutations'],
  client: BaseClient,
) => {
  const existingIssues = await client.listOpenIssues();

  log.info('closing obsolete issues');

  for (const issue of existingIssues) {
    const mutationWithIssueKeyExists = Object.keys(mutations).some(
      (mutationKey) => issue.title.includes(mutationKey),
    );
    log.info({ issue, mutationWithIssueKeyExists });

    const issueKey = issue.id;

    if (!mutationWithIssueKeyExists) {
      log.info('issue has key which does not exist as mutation, deleting');
      await client.close(issueKey);
    }
    // Todo: remove these from mutations json too?
  }

  return mutations;
};

const closeIssuesWithKilledMutations = async (
  mutations: MutationState['mutations'],
  client: BaseClient,
) => {
  const nonSurvivingMutationsWithIssues = Object.values(mutations).filter(
    ({ issueCreated, mutationSurvived }) =>
      Boolean(issueCreated) && !mutationSurvived,
  );
  log.info(
    { nonSurvivingMutationsWithIssues },
    'closing issues with killed mutations',
  );
  for (const mutation of nonSurvivingMutationsWithIssues) {
    log.info('mutation was killed, closing related issue');
    // todo: why is this stripping of the line return here? We should just make sure there is none added to issueCreated, which I think will just be an id anyway.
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
  mutations: MutationState['mutations'],
  client: BaseClient,
) => {
  log.info('updating existing issues');

  const existingIssues = await client.listOpenIssues();
  for (const issue of existingIssues) {
    const issueKey = issue.id;
    const mutationKey = Object.keys(mutations).find((mutationKey) =>
      issue.title.includes(mutationKey),
    );

    if (!mutationKey) {
      log.error(`no mutation found for ${issueKey} in the current state`);
      continue;
    }

    log.info(`issue ${issueKey} exists for mutation`);
    log.info('updating issue with latest form of body');

    mutations[mutationKey].issueCreated = issueKey;
    const body = getIssueBody(mutations[mutationKey]);
    await client.updateIssue(body, issueKey);
  }

  return mutations;
};

export const closeIssues = async function (
  mutations: MutationState['mutations'],
  client: BaseClient,
) {
  mutations = await closeIssuesWithKilledMutations(mutations, client);

  return closeObsoleteIssues(mutations, client);
};
export const updateIssuesForMutations = async (
  mutations: MutationState['mutations'],
  client: BaseClient,
) => {
  mutations = await closeIssues(mutations, client);

  mutations = await updateExistingIssueBodies(mutations, client);

  mutations = await createIssuesForSurvivingMutations(mutations, client);

  return mutations;
};

const createIssuesForSurvivingMutations = async (
  mutations: MutationState['mutations'],
  client: BaseClient,
) => {
  log.info('processing mutation results, creating issues if needed');

  const existingOpenIssues = await client.listOpenIssues();
  const existingAllIssues = await client.listAllIssues();
  const mutationsMarkedAsCreate = await client.getDashboardCompletedTasks();

  const issuesCreatedThisWeek = existingAllIssues.filter(
    ({ openedDate }) => differenceInDays(new Date(), openedDate) <= 7,
  );

  log.info({ issuesCreatedThisWeek }, 'issuesCreatedThisWeek');

  const survivingMutations = Object.values(mutations).filter(
    ({ mutationSurvived }) => mutationSurvived,
  );

  log.info({ survivingMutations }, 'survivingMutations');

  let createdIssues = 0;
  for (const mutation of survivingMutations) {
    log.info(
      `mutation ${mutation.id} survived, checking if issue needs to be created`,
    );

    if (!mutation.id) {
      log.error(`no id found for mutation ${mutation.id}`);
      continue;
    }

    if (
      existingOpenIssues.length + createdIssues >=
      config.maxConcurrentOpenIssues
    ) {
      log.info('max number of issues created, exiting');
      break;
    }

    if (issuesCreatedThisWeek.length >= config.maxIssuesPerWeek) {
      if (mutationsMarkedAsCreate?.find((m) => m.mutationId === mutation.id)) {
        log.info(
          `limit reached but ${mutation.id} was marked as allow force, allowing creation`,
        );
      } else {
        log.info(
          `Already created ${issuesCreatedThisWeek.length} number of issues created, exiting`,
        );
        mutations[mutation.id] = { ...mutation, maxIssuesPerWeekReached: true };
        continue;
      }
    }

    if (mutation.issueCreated) {
      log.info({ existingAllIssues }, 'existingAllIssues');
      if (
        existingAllIssues.find((issue) => issue.id === mutation.issueCreated)
          ?.state === 'CLOSED'
      ) {
        log.info(
          `Issue ${mutation.issueCreated} was closed, marking it to be ignored`,
        );
        mutations[mutation.id] = { ...mutation, issueClosed: true };
      } else {
        log.info(`issue ${mutation.issueCreated} already exists`);
      }
      continue;
    }

    const body = getIssueBody(mutation);
    const title = getIssueTitle(mutation);

    const issueCreated = await client.createIssue(title, body);

    mutations[mutation.id] = { ...mutation, issueCreated };

    if (issueCreated) {
      createdIssues++;
      log.info(`created issue ${issueCreated}`);
    } else {
      throw new Error('Creating issue failed');
    }
  }

  log.info(`${createdIssues} issues created`);

  return mutations;
};
