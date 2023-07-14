#!/usr/bin/env node
import * as $1sMsk$nodefs from "node:fs";
import * as $1sMsk$treesitter from "tree-sitter";
import * as $1sMsk$treesitterjavascript from "tree-sitter-javascript";
import * as $1sMsk$glob from "glob";
import * as $1sMsk$nodepath from "node:path";
import * as $1sMsk$crypto from "crypto";
import {exec as $1sMsk$exec} from "node:child_process";

"use strict";

var $a9325d8260b8a7f9$var$_nodeFs = $a9325d8260b8a7f9$var$_interopRequireDefault($1sMsk$nodefs);

var $a9325d8260b8a7f9$var$_treeSitter = $a9325d8260b8a7f9$var$_interopRequireDefault($1sMsk$treesitter);

var $a9325d8260b8a7f9$var$_treeSitterJavascript = $a9325d8260b8a7f9$var$_interopRequireDefault($1sMsk$treesitterjavascript);

var $a9325d8260b8a7f9$var$_glob = $a9325d8260b8a7f9$var$_interopRequireDefault($1sMsk$glob);
var $659aafbdb98efb68$exports = {};
"use strict";
Object.defineProperty($659aafbdb98efb68$exports, "__esModule", {
    value: true
});
$659aafbdb98efb68$exports.runMutationForFile = $659aafbdb98efb68$exports.mutateSourceFile = $659aafbdb98efb68$exports.identifyMutations = void 0;

var $659aafbdb98efb68$var$_treeSitter = $659aafbdb98efb68$var$_interopRequireDefault($1sMsk$treesitter);

var $659aafbdb98efb68$var$_treeSitterJavascript = $659aafbdb98efb68$var$_interopRequireDefault($1sMsk$treesitterjavascript);

var $659aafbdb98efb68$var$_crypto = $659aafbdb98efb68$var$_interopRequireDefault($1sMsk$crypto);

var $659aafbdb98efb68$var$_nodeFs = $659aafbdb98efb68$var$_interopRequireDefault($1sMsk$nodefs);
var $e4ec2580e58eaf4c$exports = {};
"use strict";
Object.defineProperty($e4ec2580e58eaf4c$exports, "__esModule", {
    value: true
});
$e4ec2580e58eaf4c$exports.executeScript = void 0;

