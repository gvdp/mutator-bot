#!/usr/bin/env node

import fs from "node:fs";
import { exec } from "node:child_process";
import Parser from "tree-sitter";
import JavaScript from "tree-sitter-javascript";
import glob from "glob";
import { identifyMutations } from "./src/mutating/mutate.js";
import path from "node:path";

const parser = new Parser();
parser.setLanguage(JavaScript);

// todo: make this variable by config or env var
// todo: make sure this command actually works in the target repo, if it fails anyway all mutations will be automatically killed
// const TEST_COMMAND = "pnpm test"
const TEST_COMMAND = "yarn test";

const runMutationsForFile = async (mutations, fileName) => {
  const sourceCode = fs.readFileSync(fileName, "utf8");
  const tree = parser.parse(sourceCode);

  const cursor = tree.rootNode.walk();

  for (const mutation of Object.values(mutations)
    .filter(({ type }) => type === "binary_expression")
    .slice(0, 3)) {
    // todo: remove this slice to just run all , just limiting this for testing

    mutateSourceFile(mutation, cursor, tree, sourceCode, fileName);

    console.log("running tests for mutation ", mutation);
    const testSucceeded = await executeScript(TEST_COMMAND);

    if (testSucceeded) {
      console.log("test succeeded, added surviving mutation");
      //todo: use a hash here instead of the index
      mutations[`${mutation.id}`] = {
        ...mutation,
        mutationSurvived: true,
      };
    } else {
      console.log("some test failed, mutation was killed");

      if (mutation.issueCreated) {
        const issueKey = mutation.issueCreated
          .split("issues/")[1]
          .replaceAll(/\n/g, "");
        console.log("mutation was killed now, closing issue ", issueKey);
        await executeScript(`gh issue close ${issueKey}`);
      }

      mutations[`${mutation.id}`] = {
        ...mutation,
        mutationSurvived: false,
        issueCreated: undefined,
      };
    }

    // todo: could also create a git worktree which we can throw away here, so we dont need to revert the file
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

      console.log(`stdout: ${stdout}`);
      console.log("script executed succesfully");

      resolve(stdout);
    });
  });

const processMutationResults = async (mutations) => {
  console.log("processing mutation results", mutations);

  // Todo: remove outdated issues if needed
  // todo: only create max number of issues, but more clever than just slicing
  for (const mutation of Object.values(mutations)
    .filter(({ mutationSurvived }) => mutationSurvived)
    .slice(0, 3)) {
    if (mutation.issueCreated) {
      console.log("issue ", mutation.issueCreated, " already exists");
      continue;
    }

    console.log("creating issue for ", mutation);
    // Todo: limit to max number of issues
    // todo: update existing issue if needed

    const issueCreated = await executeScript(
      `gh issue create --title "Mutation survived in ${mutation.fileName} (${
        mutation.id
      })" --body "${getIssueBody(mutation)}" --assignee gvdp`
    );

    mutations[mutation.id] = { ...mutation, issueCreated };
    if (!issueCreated) {
      throw new Error("Creating github issue failed");
    }

    console.log("created issue ", issueCreated);
  }

  return mutations;
};

const getIssueBody = (mutation) => {
  // todo: add the complete source file? Or at least some more context?
  // todo: add a link to the source code on gh / glab / whatever?
  return `Mutation location: ${mutation.fileName} - ${mutation.index}



    ${mutation.text}


		`.replaceAll(`"`, `'`);
};

const mergeMutations = (existingMutations, newMutations) => {
  return { ...newMutations, ...existingMutations };
};

