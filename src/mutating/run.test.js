// import { getCodeFromFile, getSourceFiles } from '../util/files';
// import { runMutationFinding } from './run.js';

// /* global it, expect, describe, jest */

// jest.mock('../util/files');
// jest.mock('../state/state');

// describe('Run Mutation Finding', () => {
//   // it('should not run when there are no source files', async () => {
//   //   getSourceFiles.mockReturnValue(Promise.resolve([]));

//   //   expect(await runMutationFinding()).toEqual({});
//   // });

//   // it('should return and save mutation state for all files', async () => {
//   //   getSourceFiles.mockReturnValue(
//   //     Promise.resolve(['source-file.js', 'other-file.js']),
//   //   );
//   //   getCodeFromFile.mockImplementation((fileName) => {
//   //     if (fileName === 'source-file.js') return 'const a = 1 === 2';
//   //     if (fileName === 'other-file.js') return 'const b = 1 === 3';
//   //     return '';
//   //   });

//   //   const expected = {
//   //     '3cfa7ef50c367dad04dfd3cd5e7b97ed': {
//   //       fileName: 'other-file.js',
//   //       id: '3cfa7ef50c367dad04dfd3cd5e7b97ed',
//   //       index: 10,
//   //       line: 0,
//   //       text: '1 === 3',
//   //       type: 'binary_===',
//   //     },
//   //     '5b8d26595627c631b6860b6a2947a5d9': {
//   //       fileName: 'source-file.js',
//   //       id: '5b8d26595627c631b6860b6a2947a5d9',
//   //       index: 10,
//   //       line: 0,
//   //       mutationTested: true,
//   //       text: '1 === 2',
//   //       type: 'binary_===',
//   //     },
//   //   };
//   //   expect(
//   //     await runMutationFinding({
//   //       someId: {
//   //         fileName: 'source-file.js',
//   //         id: 'someId',
//   //         index: 10,
//   //         mutationTested: false,
//   //         text: '1 === 2',
//   //         type: 'binary_===',
//   //       },
//   //       '5b8d26595627c631b6860b6a2947a5d9': {
//   //         fileName: 'source-file.js',
//   //         id: '5b8d26595627c631b6860b6a2947a5d9',
//   //         index: 10,
//   //         mutationTested: true,
//   //         text: '1 === 2',
//   //         type: 'binary_===',
//   //       },
//   //     }),
//   //   ).toEqual(expected);
//   // });
// });
