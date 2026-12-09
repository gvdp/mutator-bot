/**
 * Builds the body of a ```diff block: lines removed from `original` get a `-` prefix,
 * lines added in `mutated` a `+` prefix and unchanged lines a single space (line-based LCS diff).
 */
export const getLineDiff = (original: string, mutated: string) => {
  const a = original.split('\n');
  const b = mutated.split('\n');

  // lcs[i][j] = length of the longest common subsequence of a[i..] and b[j..]
  const lcs: number[][] = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }

  const lines: string[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      lines.push(` ${a[i]}`);
      i++;
      j++;
    } else if (j >= b.length || (i < a.length && lcs[i + 1][j] >= lcs[i][j + 1])) {
      lines.push(`-${a[i]}`);
      i++;
    } else {
      lines.push(`+${b[j]}`);
      j++;
    }
  }

  return lines.join('\n');
};

export const getIssueBody = (mutation: Mutation) =>
  `Mutation location: "${mutation.fileName}:${mutation.line}"

${mutation.codeLocationLink ? mutation.codeLocationLink : ''}

Original statement:
\`\`\`
${mutation.text}
\`\`\`

Mutated code:
\`\`\`diff
${getLineDiff(mutation.text, mutation.mutatedStatement ?? '')}
\`\`\`
`.replaceAll(`"`, `'`);

export const getIssueTitle = (mutation: Mutation) => `Mutation survived in ${mutation.fileName} (${mutation.id})`;
