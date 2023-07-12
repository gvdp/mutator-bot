#!/usr/bin/env node

import fs from 'node:fs';
import Parser from 'tree-sitter';
import JavaScript from 'tree-sitter-javascript';
import glob from 'glob';
import { identifyMutations, runMutationForFile } from './mutating/mutate.js';
import path from 'node:path';
import { executeScript } from './util/execute.js';

const parser = new Parser();
parser.setLanguage(JavaScript);

const sourceGlob = process.env.FILE_GLOB || '**/test/!(*.test).js';

const processMutationResults = async (mutations) => {
  console.log('processing mutation results', mutations);

  // Todo: remove outdated issues if needed
  // todo: only create max number of issues, but more clever than just slicing
  for (const mutation of Object.values(mutations).filter(
    ({ mutationSurvived }) => mutationSurvived
  )) {
    if (mutation.issueCreated) {
      console.log('issue ', mutation.issueCreated, ' already exists');
      continue;
    }

    console.log('creating issue for ', mutation);
    // Todo: limit to max number of issues
    // todo: update existing issue if needed

    const issueCreated = await executeScript(
      `gh issue create --title "Mutation survived in ${mutation.fileName} (${
        mutation.id
      })" --body "${getIssueBody(mutation)}" --assignee gvdp`
    );

    mutations[mutation.id] = { ...mutation, issueCreated };
    if (!issueCreated) {
      throw new Error('Creating github issue failed');
    } else {
      // todo: configure limit of how many issues to create
      console.log('created issue ', issueCreated);
      break;
    }
  }

  return mutations;
};

const getIssueBody = (mutation) => {
  // todo: add the complete source file? Or at least some more context?
  // todo: add a link to the source code on gh / glab / whatever?
  return `Mutation location: ${mutation.fileName} - ${mutation.index}



    ${mutation.text}

    ${mutation.mutatedStatement}


		`.replaceAll(`"`, `'`);
};

const mergeMutations = (existingMutations, newMutations) => {
  return { ...newMutations, ...existingMutations };
};

const closeObsoleteIssues = async (mutations) => {
  // todo: or list all the issues, but reopen them if the mutation is still present / present again
  const existingIssues = await executeScript('gh issue list --state open');
  console.log('existingIssues', existingIssues.split('\n'));
  for (const issue of existingIssues.split('\n')) {
    const mutationWithIssueKeyExists = Object.keys(mutations).some(
      (mutationKey) => issue.includes(mutationKey)
    );
    console.log(issue, mutationWithIssueKeyExists);

    if (!issue) {
      continue;
    }

    if (!mutationWithIssueKeyExists) {
      console.log('issue has key which does not exist as mutation, deleting');
      const issueKey = issue.split('\t')[0];
      await executeScript(`gh issue close ${issueKey}`);
    } else {
      const mutationKey = Object.keys(mutations).find((mutationKey) =>
        issue.includes(mutationKey)
      );

      const issueKey = issue.split('\t')[0];

      console.log(
        `issue ${issueKey} exists for mutation`,
        mutations[mutationKey]
      );
      console.log('updating issue with latest form of body');
      await executeScript(
        `gh issue edit ${issueKey} --body "${getIssueBody(
          mutations[mutationKey]
        )}"`
      );
    }
    // todo: remove these from mutations json too?
  }
};

// todo: could be replaced by this json being stored somewhere else
const getMutationsState = () => {
  const mutationsPath = path.resolve(process.cwd(), 'mutations.json');
  let mutations;
  console.log('mutationsPath', mutationsPath);
  if (fs.existsSync(mutationsPath)) {
    // If the file exists, read it and parse the JSON
    mutations = JSON.parse(fs.readFileSync(mutationsPath, 'utf8'));
  } else {
    // Otherwise, create a default mutations object and write it to the file
    mutations = {};
    // fs.writeFileSync(mutationsPath, JSON.stringify(mutations));
  }

  return mutations;
};

const saveMutationState = (mutationState) => {
  fs.writeFileSync('./mutations.json', JSON.stringify(mutationState, null, 2));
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

  const existingMutations = getMutationsState();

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

  const mutationsAfterIssueCreation = await processMutationResults(
    mutationsWithResults
  );

  await closeObsoleteIssues(mutationsAfterIssueCreation);
  saveMutationState(mutationsAfterIssueCreation);
})();
