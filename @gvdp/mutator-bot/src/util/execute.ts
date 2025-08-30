import { execa, parseCommandString } from 'execa';
import { logger } from './logger.js';
const log = logger('util');

const timedExeca = execa({ timeout: 50000 });

export const executeScript = async (
  script: string,
  printLogs: boolean = true,
): Promise<string | false> => {
  try {
    const commandArray = parseCommandString(script);
    log.info('executing ');
    const { stdout } = await timedExeca`${commandArray}`;
    if (printLogs) {
      log.debug(`stdout: ${stdout}`);
    }
    return stdout;
  } catch (e) {
    if (printLogs) {
      log.error(e);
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
      log.debug(args, 'executing %s ');
      const { stdout } = await timedExeca`${commandArray} ${args}`;
      return stdout;
    } catch (e) {
      log.debug(e);
      return false;
    }
  }
}
