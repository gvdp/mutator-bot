#!/usr/bin/env node
var $1VQao$yargsyargs = require('yargs/yargs');
var $1VQao$envalid = require('envalid');
var $1VQao$nodefs = require('node:fs');
var $1VQao$nodepath = require('node:path');
var $1VQao$nodechild_process = require('node:child_process');
var $1VQao$nodecrypto = require('node:crypto');
var $1VQao$treesitter = require('tree-sitter');
var $1VQao$treesitterjavascript = require('tree-sitter-javascript');
var $1VQao$treesittertypescript = require('tree-sitter-typescript');
var $1VQao$glob = require('glob');

function $parcel$interopDefault(a) {
  return a && a.__esModule ? a.default : a;
}

const $240f89bd1f1a35e5$export$6f4ae1207c703045 = $1VQao$yargsyargs(
  process.argv.slice(2),
); // module.exports = { argv };
// export argv;

const $083a119de7bd9515$export$e506a1d27d1eaa20 = {
  maxConcurrentOpenIssues: 1,
  mutationsToTestInOneRun: 5,
};

const $02d1f6f749c0aea6$export$a7b6bc01c63cdfc3 = (0, $1VQao$envalid.cleanEnv)(
  process.env,
  {
    CREATE_ISSUES: (0, $1VQao$envalid.bool)({
      default: false,
    }),
    SAVE_UNMATCHED: (0, $1VQao$envalid.bool)({
      default: false,
    }),
    FILE_GLOB: (0, $1VQao$envalid.str)({
      default: '**/test/!(*.test)+(.js|.ts)',
    }),
  },
);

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

