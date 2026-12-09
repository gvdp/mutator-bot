import { getIssueBody } from './issue-body.js';
import test from 'ava';

const MUTATION: Mutation = {
  id: '9b0226a283dd6e97c241e65bdf76a866',
  type: 'binary_expression',
  text: 'val === 3',
  startIndex: 10,
  endIndex: 17,
  line: 10,
  fileName: 'test/source.js',
  mutationTested: {
    tested: true,
    sourceFileHash: 'sha',
    date: '2023-10-01T00:00:00Z',
    testCommand: 'npm test',
  },
  mutatedStatement: 'val !== 3',
  mutationSurvived: false,
  issueCreated: undefined,
  codeLocationLink: 'https://github.com/username/repo/blob/sha/test/source.js#L10',
};

test('shows the mutated code as a diff block, keeping location, link and original statement', (t) => {
  t.is(
    getIssueBody(MUTATION),
    `Mutation location: 'test/source.js:10'

https://github.com/username/repo/blob/sha/test/source.js#L10

Original statement:
\`\`\`
val === 3
\`\`\`

Mutated code:
\`\`\`diff
-val === 3
+val !== 3
\`\`\`
`,
  );
});

test('only marks the changed line of a multi-line mutated statement', (t) => {
  const body = getIssueBody({
    ...MUTATION,
    type: 'statement_block',
    text: 'const isThree = (val) => {\n  return val === 3;\n};',
    mutatedStatement: 'const isThree = (val) => {\n  return val !== 3;\n};',
  });

  t.true(
    body.includes(
      `Mutated code:
\`\`\`diff
 const isThree = (val) => {
-  return val === 3;
+  return val !== 3;
 };
\`\`\``,
    ),
  );
});
