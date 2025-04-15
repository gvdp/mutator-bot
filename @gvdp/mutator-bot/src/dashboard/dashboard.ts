import { getClient } from '../client/client.js';
import { env } from '../../environment.js';

export const updateDashboardIssue = async (mutations: MutationState) => {
  const client = getClient(env);
  // console.log('mutations', mutations);

  const issueList = Object.values(mutations)
    .map((mutation) => {
      return `- ${mutation.fileName} (${mutation.type}): ${mutation.mutatedStatement} - ${mutation.mutationSurvived ? (mutation.issueCreated ? 'ISSUE CREATED' : 'SURVIVED') : 'KILLED'}`;
    })
    .join('\n');
  const dbContent = `
# Mutator Bot Dashboard

## Mutation Testing Dashboard
  ${issueList}
  `;

  const dbIssue = await client.getDashboardIssue();

  console.log('updating dashboard content', dbContent, dbIssue?.id);

  if (!dbIssue) {
    const newdbIssue = await client.createDashboardIssue(dbContent);
    client.updateDashboardIssue(newdbIssue, dbContent);
    return;
  }

  client.updateDashboardIssue(dbIssue.id, dbContent);
};
