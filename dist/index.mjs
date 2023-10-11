#!/usr/bin/env node
import $eAW8K$nodefs from 'node:fs';
import { exec as $eAW8K$exec } from 'node:child_process';
import $eAW8K$nodecrypto from 'node:crypto';
import $eAW8K$treesitter from 'tree-sitter';
import $eAW8K$treesitterjavascript from 'tree-sitter-javascript';
import $eAW8K$treesittertypescript from 'tree-sitter-typescript';
import $eAW8K$glob from 'glob';
import $eAW8K$nodepath from 'node:path';

// Todo: fix these imports so the .js is not needed
// Todo: this will become an interface , could be issues in Github, Gitlab, anything ...

const $9c0e5609ed1d7ea2$export$9087f1a05b437404 = async (script) =>
  new Promise((resolve) => {
    (0, $eAW8K$exec)(script, (error, stdout, stderr) => {
      if (error) {
        console.log(`error: ${error.message}`, stderr);
        resolve(false);
        return;
      }
      console.debug(`stdout: ${stdout}`);
      console.log('script executed succesfully');
      resolve(stdout);
    });
  });

// Todo: add the complete source file? Or at least some more context?
// todo: correctly add code formatting
// todo: add a link to the source code on gh / glab / whatever?
const $de3d49f3505f2b4b$export$b443de428723626 = (mutation) =>
  `Mutation location: "${mutation.fileName}:${mutation.index}"

Original statement: 
\`\`\`
${mutation.text}
\`\`\`

Mutated code:
\`\`\`
${mutation.mutatedStatement}
\`\`\`
`.replaceAll(`"`, `'`);

// Todo: replace env variables with envalid
const $c149830d050d0363$var$CREATE_ISSUES =
  process.env.CREATE_ISSUES === 'true';
const $c149830d050d0363$export$8837f4fc672e936d = async () => {
  const issueList = await (0, $9c0e5609ed1d7ea2$export$9087f1a05b437404)(
    'gh issue list --state open',
  );
  // Todo: return objects here instead of just strings
  return issueList
    .split('\n')
    .filter((issue) => issue.includes('Mutation survived'));
};
const $c149830d050d0363$export$8360e631d277ea4d = async (issueKey) => {
  await (0, $9c0e5609ed1d7ea2$export$9087f1a05b437404)(
    `gh issue close ${issueKey}`,
  );
};
const $c149830d050d0363$export$185802fd694ee1f5 = async (mutation) => {
  const body = (0, $de3d49f3505f2b4b$export$b443de428723626)(mutation);
  const tmpfile = '.tmp-issue-body';
  (0, $eAW8K$nodefs).writeFileSync(tmpfile, body);
  const createdIsse = $c149830d050d0363$var$CREATE_ISSUES
    ? await (0, $9c0e5609ed1d7ea2$export$9087f1a05b437404)(
        `gh issue create --title "Mutation survived in ${mutation.fileName} (${mutation.id})" --body-file "${tmpfile}" --assignee gvdp`,
      )
    : `Dummy issue ${mutation.id}`;
  (0, $eAW8K$nodefs).rmSync(tmpfile);
  return createdIsse.replaceAll('\n', '');
};
const $c149830d050d0363$export$722fbec263ad908a = async (
  mutation,
  issueKey,
) => {
  const body = (0, $de3d49f3505f2b4b$export$b443de428723626)(mutation);
  // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
  const tmpfile = '.tmp-issue-body';
  (0, $eAW8K$nodefs).writeFileSync(tmpfile, body);
  await (0, $9c0e5609ed1d7ea2$export$9087f1a05b437404)(
    `gh issue edit ${issueKey} --body-file ${tmpfile}`,
  );
  (0, $eAW8K$nodefs).rmSync(tmpfile);
};

