export const getIssueBody = (mutation: Mutation) =>
  `Mutation location: "${mutation.fileName}:${mutation.line}"

${mutation.codeLocationLink ? mutation.codeLocationLink : ''}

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
