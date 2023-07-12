export const getIssueBody = (mutation) => {
  // todo: add the complete source file? Or at least some more context?
  // todo: correctly add code formatting
  // todo: add a link to the source code on gh / glab / whatever?
  return `Mutation location: ${mutation.fileName} - ${mutation.index}

Original statement: "${mutation.text}"

Mutated code:

  ${mutation.mutatedStatement}

`.replaceAll(`"`, `'`);
};
