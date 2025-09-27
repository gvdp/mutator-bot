#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-floating-promises */

import { updateDashboardIssue } from './src/dashboard/dashboard.js';
import { closeIssues, updateIssuesForMutations } from './src/issues/issues.js';
import { verifyTestSucceedsWithoutMutation } from './src/mutating/mutate.js';
import {
  retestMutations,
  runMutationFinding,
  runMutations,
} from './src/mutating/run.js';
import { getMutationState, saveMutationState } from './src/state/state.js';
import yargs from 'yargs';
import { getSourceFiles, getCodeFromFile } from './src/util/files.js';
import { getClient } from './src/client/client.js';
import { env } from './environment.js';
import { getRepoUrl } from './src/util/repo-info.js';
import { logger } from './src/util/logger.js';
const log = logger('index');
const argv = yargs(process.argv.slice(2));

const client = getClient(env);

argv
  .command(
    'find-mutations',
    'find mutations and save in state',
    () => {},
    async () => {
      let mutations = getMutationState();
      const sourceFiles = await getSourceFiles();

      mutations = await runMutationFinding(
        mutations.mutations,
        sourceFiles,
        getCodeFromFile,
        getRepoUrl,
      );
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

      const state = getMutationState();
      state.mutations = await retestMutations(state.mutations);
      state.mutations = await closeIssues(state.mutations, client);
      saveMutationState(state);
    },
  )
  .command(
    'update-issues',
    'update or create new issues according to the current mutation state',
    () => {},
    async () => {
      log.info('updating issues');
      const state = getMutationState();
      state.mutations = await updateIssuesForMutations(state.mutations, client);
      saveMutationState(state);
    },
  )
  .command(
    'update-dashboard',
    'update dashboard issue',
    () => {},
    async () => {
      log.info('updating dashboard issue');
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
      const state = getMutationState();
      state.mutations = await closeIssues(state.mutations, client);
      saveMutationState(state);
    },
  )
  .command(
    'all',
    'do both at once',
    () => {},
    async () => {
      let state: MutationState = getMutationState();
      const sourceFiles = await getSourceFiles();

      state = await runMutationFinding(
        state.mutations,
        sourceFiles,
        getCodeFromFile,
        getRepoUrl,
      );

      log.info('found mutations');
      if (!Object.values(state)) {
        log.info('no mutations, exiting');
        return;
      }

      state = await runMutations(state);
      state.mutations = await updateIssuesForMutations(state.mutations, client);

      saveMutationState(state);
    },
  )
  .demandCommand(1, 'You need at least one command before moving on')
  .strict()
  .parse();
