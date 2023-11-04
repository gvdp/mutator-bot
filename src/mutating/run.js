import { config } from '../config.js';
import { getSourceFiles } from '../util/files';
import { getMutationsForFiles, runMutationForFile } from './mutate';

export const runMutationFinding = async (existingMutationState) => {
  console.log('starting mutation process');
  const sourceFiles = await getSourceFiles();

  if (sourceFiles.length === 0) {
    console.log('no files to mutate');
    return {};
  }

  const mutationsForCurrentSourceFiles = getMutationsForFiles(sourceFiles);

  console.log('merging old and new mutations');

  const mutations = {
    ...mutationsForCurrentSourceFiles,
    ...existingMutationState,
  };

  const oldMutations = Object.keys(existingMutationState).filter(
    (existingKey) =>
      !Object.keys(mutationsForCurrentSourceFiles).includes(existingKey),
  );

  for (const oldMutation of oldMutations) {
    console.log('deleting mutation', oldMutation.fileName);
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
