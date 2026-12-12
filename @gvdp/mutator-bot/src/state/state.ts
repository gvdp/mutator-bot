import fs from 'node:fs';
import path from 'node:path';
import { getEnv } from '../../environment.js';

const getMutationFilePath = () => path.resolve(process.cwd(), getEnv().MUTATION_FILE);

export const saveMutationState = (mutationState: MutationState) => {
  fs.writeFileSync(getMutationFilePath(), JSON.stringify(mutationState, null, 2));
};

// Todo: could be replaced by this json being stored somewhere else
export const getMutationState: () => MutationState = () => {
  const mutationsPath = getMutationFilePath();
  return (fs.existsSync(mutationsPath) ? JSON.parse(fs.readFileSync(mutationsPath, 'utf8')) : {}) as MutationState;
};
