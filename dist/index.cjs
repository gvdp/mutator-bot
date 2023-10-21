#!/usr/bin/env node
var $1VQao$nodefs = require('node:fs');
var $1VQao$nodepath = require('node:path');
var $1VQao$nodechild_process = require('node:child_process');
var $1VQao$nodecrypto = require('node:crypto');
var $1VQao$treesitter = require('tree-sitter');
var $1VQao$treesitterjavascript = require('tree-sitter-javascript');
var $1VQao$treesittertypescript = require('tree-sitter-typescript');
var $1VQao$glob = require('glob');
var $1VQao$yargsyargs = require('yargs/yargs');

function $parcel$interopDefault(a) {
  return a && a.__esModule ? a.default : a;
}
const $083a119de7bd9515$export$e506a1d27d1eaa20 = {
  maxConcurrentOpenIssues: 1,
  mutationsToTestInOneRun: 5,
};

// Todo: this will become an interface , could be issues in Github, Gitlab, anything ...

const $8192de2eae5023fd$var$mutationFile =
  process.env.MUTATION_FILE || 'mutations.json';
const $8192de2eae5023fd$export$f441c743ab9c3137 = (mutationState) => {
  (0, $parcel$interopDefault($1VQao$nodefs)).writeFileSync(
    $8192de2eae5023fd$var$mutationFile,
    JSON.stringify(mutationState, null, 2),
  );
};
const $8192de2eae5023fd$export$9c1a4d5435a29982 = () => {
  const mutationsPath = (0, $parcel$interopDefault($1VQao$nodepath)).resolve(
    process.cwd(),
    $8192de2eae5023fd$var$mutationFile,
  );
  console.log('mutationsPath', mutationsPath);
  return (0, $parcel$interopDefault($1VQao$nodefs)).existsSync(mutationsPath)
    ? JSON.parse(
        (0, $parcel$interopDefault($1VQao$nodefs)).readFileSync(
          mutationsPath,
          'utf8',
        ),
      )
    : {};
};

const $3934d3142b5b4a8a$export$9087f1a05b437404 = async (script) =>
  new Promise((resolve) => {
    console.log('execute', script);
    (0, $1VQao$nodechild_process.exec)(script, (error, stdout) => {
      if (error) {
        console.log(`error: ${error.message}`);
        // console.debug(stderr)
        resolve(false);
        return;
      }
      // console.debug(`stdout: ${stdout}`);
      console.log('script executed succesfully');
      resolve(stdout);
    });
  });

// Todo: add the complete source file? Or at least some more context?
// todo: correctly add code formatting
// todo: add a link to the source code on gh / glab / whatever?
const $a9d6c3e5677f3023$export$b443de428723626 = (mutation) =>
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
const $a50c78cf9e1357da$var$CREATE_ISSUES =
  process.env.CREATE_ISSUES === 'true';
const $a50c78cf9e1357da$export$8837f4fc672e936d = async () => {
  if ($a50c78cf9e1357da$var$CREATE_ISSUES) {
    const issueList = await (0, $3934d3142b5b4a8a$export$9087f1a05b437404)(
      'gh issue list --state open',
    );
    // Todo: return objects here instead of just strings
    return issueList
      .split('\n')
      .filter((issue) => issue.includes('Mutation survived'));
  } else {
    const mutations = (0, $8192de2eae5023fd$export$9c1a4d5435a29982)();
    return Object.values(mutations)
      .filter(({ issueCreated: issueCreated }) => Boolean(issueCreated))
      .map(({ issueCreated: issueCreated }) => issueCreated);
  }
};
const $a50c78cf9e1357da$export$8360e631d277ea4d = async (issueKey) => {
  if ($a50c78cf9e1357da$var$CREATE_ISSUES)
    await (0, $3934d3142b5b4a8a$export$9087f1a05b437404)(
      `gh issue close ${issueKey}`,
    );
};
const $a50c78cf9e1357da$export$185802fd694ee1f5 = async (mutation) => {
  console.log('creating issue for', mutation);
  const body = (0, $a9d6c3e5677f3023$export$b443de428723626)(mutation);
  const tmpfile = '.tmp-issue-body';
  (0, $parcel$interopDefault($1VQao$nodefs)).writeFileSync(tmpfile, body);
  const createdIsse = $a50c78cf9e1357da$var$CREATE_ISSUES
    ? await (0, $3934d3142b5b4a8a$export$9087f1a05b437404)(
        `gh issue create --title "Mutation survived in ${mutation.fileName} (${mutation.id})" --body-file "${tmpfile}" --assignee gvdp`,
      )
    : `Dummy issue ${mutation.id}`;
  (0, $parcel$interopDefault($1VQao$nodefs)).rmSync(tmpfile);
  return createdIsse.replaceAll('\n', '');
};
const $a50c78cf9e1357da$export$722fbec263ad908a = async (
  mutation,
  issueKey,
) => {
  if ($a50c78cf9e1357da$var$CREATE_ISSUES) {
    const body = (0, $a9d6c3e5677f3023$export$b443de428723626)(mutation);
    // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
    const tmpfile = '.tmp-issue-body';
    (0, $parcel$interopDefault($1VQao$nodefs)).writeFileSync(tmpfile, body);
    await (0, $3934d3142b5b4a8a$export$9087f1a05b437404)(
      `gh issue edit ${issueKey} --body-file ${tmpfile}`,
    );
    (0, $parcel$interopDefault($1VQao$nodefs)).rmSync(tmpfile);
  }
};

