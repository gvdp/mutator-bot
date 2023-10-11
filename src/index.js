#!/usr/bin/env node

import { updateIssuesForMutations } from './issues/issues.js';
import { getMutationsForFiles, runMutationForFile } from './mutating/mutate.js';
import { getMutationState, saveMutationState } from './state/state.js';
import { getSourceFiles } from './util/files.js';

// todo: make configurable
const MAX_ISSUES = 1;

const runEntireProcess = async () => {
  console.log('starting mutation process');
  const sourceFiles = await getSourceFiles();

  if (sourceFiles.length === 0) {
    console.log('no files to mutate');
    return;
  }

  const mutationsForCurrentSourceFiles = getMutationsForFiles(sourceFiles);

  console.log('merging old and new mutations');
  const existingMutationState = getMutationState();

  const mutations = {
    ...mutationsForCurrentSourceFiles,
    ...existingMutationState,
  };
  console.log('mutations after merge', mutations);

  const oldMutations = Object.keys(existingMutationState).filter(
    (existingKey) =>
      !Object.keys(mutationsForCurrentSourceFiles).includes(existingKey),
  );

  console.log('old mutations', oldMutations);

  for (const oldMutation of oldMutations) {
    delete mutations[oldMutation];
  }

  saveMutationState(mutations);

  console.log('mutations found', mutations);

  if (!Object.values(mutations)) {
    console.log('no mutations, exiting');
    return;
  }

  const existingIssues = Object.values(mutations).filter(({ issueCreated }) =>
    Boolean(issueCreated),
  );

  for (const mutation of existingIssues) {
    /* eslint-disable no-await-in-loop */
    const mutationResult = await runMutationForFile(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
    /* eslint-enable no-await-in-loop */
  }

  saveMutationState(mutations);

  if (existingIssues.length < MAX_ISSUES) {
    // todo: this should run in a separate process, on a schedule, so it wont overload CI when there are many
    for (const mutation of Object.values(mutations).filter(
      ({ mutationTested }) => !mutationTested,
    )) {
      /* eslint-disable no-await-in-loop */
      const mutationResult = await runMutationForFile(mutation);
      mutations[`${mutationResult.id}`] = mutationResult;
      /* eslint-enable no-await-in-loop */

      if (mutationResult.mutationSurvived) {
        console.log('found a surviving mutation, exiting');
        break;
      }
    }
  }

  saveMutationState(mutations);

  const mutationsWithCorrectIssues = await updateIssuesForMutations(mutations);

  saveMutationState(mutationsWithCorrectIssues);
};

(async () => {
  await runEntireProcess();
})();
