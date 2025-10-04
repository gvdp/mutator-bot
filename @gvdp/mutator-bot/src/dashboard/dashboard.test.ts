import { getDashboardContent } from './dashboard.js';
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

test('creates a text for dashboard content', (t) => {
  t.is(
    getDashboardContent({
      mutations: { test: MUTATION },
      config: {
        maxConcurrentOpenIssues: 0,
        maxIssuesPerWeek: 0,
        mutationsToTestInOneRun: 0,
      },
    }),
    `
# Mutator Bot Dashboard

## Mutation Testing Dashboard

### Total Mutations: 1

### Survived Mutations: 0

#### Issue created



#### Rate limited (max issues per week reached)



### Not tested Mutations: 0

Last test - undefined // tested: undefined/0



### Killed Mutations: 1


<details><summary>test/source.js (1)</summary>

- **binary_expression** test/source.js (2023-10-01T00:00:00Z) : val === 3


</details>

        
  `,
  );
});
