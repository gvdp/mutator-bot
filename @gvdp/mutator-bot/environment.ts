import { bool, str, cleanEnv } from 'envalid';

export const getEnv = () =>
  cleanEnv(process.env, {
    CREATE_ISSUES: bool({ default: false }),
    SAVE_UNMATCHED: bool({ default: false }),
    FILE_GLOB: str({ devDefault: '**/test/!(*.test)+(.js|.ts)' }),
    MUTATION_FILE: str({ default: 'mutations.json' }),
  });

export const env = getEnv();
