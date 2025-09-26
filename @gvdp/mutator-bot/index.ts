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
log.info('load args thing');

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
        mutations,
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

      let mutations = getMutationState();
      mutations = await retestMutations(mutations);
      mutations = await closeIssues(mutations, client);
      saveMutationState(mutations);
    },
  )
  .command(
    'update-issues',
    'update or create new issues according to the current mutation state',
    () => {},
    async () => {
      log.info('updating issues');
      let mutations = getMutationState();
      mutations = await updateIssuesForMutations(mutations, client);
      saveMutationState(mutations);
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
      let mutations = getMutationState();
      mutations = await closeIssues(mutations, client);
      saveMutationState(mutations);
    },
  )
  .command(
    'all',
    'do both at once',
    () => {},
    async () => {
      let mutations: MutationState = getMutationState();
      const sourceFiles = await getSourceFiles();

      mutations = await runMutationFinding(
        mutations,
        sourceFiles,
        getCodeFromFile,
        getRepoUrl,
      );

      log.info('found mutations');
      if (!Object.values(mutations)) {
        log.info('no mutations, exiting');
        return;
      }

      mutations = await runMutations(mutations);
      mutations = await updateIssuesForMutations(mutations, client);

      saveMutationState(mutations);
    },
  )
  .demandCommand(1, 'You need at least one command before moving on')
  .strict()
  .parse();
