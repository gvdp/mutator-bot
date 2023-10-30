#!/usr/bin/env node

import { updateIssuesForMutations } from './issues/issues.js';
import {
  runMutationForFile,
  verifyTestSucceedsWithoutMutation,
} from './mutating/mutate.js';
import { getMutationState, saveMutationState } from './state/state.js';
import { argv } from './args.js';
import { config } from './config.js';
import { runMutationFinding } from './mutating/run.js';

const runMutations = async (mutations) => {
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

const retestMutations = async (mutations) => {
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

  saveMutationState(mutations);
  return mutations;
};

const updateIssuesAccordingToMutationState = async (mutations) => {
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
  await updateIssuesAccordingToMutationState(mutations);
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
    'run test for every mutation',
    () => {},
    async () => {
      await verifyTestSucceedsWithoutMutation();

      const mutations = getMutationState();
      await runMutations(mutations);
    },
  )
  .command(
    'retest-mutations',
    'run tests for mutations of created issues',
    () => {},
    async () => {
      await verifyTestSucceedsWithoutMutation();

      let mutations = getMutationState();
      mutations = await retestMutations(mutations);
      await updateIssuesAccordingToMutationState(mutations);
    },
  )
  .command(
    //  todo: this should maybe be named update ? Or have separate command for closing obsolete issues
    'create-issues',
    'create new issues according to the current mutation state',
    () => {},
    () => {
      const mutations = getMutationState();
      updateIssuesAccordingToMutationState(mutations);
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
