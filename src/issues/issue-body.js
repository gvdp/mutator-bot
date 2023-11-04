const repoUrl = 'https://github.com/gvdp/mutator-bot';
const sha = process.env.GITHUB_SHA;

export const getIssueBody = (mutation) =>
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
