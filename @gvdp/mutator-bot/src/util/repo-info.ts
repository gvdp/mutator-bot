// todo: make this Github and/or env variable independent
const repoUrl = 'https://github.com/' + process.env.GITHUB_REPOSITORY;
// const sha = process.env.GITHUB_SHA;

export const getRepoUrl = () => {
  // return `${repoUrl}/blob/${sha}`;
  return `${repoUrl}/tree/main`;
};
