import { getMutationState, saveMutationState } from '../state/state';
import { getSourceFiles } from '../util/files';
import { getMutationsForFiles } from './mutate';

export const runMutationFinding = async () => {
  console.log('starting mutation process');
  const sourceFiles = await getSourceFiles();

  if (sourceFiles.length === 0) {
    console.log('no files to mutate');
    return {};
  }

  const mutationsForCurrentSourceFiles = getMutationsForFiles(sourceFiles);

  console.log('merging old and new mutations');
  const existingMutationState = getMutationState();

  const mutations = {
    ...mutationsForCurrentSourceFiles,
    ...existingMutationState,
  };

  const oldMutations = Object.keys(existingMutationState).filter(
    (existingKey) =>
      !Object.keys(mutationsForCurrentSourceFiles).includes(existingKey),
  );

  for (const oldMutation of oldMutations) {
    console.log('deleting mutation', oldMutation.fileName);
    delete mutations[oldMutation];
  }

  saveMutationState(mutations);

  console.log('mutations found', mutations);
  return mutations;
};
