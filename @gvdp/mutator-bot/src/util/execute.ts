import { execa, parseCommandString } from 'execa';

const timedExeca = execa({ timeout: 50000 });

export const executeScript = async (
  script: string,
): Promise<string | false> => {
  try {
    const commandArray = parseCommandString(script);
    console.log('executing ', script, commandArray);
    const { stdout } = await timedExeca`${commandArray}`;
    console.debug(`stdout: ${stdout}`);
    return stdout;
  } catch (e) {
    console.error(e);
    return false;
  }
};

export class ScriptUtil {
  async executeScript(script: string): Promise<false | string> {
    try {
      const commandArray = parseCommandString(script);
      // todo: add verbose option to make these show
      // console.log('executing ', script, commandArray);
      // console.debug(`stdout: ${stdout}`);
      const { stdout } = await timedExeca`${commandArray}`;
      return stdout;
    } catch (e) {
      console.error(e);
      return false;
    }
  }
}
