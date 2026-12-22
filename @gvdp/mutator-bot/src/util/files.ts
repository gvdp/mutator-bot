import { glob } from 'glob';
import fs from 'node:fs';
import { env } from '../../environment.js';

export const getSourceFiles = async () => {
  const sourceFiles = await glob(env.FILE_GLOB, {
    ignore: 'node_modules/**',
  });
  // glob returns files in no guaranteed order, and the order decides which mutations are tested first
  return sourceFiles.sort();
};

export const getCodeFromFile = (fileName: string) => fs.readFileSync(fileName, 'utf8');

const TEST_FILE_EXTENSIONS = ['ts', 'js', 'mts', 'mjs', 'cts', 'cjs', 'tsx', 'jsx'];

// the co-located test file of `src/foo.ts` is `src/foo.test.<ext>`, e.g. `src/foo.test.ts` or `src/foo.test.mjs`
export const getCoLocatedTestCode = (fileName: string): string | undefined => {
  const withoutExtension = fileName.replace(/\.[^./]+$/, '');
  const testFile = TEST_FILE_EXTENSIONS.map((extension) => `${withoutExtension}.test.${extension}`).find((file) =>
    fs.existsSync(file),
  );
  return testFile ? fs.readFileSync(testFile, 'utf8') : undefined;
};
