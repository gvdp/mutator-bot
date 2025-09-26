import fs from 'node:fs';
import path from 'node:path';
import { env, getEnv } from '../../environment.js';

export const saveMutationState = (mutationState: MutationState) => {
  fs.writeFileSync(env.MUTATION_FILE, JSON.stringify(mutationState, null, 2));
};

// Todo: could be replaced by this json being stored somewhere else
export const getMutationState: () => MutationState = () => {
  const mutationsPath = path.resolve(process.cwd(), getEnv().MUTATION_FILE);
  return (
    fs.existsSync(mutationsPath)
      ? JSON.parse(fs.readFileSync(mutationsPath, 'utf8'))
      : {}
  ) as MutationState;
};