const closeObsoleteIssues = async (mutations) => {
  // todo: or list all the issues, but reopen them if the mutation is still present / present again
  const existingIssues = await executeScript("gh issue list --state open");
  console.log("existingIssues", existingIssues.split("\n"));
  for (const issue of existingIssues.split("\n")) {
    const mutationWithIssueKeyExists = Object.keys(mutations).some(
      (mutationKey) => issue.includes(mutationKey)
    );
    console.log(issue, mutationWithIssueKeyExists);

    if (!issue) {
      continue;
    }

    if (!mutationWithIssueKeyExists) {
      console.log("issue has key which does not exist as mutation, deleting");
      const issueKey = issue.split("\t")[0];
      await executeScript(`gh issue close ${issueKey}`);
    } else {
      const mutationKey = Object.keys(mutations).find((mutationKey) =>
        issue.includes(mutationKey)
      );

      const issueKey = issue.split("\t")[0];

      console.log(
        `issue ${issueKey} exists for mutation`,
        mutations[mutationKey]
      );
      console.log("updating issue with latest form of body");
      await executeScript(
        `gh issue edit ${issueKey} --body "${getIssueBody(
          mutations[mutationKey]
        )}"`
      );
    }
    // todo: remove these from mutations json too?
  }
};

// todo: make this variable by config or env var
// const sourceGlob = '**/test/!(*.test).js'

// this is hardcode for now to test in private repo
const sourceGlob = "**/api/**/!(*.test|*.interface).ts";

// todo: could be replaced by this json being stored somewhere else

const getMutationsState = () => {
  const mutationsPath = path.resolve(process.cwd(), "mutations.json");
  let mutations;
  console.log("mutationsPath", mutationsPath);
  if (fs.existsSync(mutationsPath)) {
    // If the file exists, read it and parse the JSON
    mutations = JSON.parse(fs.readFileSync(mutationsPath, "utf8"));
  } else {
    // Otherwise, create a default mutations object and write it to the file
    mutations = {};
    // fs.writeFileSync(mutationsPath, JSON.stringify(mutations));
  }

  return mutations;
};

const saveMutationState = (mutationState) => {
  fs.writeFileSync("./mutations.json", JSON.stringify(mutationState, null, 2));
};

(async () => {
  console.log("starting mutation process");
  const sourceFiles = await glob(sourceGlob, {
    ignore: "node_modules/**",
  });
  console.log("sourceFiles", sourceFiles);

  if (!sourceFiles.length) {
    console.log("no files to mutate");
    return;
  }

  const existingMutations = getMutationsState();

  // todo: check if the open issues linked to these existingMutations are still open
  let newMutations = {};
  for (const fileName of sourceFiles) {
    const sourceCode = fs.readFileSync(fileName, "utf8");
    newMutations = {
      ...newMutations,
      ...identifyMutations(sourceCode, fileName),
    };
  }

  console.log("merging old and new mutations");
  const mutations = mergeMutations(existingMutations, newMutations);

  const oldMutations = Object.keys(existingMutations).filter(
    (existingKey) => !Object.keys(newMutations).includes(existingKey)
  );

  console.log("old mutations", oldMutations);

  for (const oldMutation of oldMutations) {
    delete mutations[oldMutation];
  }
  saveMutationState(mutations);

  console.log(mutations);

  // todo: this should also loop over all files // or maybe only take certain mutations every time and pass those to the run method
  const fileName = sourceFiles[0];
  console.log("mutating", fileName);
  const mutationsWithResults = await runMutationsForFile(mutations, fileName);

  saveMutationState(mutationsWithResults);

  const mutationsAfterIssueCreation = await processMutationResults(
    mutationsWithResults
  );

  await closeObsoleteIssues(mutationsAfterIssueCreation);
  saveMutationState(mutationsAfterIssueCreation);
})();

function mutateSourceFile(mutation, cursor, tree, sourceCode, fileName) {
  console.log("mutating", mutation);
  cursor.reset(tree.rootNode);
  cursor.gotoFirstChildForIndex(mutation.index);
  const originalNodeText = cursor.nodeText;
  const mutated = cursor.nodeText.replace("===", "!=="); // todo: make this change dependend on the type of identified mutation
  const mutatedSourceCode = sourceCode.replace(originalNodeText, mutated);
  console.log("mutated source code");

  fs.writeFileSync(fileName, mutatedSourceCode); // todo: return this so its a pure function and doesnt write to disk
}
