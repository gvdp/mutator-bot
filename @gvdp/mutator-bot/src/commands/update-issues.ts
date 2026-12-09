import { closeIssues, createIssuesForSurvivingMutations, updateExistingIssueBodies } from '../issues/issues.js';
import { config as defaultConfig } from '../../config.js';
import { logger } from '../util/logger.js';
const log = logger('update-issues');
import { getMutationState, saveMutationState } from '../state/state.js';

export default async (client: BaseClient) => {
  log.info('updating issues');
  const state = getMutationState();
  const config: MutationRunConfig = { ...defaultConfig, ...state.config };
  state.mutations = await updateIssuesForMutations(state.mutations, client, config);
  saveMutationState(state);
};

const updateIssuesForMutations = async (
  mutations: MutationState['mutations'],
  client: BaseClient,
  config: MutationRunConfig,
) => {
  mutations = await closeIssues(mutations, client);

  mutations = await updateExistingIssueBodies(mutations, client);

  mutations = await createIssuesForSurvivingMutations(mutations, client, config);

  return mutations;
};