const $e4ec2580e58eaf4c$var$executeScript = async (script)=>new Promise((resolve)=>{
        (0, $1sMsk$exec)(script, (error, stdout, stderr)=>{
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
$e4ec2580e58eaf4c$exports.executeScript = $e4ec2580e58eaf4c$var$executeScript;


function $659aafbdb98efb68$var$_interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const $659aafbdb98efb68$var$parser = new $659aafbdb98efb68$var$_treeSitter.default();
$659aafbdb98efb68$var$parser.setLanguage($659aafbdb98efb68$var$_treeSitterJavascript.default);
const $659aafbdb98efb68$var$max_iterations = 500;
// todo: make sure this command actually works in the target repo, if it fails anyway all mutations will be automatically killed
const $659aafbdb98efb68$var$TEST_COMMAND = process.env.TEST_COMMAND || "pnpm test";
const $659aafbdb98efb68$var$mutateSourceFile = (mutation, sourceCode)=>{
    console.log("mutating", mutation);
    const tree = $659aafbdb98efb68$var$parser.parse(sourceCode);
    const cursor = tree.rootNode.walk();
    cursor.reset(tree.rootNode);
    cursor.gotoFirstChildForIndex(mutation.index);
    const originalStatement = cursor.nodeText;
    const mutatedStatement = cursor.nodeText.replace("===", "!=="); // todo: make this change dependend on the type of identified mutation
    const mutatedSourceCode = sourceCode.replace(originalStatement, mutatedStatement);
    console.log("mutated source code", mutatedStatement);
    return {
        mutatedStatement: mutatedStatement,
        mutatedSourceCode: mutatedSourceCode,
        originalStatement: originalStatement
    };
};
$659aafbdb98efb68$exports.mutateSourceFile = $659aafbdb98efb68$var$mutateSourceFile;
const $659aafbdb98efb68$var$identifyMutations = (sourceCode)=>{
    console.log("identifyng mutations in ", sourceCode);
    const tree = $659aafbdb98efb68$var$parser.parse(sourceCode);
    const mutations = [];
    const cursor = tree.walk();
    cursor.gotoFirstChild();
    let count = 0;
    do {
        // console.debug(
        //   `cursor content: \n -----  ${cursor.currentNode.type} ${cursor.currentNode.startIndex}-${cursor.currentNode.endIndex} \n `,
        //   cursor.nodeText,
        //   " \n ----- \n "
        // );
        if (cursor.currentNode.type === "binary_expression") {
            const mutationInfo = {
                type: cursor.currentNode.type,
                text: cursor.nodeText,
                index: cursor.currentNode.startIndex // this is an index in the sourceTree, would also be good to have a lineNumber here
            };
            const id = $659aafbdb98efb68$var$getMutationHash(mutationInfo);
            mutations.push({
                id: id,
                ...mutationInfo
            });
            // mutations[`${id}`] = {
            //   id,
            //   ...mutationInfo,
            // };
            console.log("identified mutation", mutationInfo);
        }
        // console.debug("children ", cursor.currentNode.childCount);
        // console.debug("next sibling ", !!cursor.currentNode.nextSibling);
        if (cursor.gotoFirstChild()) continue;
        if (cursor.gotoNextSibling()) continue;
        do {
            // console.debug("walking to parent");
            cursor.gotoParent();
            cursor.currentNode.nextSibling;
        }while (count++ < $659aafbdb98efb68$var$max_iterations && !cursor.currentNode.nextSibling && cursor.currentNode !== tree.rootNode);
        cursor.gotoNextSibling();
    // todo: check how many nodes there are in any file s
    }while (count++ < $659aafbdb98efb68$var$max_iterations && cursor.currentNode !== tree.rootNode);
    console.debug("loop took ", count, " iterations found mutations", mutations);
    return mutations;
};
$659aafbdb98efb68$exports.identifyMutations = $659aafbdb98efb68$var$identifyMutations;
const $659aafbdb98efb68$var$getMutationHash = (mutation)=>$659aafbdb98efb68$var$_crypto.default.createHash("md5").update(`${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`).digest("hex");
const $659aafbdb98efb68$var$runMutationForFile = async (mutations, mutation)=>{
    const { fileName: fileName  } = mutation;
    const sourceCode = $659aafbdb98efb68$var$_nodeFs.default.readFileSync(fileName, "utf8");
    const { mutatedStatement: mutatedStatement , mutatedSourceCode: mutatedSourceCode  } = $659aafbdb98efb68$var$mutateSourceFile(mutation, sourceCode);
    $659aafbdb98efb68$var$_nodeFs.default.writeFileSync(fileName, mutatedSourceCode); // todo: return this so its a pure function and doesnt write to disk
    console.log("running tests for mutation ", mutation);
    const testSucceeded = await (0, $e4ec2580e58eaf4c$exports.executeScript)($659aafbdb98efb68$var$TEST_COMMAND);
    mutations[`${mutation.id}`] = {
        ...mutations[`${mutation.id}`],
        mutationTested: true,
        mutatedStatement: mutatedStatement
    };
    if (testSucceeded) {
        console.log("test succeeded, added surviving mutation");
        //todo: use a hash here instead of the index
        mutations[`${mutation.id}`] = {
            ...mutations[`${mutation.id}`],
            mutationSurvived: true
        };
    } else {
        console.log("some test failed, mutation was killed");
        if (mutation.issueCreated) {
            // todo: this should happen separate from this method
            const issueKey = mutation.issueCreated.split("issues/")[1].replaceAll(/\n/g, "");
            console.log("mutation was killed now, closing issue ", issueKey);
            await (0, $e4ec2580e58eaf4c$exports.executeScript)(`gh issue close ${issueKey}`);
        }
        mutations[`${mutation.id}`] = {
            ...mutations[`${mutation.id}`],
            mutationSurvived: false,
            issueCreated: undefined
        };
    }
    // todo: could also create a git worktree which we can throw away here, so we dont need to revert the file
    $659aafbdb98efb68$var$_nodeFs.default.writeFileSync(fileName, sourceCode);
    return mutations;
};
$659aafbdb98efb68$exports.runMutationForFile = $659aafbdb98efb68$var$runMutationForFile;



var $a9325d8260b8a7f9$var$_nodePath = $a9325d8260b8a7f9$var$_interopRequireDefault($1sMsk$nodepath);

var $8b8575e17d0f864f$exports = {};
"use strict";
Object.defineProperty($8b8575e17d0f864f$exports, "__esModule", {
    value: true
});
$8b8575e17d0f864f$exports.getIssueBody = void 0;
const $8b8575e17d0f864f$var$getIssueBody = (mutation)=>{
    // todo: add the complete source file? Or at least some more context?
    // todo: correctly add code formatting
    // todo: add a link to the source code on gh / glab / whatever?
    return `Mutation location: ${mutation.fileName} - ${mutation.index}

Original statement: "${mutation.text}"

Mutated code:

  ${mutation.mutatedStatement}

`.replaceAll(`"`, `'`);
};
$8b8575e17d0f864f$exports.getIssueBody = $8b8575e17d0f864f$var$getIssueBody;


function $a9325d8260b8a7f9$var$_interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const $a9325d8260b8a7f9$var$parser = new $a9325d8260b8a7f9$var$_treeSitter.default();
$a9325d8260b8a7f9$var$parser.setLanguage($a9325d8260b8a7f9$var$_treeSitterJavascript.default);
const $a9325d8260b8a7f9$var$sourceGlob = process.env.FILE_GLOB || "**/test/!(*.test).js";
const $a9325d8260b8a7f9$var$processMutationResults = async (mutations)=>{
    console.log("processing mutation results", mutations);
    // Todo: remove outdated issues if needed
    // todo: only create max number of issues, but more clever than just slicing
    for (const mutation of Object.values(mutations).filter(({ mutationSurvived: mutationSurvived  })=>mutationSurvived)){
        if (mutation.issueCreated) {
            console.log("issue ", mutation.issueCreated, " already exists");
            continue;
        }
        console.log("creating issue for ", mutation, (0, $8b8575e17d0f864f$exports.getIssueBody)(mutation));
        // Todo: limit to max number of issues
        // todo: update existing issue if needed
        const issueCreated = await (0, $e4ec2580e58eaf4c$exports.executeScript)(`gh issue create --title "Mutation survived in ${mutation.fileName} (${mutation.id})" --body "${(0, $8b8575e17d0f864f$exports.getIssueBody)(mutation)}" --assignee gvdp`);
        mutations[mutation.id] = {
            ...mutation,
            issueCreated: issueCreated
        };
        if (!issueCreated) throw new Error("Creating github issue failed");
        else {
            // todo: configure limit of how many issues to create
            console.log("created issue ", issueCreated);
            break;
        }
    }
    return mutations;
};
const $a9325d8260b8a7f9$var$mergeMutations = (existingMutations, newMutations)=>{
    return {
        ...newMutations,
        ...existingMutations
    };
};
const $a9325d8260b8a7f9$var$closeObsoleteIssues = async (mutations)=>{
    // todo: or list all the issues, but reopen them if the mutation is still present / present again
    const existingIssues = await (0, $e4ec2580e58eaf4c$exports.executeScript)("gh issue list --state open");
    console.log("existingIssues", existingIssues.split("\n"));
    for (const issue of existingIssues.split("\n")){
        const mutationWithIssueKeyExists = Object.keys(mutations).some((mutationKey)=>issue.includes(mutationKey));
        console.log(issue, mutationWithIssueKeyExists);
        if (!issue) continue;
        if (!mutationWithIssueKeyExists) {
            console.log("issue has key which does not exist as mutation, deleting");
            const issueKey = issue.split("	")[0];
            await (0, $e4ec2580e58eaf4c$exports.executeScript)(`gh issue close ${issueKey}`);
        } else {
            const mutationKey = Object.keys(mutations).find((mutationKey)=>issue.includes(mutationKey));
            const issueKey = issue.split("	")[0];
            console.log(`issue ${issueKey} exists for mutation`, mutations[mutationKey]);
            console.log("updating issue with latest form of body", (0, $8b8575e17d0f864f$exports.getIssueBody)(mutations[mutationKey]));
            await (0, $e4ec2580e58eaf4c$exports.executeScript)(`gh issue edit ${issueKey} --body "${(0, $8b8575e17d0f864f$exports.getIssueBody)(mutations[mutationKey])}"`);
        }
    // todo: remove these from mutations json too?
    }
};
// todo: could be replaced by this json being stored somewhere else
const $a9325d8260b8a7f9$var$getMutationsState = ()=>{
    const mutationsPath = $a9325d8260b8a7f9$var$_nodePath.default.resolve(process.cwd(), "mutations.json");
    let mutations;
    console.log("mutationsPath", mutationsPath);
    if ($a9325d8260b8a7f9$var$_nodeFs.default.existsSync(mutationsPath)) // If the file exists, read it and parse the JSON
    mutations = JSON.parse($a9325d8260b8a7f9$var$_nodeFs.default.readFileSync(mutationsPath, "utf8"));
    else // Otherwise, create a default mutations object and write it to the file
    mutations = {};
    return mutations;
};
const $a9325d8260b8a7f9$var$saveMutationState = (mutationState)=>{
    $a9325d8260b8a7f9$var$_nodeFs.default.writeFileSync("./mutations.json", JSON.stringify(mutationState, null, 2));
};
(async ()=>{
    console.log("starting mutation process");
    const sourceFiles = await (0, $a9325d8260b8a7f9$var$_glob.default)($a9325d8260b8a7f9$var$sourceGlob, {
        ignore: "node_modules/**"
    });
    console.log("sourceFiles", sourceFiles);
    if (!sourceFiles.length) {
        console.log("no files to mutate");
        return;
    }
    const existingMutations = $a9325d8260b8a7f9$var$getMutationsState();
    // todo: check if the open issues linked to these existingMutations are still open
    let newMutations = {};
    for (const fileName of sourceFiles){
        const sourceCode = $a9325d8260b8a7f9$var$_nodeFs.default.readFileSync(fileName, "utf8");
        const mutationsForThisFile = (0, $659aafbdb98efb68$exports.identifyMutations)(sourceCode).map((mut)=>({
                ...mut,
                fileName: fileName
            }));
        const mutationMap = mutationsForThisFile.reduce((mutMap, mutation)=>({
                ...mutMap,
                [mutation.id]: mutation
            }), {});
        newMutations = {
            ...newMutations,
            ...mutationMap
        };
    }
    console.log("merging old and new mutations");
    console.log("newMutations", newMutations);
    const mutations = $a9325d8260b8a7f9$var$mergeMutations(existingMutations, newMutations);
    console.log("mutations after merge", mutations);
    const oldMutations = Object.keys(existingMutations).filter((existingKey)=>!Object.keys(newMutations).includes(existingKey));
    console.log("old mutations", oldMutations);
    for (const oldMutation of oldMutations)delete mutations[oldMutation];
    $a9325d8260b8a7f9$var$saveMutationState(mutations);
    console.log("mutations found", mutations);
    if (!Object.values(mutations)) {
        console.log("no mutations, exiting");
        return;
    }
    let mutationsWithResults = [];
    for (const mutation of Object.values(mutations).filter(({ type: type  })=>type === "binary_expression")){
        //  todo: dont run mutation if its already present in mutations.json (unless of course a test changed ...)
        mutationsWithResults = await (0, $659aafbdb98efb68$exports.runMutationForFile)(mutations, mutation);
        $a9325d8260b8a7f9$var$saveMutationState(mutationsWithResults);
        console.log("issuesCreated", Object.values(mutationsWithResults).map(({ issueCreated: issueCreated  })=>issueCreated));
        if (Object.values(mutationsWithResults).some(({ mutationSurvived: mutationSurvived  })=>!!mutationSurvived)) {
            // todo: limiting the issue creation elsewhere so maybe this break is unnecessary, will prevent the entire run from taking too long though
            console.log("found a survived mutation");
            break;
        }
    }
    const mutationsAfterIssueCreation = await $a9325d8260b8a7f9$var$processMutationResults(mutationsWithResults);
    await $a9325d8260b8a7f9$var$closeObsoleteIssues(mutationsAfterIssueCreation);
    $a9325d8260b8a7f9$var$saveMutationState(mutationsAfterIssueCreation);
})();


//# sourceMappingURL=index.mjs.map
