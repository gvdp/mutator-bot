#!/usr/bin/env node
var $1VQao$nodefs = require('node:fs');
var $1VQao$nodechild_process = require('node:child_process');
var $1VQao$nodecrypto = require('node:crypto');
var $1VQao$treesitter = require('tree-sitter');
var $1VQao$treesitterjavascript = require('tree-sitter-javascript');
var $1VQao$treesittertypescript = require('tree-sitter-typescript');
var $1VQao$glob = require('glob');
var $1VQao$nodepath = require('node:path');
var $1VQao$yargsyargs = require('yargs/yargs');

('use strict');
var $a9bc2c5dd0130bf9$exports = {};
('use strict');
Object.defineProperty($a9bc2c5dd0130bf9$exports, '__esModule', {
  value: true,
});
$a9bc2c5dd0130bf9$exports.updateIssuesForMutations = void 0;
var $a50c78cf9e1357da$exports = {};
('use strict');
Object.defineProperty($a50c78cf9e1357da$exports, '__esModule', {
  value: true,
});
$a50c78cf9e1357da$exports.update =
  $a50c78cf9e1357da$exports.list =
  $a50c78cf9e1357da$exports.create =
  $a50c78cf9e1357da$exports.close =
    void 0;

var $a50c78cf9e1357da$var$_nodeFs =
  $a50c78cf9e1357da$var$_interopRequireDefault($1VQao$nodefs);
var $3934d3142b5b4a8a$exports = {};
('use strict');
Object.defineProperty($3934d3142b5b4a8a$exports, '__esModule', {
  value: true,
});
$3934d3142b5b4a8a$exports.executeScript = void 0;

