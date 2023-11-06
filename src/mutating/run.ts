import fs from 'node:fs';
import { config } from '../config.js';
import { env } from '../environment.js';
import { getSourceFiles } from '../util/files.js';
import {
  getMutationsForFiles,
  getUnmatchedNodesForFiles,
  runMutationForFile,
} from './mutate.js';

interface Mutation {
  fileName: string;
  mutationSurvived: boolean;
  issueCreated: string;
  id: string;
}

export interface MutationState {
  [key: string]: Mutation;
}

export const runMutationFinding = async (
  existingMutationState: MutationState,
) => {
  console.log('starting mutation process');
  const sourceFiles = await getSourceFiles();

  if (sourceFiles.length === 0) {
    console.log('no files to mutate');
    return {};
  }

  const mutationsForCurrentSourceFiles = getMutationsForFiles(sourceFiles);

  if (env.SAVE_UNMATCHED) {
    const unmatchedNodes = getUnmatchedNodesForFiles(sourceFiles);

    fs.writeFileSync(
      'unmatchedNodes.json',
      JSON.stringify(unmatchedNodes, null, 2),
    );
  }

  console.log('merging old and new mutations');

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

  const mutations = {
    ...mutationsForCurrentSourceFiles,
    ...mergedExisting,
  };

  const oldMutations = Object.keys(existingMutationState).filter(
    (existingKey) =>
      !Object.keys(mutationsForCurrentSourceFiles).includes(existingKey),
  );

  for (const oldMutation of oldMutations) {
    console.log('deleting mutation', oldMutation);
    delete mutations[oldMutation];
  }

  console.log('mutations found', mutations);
  return mutations;
};

export const retestMutations = async (mutations) => {
  const existingIssues = Object.values(mutations).filter(({ issueCreated }) =>
    Boolean(issueCreated),
  );
  console.log('retesting mutations for existing issues', existingIssues.length);

  for (const mutation of existingIssues) {
    /* eslint-disable no-await-in-loop */
    const mutationResult = await runMutationForFile(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
    /* eslint-enable no-await-in-loop */
  }

  return mutations;
};

export const runMutations = async (mutations) => {
  const mutationsToTest = Object.values(mutations)
    .filter(({ mutationTested }) => !mutationTested)
    .slice(0, config.mutationsToTestInOneRun);

  for (const mutation of mutationsToTest) {
    /* eslint-disable no-await-in-loop */
    const mutationResult = await runMutationForFile(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
    /* eslint-enable no-await-in-loop */
  }

  return mutations;
};
