import { getIssueBody } from './issue-body.js';
import test from 'ava';
import { mutationFactory } from '../test-utils/mutation-factory.js';

const MUTATION = mutationFactory({ mutatedStatement: 'val !== 3', mutationSurvived: false });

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
