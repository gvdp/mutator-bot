#!/usr/bin/env node

import { identifyMutations, runMutationForFile } from './mutating/mutate.js';
import { saveMutationState, getMutationState } from './state/state.js';
import {
  closeObsoleteIssues,
  createIssuesForSurvivingMutations,
} from './issues/issues.js';
import { getCodeFromFile, getSourceFiles } from './util/files.js';

const mergeMutations = (existingMutations, newMutations) => ({
  ...newMutations,
  ...existingMutations,
});

const runEntireProcess = async () => {
  console.log('starting mutation process');
  const sourceFiles = await getSourceFiles();

  if (sourceFiles.length === 0) {
    console.log('no files to mutate');
    return;
  }

  const existingMutationState = getMutationState();

  // Todo: check if the open issues linked to these existingMutations are still open
  let mutationsForCurrentSourceFiles = {};
  for (const fileName of sourceFiles) {
    const sourceCode = getCodeFromFile(fileName);

    const mutationsForThisFile = identifyMutations(sourceCode, fileName).map(
      (mut) => ({
        ...mut,
        fileName,
        mutationTested: false,
      }),
    );
    const mutationMap = Object.fromEntries(
      mutationsForThisFile.map((mutation) => [mutation.id, mutation]),
    );
    mutationsForCurrentSourceFiles = {
      ...mutationsForCurrentSourceFiles,
      ...mutationMap,
    };
  }

  console.log('merging old and new mutations');
  const mutations = mergeMutations(
    existingMutationState,
    mutationsForCurrentSourceFiles,
  );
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

  // Const mutationsWithResults = [];
  for (const mutation of Object.values(mutations)) {
    //  Todo: dont run mutation if its already present in mutations.json (unless of course a test changed ...)

    console.log('running mutation', mutation, mutation.mutationTested);
    if (
      mutation.mutationTested === false ||
      mutation.mutationTested === undefined ||
      (mutation.mutationTested === true && mutation.mutationSurvived === true)
    ) {
      /* eslint-disable no-await-in-loop */
      const mutationResult = await runMutationForFile(mutation);
      mutations[`${mutationResult.id}`] = mutationResult;
      /* eslint-enable no-await-in-loop */
    }

    saveMutationState(mutations);
    // Console.log(
    //   'issuesCreated',
    //   Object.values(mutationsWithResults).map(
    //     ({ issueCreated }) => issueCreated,
    //   ),
    // );
    if (
      Object.values(mutations).some(({ mutationSurvived }) =>
        Boolean(mutationSurvived),
      )
    ) {
      // Todo: limiting the issue creation elsewhere so maybe this break is unnecessary, will prevent the entire run from taking too long though
      console.log('found a surviving mutation, exiting');
      break;
    }
  }

  const mutationsAfterIssueCreation = await createIssuesForSurvivingMutations(
    mutations,
  );

  await closeObsoleteIssues(mutationsAfterIssueCreation);
  saveMutationState(mutationsAfterIssueCreation);
};

(async () => {
  await runEntireProcess();
})();
