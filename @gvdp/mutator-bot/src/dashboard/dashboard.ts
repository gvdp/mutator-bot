import { getClient } from '../client/client.js';

export const updateDashboardIssue = async (mutations: MutationState) => {
  const client = getClient();
  // console.log('mutations', mutations);
  const dbContent = Object.values(mutations)
    .map((mutation) => {
      console.log('mutation.fileName', mutation.fileName);
      return mutation.fileName;
    })
    .join('\n');

  const dbISsue = await client.getDashboardIssue();
  if (!dbISsue) {
    const newdbIssue = await client.createDashboardIssue();
    client.updateDashboardIssue(newdbIssue, dbContent);
    return;
  }

  client.updateDashboardIssue(dbISsue.id, dbContent);
};
