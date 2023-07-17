import fs from 'node:fs';
import glob from 'glob';

const sourceGlob = process.env.FILE_GLOB || '**/test/*!(*.test).+(js|ts)';

export const getSourceFiles = async () => {
  const sourceFiles = await glob(sourceGlob, {
    ignore: 'node_modules/**',
  });
  console.log('sourceFiles', sourceFiles);
  return sourceFiles;
};

export const getCodeFromFile = (fileName) => fs.readFileSync(fileName, 'utf8');
