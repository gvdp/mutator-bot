#!/usr/bin/env node

import { updateDashboardIssue } from './dashboard/dashboard';
import { closeIssues, updateIssuesForMutations } from './issues/issues';
import { verifyTestSucceedsWithoutMutation } from './mutating/mutate';
import {
  retestMutations,
  runMutationFinding,
  runMutations,
} from './mutating/run';
import { getMutationState, saveMutationState } from './state/state.js';
import yargs from 'yargs';
const argv = yargs(process.argv.slice(2));

argv
  .command(
    'find-mutations',
    'find mutations and save in state',
    () => {},
    async () => {
      let mutations = getMutationState();
      mutations = await runMutationFinding(mutations);
      saveMutationState(mutations);
    },
  )
  .command(
    'run-mutations',
    'run test for every mutation',
    () => {},
    async () => {
      await verifyTestSucceedsWithoutMutation();

      let mutations = getMutationState();
      mutations = await runMutations(mutations);
      saveMutationState(mutations);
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
      mutations = await closeIssues(mutations);
      saveMutationState(mutations);
    },
  )
  .command(
    'update-issues',
    'update or create new issues according to the current mutation state',
    () => {},
    async () => {
      console.log('updating issues');
      let mutations = getMutationState();
      mutations = await updateIssuesForMutations(mutations);
      saveMutationState(mutations);
    },
  )
  .command(
    'update-dashboard',
    'update dashboard issue',
    () => {},
    async () => {
      console.log('updating dashboard issue');
      const mutations = getMutationState();
      await updateDashboardIssue(mutations);
      // mutations = await updateIssuesForMutations(mutations);
      // saveMutationState(mutations);
    },
  )
  .command(
    'close-issues',
    'close issues which are no longer relevant',
    () => {},
    async () => {
      let mutations = getMutationState();
      mutations = await closeIssues(mutations);
      saveMutationState(mutations);
    },
  )
  .command(
    'all',
    'do both at once',
    () => {},
    async () => {
      let mutations = getMutationState();

      mutations = await runMutationFinding(mutations);

      if (!Object.values(mutations)) {
        console.log('no mutations, exiting');
        return;
      }

      mutations = await runMutations(mutations);
      mutations = await updateIssuesForMutations(mutations);

      saveMutationState(mutations);
    },
  )
  .demandCommand(1, 'You need at least one command before moving on')
  .strict()
  .parse();
