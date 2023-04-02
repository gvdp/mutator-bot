const Parser = require("tree-sitter");
const JavaScript = require("tree-sitter-javascript");
const fs = require("fs");
const { exec } = require("child_process");

const parser = new Parser();
parser.setLanguage(JavaScript);

const identifyMutations = (fileName) => {
  const sourceCode = fs.readFileSync(fileName, "utf8");
  console.log(sourceCode);
  const tree = parser.parse(sourceCode);
  const mutations = {
    ifs: [],
  };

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
      mutations["ifs"] = {
        ...mutations["ifs"],
        [`${cursor.currentNode.startIndex}`]: {
          index: cursor.currentNode.startIndex,
          fileName,
        },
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

  for (const ifStatement of Object.values(mutations.ifs)) {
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
    await new Promise((resolve) => {
      exec("pnpm test", (error, stdout, stderr) => {
        if (error) {
          console.log(`error: ${error.message}`);
          resolve();
          return;
        }
        if (stderr) {
          console.log(`stderr: ${stderr}`);
          resolve();
          return;
        }
        console.log(`stdout: ${stdout}`);
        console.log("test succeeded, mutation survived");

        mutations.ifs[`${ifStatement.index}`] = {
          ...ifStatement,
          mutationSurvived: true,
        };
        resolve();
      });
    });

    fs.writeFileSync(fileName, sourceCode);
  }

  return mutations;
};

(async () => {
  const fileName = "./source.js";
  const mutations = identifyMutations(fileName);

  fs.writeFileSync("./mutations.json", JSON.stringify(mutations, null, 2));

  console.log(mutations);

  console.log("mutating ifs");
  const mutationsWithResults = await mutateAndTest(mutations, fileName);

  fs.writeFileSync("./mutations.json", JSON.stringify(mutations, null, 2));
})();
