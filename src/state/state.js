import fs from 'node:fs';
import path from 'node:path';

export const saveMutationState = (mutationState) => {
  fs.writeFileSync('./mutations.json', JSON.stringify(mutationState, null, 2));
};

// Todo: could be replaced by this json being stored somewhere else
export const getMutationState = () => {
  const mutationsPath = path.resolve(process.cwd(), 'mutations.json');
  console.log('mutationsPath', mutationsPath);
  return fs.existsSync(mutationsPath)
    ? JSON.parse(fs.readFileSync(mutationsPath, 'utf8'))
    : {};
};
