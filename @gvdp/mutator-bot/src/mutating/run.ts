import * as fs from 'node:fs';
import { config } from '../../config.js';
import { env } from '../../environment.js';
import {
  getHash,
  getMutationsForFiles,
  getTestFileHash,
  getUnmatchedNodesForFiles,
  runMutation as runMutation,
} from './mutate.js';
import { getCoLocatedTestCode } from '../util/files.js';
import { logger } from '../util/logger.js';

const log = logger('run');
const DATE = () => process.env.TEST_DATE || new Date(Date.now()).toISOString();

export const runMutationFinding = async (
  existingMutationState: MutationState['mutations'],
  sourceFiles: string[],
  getCodeFromFile: (fileName: string) => string,
  getRepoUrl: () => string,
  getTestCodeForFile: (fileName: string) => string | undefined = getCoLocatedTestCode,
): Promise<MutationState> => {
  log.info(sourceFiles, 'starting mutation process %s');
  // const sourceFiles = await getSourceFiles();

  if (sourceFiles.length === 0) {
    log.info('no files to mutate');
    return {
      mutations: {},
      config,
    };
  }

  const mutationsForCurrentSourceFiles = getMutationsForFiles(sourceFiles, getCodeFromFile, getRepoUrl);

  if (env.SAVE_UNMATCHED) {
    const unmatchedNodes = getUnmatchedNodesForFiles(sourceFiles, getCodeFromFile, getRepoUrl);

    fs.writeFileSync('unmatchedNodes.json', JSON.stringify(unmatchedNodes, null, 2));
  }

  log.info({ existingMutationState }, 'merging old and new mutations');

  const mergedExisting: MutationState['mutations'] = Object.keys(existingMutationState || {}).reduce(
    (mergedExisting, existingKey) => ({
      ...mergedExisting,
      [existingKey]: {
        ...existingMutationState[existingKey],
        ...mutationsForCurrentSourceFiles[existingKey],
      },
    }),
    {},
  );

  const mutations: MutationState['mutations'] = {
    ...mutationsForCurrentSourceFiles,
    ...mergedExisting,
  };

  log.info({ existingMutationState }, 'finding old mutations to delete');

  const oldMutations = Object.keys(existingMutationState || {}).filter(
    (existingKey) => !Object.keys(mutationsForCurrentSourceFiles).includes(existingKey),
  );

  for (const oldMutation of oldMutations) {
    log.info('deleting mutation');
    delete mutations[oldMutation];
  }

  markChangedMutationsUntested(mutations, getCodeFromFile, getTestCodeForFile);

  log.info('mutations found');
  return { mutations, config };
};

// a tested mutation whose source file or co-located test file changed since it was tested has a stale result,
// so it is marked untested again and picked up by the next run. Its survived and issue fields are kept so an
// open issue stays open until the mutation is retested.
const markChangedMutationsUntested = (
  mutations: MutationState['mutations'],
  getCodeFromFile: (fileName: string) => string,
  getTestCodeForFile: (fileName: string) => string | undefined,
) => {
  const sourceHashes = new Map<string, string>();
  const testHashes = new Map<string, string>();

  for (const [id, mutation] of Object.entries(mutations)) {
    const { mutationTested, fileName } = mutation;
    if (!mutationTested?.tested) continue;

    if (!sourceHashes.has(fileName)) {
      sourceHashes.set(fileName, getHash(getCodeFromFile(fileName)));
      testHashes.set(fileName, getTestFileHash(fileName, getTestCodeForFile));
    }

    const sourceChanged = sourceHashes.get(fileName) !== mutationTested.sourceFileHash;
    // mutations tested before test file hashes were recorded have no testFileHash, only their source is compared
    const { testFileHash } = mutationTested;
    const testChanged = testFileHash !== undefined && testHashes.get(fileName) !== testFileHash;

    if (sourceChanged || testChanged) {
      log.info({ id, sourceChanged, testChanged }, 'source or test file changed, marking mutation untested');
      mutations[id] = { ...mutation, mutationTested: { ...mutationTested, tested: false } };
    }
  }
};

export const retestMutations = async (mutations: MutationState['mutations']) => {
  const existingIssues = Object.values(mutations).filter(({ issueCreated }) => Boolean(issueCreated));
  log.info({ existingIssues }, 'retesting mutations for existing issues');

  for (const mutation of existingIssues) {
    const mutationResult = await runMutation(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
  }

  return mutations;
};

// should be private or in a separate file but for testing purposes we export it
export const determineMutationsToRun = (mutations: MutationState, markedAsCompleted: { mutationId: string }[]) => {
  const mutationsToTest = Object.values(mutations.mutations).filter(({ mutationTested }) => !mutationTested?.tested);

  const alwaysTest = mutationsToTest.filter(
    (mutation) => mutation.id && markedAsCompleted.map((mut) => mut.mutationId).includes(mutation.id),
  );

  const extra = mutationsToTest.filter((mut) => !alwaysTest.includes(mut));

  log.info(
    { mutationsToTest: mutationsToTest.map((mut) => mut.id), markedAsCompleted, alwaysTest, config },
    'running mutations',
  );

  return [...alwaysTest, ...extra.slice(0, config.mutationsToTestInOneRun - alwaysTest.length)];
};

export const runMutations = async (mutations: MutationState, markedAsCompleted: { mutationId: string }[]) => {
  const mutationsToTest = determineMutationsToRun(mutations, markedAsCompleted);
  config.mutationsTestedInLastRun = 0;

  for (const mutation of mutationsToTest) {
    const mutationResult = await runMutation(mutation);
    mutations.mutations[`${mutationResult.id}`] = mutationResult;
    config.mutationsTestedInLastRun++;
  }

  config.lastRun = DATE();

  return { ...mutations, config };
};
