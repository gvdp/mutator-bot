import { getClient } from '../client/client.js';
import { env } from '../../environment.js';

export const updateDashboardIssue = async (mutations: MutationState) => {
  const client = getClient(env);

  const issues = Object.values(mutations);

  const killed = Object.groupBy(
    issues.filter(
      (mutation) =>
        mutation.mutationTested?.tested && !mutation.mutationSurvived,
    ),
    (mutation) => mutation.fileName,
  );

  const survived = issues.filter(
    (mutation) => mutation.mutationTested?.tested && mutation.mutationSurvived,
  );

  const notTested = issues.filter((mutation) => !mutation.mutationTested);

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
      return `- **${mutation.type}** ${mutation.fileName} : ${mutation.text}`;
    })
    .join('\n');

  const survivedTexts = survived
    .map((mutation) => {
      return `- **${mutation.type}** ${mutation.fileName} : ${mutation.text} - ${mutation.issueCreated ? 'ISSUE CREATED' : 'SURVIVED'}`;
    })
    .join('\n');

  const dbContent = `
# Mutator Bot Dashboard

## Mutation Testing Dashboard

### Total Mutations: ${issues.length}

### Survived Mutations: ${survived.length}

${survivedTexts}

### Not tested Mutations: ${notTested.length}

${notTestedTexts}

### Killed Mutations: ${Object.values(killed).flat().length}

${killedTexts}
  `;

  const dbIssue = await client.getDashboardIssue();

  console.log('updating dashboard content', dbIssue?.id, dbContent);

  if (!dbIssue) {
    const newdbIssue = await client.createDashboardIssue(dbContent);
    await client.updateIssue(dbContent, newdbIssue);
    return;
  }

  await client.updateIssue(dbContent, dbIssue.id);
};
