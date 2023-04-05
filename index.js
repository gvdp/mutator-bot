const fs = require("node:fs");
const { exec } = require("node:child_process");
const Parser = require("tree-sitter");
const JavaScript = require("tree-sitter-javascript");

const parser = new Parser();
parser.setLanguage(JavaScript);

const identifyMutations = (fileName) => {
  const sourceCode = fs.readFileSync(fileName, "utf8");
  console.log(sourceCode);
  const tree = parser.parse(sourceCode);
  const mutations = {};

  console.log(tree.rootNode.toString());
  console.log(tree.rootNode.text);
  console.log(tree.rootNode.type);
  const cursor = tree.rootNode.walk();

  cursor.gotoFirstChild();

  do {
    console.log(cursor.currentFieldName);
    console.log(cursor.nodeText);
    console.log(cursor.currentNode.type, cursor.currentNode.startIndex);

    if (cursor.currentNode.type === "if_statement") {
      // todo: also make this a hash instead of an index
      mutations[`${cursor.currentNode.startIndex}`] = {
        index: cursor.currentNode.startIndex,
        fileName,
        type: "if",
      };
    }
  } while (cursor.gotoNextSibling());

  return mutations;
};

const mutateAndTest = async (mutations, fileName) => {
  const sourceCode = fs.readFileSync(fileName, "utf8");
  console.log(sourceCode);
  const tree = parser.parse(sourceCode);

  const cursor = tree.rootNode.walk();

  for (const ifStatement of Object.values(mutations).filter(
    ({ type }) => type === "if"
  )) {
    console.log("mutating", ifStatement);
    cursor.reset(tree.rootNode);
    cursor.gotoFirstChildForIndex(ifStatement.index);
    console.log(cursor.currentNode);
    console.log(cursor.nodeText);
    const originalNodeText = cursor.nodeText;
    const mutated = cursor.nodeText.replace(">", "<");
    console.log(mutated);
    const mutatedSourceCode = sourceCode.replace(originalNodeText, mutated);
    console.log(mutatedSourceCode);
    fs.writeFileSync(fileName, mutatedSourceCode);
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

    const testSucceeded = await executeScript("pnpm test");

    if (testSucceeded) {
      //todo: use a hash here instead of the index
      mutations[`${ifStatement.index}`] = {
        ...ifStatement,
        mutationSurvived: true,
      };
    }

    fs.writeFileSync(fileName, sourceCode);
  }

  return mutations;
};

const executeScript = async (script) =>
  new Promise((resolve) => {
    exec(script, (error, stdout, stderr) => {
      if (error) {
        console.log(`error: ${error.message}`);
        resolve(false);
        return;
      }

      if (stderr) {
        console.log(`stderr: ${stderr}`);
        resolve(false);
        return;
      }

      console.log(`stdout: ${stdout}`);
      console.log("script executed succesfully");

      resolve(stdout);
    });
  });

const processMutationResults = async (mutations) => {
  console.log("processing mutation results", mutations);
  // Todo: remove outdated issues if needed
  // todo: only create max number of issues
  for (const mutation of Object.values(mutations).filter(
    ({ mutationSurvived }) => mutationSurvived
  )) {
    if (mutation.issueCreated) {
      console.log("issue ", mutation.issueCreated, " already exists");
      continue;
    }
    console.log("creating issue for ", mutation);
    // Todo: limit to max number of issues
    // todo: update existing issue if needed

    const issueCreated = await executeScript(
      `gh issue create --title "Mutation survived in ${mutation.fileName}" --body "Parse location ${mutation.index}"`
    );
    // Mutation.issueCreated = issueCreated

    mutations[mutation.index] = { ...mutation, issueCreated };
    if (!issueCreated) {
      throw new Error("Creating github issue failed");
    }

    console.log("created issue for ", mutation);
  }

  return mutations;
};

const mergeMutations = (existingMutations, newMutations) => {
  return { ...newMutations, ...existingMutations };
};

(async () => {
  const fileName = "./source.js";
  const existingMutations = JSON.parse(
    fs.readFileSync("./mutations.json", "utf-8")
  );
  const newMutations = identifyMutations(fileName);

  const mutations = mergeMutations(existingMutations, newMutations);

  fs.writeFileSync("./mutations.json", JSON.stringify(mutations, null, 2));

  console.log(mutations);

  console.log("mutating ifs");
  const mutationsWithResults = await mutateAndTest(mutations, fileName);

  fs.writeFileSync(
    "./mutations.json",
    JSON.stringify(mutationsWithResults, null, 2)
  );

  const mutationsAfterIssueCreation = await processMutationResults(
    mutationsWithResults
  );

  fs.writeFileSync(
    "./mutations.json",
    JSON.stringify(mutationsAfterIssueCreation, null, 2)
  );
})();
