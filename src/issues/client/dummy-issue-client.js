import { getMutationState } from '../../state/state.js';
import { getIssueBody } from '../issue-body.js';
import { BaseClient } from './base-client.js';

export class DummyIssueClient extends BaseClient {
  list = async () => {
    const mutations = getMutationState();

    return Object.values(mutations)
      .filter(({ issueCreated }) => Boolean(issueCreated))
      .map(({ issueCreated }) => issueCreated);
  };

  close = async (issueKey) => {
    console.log('closing dummy issue', issueKey);
  };

  create = async (mutation) => {
    console.log('creating issue for', mutation);

    const createdIsse = `Dummy issue ${mutation.id}`;

    return createdIsse.replaceAll('\n', '');
  };

  update = async (mutation, issueKey) => {
    console.log(
      'updating dummy issue',
      issueKey,
      'with',
      getIssueBody(mutation, {}),
    );
  };
}
