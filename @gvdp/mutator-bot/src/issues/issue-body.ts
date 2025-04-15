const repoUrl = 'https://github.com/' + process.env.GITHUB_REPOSITORY;
const sha = process.env.GITHUB_SHA;

export const getIssueBody = (mutation: Mutation) =>
  `Mutation location: "${mutation.fileName}:${mutation.line}"

${
  sha && repoUrl
    ? `${repoUrl}/blob/${sha}/${mutation.fileName}#L${mutation.line}-L${
        mutation.line + 5
      }`
    : ''
}

Original statement: 
\`\`\`
${mutation.text}
\`\`\`

Mutated code:
\`\`\`
${mutation.mutatedStatement}
\`\`\`
`.replaceAll(`"`, `'`);

export const getIssueTitle = (mutation: Mutation) =>
  `Mutation survived in ${mutation.fileName} (${mutation.id})`;