const $a9d6c3e5677f3023$export$b443de428723626 = (
  mutation,
  { sha: sha, repoUrl: repoUrl },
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

class $a5dd339a31ed2ad9$export$4f22f74eddb7716a {
  list = async () => {
    throw new Error('method not implemented');
  };
  close = async () => {
    throw new Error('method not implemented');
  };
  create = async () => {
    throw new Error('method not implemented');
  };
  update = async () => {
    throw new Error('method not implemented');
  };
}

class $14906d2c98ec48a0$export$9d95ff2f76dfd3e2 extends (0,
$a5dd339a31ed2ad9$export$4f22f74eddb7716a) {
  list = async () => {
    const mutations = (0, $8192de2eae5023fd$export$9c1a4d5435a29982)();
    return Object.values(mutations)
      .filter(({ issueCreated: issueCreated }) => Boolean(issueCreated))
      .map(({ issueCreated: issueCreated }) => issueCreated);
  };
  close = async (issueKey) => {
    console.log('closing dummy issue', issueKey);
  };
  create = async (mutation) => {
    console.log('creating issue for', mutation);
    const createdIsse = `Dummy issue ${mutation.id}`;
    return createdIsse.replaceAll('\n', '');
  };
  update = async (mutation, issueKey) => {
    console.log(
      'updating dummy issue',
      issueKey,
      'with',
      (0, $a9d6c3e5677f3023$export$b443de428723626)(mutation, {}),
    );
  };
}

const $3934d3142b5b4a8a$export$9087f1a05b437404 = async (script) =>
  new Promise((resolve) => {
    console.log('execute', script);
    const minutes = 60000;
    (0, $1VQao$nodechild_process.exec)(
      script,
      {
        timeout: Number(minutes),
      },
      (error, stdout) => {
        if (error) {
          console.debug(`error: ${error.message}`);
          // console.debug(stderr)
          resolve(false);
          return;
        }
        // console.debug(`stdout: ${stdout}`);
        console.log('script executed succesfully');
        resolve(stdout);
      },
    );
  });

const $2e996c9d2c970c06$var$repoUrl =
  'https://github.com/' + process.env.GITHUB_REPOSITORY;
const $2e996c9d2c970c06$var$sha = process.env.GITHUB_SHA;
class $2e996c9d2c970c06$export$d33938e6c96be8b7 extends (0,
$a5dd339a31ed2ad9$export$4f22f74eddb7716a) {
  list = async () => {
    const issueList = await (0, $3934d3142b5b4a8a$export$9087f1a05b437404)(
      'gh issue list --state open',
    );
    // todo: return objects here instead of just strings
    return issueList
      .split('\n')
      .filter((issue) => issue.includes('Mutation survived'));
  };
  close = async (issueKey) => {
    // todo: add comment to explain why the issue was closed
    await (0, $3934d3142b5b4a8a$export$9087f1a05b437404)(
      `gh issue close ${issueKey}`,
    );
  };
  create = async (mutation) => {
    console.log('creating issue for', mutation);
    const body = (0, $a9d6c3e5677f3023$export$b443de428723626)(mutation, {
      repoUrl: $2e996c9d2c970c06$var$repoUrl,
      sha: $2e996c9d2c970c06$var$sha,
    });
    const tmpfile = '.tmp-issue-body';
    (0, $parcel$interopDefault($1VQao$nodefs)).writeFileSync(tmpfile, body);
    const createdIsse = await (0, $3934d3142b5b4a8a$export$9087f1a05b437404)(
      `gh issue create --title "Mutation survived in ${mutation.fileName} (${mutation.id})" --body-file "${tmpfile}" --assignee gvdp`,
    );
    (0, $parcel$interopDefault($1VQao$nodefs)).rmSync(tmpfile);
    return createdIsse.replaceAll('\n', '');
  };
  update = async (mutation, issueKey) => {
    const body = (0, $a9d6c3e5677f3023$export$b443de428723626)(mutation, {
      repoUrl: $2e996c9d2c970c06$var$repoUrl,
      sha: $2e996c9d2c970c06$var$sha,
    });
    // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
    const tmpfile = '.tmp-issue-body';
    (0, $parcel$interopDefault($1VQao$nodefs)).writeFileSync(tmpfile, body);
    await (0, $3934d3142b5b4a8a$export$9087f1a05b437404)(
      `gh issue edit ${issueKey} --body-file ${tmpfile}`,
    );
    (0, $parcel$interopDefault($1VQao$nodefs)).rmSync(tmpfile);
  };
}

const $ac7a2594218a4739$export$6bb76d6eba7e258c = () =>
  (0, $02d1f6f749c0aea6$export$a7b6bc01c63cdfc3).CREATE_ISSUES
    ? new (0, $2e996c9d2c970c06$export$d33938e6c96be8b7)()
    : new (0, $14906d2c98ec48a0$export$9d95ff2f76dfd3e2)();

const $a9bc2c5dd0130bf9$var$closeObsoleteIssues = async (mutations) => {
  const client = (0, $ac7a2594218a4739$export$6bb76d6eba7e258c)();
  const existingIssues = await client.list();
  console.log('existingIssues', existingIssues);
  /* eslint-disable no-await-in-loop */ for (const issue of existingIssues) {
    const mutationWithIssueKeyExists = Object.keys(mutations).some(
      (mutationKey) => issue.includes(mutationKey),
    );
    console.log(issue, mutationWithIssueKeyExists);
    const issueKey = issue.split('	')[0];
    if (!mutationWithIssueKeyExists) {
      console.log('issue has key which does not exist as mutation, deleting');
      await client.close(issueKey);
    }
    // Todo: remove these from mutations json too?
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};
const $a9bc2c5dd0130bf9$var$closeIssuesWithKilledMutations = async (
  mutations,
) => {
  const client = (0, $ac7a2594218a4739$export$6bb76d6eba7e258c)();
  /* eslint-disable no-await-in-loop */ for (const mutation of Object.values(
    mutations,
  ).filter(
    ({ issueCreated: issueCreated, mutationSurvived: mutationSurvived }) =>
      Boolean(issueCreated) && !mutationSurvived,
  )) {
    console.log('mutation was killed, closing related issue', mutation);
    console.log('client', client);
    const issueKey = `${mutation.issueCreated}`.includes('\n')
      ? mutation.issueCreated.replaceAll('\n', '').split('/').pop()
      : mutation.issueCreated;
    await client.close(issueKey);
    delete mutation.issueCreated;
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};
const $a9bc2c5dd0130bf9$var$updateExistingIssueBodies = async (mutations) => {
  const client = (0, $ac7a2594218a4739$export$6bb76d6eba7e258c)();
  const existingIssues = await client.list();
  console.log('existingIssues', existingIssues);
  /* eslint-disable no-await-in-loop */ for (const issue of existingIssues) {
    const issueKey = issue.split('	')[0];
    const mutationKey = Object.keys(mutations).find((mutationKey) =>
      issue.includes(mutationKey),
    );
    console.log(
      `issue ${issueKey} exists for mutation`,
      mutations[mutationKey],
    );
    // todo: add issueCreated property here with correct link
    mutations[mutationKey].issueCreated = issueKey;
    console.log('updating issue with latest form of body');
    await client.update(mutations[mutationKey], issueKey);
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};
const $a9bc2c5dd0130bf9$export$3c85b955ff043bc2 = async function (mutations) {
  mutations = await $a9bc2c5dd0130bf9$var$closeIssuesWithKilledMutations(
    mutations,
  );
  return $a9bc2c5dd0130bf9$var$closeObsoleteIssues(mutations);
};
const $a9bc2c5dd0130bf9$export$771976587873f9a3 = async (mutations) => {
  mutations = await $a9bc2c5dd0130bf9$export$3c85b955ff043bc2(mutations);
  mutations = await $a9bc2c5dd0130bf9$var$updateExistingIssueBodies(mutations);
  mutations = await $a9bc2c5dd0130bf9$var$createIssuesForSurvivingMutations(
    mutations,
  );
  return mutations;
};
const $a9bc2c5dd0130bf9$var$createIssuesForSurvivingMutations = async (
  mutations,
) => {
  const client = (0, $ac7a2594218a4739$export$6bb76d6eba7e258c)();
  console.log('processing mutation results, creating issues if needed');
  const existingIssues = await client.list();
  /* eslint-disable no-await-in-loop */ let createdIssues = 0;
  for (const mutation of Object.values(mutations).filter(
    ({ mutationSurvived: mutationSurvived }) => mutationSurvived,
  )) {
    console.log(
      'checking for max limit',
      existingIssues.length + createdIssues,
      '>=',
      (0, $083a119de7bd9515$export$e506a1d27d1eaa20).maxConcurrentOpenIssues,
    );
    if (
      existingIssues.length + createdIssues >=
      (0, $083a119de7bd9515$export$e506a1d27d1eaa20).maxConcurrentOpenIssues
    ) {
      console.log('max number of issues created, exiting');
      break;
    }
    if (mutation.issueCreated) {
      console.log('issue', mutation.issueCreated, 'already exists');
      continue;
    }
    const issueCreated = await client.create(mutation);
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

const $cf2c678c4ee8deb0$export$f6d34475a0e8221d = async () => {
  const sourceFiles = await (0, $parcel$interopDefault($1VQao$glob))(
    (0, $02d1f6f749c0aea6$export$a7b6bc01c63cdfc3).FILE_GLOB,
    {
      ignore: 'node_modules/**',
    },
  );
  console.log('sourceFiles', sourceFiles);
  return sourceFiles;
};
const $cf2c678c4ee8deb0$export$5f54b0fc788e33ee = (fileName) =>
  (0, $parcel$interopDefault($1VQao$nodefs)).readFileSync(fileName, 'utf8');

const $915d127f439c2950$var$TEST_COMMAND =
  process.env.TEST_COMMAND || 'pnpm test:mutation';
const $915d127f439c2950$var$parsersForFileExtension = {
  js: (0, $parcel$interopDefault($1VQao$treesitterjavascript)),
  ts: (0, $parcel$interopDefault($1VQao$treesittertypescript)).typescript,
};
const $915d127f439c2950$var$getParserForFile = (fileName) => {
  const extension = fileName.split('.')[fileName.split('.').length - 1];
  // console.log('getting parser for', fileName, extension);
  const parser = $915d127f439c2950$var$parsersForFileExtension[extension];
  if (!parser) throw new Error(`No parser available for .${extension} file`);
  return parser;
};
const $915d127f439c2950$export$94d46e3680b411b6 = (mutation, sourceCode) => {
  const parser = new (0, $parcel$interopDefault($1VQao$treesitter))();
  console.log('mutating', mutation);
  parser.setLanguage($915d127f439c2950$var$getParserForFile(mutation.fileName));
  const tree = parser.parse(sourceCode);
  const cursor = tree.rootNode.walk();
  cursor.reset(tree.rootNode);
  cursor.gotoFirstChildForIndex(mutation.index);
  const mutationType = $915d127f439c2950$var$mutationTypes[mutation.type];
  const originalStatement = cursor.nodeText;
  const mutatedStatement = cursor.nodeText.replace(
    mutationType.stringToReplace,
    mutationType.replacement,
  );
  // could this be done by tree-sitter itself instead of a js find-replace? Probably the same outcome
  const mutatedSourceCode = sourceCode.replace(
    originalStatement,
    mutatedStatement,
  );
  return {
    mutatedStatement: mutatedStatement,
    mutatedSourceCode: mutatedSourceCode,
    originalStatement: originalStatement,
  };
};
const $915d127f439c2950$export$3de0d8a7e2a67195 = (sourceCode, fileName) => {
  console.log('identifyng mutations in', fileName);
  const parser = new (0, $parcel$interopDefault($1VQao$treesitter))();
  parser.setLanguage($915d127f439c2950$var$getParserForFile(fileName));
  const tree = parser.parse(sourceCode);
  const mutations = [];
  const cursor = tree.walk();
  cursor.gotoFirstChild();
  const unMatchedNodes = [];
  do {
    const mutationType = Object.entries(
      $915d127f439c2950$var$mutationTypes,
    ).find(
      ([_key, { nodeType: nodeType, stringToReplace: stringToReplace }]) =>
        cursor.currentNode.type === nodeType &&
        cursor.nodeText.includes(stringToReplace),
    );
    if (mutationType) {
      console.log('cursor.currentNode', cursor.currentNode.startPosition.row);
      const mutationInfo = {
        type: mutationType[0],
        text: cursor.nodeText,
        fileName: fileName,
        line: cursor.currentNode.startPosition.row,
        index: cursor.currentNode.startIndex, // todo: This is an index in the sourceTree, would also be good to have a lineNumber here
      };
      const id = $915d127f439c2950$var$getMutationHash(mutationInfo);
      mutations.push({
        id: id,
        ...mutationInfo,
      });
      console.log('identified mutation', id, mutationInfo);
    } // console.debug(
    //   'no mutation found for node',
    //   cursor.currentNode.type,
    //   cursor.nodeText,
    // );
    else
      unMatchedNodes.push({
        type: cursor.currentNode.type,
        text: cursor.nodeText,
      });
    if (cursor.gotoFirstChild()) continue;
    if (cursor.gotoNextSibling()) continue;
    do cursor.gotoParent();
    while (
      !cursor.currentNode.nextSibling &&
      cursor.currentNode !== tree.rootNode
    );
    cursor.gotoNextSibling();
  } while (cursor.currentNode !== tree.rootNode);
  if (mutations.length > 0) console.log('found', mutations.length, 'mutations');
  return {
    mutations: mutations,
    unMatchedNodes: unMatchedNodes,
  };
};
const $915d127f439c2950$var$getMutationHash = (mutation) =>
  (0, $parcel$interopDefault($1VQao$nodecrypto))
    .createHash('md5')
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`,
    )
    .digest('hex');
const $915d127f439c2950$export$26c618fa7603baeb = async () => {
  console.log('verifying test suite execution');
  const testSucceeded = await (0, $3934d3142b5b4a8a$export$9087f1a05b437404)(
    $915d127f439c2950$var$TEST_COMMAND,
  );
  if (!testSucceeded)
    throw new Error('Test suite fails before starting mutations.');
};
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
  console.log('testSucceeded', testSucceeded);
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
  'binary_!==': {
    nodeType: 'binary_expression',
    stringToReplace: '!==',
    replacement: '===',
  },
};
const $915d127f439c2950$export$1283ae2e4f9683cc = (sourceFiles) =>
  sourceFiles.reduce((mutationMap, fileName) => {
    const sourceCode = (0, $cf2c678c4ee8deb0$export$5f54b0fc788e33ee)(fileName);
    const identified = $915d127f439c2950$export$3de0d8a7e2a67195(
      sourceCode,
      fileName,
    );
    const mutations = identified.mutations.map((mut) => ({
      ...mut,
      fileName: fileName,
    }));
    const newMutationMap = Object.fromEntries(
      mutations.map((mutation) => [mutation.id, mutation]),
    );
    return {
      ...mutationMap,
      ...newMutationMap,
    };
  }, {});
const $915d127f439c2950$export$8f1c8fedf5c76701 = (sourceFiles) =>
  sourceFiles.reduce((unmatched, fileName) => {
    const sourceCode = (0, $cf2c678c4ee8deb0$export$5f54b0fc788e33ee)(fileName);
    const identified = $915d127f439c2950$export$3de0d8a7e2a67195(
      sourceCode,
      fileName,
    );
    console.log(
      'pushing to unmatched',
      unmatched.length,
      identified.unMatchedNodes.length,
    );
    return [...unmatched, ...identified.unMatchedNodes];
  }, []);

const $ca3becd347c71825$export$561d21ed72838c55 = async (
  existingMutationState,
) => {
  console.log('starting mutation process');
  const sourceFiles = await (0, $cf2c678c4ee8deb0$export$f6d34475a0e8221d)();
  if (sourceFiles.length === 0) {
    console.log('no files to mutate');
    return {};
  }
  const mutationsForCurrentSourceFiles = (0,
  $915d127f439c2950$export$1283ae2e4f9683cc)(sourceFiles);
  if ((0, $02d1f6f749c0aea6$export$a7b6bc01c63cdfc3).SAVE_UNMATCHED) {
    const unmatchedNodes = (0, $915d127f439c2950$export$8f1c8fedf5c76701)(
      sourceFiles,
    );
    (0, $parcel$interopDefault($1VQao$nodefs)).writeFileSync(
      'unmatchedNodes.json',
      JSON.stringify(unmatchedNodes, null, 2),
    );
  }
  console.log('merging old and new mutations');
  const mergedExisting = Object.keys(existingMutationState).reduce(
    (mergedExisting, existingKey) => ({
      ...mergedExisting,
      [existingKey]: {
        ...existingMutationState[existingKey],
        ...mutationsForCurrentSourceFiles[existingKey],
      },
    }),
    {},
  );
  const mutations = {
    ...mutationsForCurrentSourceFiles,
    ...mergedExisting,
  };
  const oldMutations = Object.keys(existingMutationState).filter(
    (existingKey) =>
      !Object.keys(mutationsForCurrentSourceFiles).includes(existingKey),
  );
  for (const oldMutation of oldMutations) {
    console.log('deleting mutation', oldMutation.fileName);
    delete mutations[oldMutation];
  }
  console.log('mutations found', mutations);
  return mutations;
};
const $ca3becd347c71825$export$58d13a3ed55d1ad9 = async (mutations) => {
  const existingIssues = Object.values(mutations).filter(
    ({ issueCreated: issueCreated }) => Boolean(issueCreated),
  );
  console.log('retesting mutations for existing issues', existingIssues.length);
  for (const mutation of existingIssues) {
    /* eslint-disable no-await-in-loop */ const mutationResult = await (0,
    $915d127f439c2950$export$662128ae2b41f8c4)(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
    /* eslint-enable no-await-in-loop */
  }
  return mutations;
};
const $ca3becd347c71825$export$2e248ed605318639 = async (mutations) => {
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
  return mutations;
};

(0, $240f89bd1f1a35e5$export$6f4ae1207c703045)
  .command(
    'find-mutations',
    'find mutations and save in state',
    () => {},
    async () => {
      let mutations = (0, $8192de2eae5023fd$export$9c1a4d5435a29982)();
      mutations = await (0, $ca3becd347c71825$export$561d21ed72838c55)(
        mutations,
      );
      (0, $8192de2eae5023fd$export$f441c743ab9c3137)(mutations);
    },
  )
  .command(
    'run-mutations',
    'run test for every mutation',
    () => {},
    async () => {
      await (0, $915d127f439c2950$export$26c618fa7603baeb)();
      let mutations = (0, $8192de2eae5023fd$export$9c1a4d5435a29982)();
      mutations = await (0, $ca3becd347c71825$export$2e248ed605318639)(
        mutations,
      );
      (0, $8192de2eae5023fd$export$f441c743ab9c3137)(mutations);
    },
  )
  .command(
    'retest-mutations',
    'run tests for mutations of created issues',
    () => {},
    async () => {
      await (0, $915d127f439c2950$export$26c618fa7603baeb)();
      let mutations = (0, $8192de2eae5023fd$export$9c1a4d5435a29982)();
      mutations = await (0, $ca3becd347c71825$export$58d13a3ed55d1ad9)(
        mutations,
      );
      (0, $8192de2eae5023fd$export$f441c743ab9c3137)(mutations);
    },
  )
  .command(
    'update-issues',
    'update or create new issues according to the current mutation state',
    () => {},
    async () => {
      console.log('updating issues');
      let mutations = (0, $8192de2eae5023fd$export$9c1a4d5435a29982)();
      mutations = await (0, $a9bc2c5dd0130bf9$export$771976587873f9a3)(
        mutations,
      );
      (0, $8192de2eae5023fd$export$f441c743ab9c3137)(mutations);
    },
  )
  .command(
    'close-issues',
    'close issues which are no longer relevant',
    () => {},
    async () => {
      let mutations = (0, $8192de2eae5023fd$export$9c1a4d5435a29982)();
      mutations = await (0, $a9bc2c5dd0130bf9$export$3c85b955ff043bc2)(
        mutations,
      );
      (0, $8192de2eae5023fd$export$f441c743ab9c3137)(mutations);
    },
  )
  .command(
    'all',
    'do both at once',
    () => {},
    async () => {
      let mutations = (0, $8192de2eae5023fd$export$9c1a4d5435a29982)();
      mutations = await (0, $ca3becd347c71825$export$561d21ed72838c55)(
        mutations,
      );
      if (!Object.values(mutations)) {
        console.log('no mutations, exiting');
        return;
      }
      mutations = await (0, $ca3becd347c71825$export$2e248ed605318639)(
        mutations,
      );
      mutations = await (0, $a9bc2c5dd0130bf9$export$771976587873f9a3)(
        mutations,
      );
      (0, $8192de2eae5023fd$export$f441c743ab9c3137)(mutations);
    },
  )
  .demandCommand(1, 'You need at least one command before moving on')
  .strict()
  .parse();

//# sourceMappingURL=index.cjs.map
