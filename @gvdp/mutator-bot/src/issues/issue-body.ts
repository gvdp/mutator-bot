export const getIssueBody = (
  mutation: Mutation,
  { sha, repoUrl }: { sha?: string; repoUrl?: string },
) =>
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
