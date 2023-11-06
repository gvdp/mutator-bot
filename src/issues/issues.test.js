import { updateIssuesForMutations } from './issues.ts';

/* global test, expect, jest, describe */

const mockClose = jest.fn();

jest.mock('./client/client', () => ({
  getClient: () => ({
    list: () => Promise.resolve([]),
    close: mockClose,
  }),
}));

const MUTATION = {
  id: '9b0226a283dd6e97c241e65bdf76a866',
  type: 'binary_expression',
  text: 'val === 3',
  index: 36,
  fileName: 'test/source.js',
  mutationTested: true,
  mutatedStatement: 'const isThree = (val) => {\n  return val !== 3;\n};',
  mutationSurvived: false,
};

describe('issues', () => {
  test('should delete issue if it exists but now the mutation does not survive anymore', async () => {
    const newMutations = await updateIssuesForMutations({
      '9b0226a283dd6e97c241e65bdf76a866': {
        ...MUTATION,
        mutationSurvived: false,
        issueCreated: `https://github.com/gvdp/what-to-do/issues/644\n`,
      },
    });

    expect(mockClose).toHaveBeenCalledWith('644');
    expect(newMutations).toEqual({
      '9b0226a283dd6e97c241e65bdf76a866': MUTATION,
    });
  });
});
