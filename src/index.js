#!/usr/bin/env node

import { updateIssuesForMutations } from './issues/issues.js';
import { runMutationForFile } from './mutating/mutate.js';
import { getMutationState, saveMutationState } from './state/state.js';
import { argv } from './args.js';
import { config } from './config.js';
import { runMutationFinding } from './mutating/find-mutations.js';

const runMutations = async (mutations) => {
  const existingIssues = Object.values(mutations).filter(({ issueCreated }) =>
    Boolean(issueCreated),
  );

  for (const mutation of existingIssues) {
    // todo: run this in a separate step or a different schedule?
    /* eslint-disable no-await-in-loop */
    const mutationResult = await runMutationForFile(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
    /* eslint-enable no-await-in-loop */
  }

  saveMutationState(mutations);

  const mutationsToTest = Object.values(mutations)
    .filter(({ mutationTested }) => !mutationTested)
    .slice(0, config.mutationsToTestInOneRun);

  for (const mutation of mutationsToTest) {
    /* eslint-disable no-await-in-loop */
    const mutationResult = await runMutationForFile(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
    /* eslint-enable no-await-in-loop */
  }

  saveMutationState(mutations);
  return mutations;
};

const createIssues = async (mutations) => {
  const mutationsWithCorrectIssues = await updateIssuesForMutations(mutations);

  saveMutationState(mutationsWithCorrectIssues);
};

const runEntireProcess = async () => {
  let mutations = await runMutationFinding();

  if (!Object.values(mutations)) {
    console.log('no mutations, exiting');
    return;
  }

  mutations = await runMutations(mutations);
  await createIssues(mutations);
};

argv
  .command(
    'find-mutations',
    'find mutations and save in state',
    () => {},
    () => {
      runMutationFinding();
    },
  )
  .command(
    'run-mutations',
    'run test for every mutation and create issues',
    () => {},
    () => {
      const mutations = getMutationState();
      runMutations(mutations);
    },
  )
  .command(
    'create-issues',
    'run test for every mutation and create issues',
    () => {},
    () => {
      const mutations = getMutationState();
      createIssues(mutations);
    },
  )
  .command(
    'all',
    'do both at once',
    () => {},
    () => {
      runEntireProcess();
    },
  )
  .parse();
