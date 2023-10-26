import { getMutationState, saveMutationState } from '../state/state';
import { getCodeFromFile, getSourceFiles } from '../util/files';
import { runMutationFinding } from './run.js';

/* global it, expect, describe, jest */

jest.mock('../util/files');
jest.mock('../state/state');

describe('Run Mutation Finding', () => {
  it('should not run when there are no source files', async () => {
    getSourceFiles.mockReturnValue([]);

    expect(await runMutationFinding()).toEqual({});
  });

  it('should return and save mutation state for all files', async () => {
    getSourceFiles.mockReturnValue(['source-file.js', 'other-file.js']);
    getMutationState.mockReturnValue({
      someId: {
        fileName: 'source-file.js',
        id: 'someId',
        index: 10,
        mutationTested: false,
        text: '1 === 2',
        type: 'binary_===',
      },
      bfc02cd572db0fb838bd1d8a8b29238a: {
        fileName: 'source-file.js',
        id: 'bfc02cd572db0fb838bd1d8a8b29238a',
        index: 10,
        mutationTested: true,
        text: '1 === 2',
        type: 'binary_===',
      },
    });
    getCodeFromFile.mockImplementation((fileName) => {
      if (fileName === 'source-file.js') return 'const a = 1 === 2';
      if (fileName === 'other-file.js') return 'const b = 1 === 3';
      return '';
    });

    const expected = {
      bfc02cd572db0fb838bd1d8a8b29238a: {
        fileName: 'source-file.js',
        id: 'bfc02cd572db0fb838bd1d8a8b29238a',
        index: 10,
        mutationTested: true,
        text: '1 === 2',
        type: 'binary_===',
      },
      f14016805e1d2ff5b447e466fdfeae04: {
        fileName: 'other-file.js',
        id: 'f14016805e1d2ff5b447e466fdfeae04',
        index: 10,
        mutationTested: false,
        text: '1 === 3',
        type: 'binary_===',
      },
    };
    expect(await runMutationFinding()).toEqual(expected);
    expect(saveMutationState).toHaveBeenCalledWith(expected);
  });
});
