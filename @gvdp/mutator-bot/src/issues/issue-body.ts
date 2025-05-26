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
// todo: highlight the line of the mutated statement in the full source

export const getIssueTitle = (mutation: Mutation) =>
  `Mutation survived in ${mutation.fileName} (${mutation.id})`;
