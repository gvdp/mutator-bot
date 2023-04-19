var $c5L0i$nodefs = require("node:fs");
var $c5L0i$nodechild_process = require("node:child_process");
var $c5L0i$treesitter = require("tree-sitter");
var $c5L0i$treesitterjavascript = require("tree-sitter-javascript");
var $c5L0i$crypto = require("crypto");
var $c5L0i$glob = require("glob");

var $43d7963e56408b24$require$exec = $c5L0i$nodechild_process.exec;

const $43d7963e56408b24$var$parser = new $c5L0i$treesitter();
$43d7963e56408b24$var$parser.setLanguage($c5L0i$treesitterjavascript);
const $43d7963e56408b24$var$identifyMutations = (fileName) => {
  const sourceCode = $c5L0i$nodefs.readFileSync(fileName, "utf8");
  console.log("identifyng mutations in", sourceCode);
  const tree = $43d7963e56408b24$var$parser.parse(sourceCode);
  const mutations = {};
  // console.log('tree node toString', tree.rootNode.toString());
  // console.log('tree node text ', tree.rootNode.text);
  // console.log(tree.rootNode.type);
  const cursor = tree.walk();
  cursor.gotoFirstChild();
  let count = 0;
  do {
    // console.log("looping over cursor");
    // console.log(cursor.currentFieldName);
    console.log(
      `cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `,
      cursor.nodeText,
      " \n ----- \n "
    );
    // console.log(cursor.currentNode.type, cursor.currentNode.startIndex);
    if (cursor.currentNode.type === "binary_expression") {
      const mutationInfo = {
        fileName: fileName,
        type: "binary_expression",
        text: cursor.nodeText,
        index: cursor.currentNode.startIndex,
      };
      const id = $43d7963e56408b24$var$getMutationHash(mutationInfo);
      mutations[`${id}`] = {
        id: id,
        ...mutationInfo,
      };
      console.log("identified mutation", mutations);
    }
    console.log("children ", cursor.currentNode.childCount);
    console.log("next sibling ", !!cursor.currentNode.nextSibling);
    if (cursor.gotoFirstChild()) {
      console.log("walking to child");
      continue;
    }
    if (cursor.gotoNextSibling()) {
      console.log("walking to sibling");
      continue;
    }
    do {
      // console.log(`cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `, cursor.nodeText , ' \n ----- \n ');
      console.log("walking to parent");
      cursor.gotoParent();
      console.log(
        `cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `,
        cursor.nodeText,
        " \n ----- \n "
      );
      console.log("has siblings ?", !!cursor.currentNode.nextSibling);
      cursor.currentNode.nextSibling;
    } while (
      count++ < 50 &&
      !cursor.currentNode.nextSibling &&
      cursor.currentNode !== tree.rootNode
    ); // && cursor.gotoParent();
    cursor.gotoNextSibling();
  } while (count++ < 50 && cursor.currentNode !== tree.rootNode);
  console.log("loop took ", count, " iterations");
  return mutations;
};
const $43d7963e56408b24$var$mutateAndTest = async (mutations, fileName) => {
  const sourceCode = $c5L0i$nodefs.readFileSync(fileName, "utf8");
  // console.log(sourceCode);
  const tree = $43d7963e56408b24$var$parser.parse(sourceCode);
  const cursor = tree.rootNode.walk();
  for (const ifStatement of Object.values(mutations).filter(
    ({ type: type }) => type === "binary_expression"
  )) {
    console.log("mutating", ifStatement);
    cursor.reset(tree.rootNode);
    cursor.gotoFirstChildForIndex(ifStatement.index);
    // console.log(cursor.currentNode);
    // console.log(cursor.nodeText);
    const originalNodeText = cursor.nodeText;
    const mutated = cursor.nodeText.replace("===", "!==");
    // console.log(mutated);
    const mutatedSourceCode = sourceCode.replace(originalNodeText, mutated);
    console.log("mutated source code");
    $c5L0i$nodefs.writeFileSync(fileName, mutatedSourceCode);
    // Await new Promise((resolve) => {
    //   exec("pnpm test", (error, stdout, stderr) => {
    //     if (error) {
    //       console.log(`error: ${error.message}`);
    //       resolve();
    //       return;
    //     }
    //     if (stderr) {
    //       console.log(`stderr: ${stderr}`);
    //       resolve();
    //       return;
    //     }
    //     console.log(`stdout: ${stdout}`);
    //     console.log("test succeeded, mutation survived");
    //            resolve();
    //   });
    // });
    console.log("running tests");
    const testSucceeded = await $43d7963e56408b24$var$executeScript(
      "pnpm test"
    );
    if (testSucceeded) {
      console.log("test succeeded, added surviving mutation");
      //todo: use a hash here instead of the index
      mutations[`${ifStatement.id}`] = {
        ...ifStatement,
        mutationSurvived: true,
      };
    } else {
      console.log("some test failed, mutation was killed");
      mutations[`${ifStatement.id}`] = {
        ...ifStatement,
        mutationSurvived: false,
      };
      // todo: close issue if there was already one made previously
    }
    $c5L0i$nodefs.writeFileSync(fileName, sourceCode);
  }
  return mutations;
};
const $43d7963e56408b24$var$executeScript = async (script) =>
  new Promise((resolve) => {
    $43d7963e56408b24$require$exec(script, (error, stdout, stderr) => {
      if (error) {
        console.log(`error: ${error.message}`);
        resolve(false);
        return;
      }
      // if (stderr) {
      //   console.log(`stderr: ${stderr}`);
      //   resolve(false);
      //   return;
      // }
      console.log(`stdout: ${stdout}`);
      console.log("script executed succesfully");
      resolve(stdout);
    });
  });
