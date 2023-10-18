import { exec } from 'node:child_process';

export const executeScript = async (script) =>
  new Promise((resolve) => {
    console.log('execute', script);
    exec(script, (error, stdout, stderr) => {
      if (error) {
        console.log(`error: ${error.message}`, stderr);
        resolve(false);
        return;
      }

      // console.debug(`stdout: ${stdout}`);
      console.log('script executed succesfully');

      resolve(stdout);
    });
  });
