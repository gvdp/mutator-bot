import * as fs from 'node:fs';
import { config } from '../../config.js';
import { env } from '../../environment.js';
import {
  getMutationsForFiles,
  getUnmatchedNodesForFiles,
  runMutationForFile as runMutation,
} from './mutate.js';
import { logger } from '../util/logger.js';

const log = logger('run');

export const runMutationFinding = async (
  existingMutationState: MutationState,
  sourceFiles: string[],
  getCodeFromFile: (fileName: string) => string,
  getRepoUrl: () => string,
) => {
  log.info(sourceFiles, 'starting mutation process %s');
  // const sourceFiles = await getSourceFiles();

  if (sourceFiles.length === 0) {
    log.info('no files to mutate');
    return {};
  }

  const mutationsForCurrentSourceFiles = getMutationsForFiles(
    sourceFiles,
    getCodeFromFile,
    getRepoUrl,
  );

  if (env.SAVE_UNMATCHED) {
    const unmatchedNodes = getUnmatchedNodesForFiles(
      sourceFiles,
      getCodeFromFile,
      getRepoUrl,
    );

    fs.writeFileSync(
      'unmatchedNodes.json',
      JSON.stringify(unmatchedNodes, null, 2),
    );
  }

  log.info('merging old and new mutations');

  const mergedExisting = Object.keys(existingMutationState).reduce(
    (mergedExisting, existingKey) => ({
      ...mergedExisting,
      [existingKey]: {
        ...existingMutationState[existingKey],
        ...mutationsForCurrentSourceFiles[existingKey],
      },
    }),
    {},
  );

  const mutations: MutationState = {
    ...mutationsForCurrentSourceFiles,
    ...mergedExisting,
  };

  const oldMutations = Object.keys(existingMutationState).filter(
    (existingKey) =>
      !Object.keys(mutationsForCurrentSourceFiles).includes(existingKey),
  );

  for (const oldMutation of oldMutations) {
    log.info('deleting mutation');
    delete mutations[oldMutation];
  }

  log.info('mutations found');
  return mutations;
};

export const retestMutations = async (mutations: MutationState) => {
  const existingIssues = Object.values(mutations).filter(({ issueCreated }) =>
    Boolean(issueCreated),
  );
  log.info('retesting mutations for existing issues');

  for (const mutation of existingIssues) {
    const mutationResult = await runMutation(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
  }

  return mutations;
};

export const runMutations = async (mutations: MutationState) => {
  const mutationsToTest = Object.values(mutations)
    .filter(({ mutationTested }) => !mutationTested?.tested)
    .slice(0, config.mutationsToTestInOneRun);

  for (const mutation of mutationsToTest) {
    const mutationResult = await runMutation(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
  }

  return mutations;
};
