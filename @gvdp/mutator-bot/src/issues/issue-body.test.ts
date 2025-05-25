import { getIssueBody } from './issue-body.js';
import test from 'ava';

const MUTATION: Mutation = {
  id: '9b0226a283dd6e97c241e65bdf76a866',
  type: 'binary_expression',
  text: 'val === 3',
  index: 36,
  line: 10,
  fileName: 'test/source.js',
  mutationTested: {
    tested: true,
    sourceFileHash: 'sha',
    date: '2023-10-01T00:00:00Z',
    testCommand: 'npm test',
  },
  mutatedStatement: 'const isThree = (val) => {\n  return val !== 3;\n};',
  mutationSurvived: false,
  issueCreated: undefined,
  codeLocationLink:
    'https://github.com/username/repo/blob/sha/test/source.js#L10',
};

test('should transform mutation into readable issue body', (t) => {
  t.is(
    getIssueBody(MUTATION)
      .replaceAll(/^ /g, '')
      .replaceAll(/^$\n/gm, '')
      .replaceAll(' ', ''),
    `Mutation location: 'test/source.js:10'
      https://github.com/username/repo/blob/sha/test/source.js#L10
      Original statement: 
      \`\`\`
      val === 3
      \`\`\`

      Mutated code:
      \`\`\`
      const isThree = (val) => {\n  return val !== 3;\n};
      \`\`\`
`
      .replaceAll(/^ /g, '')
      .replaceAll(/^$\n/gm, '')
      .replaceAll(' ', ''),
  );
});
