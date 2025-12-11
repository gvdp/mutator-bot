import * as fs from 'node:fs';
import { config } from '../../config.js';
import { env } from '../../environment.js';
import { getMutationsForFiles, getUnmatchedNodesForFiles, runMutation as runMutation } from './mutate.js';
import { logger } from '../util/logger.js';

const log = logger('run');
const DATE = () => process.env.TEST_DATE || new Date(Date.now()).toISOString();

export const runMutationFinding = async (
  existingMutationState: MutationState['mutations'],
  sourceFiles: string[],
  getCodeFromFile: (fileName: string) => string,
  getRepoUrl: () => string,
): Promise<MutationState> => {
  log.info(sourceFiles, 'starting mutation process %s');
  // const sourceFiles = await getSourceFiles();

  if (sourceFiles.length === 0) {
    log.info('no files to mutate');
    return {
      mutations: {},
      config,
    };
  }

  const mutationsForCurrentSourceFiles = getMutationsForFiles(sourceFiles, getCodeFromFile, getRepoUrl);

  if (env.SAVE_UNMATCHED) {
    const unmatchedNodes = getUnmatchedNodesForFiles(sourceFiles, getCodeFromFile, getRepoUrl);

    fs.writeFileSync('unmatchedNodes.json', JSON.stringify(unmatchedNodes, null, 2));
  }

  log.info({ existingMutationState }, 'merging old and new mutations');

  const mergedExisting: MutationState['mutations'] = Object.keys(existingMutationState || {}).reduce(
    (mergedExisting, existingKey) => ({
      ...mergedExisting,
      [existingKey]: {
        ...existingMutationState[existingKey],
        ...mutationsForCurrentSourceFiles[existingKey],
      },
    }),
    {},
  );

  const mutations: MutationState['mutations'] = {
    ...mutationsForCurrentSourceFiles,
    ...mergedExisting,
  };

  log.info({ existingMutationState }, 'finding old mutations to delete');

  const oldMutations = Object.keys(existingMutationState || {}).filter(
    (existingKey) => !Object.keys(mutationsForCurrentSourceFiles).includes(existingKey),
  );

  for (const oldMutation of oldMutations) {
    log.info('deleting mutation');
    delete mutations[oldMutation];
  }

  log.info('mutations found');
  return { mutations, config };
};

export const retestMutations = async (mutations: MutationState['mutations']) => {
  const existingIssues = Object.values(mutations).filter(({ issueCreated }) => Boolean(issueCreated));
  log.info({ existingIssues }, 'retesting mutations for existing issues');

  for (const mutation of existingIssues) {
    const mutationResult = await runMutation(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
  }

  return mutations;
};

// should be private or in a separate file but for testing purposes we export it
export const determineMutationsToRun = (mutations: MutationState, markedAsCompleted: { mutationId: string }[]) => {
  const mutationsToTest = Object.values(mutations.mutations).filter(({ mutationTested }) => !mutationTested?.tested);

  const alwaysTest = mutationsToTest.filter(
    (mutation) => mutation.id && markedAsCompleted.map((mut) => mut.mutationId).includes(mutation.id),
  );

  const extra = mutationsToTest.filter((mut) => !alwaysTest.includes(mut));

  log.info(
    { mutationsToTest: mutationsToTest.map((mut) => mut.id), markedAsCompleted, alwaysTest, config },
    'running mutations',
  );

  return [...alwaysTest, ...extra.slice(0, config.mutationsToTestInOneRun - alwaysTest.length)];
};

export const runMutations = async (mutations: MutationState, markedAsCompleted: { mutationId: string }[]) => {
  const mutationsToTest = determineMutationsToRun(mutations, markedAsCompleted);
  config.mutationsTestedInLastRun = 0;

  for (const mutation of mutationsToTest) {
    const mutationResult = await runMutation(mutation);
    mutations.mutations[`${mutationResult.id}`] = mutationResult;
    config.mutationsTestedInLastRun++;
  }

  config.lastRun = DATE();

  return { ...mutations, config };
};
