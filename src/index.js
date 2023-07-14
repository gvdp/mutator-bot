#!/usr/bin/env node

import fs from 'node:fs';
import Parser from 'tree-sitter';
import JavaScript from 'tree-sitter-javascript';
import glob from 'glob';
import { identifyMutations, runMutationForFile } from './mutating/mutate.js';
import { saveMutationState, getMutationState } from './state/state.js';
import {
  closeObsoleteIssues,
  createIssuesForSurvivingMutations,
} from './issues/issues.js';

const parser = new Parser();
parser.setLanguage(JavaScript);

const sourceGlob = process.env.FILE_GLOB || '**/test/!(*.test).js';

const mergeMutations = (existingMutations, newMutations) => {
  return { ...newMutations, ...existingMutations };
};

(async () => {
  console.log('starting mutation process');
  const sourceFiles = await glob(sourceGlob, {
    ignore: 'node_modules/**',
  });
  console.log('sourceFiles', sourceFiles);

  if (!sourceFiles.length) {
    console.log('no files to mutate');
    return;
  }

  const existingMutations = getMutationState();

  // todo: check if the open issues linked to these existingMutations are still open
  let newMutations = {};
  for (const fileName of sourceFiles) {
    const sourceCode = fs.readFileSync(fileName, 'utf8');
    const mutationsForThisFile = identifyMutations(sourceCode).map((mut) => ({
      ...mut,
      fileName,
    }));
    const mutationMap = mutationsForThisFile.reduce(
      (mutMap, mutation) => ({
        ...mutMap,
        [mutation.id]: mutation,
      }),
      {}
    );
    newMutations = {
      ...newMutations,
      ...mutationMap,
    };
  }

  console.log('merging old and new mutations');
  console.log('newMutations', newMutations);
  const mutations = mergeMutations(existingMutations, newMutations);
  console.log('mutations after merge', mutations);

  const oldMutations = Object.keys(existingMutations).filter(
    (existingKey) => !Object.keys(newMutations).includes(existingKey)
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
  let mutationsWithResults = [];
  for (const mutation of Object.values(mutations).filter(
    ({ type }) => type === 'binary_expression'
  )) {
    //  todo: dont run mutation if its already present in mutations.json (unless of course a test changed ...)
    mutationsWithResults = await runMutationForFile(mutations, mutation);

    saveMutationState(mutationsWithResults);
    console.log(
      'issuesCreated',
      Object.values(mutationsWithResults).map(
        ({ issueCreated }) => issueCreated
      )
    );
    if (
      Object.values(mutationsWithResults).some(
        ({ mutationSurvived }) => !!mutationSurvived
      )
    ) {
      // todo: limiting the issue creation elsewhere so maybe this break is unnecessary, will prevent the entire run from taking too long though
      console.log('found a survived mutation');
      break;
    }
  }

  const mutationsAfterIssueCreation = await createIssuesForSurvivingMutations(
    mutationsWithResults
  );

  await closeObsoleteIssues(mutationsAfterIssueCreation);
  saveMutationState(mutationsAfterIssueCreation);
})();
