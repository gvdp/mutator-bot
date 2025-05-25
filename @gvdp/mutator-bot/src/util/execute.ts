import { execa, parseCommandString } from 'execa';

const timedExeca = execa({ timeout: 50000 });

export const executeScript = async (
  script: string,
  printLogs: boolean = true,
): Promise<string | false> => {
  try {
    const commandArray = parseCommandString(script);
    console.log('executing ', script, commandArray);
    const { stdout } = await timedExeca`${commandArray}`;
    if (printLogs) {
      console.debug(`stdout: ${stdout}`);
    }
    return stdout;
  } catch (e) {
    if (printLogs) {
      console.error(e);
    }
    return false;
  }
};

export class ScriptUtil {
  async executeScript(
    script: string,
    args: string[] = [],
  ): Promise<false | string> {
    try {
      const commandArray = parseCommandString(script);
      // todo: add verbose option to make these show
      console.log('executing ', commandArray, args);
      // console.debug(`stdout: ${stdout}`);
      const { stdout } = await timedExeca`${commandArray} ${args}`;
      return stdout;
    } catch (e) {
      console.error(e);
      return false;
    }
  }
}
