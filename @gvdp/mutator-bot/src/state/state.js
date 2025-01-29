import fs from 'node:fs';
import path from 'node:path';

const mutationFile = process.env.MUTATION_FILE || 'mutations.json';

export const saveMutationState = (mutationState) => {
  fs.writeFileSync(mutationFile, JSON.stringify(mutationState, null, 2));
};

// Todo: could be replaced by this json being stored somewhere else
export const getMutationState = () => {
  const mutationsPath = path.resolve(process.cwd(), mutationFile);
  console.log('mutationsPath', mutationsPath);
  return fs.existsSync(mutationsPath)
    ? JSON.parse(fs.readFileSync(mutationsPath, 'utf8'))
    : {};
};