const $27d105935dca4a23$var$closeObsoleteIssues = async (mutations) => {
  const existingIssues = await (0, $c149830d050d0363$export$8837f4fc672e936d)();
  console.log('existingIssues', existingIssues);
  /* eslint-disable no-await-in-loop */ for (const issue of existingIssues) {
    const mutationWithIssueKeyExists = Object.keys(mutations).some(
      (mutationKey) => issue.includes(mutationKey),
    );
    console.log(issue, mutationWithIssueKeyExists);
    if (!issue) continue;
    const issueKey = issue.split('	')[0];
    const mutationKey = Object.keys(mutations).find((mutationKey) =>
      issue.includes(mutationKey),
    );
    if (mutationWithIssueKeyExists) {
      // Todo: this should be in a separate method, has nothing to do with obsolete issues
      console.log(
        `issue ${issueKey} exists for mutation`,
        mutations[mutationKey],
      );
      console.log('updating issue with latest form of body');
      await (0, $c149830d050d0363$export$722fbec263ad908a)(
        mutations[mutationKey],
        issueKey,
      );
    } else {
      console.log('issue has key which does not exist as mutation, deleting');
      await (0, $c149830d050d0363$export$8360e631d277ea4d)(issueKey);
    }
    // Todo: remove these from mutations json too?
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};
const $27d105935dca4a23$var$closeIssuesWithKilledMutations = async (
  mutations,
) => {
  /* eslint-disable no-await-in-loop */ for (const mutation of Object.values(
    mutations,
  ).filter(
    ({ issueCreated: issueCreated, mutationSurvived: mutationSurvived }) =>
      Boolean(issueCreated) && !mutationSurvived,
  )) {
    console.log('mutation was killed, closing related issue', mutation);
    const issueKey = mutation.issueCreated
      .replaceAll('\n', '')
      .split('/')
      .pop();
    await (0, $c149830d050d0363$export$8360e631d277ea4d)(issueKey);
    delete mutation.issueCreated;
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};
const $27d105935dca4a23$export$771976587873f9a3 = async (mutations) => {
  const mutationsAfterIssueCreation =
    await $27d105935dca4a23$var$createIssuesForSurvivingMutations(mutations);
  const mutationsWithoutObsoleteIssues =
    await $27d105935dca4a23$var$closeObsoleteIssues(
      mutationsAfterIssueCreation,
    );
  return $27d105935dca4a23$var$closeIssuesWithKilledMutations(
    mutationsWithoutObsoleteIssues,
  );
};
const $27d105935dca4a23$var$createIssuesForSurvivingMutations = async (
  mutations,
) => {
  console.log('processing mutation results, creating issues if needed');
  /* eslint-disable no-await-in-loop */ // Todo: remove outdated issues if needed
  // todo: only create max number of issues, but more clever than just slicing
  for (const mutation of Object.values(mutations).filter(
    ({ mutationSurvived: mutationSurvived }) => mutationSurvived,
  )) {
    if (mutation.issueCreated) {
      console.log('issue', mutation.issueCreated, 'already exists');
      continue;
    }
    console.log('creating issue for', mutation);
    // Todo: limit to max number of issues
    const issueCreated = await (0, $c149830d050d0363$export$185802fd694ee1f5)(
      mutation,
    );
    mutations[mutation.id] = {
      ...mutation,
      issueCreated: issueCreated,
    };
    if (issueCreated) {
      // Todo: configure limit of how many issues to create
      console.log('created issue', issueCreated);
      break;
    } else throw new Error('Creating issue failed');
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};

const $10a3043c4ec198de$var$sourceGlob =
  process.env.FILE_GLOB || '**/test/*!(*.test).+(js|ts)';
const $10a3043c4ec198de$export$f6d34475a0e8221d = async () => {
  const sourceFiles = await (0, $eAW8K$glob)($10a3043c4ec198de$var$sourceGlob, {
    ignore: 'node_modules/**',
  });
  console.log('sourceFiles', sourceFiles);
  return sourceFiles;
};
const $10a3043c4ec198de$export$5f54b0fc788e33ee = (fileName) =>
  (0, $eAW8K$nodefs).readFileSync(fileName, 'utf8');

const $799a8839f5fb2342$var$parser = new (0, $eAW8K$treesitter)();
$799a8839f5fb2342$var$parser.setLanguage((0, $eAW8K$treesitterjavascript));
const $799a8839f5fb2342$var$parsersForFileExtension = {
  js: (0, $eAW8K$treesitterjavascript),
  ts: (0, $eAW8K$treesittertypescript).typescript,
};
const $799a8839f5fb2342$var$getParserForFile = (fileName) => {
  const extension = fileName.split('.')[fileName.split('.').length - 1];
  console.log('getting parser for', fileName, extension);
  const parser = $799a8839f5fb2342$var$parsersForFileExtension[extension];
  if (!parser) throw new Error(`No parser available for .${extension} file`);
  return parser;
};
// Todo: make sure this command actually works in the target repo, if it fails anyway all mutations will be automatically killed
const $799a8839f5fb2342$var$TEST_COMMAND =
  process.env.TEST_COMMAND || 'pnpm test:mutation';
const $799a8839f5fb2342$export$94d46e3680b411b6 = (mutation, sourceCode) => {
  console.log('mutating', mutation);
  // Todo: is this costly? If so group files by type and only switch when necessary
  $799a8839f5fb2342$var$parser.setLanguage(
    $799a8839f5fb2342$var$getParserForFile(mutation.fileName),
  );
  const tree = $799a8839f5fb2342$var$parser.parse(sourceCode);
  const cursor = tree.rootNode.walk();
  cursor.reset(tree.rootNode);
  cursor.gotoFirstChildForIndex(mutation.index);
  const mutationType = $799a8839f5fb2342$var$mutationTypes[mutation.type];
  const originalStatement = cursor.nodeText;
  const mutatedStatement = cursor.nodeText.replace(
    mutationType.stringToReplace,
    mutationType.replacement,
  );
  const mutatedSourceCode = sourceCode.replace(
    originalStatement,
    mutatedStatement,
  );
  console.log('mutated source code', mutatedStatement);
  return {
    mutatedStatement: mutatedStatement,
    mutatedSourceCode: mutatedSourceCode,
    originalStatement: originalStatement,
  };
};
const $799a8839f5fb2342$export$3de0d8a7e2a67195 = (sourceCode, fileName) => {
  console.log('identifyng mutations in', fileName);
  // Console.debug(sourceCode);
  $799a8839f5fb2342$var$parser.setLanguage(
    $799a8839f5fb2342$var$getParserForFile(fileName),
  );
  const tree = $799a8839f5fb2342$var$parser.parse(sourceCode);
  const mutations = [];
  const cursor = tree.walk();
  cursor.gotoFirstChild();
  let count = 0;
  do {
    // Console.debug(
    //   `cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `,
    //   cursor.nodeText,
    //   " \n ----- \n "
    // );
    const mutationType = Object.entries(
      $799a8839f5fb2342$var$mutationTypes,
    ).find(
      ([_key, { nodeType: nodeType, stringToReplace: stringToReplace }]) =>
        cursor.currentNode.type === nodeType &&
        cursor.nodeText.includes(stringToReplace),
    );
    // Console.log('found mutationType', mutationType);
    if (mutationType) {
      const mutationInfo = {
        type: mutationType[0],
        text: cursor.nodeText,
        index: cursor.currentNode.startIndex,
      };
      const id = $799a8839f5fb2342$var$getMutationHash(mutationInfo);
      mutations.push({
        id: id,
        ...mutationInfo,
      });
      // Mutations[`${id}`] = {
      //   id,
      //   ...mutationInfo,
      // };
      console.log('identified mutation', mutationInfo);
    }
    // Todo: log which nodes dont match a defined type so the mutationTypes can be expanded
    // Console.debug("children ", cursor.currentNode.childCount);
    // console.debug("next sibling ", !!cursor.currentNode.nextSibling);
    if (cursor.gotoFirstChild()) continue;
    if (cursor.gotoNextSibling()) continue;
    do
      // Console.debug("walking to parent");
      cursor.gotoParent();
    while (
      !cursor.currentNode.nextSibling &&
      cursor.currentNode !== tree.rootNode
    );
    cursor.gotoNextSibling();
    count++;
  } while (cursor.currentNode !== tree.rootNode);
  console.debug('loop took', count, 'iterations found mutations', mutations);
  return mutations;
};
const $799a8839f5fb2342$var$getMutationHash = (mutation) =>
  (0, $eAW8K$nodecrypto)
    .createHash('md5')
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`,
    )
    .digest('hex');
const $799a8839f5fb2342$export$662128ae2b41f8c4 = async (mutation) => {
  console.log('running mutation', mutation);
  const { fileName: fileName } = mutation;
  const sourceCode = (0, $eAW8K$nodefs).readFileSync(fileName, 'utf8');
  const {
    mutatedStatement: mutatedStatement,
    mutatedSourceCode: mutatedSourceCode,
  } = $799a8839f5fb2342$export$94d46e3680b411b6(mutation, sourceCode);
  if (!mutatedSourceCode) return mutation;
  (0, $eAW8K$nodefs).writeFileSync(fileName, mutatedSourceCode); // Todo: return this so its a pure function and doesnt write to disk
  console.log('running tests for mutation', mutation);
  const testSucceeded = await (0, $9c0e5609ed1d7ea2$export$9087f1a05b437404)(
    $799a8839f5fb2342$var$TEST_COMMAND,
  );
  mutation.mutationTested = true;
  mutation.mutatedStatement = mutatedStatement;
  // Todo: could also create a git worktree which we can throw away here, so we dont need to revert the file
  (0, $eAW8K$nodefs).writeFileSync(fileName, sourceCode);
  if (testSucceeded) {
    console.log('test succeeded, added surviving mutation');
    return {
      ...mutation,
      mutationSurvived: true,
    };
  }
  console.log('some test failed, mutation was killed');
  return {
    ...mutation,
    mutationSurvived: false,
  };
};
const $799a8839f5fb2342$var$mutationTypes = {
  'binary_===': {
    nodeType: 'binary_expression',
    stringToReplace: '===',
    replacement: '!==',
  },
};
const $799a8839f5fb2342$export$1283ae2e4f9683cc = (sourceFiles) =>
  sourceFiles.reduce((mutations, fileName) => {
    const sourceCode = (0, $10a3043c4ec198de$export$5f54b0fc788e33ee)(fileName);
    const mutationsForThisFile = $799a8839f5fb2342$export$3de0d8a7e2a67195(
      sourceCode,
      fileName,
    ).map((mut) => ({
      ...mut,
      fileName: fileName,
      mutationTested: false,
    }));
    const mutationMap = Object.fromEntries(
      mutationsForThisFile.map((mutation) => [mutation.id, mutation]),
    );
    return {
      ...mutations,
      ...mutationMap,
    };
  }, {});

const $4d5d200243b1b77a$export$f441c743ab9c3137 = (mutationState) => {
  (0, $eAW8K$nodefs).writeFileSync(
    './mutations.json',
    JSON.stringify(mutationState, null, 2),
  );
};
const $4d5d200243b1b77a$export$9c1a4d5435a29982 = () => {
  const mutationsPath = (0, $eAW8K$nodepath).resolve(
    process.cwd(),
    'mutations.json',
  );
  console.log('mutationsPath', mutationsPath);
  return (0, $eAW8K$nodefs).existsSync(mutationsPath)
    ? JSON.parse((0, $eAW8K$nodefs).readFileSync(mutationsPath, 'utf8'))
    : {};
};

// todo: make configurable
const $26a19580700d7c48$var$MAX_ISSUES = 1;
const $26a19580700d7c48$var$runEntireProcess = async () => {
  console.log('starting mutation process');
  const sourceFiles = await (0, $10a3043c4ec198de$export$f6d34475a0e8221d)();
  if (sourceFiles.length === 0) {
    console.log('no files to mutate');
    return;
  }
  const mutationsForCurrentSourceFiles = (0,
  $799a8839f5fb2342$export$1283ae2e4f9683cc)(sourceFiles);
  console.log('merging old and new mutations');
  const existingMutationState = (0,
  $4d5d200243b1b77a$export$9c1a4d5435a29982)();
  const mutations = {
    ...mutationsForCurrentSourceFiles,
    ...existingMutationState,
  };
  console.log('mutations after merge', mutations);
  const oldMutations = Object.keys(existingMutationState).filter(
    (existingKey) =>
      !Object.keys(mutationsForCurrentSourceFiles).includes(existingKey),
  );
  console.log('old mutations', oldMutations);
  for (const oldMutation of oldMutations) delete mutations[oldMutation];
  (0, $4d5d200243b1b77a$export$f441c743ab9c3137)(mutations);
  console.log('mutations found', mutations);
  if (!Object.values(mutations)) {
    console.log('no mutations, exiting');
    return;
  }
  const existingIssues = Object.values(mutations).filter(
    ({ issueCreated: issueCreated }) => Boolean(issueCreated),
  );
  for (const mutation of existingIssues) {
    /* eslint-disable no-await-in-loop */ const mutationResult = await (0,
    $799a8839f5fb2342$export$662128ae2b41f8c4)(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
    /* eslint-enable no-await-in-loop */
  }
  (0, $4d5d200243b1b77a$export$f441c743ab9c3137)(mutations);
  if (existingIssues.length < $26a19580700d7c48$var$MAX_ISSUES)
    // todo: this should run in a separate process, on a schedule, so it wont overload CI when there are many
    for (const mutation of Object.values(mutations).filter(
      ({ mutationTested: mutationTested }) => !mutationTested,
    )) {
      /* eslint-disable no-await-in-loop */ const mutationResult = await (0,
      $799a8839f5fb2342$export$662128ae2b41f8c4)(mutation);
      mutations[`${mutationResult.id}`] = mutationResult;
      /* eslint-enable no-await-in-loop */ if (
        mutationResult.mutationSurvived
      ) {
        console.log('found a surviving mutation, exiting');
        break;
      }
    }
  (0, $4d5d200243b1b77a$export$f441c743ab9c3137)(mutations);
  const mutationsWithCorrectIssues = await (0,
  $27d105935dca4a23$export$771976587873f9a3)(mutations);
  (0, $4d5d200243b1b77a$export$f441c743ab9c3137)(mutationsWithCorrectIssues);
};
(async () => {
  await $26a19580700d7c48$var$runEntireProcess();
})();

//# sourceMappingURL=index.mjs.map
