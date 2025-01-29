import { glob } from 'glob';
import fs from 'node:fs';
import { env } from '../../environment.js';

export const getSourceFiles = async () => {
  const sourceFiles = await glob(env.FILE_GLOB, {
    ignore: 'node_modules/**',
  });
  console.log('sourceFiles', sourceFiles);
  return sourceFiles;
};

export const getCodeFromFile = (fileName: string) =>
  fs.readFileSync(fileName, 'utf8');