const $a9bc2c5dd0130bf9$var$closeObsoleteIssues = async (mutations) => {
  const existingIssues = await (0, $a50c78cf9e1357da$export$8837f4fc672e936d)();
  console.log('existingIssues', existingIssues);
  /* eslint-disable no-await-in-loop */ for (const issue of existingIssues) {
    const mutationWithIssueKeyExists = Object.keys(mutations).some(
      (mutationKey) => issue.includes(mutationKey),
    );
    console.log(issue, mutationWithIssueKeyExists);
    const issueKey = issue.split('	')[0];
    if (!mutationWithIssueKeyExists) {
      console.log('issue has key which does not exist as mutation, deleting');
      await (0, $a50c78cf9e1357da$export$8360e631d277ea4d)(issueKey);
    }
    // Todo: remove these from mutations json too?
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};
const $a9bc2c5dd0130bf9$var$closeIssuesWithKilledMutations = async (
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
    await (0, $a50c78cf9e1357da$export$8360e631d277ea4d)(issueKey);
    delete mutation.issueCreated;
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};
const $a9bc2c5dd0130bf9$var$updateExistingIssueBodies = async (mutations) => {
  const existingIssues = await (0, $a50c78cf9e1357da$export$8837f4fc672e936d)();
  /* eslint-disable no-await-in-loop */ for (const issue of existingIssues) {
    const issueKey = issue.split('	')[0];
    const mutationKey = Object.keys(mutations).find((mutationKey) =>
      issue.includes(mutationKey),
    );
    console.log(
      `issue ${issueKey} exists for mutation`,
      mutations[mutationKey],
    );
    console.log('updating issue with latest form of body');
    await (0, $a50c78cf9e1357da$export$722fbec263ad908a)(
      mutations[mutationKey],
      issueKey,
    );
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};
const $a9bc2c5dd0130bf9$export$771976587873f9a3 = async (mutations) => {
  mutations = await $a9bc2c5dd0130bf9$var$closeIssuesWithKilledMutations(
    mutations,
  );
  mutations = await $a9bc2c5dd0130bf9$var$closeObsoleteIssues(mutations);
  mutations = await $a9bc2c5dd0130bf9$var$updateExistingIssueBodies(mutations);
  mutations = await $a9bc2c5dd0130bf9$var$createIssuesForSurvivingMutations(
    mutations,
  );
  return mutations;
};
const $a9bc2c5dd0130bf9$var$createIssuesForSurvivingMutations = async (
  mutations,
) => {
  console.log('processing mutation results, creating issues if needed');
  const existingIssues = await (0, $a50c78cf9e1357da$export$8837f4fc672e936d)();
  /* eslint-disable no-await-in-loop */ let createdIssues = 0;
  for (const mutation of Object.values(mutations).filter(
    ({ mutationSurvived: mutationSurvived }) => mutationSurvived,
  )) {
    if (
      existingIssues + createdIssues >=
      (0, $083a119de7bd9515$export$e506a1d27d1eaa20).maxConcurrentOpenIssues
    )
      break;
    if (mutation.issueCreated) {
      console.log('issue', mutation.issueCreated, 'already exists');
      continue;
    }
    const issueCreated = await (0, $a50c78cf9e1357da$export$185802fd694ee1f5)(
      mutation,
    );
    mutations[mutation.id] = {
      ...mutation,
      issueCreated: issueCreated,
    };
    if (issueCreated) {
      createdIssues++;
      console.log('created issue', issueCreated);
    } else throw new Error('Creating issue failed');
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};

const $cf2c678c4ee8deb0$var$sourceGlob =
  process.env.FILE_GLOB || '**/test/*!(*.test).+(js|ts)';
const $cf2c678c4ee8deb0$export$f6d34475a0e8221d = async () => {
  const sourceFiles = await (0, $parcel$interopDefault($1VQao$glob))(
    $cf2c678c4ee8deb0$var$sourceGlob,
    {
      ignore: 'node_modules/**',
    },
  );
  console.log('sourceFiles', sourceFiles);
  return sourceFiles;
};
const $cf2c678c4ee8deb0$export$5f54b0fc788e33ee = (fileName) =>
  (0, $parcel$interopDefault($1VQao$nodefs)).readFileSync(fileName, 'utf8');

const $915d127f439c2950$var$parser = new (0,
$parcel$interopDefault($1VQao$treesitter))();
$915d127f439c2950$var$parser.setLanguage(
  (0, $parcel$interopDefault($1VQao$treesitterjavascript)),
);
const $915d127f439c2950$var$parsersForFileExtension = {
  js: (0, $parcel$interopDefault($1VQao$treesitterjavascript)),
  ts: (0, $parcel$interopDefault($1VQao$treesittertypescript)).typescript,
};
const $915d127f439c2950$var$getParserForFile = (fileName) => {
  const extension = fileName.split('.')[fileName.split('.').length - 1];
  console.log('getting parser for', fileName, extension);
  const parser = $915d127f439c2950$var$parsersForFileExtension[extension];
  if (!parser) throw new Error(`No parser available for .${extension} file`);
  return parser;
};
// Todo: make sure this command actually works in the target repo, if it fails anyway all mutations will be automatically killed
const $915d127f439c2950$var$TEST_COMMAND =
  process.env.TEST_COMMAND || 'pnpm test:mutation';
const $915d127f439c2950$export$94d46e3680b411b6 = (mutation, sourceCode) => {
  console.log('mutating', mutation);
  // Todo: is this costly? If so group files by type and only switch when necessary
  $915d127f439c2950$var$parser.setLanguage(
    $915d127f439c2950$var$getParserForFile(mutation.fileName),
  );
  const tree = $915d127f439c2950$var$parser.parse(sourceCode);
  const cursor = tree.rootNode.walk();
  cursor.reset(tree.rootNode);
  cursor.gotoFirstChildForIndex(mutation.index);
  const mutationType = $915d127f439c2950$var$mutationTypes[mutation.type];
  const originalStatement = cursor.nodeText;
  const mutatedStatement = cursor.nodeText.replace(
    mutationType.stringToReplace,
    mutationType.replacement,
  );
  const mutatedSourceCode = sourceCode.replace(
    originalStatement,
    mutatedStatement,
  );
  // console.log('mutated source code', mutatedStatement);
  return {
    mutatedStatement: mutatedStatement,
    mutatedSourceCode: mutatedSourceCode,
    originalStatement: originalStatement,
  };
};
const $915d127f439c2950$export$3de0d8a7e2a67195 = (sourceCode, fileName) => {
  console.log('identifyng mutations in', fileName);
  // Console.debug(sourceCode);
  $915d127f439c2950$var$parser.setLanguage(
    $915d127f439c2950$var$getParserForFile(fileName),
  );
  const tree = $915d127f439c2950$var$parser.parse(sourceCode);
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
      $915d127f439c2950$var$mutationTypes,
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
        index: cursor.currentNode.startIndex, // This is an index in the sourceTree, would also be good to have a lineNumber here
      };
      const id = $915d127f439c2950$var$getMutationHash(mutationInfo);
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
const $915d127f439c2950$var$getMutationHash = (mutation) =>
  (0, $parcel$interopDefault($1VQao$nodecrypto))
    .createHash('md5')
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`,
    )
    .digest('hex');
const $915d127f439c2950$export$662128ae2b41f8c4 = async (mutation) => {
  console.log('running mutation', mutation);
  const { fileName: fileName } = mutation;
  const sourceCode = (0, $parcel$interopDefault($1VQao$nodefs)).readFileSync(
    fileName,
    'utf8',
  );
  const {
    mutatedStatement: mutatedStatement,
    mutatedSourceCode: mutatedSourceCode,
  } = $915d127f439c2950$export$94d46e3680b411b6(mutation, sourceCode);
  if (!mutatedSourceCode) return mutation;
  (0, $parcel$interopDefault($1VQao$nodefs)).writeFileSync(
    fileName,
    mutatedSourceCode,
  ); // Todo: return this so its a pure function and doesnt write to disk
  console.log('running tests for mutation', mutation);
  const testSucceeded = await (0, $3934d3142b5b4a8a$export$9087f1a05b437404)(
    $915d127f439c2950$var$TEST_COMMAND,
  );
  mutation.mutationTested = true;
  mutation.mutatedStatement = mutatedStatement;
  // Todo: could also create a git worktree which we can throw away here, so we dont need to revert the file
  (0, $parcel$interopDefault($1VQao$nodefs)).writeFileSync(
    fileName,
    sourceCode,
  );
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
const $915d127f439c2950$var$mutationTypes = {
  'binary_===': {
    nodeType: 'binary_expression',
    stringToReplace: '===',
    replacement: '!==',
  },
};
const $915d127f439c2950$export$1283ae2e4f9683cc = (sourceFiles) =>
  sourceFiles.reduce((mutations, fileName) => {
    const sourceCode = (0, $cf2c678c4ee8deb0$export$5f54b0fc788e33ee)(fileName);
    const mutationsForThisFile = $915d127f439c2950$export$3de0d8a7e2a67195(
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

const $240f89bd1f1a35e5$export$6f4ae1207c703045 = $1VQao$yargsyargs(
  process.argv.slice(2),
); // module.exports = { argv };
// export argv;

const $57f0f3b8b6f4d413$export$561d21ed72838c55 = async () => {
  console.log('starting mutation process');
  const sourceFiles = await (0, $cf2c678c4ee8deb0$export$f6d34475a0e8221d)();
  if (sourceFiles.length === 0) {
    console.log('no files to mutate');
    return;
  }
  const mutationsForCurrentSourceFiles = (0,
  $915d127f439c2950$export$1283ae2e4f9683cc)(sourceFiles);
  console.log('merging old and new mutations');
  const existingMutationState = (0,
  $8192de2eae5023fd$export$9c1a4d5435a29982)();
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
  (0, $8192de2eae5023fd$export$f441c743ab9c3137)(mutations);
  console.log('mutations found', mutations);
  return mutations;
};

const $79cde1a07367512c$var$runMutations = async (mutations) => {
  const existingIssues = Object.values(mutations).filter(
    ({ issueCreated: issueCreated }) => Boolean(issueCreated),
  );
  for (const mutation of existingIssues) {
    // todo: run this in a separate step or a different schedule?
    /* eslint-disable no-await-in-loop */ const mutationResult = await (0,
    $915d127f439c2950$export$662128ae2b41f8c4)(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
    /* eslint-enable no-await-in-loop */
  }
  (0, $8192de2eae5023fd$export$f441c743ab9c3137)(mutations);
  const mutationsToTest = Object.values(mutations)
    .filter(({ mutationTested: mutationTested }) => !mutationTested)
    .slice(
      0,
      (0, $083a119de7bd9515$export$e506a1d27d1eaa20).mutationsToTestInOneRun,
    );
  for (const mutation of mutationsToTest) {
    /* eslint-disable no-await-in-loop */ const mutationResult = await (0,
    $915d127f439c2950$export$662128ae2b41f8c4)(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
    /* eslint-enable no-await-in-loop */
  }
  (0, $8192de2eae5023fd$export$f441c743ab9c3137)(mutations);
  return mutations;
};
const $79cde1a07367512c$var$createIssues = async (mutations) => {
  const mutationsWithCorrectIssues = await (0,
  $a9bc2c5dd0130bf9$export$771976587873f9a3)(mutations);
  (0, $8192de2eae5023fd$export$f441c743ab9c3137)(mutationsWithCorrectIssues);
};
const $79cde1a07367512c$var$runEntireProcess = async () => {
  let mutations = await (0, $57f0f3b8b6f4d413$export$561d21ed72838c55)();
  if (!Object.values(mutations)) {
    console.log('no mutations, exiting');
    return;
  }
  mutations = await $79cde1a07367512c$var$runMutations(mutations);
  await $79cde1a07367512c$var$createIssues(mutations);
};
(0, $240f89bd1f1a35e5$export$6f4ae1207c703045)
  .command(
    'find-mutations',
    'find mutations and save in state',
    () => {},
    () => {
      (0, $57f0f3b8b6f4d413$export$561d21ed72838c55)();
    },
  )
  .command(
    'run-mutations',
    'run test for every mutation and create issues',
    () => {},
    () => {
      const mutations = (0, $8192de2eae5023fd$export$9c1a4d5435a29982)();
      $79cde1a07367512c$var$runMutations(mutations);
    },
  )
  .command(
    'create-issues',
    'run test for every mutation and create issues',
    () => {},
    () => {
      const mutations = (0, $8192de2eae5023fd$export$9c1a4d5435a29982)();
      $79cde1a07367512c$var$createIssues(mutations);
    },
  )
  .command(
    'all',
    'do both at once',
    () => {},
    () => {
      $79cde1a07367512c$var$runEntireProcess();
    },
  )
  .parse();

//# sourceMappingURL=index.cjs.map
