import { execa, parseCommandString } from 'execa';
import { logger } from './logger.js';
const log = logger('util');

const timedExeca = execa({ timeout: 50000 });

export const executeScript = async (script: string): Promise<string | false> => {
  try {
    const commandArray = parseCommandString(script);
    log.info({ script }, 'executing script');
    const { stdout } = await timedExeca`${commandArray}`;
    log.debug({ stdout }, 'script succeeded');
    return stdout;
  } catch (e) {
    log.debug(e, 'script failed');
    return false;
  }
};

export class ScriptUtil {
  async executeScript(script: string, args: string[] = []): Promise<string> {
    try {
      const commandArray = parseCommandString(script);
      log.debug(args, 'executing %s ');
      const { stdout } = await timedExeca`${commandArray} ${args}`;
      return stdout;
    } catch (e) {
      log.debug(e);
      throw e;
    }
  }
}
