import { bool, cleanEnv } from 'envalid';

export const env = cleanEnv(process.env, {
  CREATE_ISSUES: bool({ default: false }),
});
