#!/usr/bin/env node
import $8C9vV$nodefs from "node:fs";
import {exec as $8C9vV$exec} from "node:child_process";
import $8C9vV$treesitter from "tree-sitter";
import $8C9vV$treesitterjavascript from "tree-sitter-javascript";
import $8C9vV$crypto from "crypto";
import $8C9vV$glob from "glob";







const $b38bb802aa04b78b$var$parser = new (0, $8C9vV$treesitter)();
$b38bb802aa04b78b$var$parser.setLanguage((0, $8C9vV$treesitterjavascript));
const $b38bb802aa04b78b$var$identifyMutations = (fileName)=>{
    const sourceCode = (0, $8C9vV$nodefs).readFileSync(fileName, "utf8");
    console.log("identifyng mutations in", sourceCode);
    const tree = $b38bb802aa04b78b$var$parser.parse(sourceCode);
    const mutations = {};
    const cursor = tree.walk();
    cursor.gotoFirstChild();
    let count = 0;
    do {
        console.debug(`cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `, cursor.nodeText, " \n ----- \n ");
        // console.log(cursor.currentNode.type, cursor.currentNode.startIndex);
        if (cursor.currentNode.type === "binary_expression") {
            const mutationInfo = {
                fileName: fileName,
                type: "binary_expression",
                text: cursor.nodeText,
                index: cursor.currentNode.startIndex
            };
            const id = $b38bb802aa04b78b$var$getMutationHash(mutationInfo);
            mutations[`${id}`] = {
                id: id,
                ...mutationInfo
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
            console.debug(`cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `, cursor.nodeText, " \n ----- \n ");
            console.debug("has siblings ?", !!cursor.currentNode.nextSibling);
            cursor.currentNode.nextSibling;
        }while (count++ < 50 && !cursor.currentNode.nextSibling && cursor.currentNode !== tree.rootNode);
        cursor.gotoNextSibling();
    }while (count++ < 50 && cursor.currentNode !== tree.rootNode);
    console.debug("loop took ", count, " iterations");
    return mutations;
};
const $b38bb802aa04b78b$var$mutateAndTest = async (mutations, fileName)=>{
    const sourceCode = (0, $8C9vV$nodefs).readFileSync(fileName, "utf8");
    // console.log(sourceCode);
    const tree = $b38bb802aa04b78b$var$parser.parse(sourceCode);
    const cursor = tree.rootNode.walk();
    for (const ifStatement of Object.values(mutations).filter(({ type: type  })=>type === "binary_expression")){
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
        (0, $8C9vV$nodefs).writeFileSync(fileName, mutatedSourceCode);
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
        const testSucceeded = await $b38bb802aa04b78b$var$executeScript("pnpm test");
        if (testSucceeded) {
            console.log("test succeeded, added surviving mutation");
            //todo: use a hash here instead of the index
            mutations[`${ifStatement.id}`] = {
                ...ifStatement,
                mutationSurvived: true
            };
        } else {
            console.log("some test failed, mutation was killed");
            mutations[`${ifStatement.id}`] = {
                ...ifStatement,
                mutationSurvived: false
            };
            if (ifStatement.issueCreated) {
                const issueKey = ifStatement.issueCreated.split("issues/")[1].replaceAll(/\n/g, "");
                console.log("closing issue ", issueKey);
                await $b38bb802aa04b78b$var$executeScript(`gh issue close ${issueKey}`);
            }
        // todo: close issue if there was already one made previously
        }
        (0, $8C9vV$nodefs).writeFileSync(fileName, sourceCode);
    }
    return mutations;
};
const $b38bb802aa04b78b$var$executeScript = async (script)=>new Promise((resolve)=>{
        (0, $8C9vV$exec)(script, (error, stdout, stderr)=>{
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
const $b38bb802aa04b78b$var$processMutationResults = async (mutations)=>{
    console.log("processing mutation results", mutations);
    // Todo: remove outdated issues if needed
    // todo: only create max number of issues
    for (const mutation of Object.values(mutations).filter(({ mutationSurvived: mutationSurvived  })=>mutationSurvived)){
        if (mutation.issueCreated) {
            console.log("issue ", mutation.issueCreated, " already exists");
            continue;
        }
        console.log("creating issue for ", mutation);
        // Todo: limit to max number of issues
        // todo: update existing issue if needed
        const issueCreated = await $b38bb802aa04b78b$var$executeScript(`gh issue create --title "Mutation survived in ${mutation.fileName} (${mutation.id})" --body "${$b38bb802aa04b78b$var$getIssueBody(mutation)}" --assignee gvdp`);
        mutations[mutation.id] = {
            ...mutation,
            issueCreated: issueCreated
        };
        if (!issueCreated) throw new Error("Creating github issue failed");
        console.log("created issue for ", mutation);
    }
    return mutations;
};
const $b38bb802aa04b78b$var$getIssueBody = (mutation)=>{
    return `Parse location ${mutation.index}
      
	  ${mutation.text}


		`.replaceAll(`"`, `'`);
};
const $b38bb802aa04b78b$var$mergeMutations = (existingMutations, newMutations)=>{
    // const removedMutations = Object.entries(existingMutations
    // todo: mix in existing mutation
    return {
        ...newMutations,
        ...existingMutations
    };
};
const $b38bb802aa04b78b$var$closeObsoleteIssues = async (mutations)=>{
    const existingIssues = await $b38bb802aa04b78b$var$executeScript("gh issue list");
    console.log("existingIssues", existingIssues.split("\n"));
    for (const issue of existingIssues.split("\n")){
        const mutationWithIssueKeyExists = Object.keys(mutations).some((mutationKey)=>issue.includes(mutationKey));
        console.log(issue, mutationWithIssueKeyExists);
        if (!issue) continue;
        if (!mutationWithIssueKeyExists) {
            console.log("issue has key which does not exist as mutation, deleting");
            const issueKey = issue.split("	")[0];
            await $b38bb802aa04b78b$var$executeScript(`gh issue close ${issueKey}`);
        } else {
            const mutationKey = Object.keys(mutations).find((mutationKey)=>issue.includes(mutationKey));
            const issueKey = issue.split("	")[0];
            console.log(`issue ${issueKey} exists for mutation`, mutations[mutationKey]);
            const existingIssue = await $b38bb802aa04b78b$var$executeScript(`gh issue edit ${issueKey} --body "${$b38bb802aa04b78b$var$getIssueBody(mutations[mutationKey])}"`);
        }
    // todo: remove these from mutations json too?
    }
};
const $b38bb802aa04b78b$var$getMutationHash = (mutation)=>(0, $8C9vV$crypto).createHash("md5").update(`${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`).digest("hex");
console.log("before iffe");
(async ()=>{
    const fileName = "./test/source.js";
    const sourceFiles = await (0, $8C9vV$glob)("**/test/!(*.test).js", {
        ignore: "node_modules/**"
    });
    console.log("sourceFiles", sourceFiles);
    const existingMutations = JSON.parse((0, $8C9vV$nodefs).readFileSync("./mutations.json", "utf-8"));
    // todo: check if the open issues linked to these existingMutations are still open
    let newMutations = {};
    for (const fileName of sourceFiles)newMutations = {
        ...newMutations,
        ...$b38bb802aa04b78b$var$identifyMutations(fileName)
    };
    console.log("merging old and new mutations");
    const mutations = $b38bb802aa04b78b$var$mergeMutations(existingMutations, newMutations);
    const oldMutations = Object.keys(existingMutations).filter((existingKey)=>!Object.keys(newMutations).includes(existingKey));
    console.log("old mutations", oldMutations);
    for (const oldMutation of oldMutations)delete mutations[oldMutation];
    (0, $8C9vV$nodefs).writeFileSync("./mutations.json", JSON.stringify(mutations, null, 2));
    console.log(mutations);
    console.log("mutating ifs");
    const mutationsWithResults = await $b38bb802aa04b78b$var$mutateAndTest(mutations, fileName);
    (0, $8C9vV$nodefs).writeFileSync("./mutations.json", JSON.stringify(mutationsWithResults, null, 2));
    const mutationsAfterIssueCreation = await $b38bb802aa04b78b$var$processMutationResults(mutationsWithResults);
    await $b38bb802aa04b78b$var$closeObsoleteIssues(mutationsAfterIssueCreation);
    (0, $8C9vV$nodefs).writeFileSync("./mutations.json", JSON.stringify(mutationsAfterIssueCreation, null, 2));
})();


//# sourceMappingURL=main.js.map
