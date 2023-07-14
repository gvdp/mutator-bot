import fs from 'node:fs';
import path from 'node:path';

export const saveMutationState = (mutationState) => {
  fs.writeFileSync('./mutations.json', JSON.stringify(mutationState, null, 2));
};

// todo: could be replaced by this json being stored somewhere else
export const getMutationState = () => {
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
