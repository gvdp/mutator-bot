import {
  closeIssues,
  createIssuesForSurvivingMutations,
  updateExistingIssueBodies,
} from '../issues/issues.js';
import { logger } from '../util/logger.js';
const log = logger('update-issues');
import { getMutationState, saveMutationState } from '../state/state.js';

export default async (client: BaseClient) => {
  log.info('updating issues');
  const state = getMutationState();
  state.mutations = await updateIssuesForMutations(state.mutations, client);
  saveMutationState(state);
};

const updateIssuesForMutations = async (
  mutations: MutationState['mutations'],
  client: BaseClient,
) => {
  mutations = await closeIssues(mutations, client);

  mutations = await updateExistingIssueBodies(mutations, client);

  mutations = await createIssuesForSurvivingMutations(mutations, client);

  return mutations;
};
