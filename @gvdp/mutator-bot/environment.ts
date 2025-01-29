import { bool, str, cleanEnv } from 'envalid';

export const env = cleanEnv(process.env, {
  CREATE_ISSUES: bool({ default: false }),
  SAVE_UNMATCHED: bool({ default: false }),
  FILE_GLOB: str({ devDefault: '**/test/!(*.test)+(.js|.ts)' }),
});
