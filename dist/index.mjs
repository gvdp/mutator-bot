#!/usr/bin/env node
import $1sMsk$nodecrypto from 'node:crypto';
import $1sMsk$nodefs from 'node:fs';
import $1sMsk$treesitter from 'tree-sitter';
import $1sMsk$treesitterjavascript from 'tree-sitter-javascript';
import $1sMsk$treesittertypescript from 'tree-sitter-typescript';
import { exec as $1sMsk$exec } from 'node:child_process';
import $1sMsk$nodepath from 'node:path';
import $1sMsk$glob from 'glob';

const $e4ec2580e58eaf4c$export$9087f1a05b437404 = async (script) =>
  new Promise((resolve) => {
    (0, $1sMsk$exec)(script, (error, stdout, stderr) => {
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

const $659aafbdb98efb68$var$parser = new (0, $1sMsk$treesitter)();
$659aafbdb98efb68$var$parser.setLanguage((0, $1sMsk$treesitterjavascript));
const $659aafbdb98efb68$var$MAX_ITERATIONS = 1000;
const $659aafbdb98efb68$var$parsersForFileExtension = {
  js: (0, $1sMsk$treesitterjavascript),
  ts: (0, $1sMsk$treesittertypescript).typescript,
};
const $659aafbdb98efb68$var$getParserForFile = (fileName) => {
  const extension = fileName.split('.')[fileName.split('.').length - 1];
  console.log('getting parser for', fileName, extension);
  const parser = $659aafbdb98efb68$var$parsersForFileExtension[extension];
  if (!parser) throw new Error(`No parser available for .${extension} file`);
  return parser;
};
// Todo: make sure this command actually works in the target repo, if it fails anyway all mutations will be automatically killed
const $659aafbdb98efb68$var$TEST_COMMAND =
  process.env.TEST_COMMAND || 'pnpm test:mutation';
const $659aafbdb98efb68$export$94d46e3680b411b6 = (mutation, sourceCode) => {
  console.log('mutating', mutation);
  // Todo: is this costly? If so group files by type and only switch when necessary
  $659aafbdb98efb68$var$parser.setLanguage(
    $659aafbdb98efb68$var$getParserForFile(mutation.fileName),
  );
  const tree = $659aafbdb98efb68$var$parser.parse(sourceCode);
  const cursor = tree.rootNode.walk();
  cursor.reset(tree.rootNode);
  cursor.gotoFirstChildForIndex(mutation.index);
  const mutationType = $659aafbdb98efb68$var$mutationTypes[mutation.type];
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
const $659aafbdb98efb68$export$3de0d8a7e2a67195 = (sourceCode, fileName) => {
  console.log('identifyng mutations in', fileName);
  // Console.debug(sourceCode);
  $659aafbdb98efb68$var$parser.setLanguage(
    $659aafbdb98efb68$var$getParserForFile(fileName),
  );
  const tree = $659aafbdb98efb68$var$parser.parse(sourceCode);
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
      $659aafbdb98efb68$var$mutationTypes,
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
      const id = $659aafbdb98efb68$var$getMutationHash(mutationInfo);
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
      count++ < $659aafbdb98efb68$var$MAX_ITERATIONS &&
      !cursor.currentNode.nextSibling &&
      cursor.currentNode !== tree.rootNode
    );
    cursor.gotoNextSibling();
    // Todo: check how many nodes there are in any file s
  } while (
    count++ < $659aafbdb98efb68$var$MAX_ITERATIONS &&
    cursor.currentNode !== tree.rootNode
  );
  console.debug('loop took', count, 'iterations found mutations', mutations);
  return mutations;
};
const $659aafbdb98efb68$var$getMutationHash = (mutation) =>
  (0, $1sMsk$nodecrypto)
    .createHash('md5')
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`,
    )
    .digest('hex');
const $659aafbdb98efb68$export$662128ae2b41f8c4 = async (mutation) => {
  console.log('running mutation', mutation);
  const { fileName: fileName } = mutation;
  const sourceCode = (0, $1sMsk$nodefs).readFileSync(fileName, 'utf8');
  const {
    mutatedStatement: mutatedStatement,
    mutatedSourceCode: mutatedSourceCode,
  } = $659aafbdb98efb68$export$94d46e3680b411b6(mutation, sourceCode);
  if (!mutatedSourceCode) return mutation;
  (0, $1sMsk$nodefs).writeFileSync(fileName, mutatedSourceCode); // Todo: return this so its a pure function and doesnt write to disk
  console.log('running tests for mutation', mutation);
  const testSucceeded = await (0, $e4ec2580e58eaf4c$export$9087f1a05b437404)(
    $659aafbdb98efb68$var$TEST_COMMAND,
  );
  mutation.mutationTested = true;
  mutation.mutatedStatement = mutatedStatement;
  // Todo: could also create a git worktree which we can throw away here, so we dont need to revert the file
  (0, $1sMsk$nodefs).writeFileSync(fileName, sourceCode);
  if (testSucceeded) {
    console.log('test succeeded, added surviving mutation');
    // Todo: use a hash here instead of the index
    return {
      ...mutation,
      mutationSurvived: true,
    };
  }
  console.log('some test failed, mutation was killed');
  // If (mutation.issueCreated) {
  //   // Todo: this should happen separate from this method
  //   const issueKey = mutation.issueCreated
  //     .split('issues/')[1]
  //     .replaceAll(/\n/g, '');
  //   console.log('mutation was killed now, closing issue', issueKey);
  //   await executeScript(`gh issue close ${issueKey}`);
  // }
  return {
    ...mutation,
    mutationSurvived: false,
  };
};
const $659aafbdb98efb68$var$mutationTypes = {
  'binary_===': {
    nodeType: 'binary_expression',
    stringToReplace: '===',
    replacement: '!==',
  },
};

const $a7742686e5f6217f$export$f441c743ab9c3137 = (mutationState) => {
  (0, $1sMsk$nodefs).writeFileSync(
    './mutations.json',
    JSON.stringify(mutationState, null, 2),
  );
};
const $a7742686e5f6217f$export$9c1a4d5435a29982 = () => {
  const mutationsPath = (0, $1sMsk$nodepath).resolve(
    process.cwd(),
    'mutations.json',
  );
  console.log('mutationsPath', mutationsPath);
  return (0, $1sMsk$nodefs).existsSync(mutationsPath)
    ? JSON.parse((0, $1sMsk$nodefs).readFileSync(mutationsPath, 'utf8'))
    : {};
};

// Todo: fix these imports so the .js is not needed
// Todo: this will become an interface , could be issues in Github, Gitlab, anything ...

// Todo: add the complete source file? Or at least some more context?
// todo: correctly add code formatting
// todo: add a link to the source code on gh / glab / whatever?
const $8b8575e17d0f864f$export$b443de428723626 = (mutation) =>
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
const $e11e70e82d1f9c85$var$CREATE_ISSUES =
  process.env.CREATE_ISSUES === 'true';
const $e11e70e82d1f9c85$export$8837f4fc672e936d = async () => {
  const issueList = await (0, $e4ec2580e58eaf4c$export$9087f1a05b437404)(
    'gh issue list --state open',
  );
  // Todo: return objects here instead of just strings
  return issueList
    .split('\n')
    .filter((issue) => issue.includes('Mutation survived'));
};
const $e11e70e82d1f9c85$export$8360e631d277ea4d = async (issueKey) => {
  await (0, $e4ec2580e58eaf4c$export$9087f1a05b437404)(
    `gh issue close ${issueKey}`,
  );
};
const $e11e70e82d1f9c85$export$185802fd694ee1f5 = async (mutation) => {
  const body = (0, $8b8575e17d0f864f$export$b443de428723626)(mutation);
  const tmpfile = '.tmp-issue-body';
  (0, $1sMsk$nodefs).writeFileSync(tmpfile, body);
  const createdIsse = $e11e70e82d1f9c85$var$CREATE_ISSUES
    ? await (0, $e4ec2580e58eaf4c$export$9087f1a05b437404)(
        `gh issue create --title "Mutation survived in ${mutation.fileName} (${mutation.id})" --body-file "${tmpfile}" --assignee gvdp`,
      )
    : `Dummy issue ${mutation.id}`;
  (0, $1sMsk$nodefs).rmSync(tmpfile);
  return createdIsse.replaceAll('\n', '');
};
const $e11e70e82d1f9c85$export$722fbec263ad908a = async (
  mutation,
  issueKey,
) => {
  const body = (0, $8b8575e17d0f864f$export$b443de428723626)(mutation);
  // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
  const tmpfile = '.tmp-issue-body';
  (0, $1sMsk$nodefs).writeFileSync(tmpfile, body);
  await (0, $e4ec2580e58eaf4c$export$9087f1a05b437404)(
    `gh issue edit ${issueKey} --body-file ${tmpfile}`,
  );
  (0, $1sMsk$nodefs).rmSync(tmpfile);
};

const $0f7d40ef8b7f97ed$var$closeObsoleteIssues = async (mutations) => {
  const existingIssues = await (0, $e11e70e82d1f9c85$export$8837f4fc672e936d)();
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
      await (0, $e11e70e82d1f9c85$export$722fbec263ad908a)(
        mutations[mutationKey],
        issueKey,
      );
    } else {
      console.log('issue has key which does not exist as mutation, deleting');
      await (0, $e11e70e82d1f9c85$export$8360e631d277ea4d)(issueKey);
    }
    // Todo: remove these from mutations json too?
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};
const $0f7d40ef8b7f97ed$var$closeIssuesWithKilledMutations = async (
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
    await (0, $e11e70e82d1f9c85$export$8360e631d277ea4d)(issueKey);
    delete mutation.issueCreated;
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};
const $0f7d40ef8b7f97ed$export$771976587873f9a3 = async (mutations) => {
  const mutationsAfterIssueCreation =
    await $0f7d40ef8b7f97ed$var$createIssuesForSurvivingMutations(mutations);
  const mutationsWithoutObsoleteIssues =
    await $0f7d40ef8b7f97ed$var$closeObsoleteIssues(
      mutationsAfterIssueCreation,
    );
  return $0f7d40ef8b7f97ed$var$closeIssuesWithKilledMutations(
    mutationsWithoutObsoleteIssues,
  );
};
const $0f7d40ef8b7f97ed$var$createIssuesForSurvivingMutations = async (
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
    const issueCreated = await (0, $e11e70e82d1f9c85$export$185802fd694ee1f5)(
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

const $4f3bba1b57caf66d$var$sourceGlob =
  process.env.FILE_GLOB || '**/test/*!(*.test).+(js|ts)';
const $4f3bba1b57caf66d$export$f6d34475a0e8221d = async () => {
  const sourceFiles = await (0, $1sMsk$glob)($4f3bba1b57caf66d$var$sourceGlob, {
    ignore: 'node_modules/**',
  });
  console.log('sourceFiles', sourceFiles);
  return sourceFiles;
};
const $4f3bba1b57caf66d$export$5f54b0fc788e33ee = (fileName) =>
  (0, $1sMsk$nodefs).readFileSync(fileName, 'utf8');

const $a9325d8260b8a7f9$var$mergeMutations = (
  existingMutations,
  newMutations,
) => ({
  ...newMutations,
  ...existingMutations,
});
const $a9325d8260b8a7f9$var$runEntireProcess = async () => {
  console.log('starting mutation process');
  const sourceFiles = await (0, $4f3bba1b57caf66d$export$f6d34475a0e8221d)();
  if (sourceFiles.length === 0) {
    console.log('no files to mutate');
    return;
  }
  const existingMutationState = (0,
  $a7742686e5f6217f$export$9c1a4d5435a29982)();
  // Todo: check if the open issues linked to these existingMutations are still open
  let mutationsForCurrentSourceFiles = {};
  for (const fileName of sourceFiles) {
    const sourceCode = (0, $4f3bba1b57caf66d$export$5f54b0fc788e33ee)(fileName);
    const mutationsForThisFile = (0, $659aafbdb98efb68$export$3de0d8a7e2a67195)(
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
    mutationsForCurrentSourceFiles = {
      ...mutationsForCurrentSourceFiles,
      ...mutationMap,
    };
  }
  console.log('merging old and new mutations');
  const mutations = $a9325d8260b8a7f9$var$mergeMutations(
    existingMutationState,
    mutationsForCurrentSourceFiles,
  );
  console.log('mutations after merge', mutations);
  const oldMutations = Object.keys(existingMutationState).filter(
    (existingKey) =>
      !Object.keys(mutationsForCurrentSourceFiles).includes(existingKey),
  );
  console.log('old mutations', oldMutations);
  for (const oldMutation of oldMutations) delete mutations[oldMutation];
  (0, $a7742686e5f6217f$export$f441c743ab9c3137)(mutations);
  console.log('mutations found', mutations);
  if (!Object.values(mutations)) {
    console.log('no mutations, exiting');
    return;
  }
  // Const mutationsWithResults = [];
  for (const mutation of Object.values(mutations)) {
    //  Todo: dont run mutation if its already present in mutations.json (unless of course a test changed ...)
    console.log('running mutation', mutation, mutation.mutationTested);
    if (
      mutation.mutationTested === false ||
      mutation.mutationTested === undefined ||
      (mutation.mutationTested === true && mutation.mutationSurvived === true)
    ) {
      /* eslint-disable no-await-in-loop */ const mutationResult = await (0,
      $659aafbdb98efb68$export$662128ae2b41f8c4)(mutation);
      mutations[`${mutationResult.id}`] = mutationResult;
      /* eslint-enable no-await-in-loop */
    }
    (0, $a7742686e5f6217f$export$f441c743ab9c3137)(mutations);
    // Console.log(
    //   'issuesCreated',
    //   Object.values(mutationsWithResults).map(
    //     ({ issueCreated }) => issueCreated,
    //   ),
    // );
    if (
      Object.values(mutations).some(({ mutationSurvived: mutationSurvived }) =>
        Boolean(mutationSurvived),
      )
    ) {
      // Todo: limiting the issue creation elsewhere so maybe this break is unnecessary, will prevent the entire run from taking too long though
      console.log('found a surviving mutation, exiting');
      break;
    }
  }
  const mutationsWithCorrectIssues = await (0,
  $0f7d40ef8b7f97ed$export$771976587873f9a3)(mutations);
  (0, $a7742686e5f6217f$export$f441c743ab9c3137)(mutationsWithCorrectIssues);
};
(async () => {
  await $a9325d8260b8a7f9$var$runEntireProcess();
})();

//# sourceMappingURL=index.mjs.map