const $43d7963e56408b24$var$processMutationResults = async (mutations) => {
  console.log("processing mutation results", mutations);
  // Todo: remove outdated issues if needed
  // todo: only create max number of issues
  for (const mutation of Object.values(mutations).filter(
    ({ mutationSurvived: mutationSurvived }) => mutationSurvived
  )) {
    if (mutation.issueCreated) {
      console.log("issue ", mutation.issueCreated, " already exists");
      continue;
    }
    console.log("creating issue for ", mutation);
    // Todo: limit to max number of issues
    // todo: update existing issue if needed
    const issueCreated = await $43d7963e56408b24$var$executeScript(
      `gh issue create --title "Mutation survived in ${mutation.fileName} (${
        mutation.id
      })" --body "${$43d7963e56408b24$var$getIssueBody(
        mutation
      )}" --assignee gvdp`
    );
    mutations[mutation.id] = {
      ...mutation,
      issueCreated: issueCreated,
    };
    if (!issueCreated) throw new Error("Creating github issue failed");
    console.log("created issue for ", mutation);
  }
  return mutations;
};
const $43d7963e56408b24$var$getIssueBody = (mutation) => {
  return `Parse location ${mutation.index}
      
	  ${mutation.text}


		`.replaceAll(`"`, `'`);
};
const $43d7963e56408b24$var$mergeMutations = (
  existingMutations,
  newMutations
) => {
  // const removedMutations = Object.entries(existingMutations
  // todo: mix in existing mutation
  return {
    ...newMutations,
    ...existingMutations,
  };
};
const $43d7963e56408b24$var$closeObsoleteIssues = async (mutations) => {
  const existingIssues = await $43d7963e56408b24$var$executeScript(
    "gh issue list"
  );
  console.log("existingIssues", existingIssues.split("\n"));
  for (const issue of existingIssues.split("\n")) {
    const mutationWithIssueKeyExists = Object.keys(mutations).some(
      (mutationKey) => issue.includes(mutationKey)
    );
    console.log(issue, mutationWithIssueKeyExists);
    if (!issue) continue;
    if (!mutationWithIssueKeyExists) {
      console.log("issue has key which does not exist as mutation, deleting");
      const issueKey = issue.split("	")[0];
      await $43d7963e56408b24$var$executeScript(`gh issue close ${issueKey}`);
    } else {
      const mutationKey = Object.keys(mutations).find((mutationKey) =>
        issue.includes(mutationKey)
      );
      const issueKey = issue.split("	")[0];
      console.log(
        `issue ${issueKey} exists for mutation`,
        mutations[mutationKey]
      );
      const existingIssue = await $43d7963e56408b24$var$executeScript(
        `gh issue edit ${issueKey} --body "${$43d7963e56408b24$var$getIssueBody(
          mutations[mutationKey]
        )}"`
      );
    }
    // todo: remove these from mutations json too?
  }
};

const $43d7963e56408b24$var$getMutationHash = (mutation) =>
  $c5L0i$crypto
    .createHash("md5")
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`
    )
    .digest("hex");
console.log("before iffe");

(async () => {
  const fileName = "./test/source.js";
  const sourceFiles = await $c5L0i$glob("**/test/!(*.test).js", {
    ignore: "node_modules/**",
  });
  console.log("sourceFiles", sourceFiles);
  const existingMutations = JSON.parse(
    $c5L0i$nodefs.readFileSync("./mutations.json", "utf-8")
  );
  // todo: check if the open issues linked to these existingMutations are still open
  let newMutations = {};
  for (const fileName of sourceFiles)
    newMutations = {
      ...newMutations,
      ...$43d7963e56408b24$var$identifyMutations(fileName),
    };
  console.log("merging old and new mutations");
  const mutations = $43d7963e56408b24$var$mergeMutations(
    existingMutations,
    newMutations
  );
  const oldMutations = Object.keys(existingMutations).filter(
    (existingKey) => !Object.keys(newMutations).includes(existingKey)
  );
  console.log("old mutations", oldMutations);
  for (const oldMutation of oldMutations) delete mutations[oldMutation];
  $c5L0i$nodefs.writeFileSync(
    "./mutations.json",
    JSON.stringify(mutations, null, 2)
  );
  console.log(mutations);
  console.log("mutating ifs");
  const mutationsWithResults = await $43d7963e56408b24$var$mutateAndTest(
    mutations,
    fileName
  );
  $c5L0i$nodefs.writeFileSync(
    "./mutations.json",
    JSON.stringify(mutationsWithResults, null, 2)
  );
  const mutationsAfterIssueCreation =
    await $43d7963e56408b24$var$processMutationResults(mutationsWithResults);
  await $43d7963e56408b24$var$closeObsoleteIssues(mutationsAfterIssueCreation);
  $c5L0i$nodefs.writeFileSync(
    "./mutations.json",
    JSON.stringify(mutationsAfterIssueCreation, null, 2)
  );
})();

//# sourceMappingURL=main.js.map
