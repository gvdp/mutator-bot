#!/usr/bin/env node

// const fs = require("node:fs");
// const { exec } = require("node:child_process");
// const Parser = require("tree-sitter");
// const JavaScript = require("tree-sitter-javascript");
// const crypto = require("crypto");
// const glob = require("glob");

import fs from "node:fs";
import { exec } from "node:child_process";
import Parser from "tree-sitter";
import JavaScript from "tree-sitter-javascript";
import crypto from "crypto";
import glob from "glob";

const parser = new Parser();
parser.setLanguage(JavaScript);

const identifyMutations = (fileName) => {
  const sourceCode = fs.readFileSync(fileName, "utf8");
  console.log("identifyng mutations in", sourceCode);
  const tree = parser.parse(sourceCode);
  const mutations = {};

  const cursor = tree.walk();
  cursor.gotoFirstChild();
  let count = 0;
  do {
    console.debug(
      `cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `,
      cursor.nodeText,
      " \n ----- \n "
    );
    // console.log(cursor.currentNode.type, cursor.currentNode.startIndex);

    if (cursor.currentNode.type === "binary_expression") {
      const mutationInfo = {
        fileName,
        type: "binary_expression",
        text: cursor.nodeText,

        index: cursor.currentNode.startIndex,
      };
      const id = getMutationHash(mutationInfo);

      mutations[`${id}`] = {
        id,
        ...mutationInfo,
      };
      console.log("identified mutation", mutations);
    }
    console.debug("children ", cursor.currentNode.childCount);

    console.debug("next sibling ", !!cursor.currentNode.nextSibling);
    if (cursor.gotoFirstChild()) {
      console.debug("walking to child");
      continue;
    }
    if (cursor.gotoNextSibling()) {
      console.debug("walking to sibling");
      continue;
    }

    do {
      // console.log(`cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `, cursor.nodeText , ' \n ----- \n ');

      console.debug("walking to parent");
      cursor.gotoParent();
      console.debug(
        `cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `,
        cursor.nodeText,
        " \n ----- \n "
      );

      console.debug("has siblings ?", !!cursor.currentNode.nextSibling);
      if (!!cursor.currentNode.nextSibling) {
      }
    } while (
      count++ < 50 &&
      !cursor.currentNode.nextSibling &&
      cursor.currentNode !== tree.rootNode
    );

    cursor.gotoNextSibling();
  } while (count++ < 50 && cursor.currentNode !== tree.rootNode);

  console.debug("loop took ", count, " iterations");
  return mutations;
};

const mutateAndTest = async (mutations, fileName) => {
  const sourceCode = fs.readFileSync(fileName, "utf8");
  // console.log(sourceCode);
  const tree = parser.parse(sourceCode);

  const cursor = tree.rootNode.walk();

  for (const ifStatement of Object.values(mutations).filter(
    ({ type }) => type === "binary_expression"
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
    console.log("running tests");
    const testSucceeded = await executeScript("pnpm test");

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

      if (ifStatement.issueCreated) {
        const issueKey = ifStatement.issueCreated
          .split("issues/")[1]
          .replaceAll(/\n/g, "");
        console.log("closing issue ", issueKey);
        await executeScript(`gh issue close ${issueKey}`);
      }

      // todo: close issue if there was already one made previously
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
      `gh issue create --title "Mutation survived in ${mutation.fileName} (${
        mutation.id
      })" --body "${getIssueBody(mutation)}" --assignee gvdp`
    );

    mutations[mutation.id] = { ...mutation, issueCreated };
    if (!issueCreated) {
      throw new Error("Creating github issue failed");
    }

    console.log("created issue for ", mutation);
  }

  return mutations;
};

const getIssueBody = (mutation) => {
  return `Parse location ${mutation.index}
      
	  ${mutation.text}


		`.replaceAll(`"`, `'`);
};

const mergeMutations = (existingMutations, newMutations) => {
  // const removedMutations = Object.entries(existingMutations
  // todo: mix in existing mutation
  return { ...newMutations, ...existingMutations };
};

const closeObsoleteIssues = async (mutations) => {
  const existingIssues = await executeScript("gh issue list");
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
      const existingIssue = await executeScript(
        `gh issue edit ${issueKey} --body "${getIssueBody(
          mutations[mutationKey]
        )}"`
      );
    }
    // todo: remove these from mutations json too?
  }
};

const getMutationHash = (mutation) =>
  crypto
    .createHash("md5")
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`
    )
    .digest("hex");

console.log("before iffe");

(async () => {
  const fileName = "./test/source.js";

  const sourceFiles = await glob("**/test/!(*.test).js", {
    ignore: "node_modules/**",
  });

  console.log("sourceFiles", sourceFiles);

  const existingMutations = JSON.parse(
    fs.readFileSync("./mutations.json", "utf-8")
  );

  // todo: check if the open issues linked to these existingMutations are still open
  let newMutations = {};
  for (const fileName of sourceFiles) {
    newMutations = { ...newMutations, ...identifyMutations(fileName) };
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

  await closeObsoleteIssues(mutationsAfterIssueCreation);

  fs.writeFileSync(
    "./mutations.json",
    JSON.stringify(mutationsAfterIssueCreation, null, 2)
  );
})();
