import { getIssueBody } from './issue-body.js';
// Todo; these globals should be defined centrally, also shoule be consistently test or it

/* global test, expect */

const MUTATION = {
  id: '9b0226a283dd6e97c241e65bdf76a866',
  type: 'binary_expression',
  text: 'val === 3',
  index: 36,
  line: 10,
  fileName: 'test/source.js',
  mutationTested: true,
  mutatedStatement: 'const isThree = (val) => {\n  return val !== 3;\n};',
  mutationSurvived: false,
  issueCreated: undefined,
};

test('should transform mutation into readable issue body', () => {
  // Todo: make a matcher here which ignores white space
  expect(getIssueBody(MUTATION)).toEqual(`Mutation location: 'test/source.js:10'

Original statement: 
\`\`\`
val === 3
\`\`\`

Mutated code:
\`\`\`
const isThree = (val) => {\n  return val !== 3;\n};
\`\`\`
`);
});
