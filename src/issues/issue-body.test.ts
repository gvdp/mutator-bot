import { getIssueBody } from './issue-body';
import {expect} from '@jest/globals'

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

function textMatches(a: string, b: string) {
  const isAString = typeof a ===  'string';
  const isBString = typeof b ===  'string';

  const strippedA = a.replaceAll(/^ /g, '').replaceAll(/^$\n/gm, '');
  const strippedB = a.replaceAll(/^ /g, '').replaceAll(/^$\n/gm, '');
  if (isAString && isBString) {
    return strippedA === strippedB;
  }
  return false;
}

expect.addEqualityTesters([textMatches]);

test('should transform mutation into readable issue body', () => {
  
  expect(getIssueBody(MUTATION, {})).toEqual(
    `Mutation location: 'test/source.js:10'
      Original statement: 
      \`\`\`
      val === 3
      \`\`\`

      Mutated code:
      \`\`\`
      const isThree = (val) => {\n  return val !== 3;\n};
      \`\`\`
`,
  );
});
