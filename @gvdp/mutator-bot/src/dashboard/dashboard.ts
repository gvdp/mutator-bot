import { logger } from '../util/logger.js';
const log = logger('dashboard');

export const getDashboardContent = (state: MutationState) => {
  log.info('updating dashboard issue');

  const issues = Object.values(state.mutations);

  const killed = Object.groupBy(
    issues.filter((mutation) => mutation.mutationTested?.tested && !mutation.mutationSurvived),
    (mutation) => mutation.fileName,
  );

  const survived = issues.filter((mutation) => mutation.mutationTested?.tested && mutation.mutationSurvived);
  const rateLimited = survived.filter((mutation) => !mutation.issueCreated && mutation.maxIssuesPerWeekReached);
  const issueCreated = survived.filter((mutation) => mutation.issueCreated && !mutation.issueClosed);
  const issueClosed = survived.filter((mutation) => mutation.issueCreated && mutation.issueClosed);

  // matches determineMutationsToRun: a mutation reset by find-mutations keeps mutationTested with tested: false
  const notTested = issues.filter((mutation) => !mutation.mutationTested?.tested);

  const killedTexts = Object.keys(killed)
    .map((fileName) => {
      return `
<details><summary>${fileName} (${killed[fileName]?.length})</summary>
${killed[fileName]
  ?.map(
    (mutation) => `
- **${mutation.type}** ${mutation.fileName} (${mutation.mutationTested?.date}) : ${mutation.text}
`,
  )
  .join('\n')}

</details>

        `;
    })
    .join('\n');

  const notTestedTexts = notTested
    .map((mutation) => {
      return `- [ ] **${mutation.type}** ${mutation.fileName} (L${mutation.line}) : ${mutation.text} <!-- mutation-id: ${mutation.id} -->`;
    })
    .join('\n');

  const issueCreatedText = issueCreated
    .map((mutation) => {
      return `- [**${mutation.type}** ${mutation.fileName} : ${mutation.text} - ISSUE CREATED](${mutation.issueCreated})`;
    })
    .join('\n');

  const issueClosedText = issueClosed
    .map((mutation) => {
      return `- [**${mutation.type}** ${mutation.fileName} : ${mutation.text} - ISSUE CLOSED](${mutation.issueCreated})`;
    })
    .join('\n');

  const rateLimitedText = rateLimited
    .map((mutation) => {
      return `- [ ] **${mutation.type}** ${mutation.fileName} (L${mutation.line}) : ${mutation.text} <!-- mutation-id: ${mutation.id} -->`;
    })
    .join('\n');

  const dbContent = `
# Mutator Bot Dashboard

## Mutation Testing Dashboard

### Total Mutations: ${issues.length}

### Survived Mutations: ${survived.length}

#### Issue created

${issueCreatedText}

#### Issue closed

${issueClosedText}

#### Rate limited (max issues per week reached)

${rateLimitedText}

### Not tested Mutations: ${notTested.length}

Last test - ${state.config.lastRun} // tested: ${state.config.mutationsTestedInLastRun}/${state.config.mutationsToTestInOneRun}

${notTestedTexts}

### Killed Mutations: ${Object.values(killed).flat().length}

${killedTexts}
  `;

  return dbContent;
};
