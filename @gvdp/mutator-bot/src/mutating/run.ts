import * as fs from 'node:fs';
import { config } from '../../config.js';
import { env } from '../../environment.js';
import {
  getMutationsForFiles,
  getUnmatchedNodesForFiles,
  runMutationForFile,
} from './mutate.js';

export const runMutationFinding = async (
  existingMutationState: MutationState,
  sourceFiles: string[],
  getCodeFromFile: (fileName: string) => string,
  getRepoUrl: () => string,
) => {
  console.log('starting mutation process', sourceFiles);
  // const sourceFiles = await getSourceFiles();

  if (sourceFiles.length === 0) {
    console.log('no files to mutate');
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

  const mutations: MutationState = {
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

export const retestMutations = async (mutations: MutationState) => {
  const existingIssues = Object.values(mutations).filter(({ issueCreated }) =>
    Boolean(issueCreated),
  );
  console.log('retesting mutations for existing issues', existingIssues);

  for (const mutation of existingIssues) {
    const mutationResult = await runMutationForFile(mutation);
    console.log(
      'mutationResult',
      mutationResult.mutationTested,
      mutationResult.mutationSurvived,
    );
    mutations[`${mutationResult.id}`] = mutationResult;
  }

  return mutations;
};

export const runMutations = async (mutations: MutationState) => {
  const mutationsToTest = Object.values(mutations)
    .filter(({ mutationTested }) => !mutationTested?.tested)
    .slice(0, config.mutationsToTestInOneRun);

  console.log('mutationsToTest', mutationsToTest.length);

  for (const mutation of mutationsToTest) {
    const mutationResult = await runMutationForFile(mutation);
    console.log(
      'mutationResult',
      mutationResult.mutationTested,
      mutationResult.mutationSurvived,
    );
    mutations[`${mutationResult.id}`] = mutationResult;
  }

  return mutations;
};
