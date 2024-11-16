import { exec } from 'node:child_process';

export const executeScript = async (script: string): Promise<string | false> =>
  new Promise((resolve) => {
    console.log('executing', script);
    const minutes = 1000 * 60;
    exec(script, { timeout: Number(minutes) }, (error, stdout) => {
      if (error) {
        console.debug(`error: ${error.message}`);
        // console.debug(stderr)
        resolve(false);
        return;
      }

      // console.debug(`stdout: ${stdout}`);
      // console.log('script executed succesfully');

      resolve(stdout);
    });
  });

export class ScriptUtil {
  async executeScript(script: string): Promise<false | string> {
    return new Promise((resolve) => {
      console.log('executing', script);
      const minutes = 1000 * 60;
      exec(script, { timeout: Number(minutes) }, (error, stdout) => {
        if (error) {
          console.debug(`error: ${error.message}`);
          // console.debug(stderr)
          resolve(false);
          return;
        }

        // console.debug(`stdout: ${stdout}`);
        // console.log('script executed succesfully');

        resolve(stdout);
      });
    });
  }
}
