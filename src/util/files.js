import glob from 'glob';
const sourceGlob = process.env.FILE_GLOB || '**/test/!(*.test).js';

export const getSourceFiles = async () => {
  const sourceFiles = await glob(sourceGlob, {
    ignore: 'node_modules/**',
  });
  console.log('sourceFiles', sourceFiles);
  return sourceFiles;
};
