import { getMutationState } from '../../state/state.js';
import { getIssueBody } from '../issue-body';

export class DummyIssueClient implements BaseClient {
  list = async () => {
    const mutations = getMutationState();

    return Object.values(mutations)
      .filter(({ issueCreated }) => Boolean(issueCreated))
      .map(({ issueCreated }) => issueCreated || '');
  };

  close = async (issueKey: string) => {
    console.log('closing dummy issue', issueKey);
  };

  create = async (mutation: Mutation) => {
    console.log('creating issue for', mutation);

    const createdIssue = `Dummy issue ${mutation.id}`;

    return createdIssue.replaceAll('\n', '');
  };

  update = async (mutation: Mutation, issueKey: string) => {
    console.log(
      'updating dummy issue',
      issueKey,
      'with',
      getIssueBody(mutation, {}),
    );
  };
}