const $3934d3142b5b4a8a$var$executeScript = async (script) =>
  new Promise((resolve) => {
    (0, $1VQao$nodechild_process.exec)(script, (error, stdout, stderr) => {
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
$3934d3142b5b4a8a$exports.executeScript = $3934d3142b5b4a8a$var$executeScript;

var $a9d6c3e5677f3023$exports = {};
('use strict');
Object.defineProperty($a9d6c3e5677f3023$exports, '__esModule', {
  value: true,
});
$a9d6c3e5677f3023$exports.getIssueBody = void 0;
// Todo: add the complete source file? Or at least some more context?
// todo: correctly add code formatting
// todo: add a link to the source code on gh / glab / whatever?
const $a9d6c3e5677f3023$var$getIssueBody = (mutation) =>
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
$a9d6c3e5677f3023$exports.getIssueBody = $a9d6c3e5677f3023$var$getIssueBody;

function $a50c78cf9e1357da$var$_interopRequireDefault(obj) {
  return obj && obj.__esModule
    ? obj
    : {
        default: obj,
      };
}
// Todo: this will become an interface , could be issues in Github, Gitlab, anything ...
// Todo: replace env variables with envalid
const $a50c78cf9e1357da$var$CREATE_ISSUES =
  process.env.CREATE_ISSUES === 'true';
const $a50c78cf9e1357da$var$list = async () => {
  const issueList = await (0, $3934d3142b5b4a8a$exports.executeScript)(
    'gh issue list --state open',
  );
  // Todo: return objects here instead of just strings
  return issueList
    .split('\n')
    .filter((issue) => issue.includes('Mutation survived'));
};
$a50c78cf9e1357da$exports.list = $a50c78cf9e1357da$var$list;
const $a50c78cf9e1357da$var$close = async (issueKey) => {
  await (0, $3934d3142b5b4a8a$exports.executeScript)(
    `gh issue close ${issueKey}`,
  );
};
$a50c78cf9e1357da$exports.close = $a50c78cf9e1357da$var$close;
const $a50c78cf9e1357da$var$create = async (mutation) => {
  console.log('creating issue for', mutation);
  const body = (0, $a9d6c3e5677f3023$exports.getIssueBody)(mutation);
  const tmpfile = '.tmp-issue-body';
  $a50c78cf9e1357da$var$_nodeFs.default.writeFileSync(tmpfile, body);
  const createdIsse = $a50c78cf9e1357da$var$CREATE_ISSUES
    ? await (0, $3934d3142b5b4a8a$exports.executeScript)(
        `gh issue create --title "Mutation survived in ${mutation.fileName} (${mutation.id})" --body-file "${tmpfile}" --assignee gvdp`,
      )
    : `Dummy issue ${mutation.id}`;
  $a50c78cf9e1357da$var$_nodeFs.default.rmSync(tmpfile);
  return createdIsse.replaceAll('\n', '');
};
$a50c78cf9e1357da$exports.create = $a50c78cf9e1357da$var$create;
const $a50c78cf9e1357da$var$update = async (mutation, issueKey) => {
  const body = (0, $a9d6c3e5677f3023$exports.getIssueBody)(mutation);
  // Using tmpfile to preserve formatting of issue body, passing backticks through the command line dunt work
  const tmpfile = '.tmp-issue-body';
  $a50c78cf9e1357da$var$_nodeFs.default.writeFileSync(tmpfile, body);
  await (0, $3934d3142b5b4a8a$exports.executeScript)(
    `gh issue edit ${issueKey} --body-file ${tmpfile}`,
  );
  $a50c78cf9e1357da$var$_nodeFs.default.rmSync(tmpfile);
};
$a50c78cf9e1357da$exports.update = $a50c78cf9e1357da$var$update;

// Todo: fix these imports so the .js is not needed
const $a9bc2c5dd0130bf9$var$closeObsoleteIssues = async (mutations) => {
  const existingIssues = await (0, $a50c78cf9e1357da$exports.list)();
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
      await (0, $a50c78cf9e1357da$exports.update)(
        mutations[mutationKey],
        issueKey,
      );
    } else {
      console.log('issue has key which does not exist as mutation, deleting');
      await (0, $a50c78cf9e1357da$exports.close)(issueKey);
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
    await (0, $a50c78cf9e1357da$exports.close)(issueKey);
    delete mutation.issueCreated;
  }
  /* eslint-enable no-await-in-loop */ return mutations;
};
const $a9bc2c5dd0130bf9$var$updateIssuesForMutations = async (mutations) => {
  const mutationsAfterIssueCreation =
    await $a9bc2c5dd0130bf9$var$createIssuesForSurvivingMutations(mutations);
  const mutationsWithoutObsoleteIssues =
    await $a9bc2c5dd0130bf9$var$closeObsoleteIssues(
      mutationsAfterIssueCreation,
    );
  return $a9bc2c5dd0130bf9$var$closeIssuesWithKilledMutations(
    mutationsWithoutObsoleteIssues,
  );
};
$a9bc2c5dd0130bf9$exports.updateIssuesForMutations =
  $a9bc2c5dd0130bf9$var$updateIssuesForMutations;
const $a9bc2c5dd0130bf9$var$createIssuesForSurvivingMutations = async (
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
    const issueCreated = await (0, $a50c78cf9e1357da$exports.create)(mutation);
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

var $915d127f439c2950$exports = {};
('use strict');
Object.defineProperty($915d127f439c2950$exports, '__esModule', {
  value: true,
});
$915d127f439c2950$exports.runMutationForFile =
  $915d127f439c2950$exports.mutateSourceFile =
  $915d127f439c2950$exports.identifyMutations =
  $915d127f439c2950$exports.getMutationsForFiles =
    void 0;

var $915d127f439c2950$var$_nodeCrypto =
  $915d127f439c2950$var$_interopRequireDefault($1VQao$nodecrypto);

var $915d127f439c2950$var$_nodeFs =
  $915d127f439c2950$var$_interopRequireDefault($1VQao$nodefs);

var $915d127f439c2950$var$_treeSitter =
  $915d127f439c2950$var$_interopRequireDefault($1VQao$treesitter);

var $915d127f439c2950$var$_treeSitterJavascript =
  $915d127f439c2950$var$_interopRequireDefault($1VQao$treesitterjavascript);

var $915d127f439c2950$var$_treeSitterTypescript =
  $915d127f439c2950$var$_interopRequireDefault($1VQao$treesittertypescript);

var $cf2c678c4ee8deb0$exports = {};
('use strict');
Object.defineProperty($cf2c678c4ee8deb0$exports, '__esModule', {
  value: true,
});
$cf2c678c4ee8deb0$exports.getSourceFiles =
  $cf2c678c4ee8deb0$exports.getCodeFromFile = void 0;

var $cf2c678c4ee8deb0$var$_nodeFs =
  $cf2c678c4ee8deb0$var$_interopRequireDefault($1VQao$nodefs);

var $cf2c678c4ee8deb0$var$_glob =
  $cf2c678c4ee8deb0$var$_interopRequireDefault($1VQao$glob);
function $cf2c678c4ee8deb0$var$_interopRequireDefault(obj) {
  return obj && obj.__esModule
    ? obj
    : {
        default: obj,
      };
}
const $cf2c678c4ee8deb0$var$sourceGlob =
  process.env.FILE_GLOB || '**/test/*!(*.test).+(js|ts)';
const $cf2c678c4ee8deb0$var$getSourceFiles = async () => {
  const sourceFiles = await (0, $cf2c678c4ee8deb0$var$_glob.default)(
    $cf2c678c4ee8deb0$var$sourceGlob,
    {
      ignore: 'node_modules/**',
    },
  );
  console.log('sourceFiles', sourceFiles);
  return sourceFiles;
};
$cf2c678c4ee8deb0$exports.getSourceFiles = $cf2c678c4ee8deb0$var$getSourceFiles;
const $cf2c678c4ee8deb0$var$getCodeFromFile = (fileName) =>
  $cf2c678c4ee8deb0$var$_nodeFs.default.readFileSync(fileName, 'utf8');
$cf2c678c4ee8deb0$exports.getCodeFromFile =
  $cf2c678c4ee8deb0$var$getCodeFromFile;

function $915d127f439c2950$var$_interopRequireDefault(obj) {
  return obj && obj.__esModule
    ? obj
    : {
        default: obj,
      };
}
const $915d127f439c2950$var$parser =
  new $915d127f439c2950$var$_treeSitter.default();
$915d127f439c2950$var$parser.setLanguage(
  $915d127f439c2950$var$_treeSitterJavascript.default,
);
const $915d127f439c2950$var$parsersForFileExtension = {
  js: $915d127f439c2950$var$_treeSitterJavascript.default,
  ts: $915d127f439c2950$var$_treeSitterTypescript.default.typescript,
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
const $915d127f439c2950$var$mutateSourceFile = (mutation, sourceCode) => {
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
  console.log('mutated source code', mutatedStatement);
  return {
    mutatedStatement: mutatedStatement,
    mutatedSourceCode: mutatedSourceCode,
    originalStatement: originalStatement,
  };
};
$915d127f439c2950$exports.mutateSourceFile =
  $915d127f439c2950$var$mutateSourceFile;
const $915d127f439c2950$var$identifyMutations = (sourceCode, fileName) => {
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
$915d127f439c2950$exports.identifyMutations =
  $915d127f439c2950$var$identifyMutations;
const $915d127f439c2950$var$getMutationHash = (mutation) =>
  $915d127f439c2950$var$_nodeCrypto.default
    .createHash('md5')
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`,
    )
    .digest('hex');
const $915d127f439c2950$var$runMutationForFile = async (mutation) => {
  console.log('running mutation', mutation);
  const { fileName: fileName } = mutation;
  const sourceCode = $915d127f439c2950$var$_nodeFs.default.readFileSync(
    fileName,
    'utf8',
  );
  const {
    mutatedStatement: mutatedStatement,
    mutatedSourceCode: mutatedSourceCode,
  } = $915d127f439c2950$var$mutateSourceFile(mutation, sourceCode);
  if (!mutatedSourceCode) return mutation;
  $915d127f439c2950$var$_nodeFs.default.writeFileSync(
    fileName,
    mutatedSourceCode,
  ); // Todo: return this so its a pure function and doesnt write to disk
  console.log('running tests for mutation', mutation);
  const testSucceeded = await (0, $3934d3142b5b4a8a$exports.executeScript)(
    $915d127f439c2950$var$TEST_COMMAND,
  );
  mutation.mutationTested = true;
  mutation.mutatedStatement = mutatedStatement;
  // Todo: could also create a git worktree which we can throw away here, so we dont need to revert the file
  $915d127f439c2950$var$_nodeFs.default.writeFileSync(fileName, sourceCode);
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
$915d127f439c2950$exports.runMutationForFile =
  $915d127f439c2950$var$runMutationForFile;
const $915d127f439c2950$var$mutationTypes = {
  'binary_===': {
    nodeType: 'binary_expression',
    stringToReplace: '===',
    replacement: '!==',
  },
};
const $915d127f439c2950$var$getMutationsForFiles = (sourceFiles) =>
  sourceFiles.reduce((mutations, fileName) => {
    const sourceCode = (0, $cf2c678c4ee8deb0$exports.getCodeFromFile)(fileName);
    const mutationsForThisFile = $915d127f439c2950$var$identifyMutations(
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
$915d127f439c2950$exports.getMutationsForFiles =
  $915d127f439c2950$var$getMutationsForFiles;

var $8192de2eae5023fd$exports = {};
('use strict');
Object.defineProperty($8192de2eae5023fd$exports, '__esModule', {
  value: true,
});
$8192de2eae5023fd$exports.saveMutationState =
  $8192de2eae5023fd$exports.getMutationState = void 0;

var $8192de2eae5023fd$var$_nodeFs =
  $8192de2eae5023fd$var$_interopRequireDefault($1VQao$nodefs);

var $8192de2eae5023fd$var$_nodePath =
  $8192de2eae5023fd$var$_interopRequireDefault($1VQao$nodepath);
function $8192de2eae5023fd$var$_interopRequireDefault(obj) {
  return obj && obj.__esModule
    ? obj
    : {
        default: obj,
      };
}
const $8192de2eae5023fd$var$mutationFile =
  process.env.MUTATION_FILE || 'mutations.json';
const $8192de2eae5023fd$var$saveMutationState = (mutationState) => {
  $8192de2eae5023fd$var$_nodeFs.default.writeFileSync(
    $8192de2eae5023fd$var$mutationFile,
    JSON.stringify(mutationState, null, 2),
  );
};
// Todo: could be replaced by this json being stored somewhere else
$8192de2eae5023fd$exports.saveMutationState =
  $8192de2eae5023fd$var$saveMutationState;
const $8192de2eae5023fd$var$getMutationState = () => {
  const mutationsPath = $8192de2eae5023fd$var$_nodePath.default.resolve(
    process.cwd(),
    $8192de2eae5023fd$var$mutationFile,
  );
  console.log('mutationsPath', mutationsPath);
  return $8192de2eae5023fd$var$_nodeFs.default.existsSync(mutationsPath)
    ? JSON.parse(
        $8192de2eae5023fd$var$_nodeFs.default.readFileSync(
          mutationsPath,
          'utf8',
        ),
      )
    : {};
};
$8192de2eae5023fd$exports.getMutationState =
  $8192de2eae5023fd$var$getMutationState;

var $240f89bd1f1a35e5$exports = {};
('use strict');
Object.defineProperty($240f89bd1f1a35e5$exports, '__esModule', {
  value: true,
});
$240f89bd1f1a35e5$exports.argv = void 0;

const $240f89bd1f1a35e5$var$argv = $1VQao$yargsyargs(process.argv.slice(2));
// module.exports = { argv };
// export argv;
$240f89bd1f1a35e5$exports.argv = $240f89bd1f1a35e5$var$argv;

// import yargs from 'yargs';
// const argv = yargs(process.argv.slice(2));
// todo: make configurable
const $79cde1a07367512c$var$MAX_ISSUES = 1;
const $79cde1a07367512c$var$runMutationFinding = async () => {
  console.log('starting mutation process');
  const sourceFiles = await (0, $cf2c678c4ee8deb0$exports.getSourceFiles)();
  if (sourceFiles.length === 0) {
    console.log('no files to mutate');
    return;
  }
  const mutationsForCurrentSourceFiles = (0,
  $915d127f439c2950$exports.getMutationsForFiles)(sourceFiles);
  console.log('merging old and new mutations');
  const existingMutationState = (0,
  $8192de2eae5023fd$exports.getMutationState)();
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
  (0, $8192de2eae5023fd$exports.saveMutationState)(mutations);
  console.log('mutations found', mutations);
  return mutations;
};
const $79cde1a07367512c$var$runMutationsAndCreateIssues = async (mutations) => {
  const existingIssues = Object.values(mutations).filter(
    ({ issueCreated: issueCreated }) => Boolean(issueCreated),
  );
  for (const mutation of existingIssues) {
    // todo: run this in a separate step or a different schedule?
    /* eslint-disable no-await-in-loop */ const mutationResult = await (0,
    $915d127f439c2950$exports.runMutationForFile)(mutation);
    mutations[`${mutationResult.id}`] = mutationResult;
    /* eslint-enable no-await-in-loop */
  }
  (0, $8192de2eae5023fd$exports.saveMutationState)(mutations);
  if (existingIssues.length < $79cde1a07367512c$var$MAX_ISSUES)
    for (const mutation of Object.values(mutations).filter(
      ({ mutationTested: mutationTested }) => !mutationTested,
    )) {
      /* eslint-disable no-await-in-loop */ const mutationResult = await (0,
      $915d127f439c2950$exports.runMutationForFile)(mutation);
      mutations[`${mutationResult.id}`] = mutationResult;
      /* eslint-enable no-await-in-loop */ if (
        mutationResult.mutationSurvived
      ) {
        console.log('found a surviving mutation, exiting');
        break;
      }
    }
  (0, $8192de2eae5023fd$exports.saveMutationState)(mutations);
  const mutationsWithCorrectIssues = await (0,
  $a9bc2c5dd0130bf9$exports.updateIssuesForMutations)(mutations);
  (0, $8192de2eae5023fd$exports.saveMutationState)(mutationsWithCorrectIssues);
};
const $79cde1a07367512c$var$runEntireProcess = async () => {
  const mutations = await $79cde1a07367512c$var$runMutationFinding();
  if (!Object.values(mutations)) {
    console.log('no mutations, exiting');
    return;
  }
  await $79cde1a07367512c$var$runMutationsAndCreateIssues(mutations);
};
$240f89bd1f1a35e5$exports.argv
  .command(
    'find-mutations',
    'find mutations and save in state',
    () => {},
    () => {
      $79cde1a07367512c$var$runMutationFinding();
    },
  )
  .command(
    'run-mutations',
    'run test for every mutation and create issues',
    () => {},
    () => {
      const mutations = (0, $8192de2eae5023fd$exports.getMutationState)();
      $79cde1a07367512c$var$runMutationsAndCreateIssues(mutations);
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
