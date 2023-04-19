#!/usr/bin/env node
import { inspect as $hDD1p$inspect } from "util";
import $hDD1p$nodefs from "node:fs";
import { exec as $hDD1p$exec } from "node:child_process";
import $hDD1p$crypto from "crypto";
import { fileURLToPath as $hDD1p$fileURLToPath } from "url";
import { win32 as $hDD1p$win32, posix as $hDD1p$posix } from "path";
import * as $hDD1p$fs from "fs";
import {
  lstat as $hDD1p$lstat,
  readdir as $hDD1p$readdir1,
  readlink as $hDD1p$readlink,
  realpath as $hDD1p$realpath,
} from "fs/promises";
import $hDD1p$events from "events";
import $hDD1p$stream from "stream";
import $hDD1p$string_decoder from "string_decoder";

function $parcel$interopDefault(a) {
  return a && a.__esModule ? a.default : a;
}
var $parcel$global =
  typeof globalThis !== "undefined"
    ? globalThis
    : typeof self !== "undefined"
    ? self
    : typeof window !== "undefined"
    ? window
    : typeof global !== "undefined"
    ? global
    : {};
var $parcel$modules = {};
var $parcel$inits = {};

var parcelRequire = $parcel$global["parcelRequire222e"];
if (parcelRequire == null) {
  parcelRequire = function (id) {
    if (id in $parcel$modules) {
      return $parcel$modules[id].exports;
    }
    if (id in $parcel$inits) {
      var init = $parcel$inits[id];
      delete $parcel$inits[id];
      var module = { id: id, exports: {} };
      $parcel$modules[id] = module;
      init.call(module.exports, module, module.exports);
      return module.exports;
    }
    var err = new Error("Cannot find module '" + id + "'");
    err.code = "MODULE_NOT_FOUND";
    throw err;
  };

  parcelRequire.register = function register(id, init) {
    $parcel$inits[id] = init;
  };

  $parcel$global["parcelRequire222e"] = parcelRequire;
}
parcelRequire.register("lVwi9", function (module, exports) {
  let binding;

  try {
    binding = $ff67f84b949249e7$import$4f0fdacf875e27d2;
  } catch (e) {
    try {
      binding = $ff67f84b949249e7$import$1f8abaf1fa6a0767;
    } catch (_) {
      throw e;
    }
  }

  const { Query, Parser, NodeMethods, Tree, TreeCursor } = binding;
  /*
   * Tree
   */ const { rootNode, edit } = Tree.prototype;
  Object.defineProperty(Tree.prototype, "rootNode", {
    get() {
      return unmarshalNode(rootNode.call(this), this);
    },
  });
  Tree.prototype.edit = function (arg) {
    edit.call(
      this,
      arg.startPosition.row,
      arg.startPosition.column,
      arg.oldEndPosition.row,
      arg.oldEndPosition.column,
      arg.newEndPosition.row,
      arg.newEndPosition.column,
      arg.startIndex,
      arg.oldEndIndex,
      arg.newEndIndex
    );
  };
  Tree.prototype.walk = function () {
    return this.rootNode.walk();
  };
  /*
   * Node
   */ class SyntaxNode {
    constructor(tree) {
      this.tree = tree;
    }
    [$hDD1p$inspect.custom]() {
      return (
        this.constructor.name +
        " {\n" +
        "  type: " +
        this.type +
        ",\n" +
        "  startPosition: " +
        pointToString(this.startPosition) +
        ",\n" +
        "  endPosition: " +
        pointToString(this.endPosition) +
        ",\n" +
        "  childCount: " +
        this.childCount +
        ",\n" +
        "}"
      );
    }
    get type() {
      marshalNode(this);
      return NodeMethods.type(this.tree);
    }
    get typeId() {
      marshalNode(this);
      return NodeMethods.typeId(this.tree);
    }
    get isNamed() {
      marshalNode(this);
      return NodeMethods.isNamed(this.tree);
    }
    get text() {
      return this.tree.getText(this);
    }
    get startPosition() {
      marshalNode(this);
      NodeMethods.startPosition(this.tree);
      return unmarshalPoint();
    }
    get endPosition() {
      marshalNode(this);
      NodeMethods.endPosition(this.tree);
      return unmarshalPoint();
    }
    get startIndex() {
      marshalNode(this);
      return NodeMethods.startIndex(this.tree);
    }
    get endIndex() {
      marshalNode(this);
      return NodeMethods.endIndex(this.tree);
    }
    get parent() {
      marshalNode(this);
      return unmarshalNode(NodeMethods.parent(this.tree), this.tree);
    }
    get children() {
      marshalNode(this);
      return unmarshalNodes(NodeMethods.children(this.tree), this.tree);
    }
    get namedChildren() {
      marshalNode(this);
      return unmarshalNodes(NodeMethods.namedChildren(this.tree), this.tree);
    }
    get childCount() {
      marshalNode(this);
      return NodeMethods.childCount(this.tree);
    }
    get namedChildCount() {
      marshalNode(this);
      return NodeMethods.namedChildCount(this.tree);
    }
    get firstChild() {
      marshalNode(this);
      return unmarshalNode(NodeMethods.firstChild(this.tree), this.tree);
    }
    get firstNamedChild() {
      marshalNode(this);
      return unmarshalNode(NodeMethods.firstNamedChild(this.tree), this.tree);
    }
    get lastChild() {
      marshalNode(this);
      return unmarshalNode(NodeMethods.lastChild(this.tree), this.tree);
    }
    get lastNamedChild() {
      marshalNode(this);
      return unmarshalNode(NodeMethods.lastNamedChild(this.tree), this.tree);
    }
    get nextSibling() {
      marshalNode(this);
      return unmarshalNode(NodeMethods.nextSibling(this.tree), this.tree);
    }
    get nextNamedSibling() {
      marshalNode(this);
      return unmarshalNode(NodeMethods.nextNamedSibling(this.tree), this.tree);
    }
    get previousSibling() {
      marshalNode(this);
      return unmarshalNode(NodeMethods.previousSibling(this.tree), this.tree);
    }
    get previousNamedSibling() {
      marshalNode(this);
      return unmarshalNode(
        NodeMethods.previousNamedSibling(this.tree),
        this.tree
      );
    }
    hasChanges() {
      marshalNode(this);
      return NodeMethods.hasChanges(this.tree);
    }
    hasError() {
      marshalNode(this);
      return NodeMethods.hasError(this.tree);
    }
    isMissing() {
      marshalNode(this);
      return NodeMethods.isMissing(this.tree);
    }
    toString() {
      marshalNode(this);
      return NodeMethods.toString(this.tree);
    }
    child(index) {
      marshalNode(this);
      return unmarshalNode(NodeMethods.child(this.tree, index), this.tree);
    }
    namedChild(index) {
      marshalNode(this);
      return unmarshalNode(NodeMethods.namedChild(this.tree, index), this.tree);
    }
    firstChildForIndex(index) {
      marshalNode(this);
      return unmarshalNode(
        NodeMethods.firstChildForIndex(this.tree, index),
        this.tree
      );
    }
    firstNamedChildForIndex(index) {
      marshalNode(this);
      return unmarshalNode(
        NodeMethods.firstNamedChildForIndex(this.tree, index),
        this.tree
      );
    }
    namedDescendantForIndex(start, end) {
      marshalNode(this);
      if (end == null) end = start;
      return unmarshalNode(
        NodeMethods.namedDescendantForIndex(this.tree, start, end),
        this.tree
      );
    }
    descendantForIndex(start, end) {
      marshalNode(this);
      if (end == null) end = start;
      return unmarshalNode(
        NodeMethods.descendantForIndex(this.tree, start, end),
        this.tree
      );
    }
    descendantsOfType(types, start, end) {
      marshalNode(this);
      if (typeof types === "string") types = [types];
      return unmarshalNodes(
        NodeMethods.descendantsOfType(this.tree, types, start, end),
        this.tree
      );
    }
    namedDescendantForPosition(start, end) {
      marshalNode(this);
      if (end == null) end = start;
      return unmarshalNode(
        NodeMethods.namedDescendantForPosition(this.tree, start, end),
        this.tree
      );
    }
    descendantForPosition(start, end) {
      marshalNode(this);
      if (end == null) end = start;
      return unmarshalNode(
        NodeMethods.descendantForPosition(this.tree, start, end),
        this.tree
      );
    }
    closest(types) {
      marshalNode(this);
      if (typeof types === "string") types = [types];
      return unmarshalNode(NodeMethods.closest(this.tree, types), this.tree);
    }
    walk() {
      marshalNode(this);
      const cursor = NodeMethods.walk(this.tree);
      cursor.tree = this.tree;
      return cursor;
    }
  }
  /*
   * Parser
   */ const { parse, parseTextBuffer, parseTextBufferSync, setLanguage } =
    Parser.prototype;
  const languageSymbol = Symbol("parser.language");
  Parser.prototype.setLanguage = function (language) {
    setLanguage.call(this, language);
    this[languageSymbol] = language;
    if (!language.nodeSubclasses) initializeLanguageNodeClasses(language);
    return this;
  };
  Parser.prototype.getLanguage = function (language) {
    return this[languageSymbol] || null;
  };
  Parser.prototype.parse = function (
    input,
    oldTree,
    { bufferSize, includedRanges } = {}
  ) {
    let getText,
      treeInput = input;
    if (typeof input === "string") {
      const inputString = input;
      input = (offset, position) => inputString.slice(offset);
      getText = getTextFromString;
    } else getText = getTextFromFunction;
    const tree = parse.call(this, input, oldTree, bufferSize, includedRanges);
    if (tree) {
      tree.input = treeInput;
      tree.getText = getText;
      tree.language = this.getLanguage();
    }
    return tree;
  };
  Parser.prototype.parseTextBuffer = function (
    buffer,
    oldTree,
    { syncTimeoutMicros, includedRanges } = {}
  ) {
    let tree;
    let resolveTreePromise;
    const treePromise = new Promise((resolve) => {
      resolveTreePromise = resolve;
    });
    const snapshot = buffer.getSnapshot();
    parseTextBuffer.call(
      this,
      (result) => {
        tree = result;
        snapshot.destroy();
        if (tree) {
          tree.input = buffer;
          tree.getText = getTextFromTextBuffer;
          tree.language = this.getLanguage();
        }
        resolveTreePromise(tree);
      },
      snapshot,
      oldTree,
      includedRanges,
      syncTimeoutMicros
    );
    // If the parse finished synchronously within the time specified by the
    // `syncTimeoutMicros` parameter, then return the tree immediately
    // so that callers have the option of continuing synchronously.
    return tree || treePromise;
  };
  Parser.prototype.parseTextBufferSync = function (
    buffer,
    oldTree,
    { includedRanges } = {}
  ) {
    const snapshot = buffer.getSnapshot();
    const tree = parseTextBufferSync.call(
      this,
      snapshot,
      oldTree,
      includedRanges
    );
    if (tree) {
      tree.input = buffer;
      tree.getText = getTextFromTextBuffer;
      tree.language = this.getLanguage();
    }
    snapshot.destroy();
    return tree;
  };
  /*
   * TreeCursor
   */ const { startPosition, endPosition, currentNode, reset } =
    TreeCursor.prototype;
  Object.defineProperties(TreeCursor.prototype, {
    currentNode: {
      get() {
        return unmarshalNode(currentNode.call(this), this.tree);
      },
    },
    startPosition: {
      get() {
        startPosition.call(this);
        return unmarshalPoint();
      },
    },
    endPosition: {
      get() {
        endPosition.call(this);
        return unmarshalPoint();
      },
    },
    nodeText: {
      get() {
        return this.tree.getText(this);
      },
    },
  });
  TreeCursor.prototype.reset = function (node) {
    marshalNode(node);
    reset.call(this);
  };
  /*
   * Query
   */ const { _matches, _captures } = Query.prototype;
  const PREDICATE_STEP_TYPE = {
    DONE: 0,
    CAPTURE: 1,
    STRING: 2,
  };
  const ZERO_POINT = {
    row: 0,
    column: 0,
  };
  Query.prototype._init = function () {
    /*
     * Initialize predicate functions
     * format: [type1, value1, type2, value2, ...]
     */ const predicateDescriptions = this._getPredicates();
    const patternCount = predicateDescriptions.length;
    const setProperties = new Array(patternCount);
    const assertedProperties = new Array(patternCount);
    const refutedProperties = new Array(patternCount);
    const predicates = new Array(patternCount);
    const FIRST = 0;
    const SECOND = 2;
    const THIRD = 4;
    for (let i = 0; i < predicateDescriptions.length; i++) {
      predicates[i] = [];
      for (let j = 0; j < predicateDescriptions[i].length; j++) {
        const steps = predicateDescriptions[i][j];
        const stepsLength = steps.length / 2;
        if (steps[FIRST] !== PREDICATE_STEP_TYPE.STRING)
          throw new Error("Predicates must begin with a literal value");
        const operator = steps[FIRST + 1];
        let isPositive = true;
        switch (operator) {
          case "not-eq?":
            isPositive = false;
          case "eq?":
            if (stepsLength !== 3)
              throw new Error(
                `Wrong number of arguments to \`#eq?\` predicate. Expected 2, got ${
                  stepsLength - 1
                }`
              );
            if (steps[SECOND] !== PREDICATE_STEP_TYPE.CAPTURE)
              throw new Error(
                `First argument of \`#eq?\` predicate must be a capture. Got "${
                  steps[SECOND + 1]
                }"`
              );
            if (steps[THIRD] === PREDICATE_STEP_TYPE.CAPTURE) {
              const captureName1 = steps[SECOND + 1];
              const captureName2 = steps[THIRD + 1];
              predicates[i].push(function (captures) {
                let node1, node2;
                for (const c of captures) {
                  if (c.name === captureName1) node1 = c.node;
                  if (c.name === captureName2) node2 = c.node;
                }
                if (node1 === undefined || node2 === undefined) return true;
                return (node1.text === node2.text) === isPositive;
              });
            } else {
              const captureName = steps[SECOND + 1];
              const stringValue = steps[THIRD + 1];
              predicates[i].push(function (captures) {
                for (const c of captures) {
                  if (c.name === captureName)
                    return (c.node.text === stringValue) === isPositive;
                }
                return true;
              });
            }
            break;
          case "match?":
            if (stepsLength !== 3)
              throw new Error(
                `Wrong number of arguments to \`#match?\` predicate. Expected 2, got ${
                  stepsLength - 1
                }.`
              );
            if (steps[SECOND] !== PREDICATE_STEP_TYPE.CAPTURE)
              throw new Error(
                `First argument of \`#match?\` predicate must be a capture. Got "${
                  steps[SECOND + 1]
                }".`
              );
            if (steps[THIRD] !== PREDICATE_STEP_TYPE.STRING)
              throw new Error(
                `Second argument of \`#match?\` predicate must be a string. Got @${
                  steps[THIRD + 1]
                }.`
              );
            const captureName = steps[SECOND + 1];
            const regex = new RegExp(steps[THIRD + 1]);
            predicates[i].push(function (captures) {
              for (const c of captures) {
                if (c.name === captureName) return regex.test(c.node.text);
              }
              return true;
            });
            break;
          case "set!":
            if (stepsLength < 2 || stepsLength > 3)
              throw new Error(
                `Wrong number of arguments to \`#set!\` predicate. Expected 1 or 2. Got ${
                  stepsLength - 1
                }.`
              );
            if (
              steps.some(
                (s, i) => i % 2 !== 1 && s !== PREDICATE_STEP_TYPE.STRING
              )
            )
              throw new Error(
                `Arguments to \`#set!\` predicate must be a strings.".`
              );
            if (!setProperties[i]) setProperties[i] = {};
            setProperties[i][steps[SECOND + 1]] = steps[THIRD]
              ? steps[THIRD + 1]
              : null;
            break;
          case "is?":
          case "is-not?":
            if (stepsLength < 2 || stepsLength > 3)
              throw new Error(
                `Wrong number of arguments to \`#${operator}\` predicate. Expected 1 or 2. Got ${
                  stepsLength - 1
                }.`
              );
            if (
              steps.some(
                (s, i) => i % 2 !== 1 && s !== PREDICATE_STEP_TYPE.STRING
              )
            )
              throw new Error(
                `Arguments to \`#${operator}\` predicate must be a strings.".`
              );
            const properties =
              operator === "is?" ? assertedProperties : refutedProperties;
            if (!properties[i]) properties[i] = {};
            properties[i][steps[SECOND + 1]] = steps[THIRD]
              ? steps[THIRD + 1]
              : null;
            break;
          default:
            throw new Error(`Unknown query predicate \`#${steps[FIRST + 1]}\``);
        }
      }
    }
    this.predicates = Object.freeze(predicates);
    this.setProperties = Object.freeze(setProperties);
    this.assertedProperties = Object.freeze(assertedProperties);
    this.refutedProperties = Object.freeze(refutedProperties);
  };
  Query.prototype.matches = function (
    rootNode,
    startPosition = ZERO_POINT,
    endPosition = ZERO_POINT
  ) {
    marshalNode(rootNode);
    const [returnedMatches, returnedNodes] = _matches.call(
      this,
      rootNode.tree,
      startPosition.row,
      startPosition.column,
      endPosition.row,
      endPosition.column
    );
    const nodes = unmarshalNodes(returnedNodes, rootNode.tree);
    const results = [];
    let i = 0;
    let nodeIndex = 0;
    while (i < returnedMatches.length) {
      const patternIndex = returnedMatches[i++];
      const captures = [];
      while (
        i < returnedMatches.length &&
        typeof returnedMatches[i] === "string"
      ) {
        const captureName = returnedMatches[i++];
        captures.push({
          name: captureName,
          node: nodes[nodeIndex++],
        });
      }
      if (this.predicates[patternIndex].every((p) => p(captures))) {
        const result = {
          pattern: patternIndex,
          captures: captures,
        };
        const setProperties = this.setProperties[patternIndex];
        const assertedProperties = this.assertedProperties[patternIndex];
        const refutedProperties = this.refutedProperties[patternIndex];
        if (setProperties) result.setProperties = setProperties;
        if (assertedProperties) result.assertedProperties = assertedProperties;
        if (refutedProperties) result.refutedProperties = refutedProperties;
        results.push(result);
      }
    }
    return results;
  };
  Query.prototype.captures = function (
    rootNode,
    startPosition = ZERO_POINT,
    endPosition = ZERO_POINT
  ) {
    marshalNode(rootNode);
    const [returnedMatches, returnedNodes] = _captures.call(
      this,
      rootNode.tree,
      startPosition.row,
      startPosition.column,
      endPosition.row,
      endPosition.column
    );
    const nodes = unmarshalNodes(returnedNodes, rootNode.tree);
    const results = [];
    let i = 0;
    let nodeIndex = 0;
    while (i < returnedMatches.length) {
      const patternIndex = returnedMatches[i++];
      const captureIndex = returnedMatches[i++];
      const captures = [];
      while (
        i < returnedMatches.length &&
        typeof returnedMatches[i] === "string"
      ) {
        const captureName = returnedMatches[i++];
        captures.push({
          name: captureName,
          node: nodes[nodeIndex++],
        });
      }
      if (this.predicates[patternIndex].every((p) => p(captures))) {
        const result = captures[captureIndex];
        const setProperties = this.setProperties[patternIndex];
        const assertedProperties = this.assertedProperties[patternIndex];
        const refutedProperties = this.refutedProperties[patternIndex];
        if (setProperties) result.setProperties = setProperties;
        if (assertedProperties) result.assertedProperties = assertedProperties;
        if (refutedProperties) result.refutedProperties = refutedProperties;
        results.push(result);
      }
    }
    return results;
  };
  /*
   * Other functions
   */ function getTextFromString(node) {
    return this.input.substring(node.startIndex, node.endIndex);
  }
  function getTextFromFunction({ startIndex, endIndex }) {
    const { input } = this;
    let result = "";
    const goalLength = endIndex - startIndex;
    while (result.length < goalLength) {
      const text = input(startIndex + result.length);
      result += text;
    }
    return result.substr(0, goalLength);
  }
  function getTextFromTextBuffer({ startPosition, endPosition }) {
    return this.input.getTextInRange({
      start: startPosition,
      end: endPosition,
    });
  }
  const { pointTransferArray } = binding;
  const NODE_FIELD_COUNT = 6;
  const ERROR_TYPE_ID = 0xffff;
  function getID(buffer, offset) {
    const low = BigInt(buffer[offset]);
    const high = BigInt(buffer[offset + 1]);
    return (high << 32n) + low;
  }
  function unmarshalNode(value, tree, offset = 0, cache = null) {
    /* case 1: node from the tree cache */ if (typeof value === "object") {
      const node = value;
      return node;
    }
    /* case 2: node being transferred */ const nodeTypeId = value;
    const NodeClass =
      nodeTypeId === ERROR_TYPE_ID
        ? SyntaxNode
        : tree.language.nodeSubclasses[nodeTypeId];
    const { nodeTransferArray } = binding;
    const id = getID(nodeTransferArray, offset);
    if (id === 0n) return null;
    let cachedResult;
    if (cache && (cachedResult = cache.get(id))) return cachedResult;
    const result = new NodeClass(tree);
    for (let i = 0; i < NODE_FIELD_COUNT; i++)
      result[i] = nodeTransferArray[offset + i];
    if (cache) cache.set(id, result);
    else tree._cacheNode(result);
    return result;
  }
  function unmarshalNodes(nodes, tree) {
    const cache = new Map();
    let offset = 0;
    for (let i = 0, { length } = nodes; i < length; i++) {
      const node = unmarshalNode(nodes[i], tree, offset, cache);
      if (node !== nodes[i]) {
        nodes[i] = node;
        offset += NODE_FIELD_COUNT;
      }
    }
    tree._cacheNodes(Array.from(cache.values()));
    return nodes;
  }
  function marshalNode(node) {
    const { nodeTransferArray } = binding;
    for (let i = 0; i < NODE_FIELD_COUNT; i++) nodeTransferArray[i] = node[i];
  }
  function unmarshalPoint() {
    return {
      row: pointTransferArray[0],
      column: pointTransferArray[1],
    };
  }
  function pointToString(point) {
    return `{row: ${point.row}, column: ${point.column}}`;
  }
  function initializeLanguageNodeClasses(language) {
    const nodeTypeNamesById = binding.getNodeTypeNamesById(language);
    const nodeFieldNamesById = binding.getNodeFieldNamesById(language);
    const nodeTypeInfo = language.nodeTypeInfo || [];
    const nodeSubclasses = [];
    for (let id = 0, n = nodeTypeNamesById.length; id < n; id++) {
      nodeSubclasses[id] = SyntaxNode;
      const typeName = nodeTypeNamesById[id];
      if (!typeName) continue;
      const typeInfo = nodeTypeInfo.find(
        (info) => info.named && info.type === typeName
      );
      if (!typeInfo) continue;
      const fieldNames = [];
      let classBody = "\n";
      if (typeInfo.fields)
        for (const fieldName in typeInfo.fields) {
          const fieldId = nodeFieldNamesById.indexOf(fieldName);
          if (fieldId === -1) continue;
          if (typeInfo.fields[fieldName].multiple) {
            const getterName = camelCase(fieldName) + "Nodes";
            fieldNames.push(getterName);
            classBody +=
              `
            get ${getterName}() {
              marshalNode(this);
              return unmarshalNodes(NodeMethods.childNodesForFieldId(this.tree, ${fieldId}), this.tree);
            }
          `.replace(/\s+/g, " ") + "\n";
          } else {
            const getterName = camelCase(fieldName, false) + "Node";
            fieldNames.push(getterName);
            classBody +=
              `
            get ${getterName}() {
              marshalNode(this);
              return unmarshalNode(NodeMethods.childNodeForFieldId(this.tree, ${fieldId}), this.tree);
            }
          `.replace(/\s+/g, " ") + "\n";
          }
        }
      const className = camelCase(typeName, true) + "Node";
      const nodeSubclass = eval(
        `class ${className} extends SyntaxNode {${classBody}}; ${className}`
      );
      nodeSubclass.prototype.type = typeName;
      nodeSubclass.prototype.fields = Object.freeze(fieldNames.sort());
      nodeSubclasses[id] = nodeSubclass;
    }
    language.nodeSubclasses = nodeSubclasses;
  }
  function camelCase(name, upperCase) {
    name = name.replace(/_(\w)/g, (match, letter) => letter.toUpperCase());
    if (upperCase) name = name[0].toUpperCase() + name.slice(1);
    return name;
  }
  module.exports = Parser;
  module.exports.Query = Query;
  module.exports.Tree = Tree;
  module.exports.SyntaxNode = SyntaxNode;
  module.exports.TreeCursor = TreeCursor;
});

parcelRequire.register("7vash", function (module, exports) {
  module.exports = JSON.parse(
    '[{"type":"declaration","named":true,"subtypes":[{"type":"class_declaration","named":true},{"type":"function_declaration","named":true},{"type":"generator_function_declaration","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]},{"type":"expression","named":true,"subtypes":[{"type":"assignment_expression","named":true},{"type":"augmented_assignment_expression","named":true},{"type":"await_expression","named":true},{"type":"binary_expression","named":true},{"type":"jsx_element","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"new_expression","named":true},{"type":"primary_expression","named":true},{"type":"ternary_expression","named":true},{"type":"unary_expression","named":true},{"type":"update_expression","named":true},{"type":"yield_expression","named":true}]},{"type":"pattern","named":true,"subtypes":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true},{"type":"rest_pattern","named":true}]},{"type":"primary_expression","named":true,"subtypes":[{"type":"array","named":true},{"type":"arrow_function","named":true},{"type":"call_expression","named":true},{"type":"class","named":true},{"type":"false","named":true},{"type":"function","named":true},{"type":"generator_function","named":true},{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"meta_property","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"object","named":true},{"type":"parenthesized_expression","named":true},{"type":"regex","named":true},{"type":"string","named":true},{"type":"subscript_expression","named":true},{"type":"super","named":true},{"type":"template_string","named":true},{"type":"this","named":true},{"type":"true","named":true},{"type":"undefined","named":true}]},{"type":"statement","named":true,"subtypes":[{"type":"break_statement","named":true},{"type":"continue_statement","named":true},{"type":"debugger_statement","named":true},{"type":"declaration","named":true},{"type":"do_statement","named":true},{"type":"empty_statement","named":true},{"type":"export_statement","named":true},{"type":"expression_statement","named":true},{"type":"for_in_statement","named":true},{"type":"for_statement","named":true},{"type":"if_statement","named":true},{"type":"import_statement","named":true},{"type":"labeled_statement","named":true},{"type":"return_statement","named":true},{"type":"statement_block","named":true},{"type":"switch_statement","named":true},{"type":"throw_statement","named":true},{"type":"try_statement","named":true},{"type":"while_statement","named":true},{"type":"with_statement","named":true}]},{"type":"arguments","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"arrow_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":false,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"augmented_assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"await_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"binary_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!=","named":false},{"type":"!==","named":false},{"type":"%","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"/","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>>","named":false},{"type":"??","named":false},{"type":"^","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"|","named":false},{"type":"||","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"break_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"call_expression","named":true,"fields":{"arguments":{"multiple":false,"required":true,"types":[{"type":"arguments","named":true},{"type":"template_string","named":true}]},"function":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"catch_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]}}},{"type":"class","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_body","named":true,"fields":{"member":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"public_field_definition","named":true}]}}},{"type":"class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_heritage","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"computed_property_name","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"continue_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"debugger_statement","named":true,"fields":{}},{"type":"decorator","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true}]}},{"type":"do_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"else_clause","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"empty_statement","named":true,"fields":{}},{"type":"export_clause","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"export_specifier","named":true}]}},{"type":"export_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}}},{"type":"export_statement","named":true,"fields":{"declaration":{"multiple":false,"required":false,"types":[{"type":"declaration","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"export_clause","named":true}]}},{"type":"expression_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"finally_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"for_in_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"for_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true}]},"increment":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"initializer":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]}}},{"type":"formal_parameters","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"generator_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"generator_function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"if_statement","named":true,"fields":{"alternative":{"multiple":false,"required":false,"types":[{"type":"else_clause","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}}},{"type":"import","named":true,"fields":{}},{"type":"import_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"named_imports","named":true},{"type":"namespace_import","named":true}]}},{"type":"import_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}}},{"type":"import_statement","named":true,"fields":{"source":{"multiple":false,"required":true,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"import_clause","named":true}]}},{"type":"jsx_attribute","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_namespace_name","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},{"type":"jsx_closing_element","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"nested_identifier","named":true}]}}},{"type":"jsx_element","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_closing_element","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_opening_element","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true},{"type":"spread_element","named":true}]}},{"type":"jsx_fragment","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_namespace_name","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"jsx_opening_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"nested_identifier","named":true}]}}},{"type":"jsx_self_closing_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"nested_identifier","named":true}]}}},{"type":"labeled_statement","named":true,"fields":{"label":{"multiple":false,"required":true,"types":[{"type":"statement_identifier","named":true}]}},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"lexical_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"member_expression","named":true,"fields":{"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"property":{"multiple":false,"required":true,"types":[{"type":"property_identifier","named":true}]}}},{"type":"meta_property","named":true,"fields":{}},{"type":"method_definition","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"named_imports","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"import_specifier","named":true}]}},{"type":"namespace_import","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"nested_identifier","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true}]}},{"type":"new_expression","named":true,"fields":{"arguments":{"multiple":false,"required":false,"types":[{"type":"arguments","named":true}]},"constructor":{"multiple":false,"required":true,"types":[{"type":"primary_expression","named":true}]}}},{"type":"object","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"pair","named":true},{"type":"shorthand_property_identifier","named":true},{"type":"spread_element","named":true}]}},{"type":"object_assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"object_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"object_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"object_assignment_pattern","named":true},{"type":"pair_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]}},{"type":"pair","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"pair_pattern","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]}}},{"type":"parenthesized_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"program","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"hash_bang_line","named":true},{"type":"statement","named":true}]}},{"type":"public_field_definition","named":true,"fields":{"property":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"regex","named":true,"fields":{"flags":{"multiple":false,"required":false,"types":[{"type":"regex_flags","named":true}]},"pattern":{"multiple":false,"required":true,"types":[{"type":"regex_pattern","named":true}]}}},{"type":"rest_pattern","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]}},{"type":"return_statement","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"sequence_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"spread_element","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"statement_block","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true}]}},{"type":"subscript_expression","named":true,"fields":{"index":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"switch_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"switch_case","named":true},{"type":"switch_default","named":true}]}},{"type":"switch_case","named":true,"fields":{"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"switch_default","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"switch_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"switch_body","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"template_string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"template_substitution","named":true}]}},{"type":"template_substitution","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"ternary_expression","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"throw_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"try_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"finalizer":{"multiple":false,"required":false,"types":[{"type":"finally_clause","named":true}]},"handler":{"multiple":false,"required":false,"types":[{"type":"catch_clause","named":true}]}}},{"type":"unary_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"delete","named":false},{"type":"typeof","named":false},{"type":"void","named":false},{"type":"~","named":false}]}}},{"type":"update_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"++","named":false},{"type":"--","named":false}]}}},{"type":"variable_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"variable_declarator","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"while_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"with_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"yield_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"!","named":false},{"type":"!=","named":false},{"type":"!==","named":false},{"type":"\\"","named":false},{"type":"${","named":false},{"type":"%","named":false},{"type":"%=","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"\'","named":false},{"type":"(","named":false},{"type":")","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+","named":false},{"type":"++","named":false},{"type":"+=","named":false},{"type":",","named":false},{"type":"-","named":false},{"type":"--","named":false},{"type":"-=","named":false},{"type":".","named":false},{"type":"...","named":false},{"type":"/","named":false},{"type":"/=","named":false},{"type":":","named":false},{"type":";","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<<=","named":false},{"type":"<=","named":false},{"type":"=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":"=>","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>=","named":false},{"type":">>>","named":false},{"type":">>>=","named":false},{"type":"?","named":false},{"type":"?.","named":false},{"type":"??","named":false},{"type":"??=","named":false},{"type":"@","named":false},{"type":"[","named":false},{"type":"]","named":false},{"type":"^","named":false},{"type":"^=","named":false},{"type":"`","named":false},{"type":"as","named":false},{"type":"async","named":false},{"type":"await","named":false},{"type":"break","named":false},{"type":"case","named":false},{"type":"catch","named":false},{"type":"class","named":false},{"type":"comment","named":true},{"type":"const","named":false},{"type":"continue","named":false},{"type":"debugger","named":false},{"type":"default","named":false},{"type":"delete","named":false},{"type":"do","named":false},{"type":"else","named":false},{"type":"escape_sequence","named":true},{"type":"export","named":false},{"type":"extends","named":false},{"type":"false","named":true},{"type":"finally","named":false},{"type":"for","named":false},{"type":"from","named":false},{"type":"function","named":false},{"type":"get","named":false},{"type":"hash_bang_line","named":true},{"type":"identifier","named":true},{"type":"if","named":false},{"type":"import","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"jsx_text","named":true},{"type":"let","named":false},{"type":"new","named":false},{"type":"null","named":true},{"type":"number","named":true},{"type":"of","named":false},{"type":"property_identifier","named":true},{"type":"regex_flags","named":true},{"type":"regex_pattern","named":true},{"type":"return","named":false},{"type":"set","named":false},{"type":"shorthand_property_identifier","named":true},{"type":"shorthand_property_identifier_pattern","named":true},{"type":"statement_identifier","named":true},{"type":"static","named":false},{"type":"super","named":true},{"type":"switch","named":false},{"type":"target","named":false},{"type":"this","named":true},{"type":"throw","named":false},{"type":"true","named":true},{"type":"try","named":false},{"type":"typeof","named":false},{"type":"undefined","named":true},{"type":"var","named":false},{"type":"void","named":false},{"type":"while","named":false},{"type":"with","named":false},{"type":"yield","named":false},{"type":"{","named":false},{"type":"|","named":false},{"type":"|=","named":false},{"type":"||","named":false},{"type":"||=","named":false},{"type":"}","named":false},{"type":"~","named":false}]'
  );
});

var $lVwi9 = parcelRequire("lVwi9");
var $03d9652d795660b5$exports = {};

try {
  $03d9652d795660b5$exports = $03d9652d795660b5$import$5d9471d1aad5e0ff;
} catch (error1) {
  if (error1.code !== "MODULE_NOT_FOUND") throw error1;
  try {
    $03d9652d795660b5$exports = $03d9652d795660b5$import$af8b7da1c9112b10;
  } catch (error2) {
    if (error2.code !== "MODULE_NOT_FOUND") throw error2;
    throw error1;
  }
}

try {
  $03d9652d795660b5$exports.nodeTypeInfo = parcelRequire("7vash");
} catch (_) {}

var $6987d8a3bc270eeb$exports = {};
var $2ae6ea8ede36a0bb$exports = {};
("use strict");
$2ae6ea8ede36a0bb$exports = $2ae6ea8ede36a0bb$var$balanced;
function $2ae6ea8ede36a0bb$var$balanced(a, b, str) {
  if (a instanceof RegExp) a = $2ae6ea8ede36a0bb$var$maybeMatch(a, str);
  if (b instanceof RegExp) b = $2ae6ea8ede36a0bb$var$maybeMatch(b, str);
  var r = $2ae6ea8ede36a0bb$var$range(a, b, str);
  return (
    r && {
      start: r[0],
      end: r[1],
      pre: str.slice(0, r[0]),
      body: str.slice(r[0] + a.length, r[1]),
      post: str.slice(r[1] + b.length),
    }
  );
}
function $2ae6ea8ede36a0bb$var$maybeMatch(reg, str) {
  var m = str.match(reg);
  return m ? m[0] : null;
}
$2ae6ea8ede36a0bb$var$balanced.range = $2ae6ea8ede36a0bb$var$range;
function $2ae6ea8ede36a0bb$var$range(a, b, str) {
  var begs, beg, left, right, result;
  var ai = str.indexOf(a);
  var bi = str.indexOf(b, ai + 1);
  var i = ai;
  if (ai >= 0 && bi > 0) {
    if (a === b) return [ai, bi];
    begs = [];
    left = str.length;
    while (i >= 0 && !result) {
      if (i == ai) {
        begs.push(i);
        ai = str.indexOf(a, i + 1);
      } else if (begs.length == 1) result = [begs.pop(), bi];
      else {
        beg = begs.pop();
        if (beg < left) {
          left = beg;
          right = bi;
        }
        bi = str.indexOf(b, i + 1);
      }
      i = ai < bi && ai >= 0 ? ai : bi;
    }
    if (begs.length) result = [left, right];
  }
  return result;
}

$6987d8a3bc270eeb$exports = $6987d8a3bc270eeb$var$expandTop;
var $6987d8a3bc270eeb$var$escSlash = "\0SLASH" + Math.random() + "\0";
var $6987d8a3bc270eeb$var$escOpen = "\0OPEN" + Math.random() + "\0";
var $6987d8a3bc270eeb$var$escClose = "\0CLOSE" + Math.random() + "\0";
var $6987d8a3bc270eeb$var$escComma = "\0COMMA" + Math.random() + "\0";
var $6987d8a3bc270eeb$var$escPeriod = "\0PERIOD" + Math.random() + "\0";
function $6987d8a3bc270eeb$var$numeric(str) {
  return parseInt(str, 10) == str ? parseInt(str, 10) : str.charCodeAt(0);
}
function $6987d8a3bc270eeb$var$escapeBraces(str) {
  return str
    .split("\\\\")
    .join($6987d8a3bc270eeb$var$escSlash)
    .split("\\{")
    .join($6987d8a3bc270eeb$var$escOpen)
    .split("\\}")
    .join($6987d8a3bc270eeb$var$escClose)
    .split("\\,")
    .join($6987d8a3bc270eeb$var$escComma)
    .split("\\.")
    .join($6987d8a3bc270eeb$var$escPeriod);
}
function $6987d8a3bc270eeb$var$unescapeBraces(str) {
  return str
    .split($6987d8a3bc270eeb$var$escSlash)
    .join("\\")
    .split($6987d8a3bc270eeb$var$escOpen)
    .join("{")
    .split($6987d8a3bc270eeb$var$escClose)
    .join("}")
    .split($6987d8a3bc270eeb$var$escComma)
    .join(",")
    .split($6987d8a3bc270eeb$var$escPeriod)
    .join(".");
}
// Basically just str.split(","), but handling cases
// where we have nested braced sections, which should be
// treated as individual members, like {a,{b,c},d}
function $6987d8a3bc270eeb$var$parseCommaParts(str) {
  if (!str) return [""];
  var parts = [];
  var m = $2ae6ea8ede36a0bb$exports("{", "}", str);
  if (!m) return str.split(",");
  var pre = m.pre;
  var body = m.body;
  var post = m.post;
  var p = pre.split(",");
  p[p.length - 1] += "{" + body + "}";
  var postParts = $6987d8a3bc270eeb$var$parseCommaParts(post);
  if (post.length) {
    p[p.length - 1] += postParts.shift();
    p.push.apply(p, postParts);
  }
  parts.push.apply(parts, p);
  return parts;
}
function $6987d8a3bc270eeb$var$expandTop(str) {
  if (!str) return [];
  // I don't know why Bash 4.3 does this, but it does.
  // Anything starting with {} will have the first two bytes preserved
  // but *only* at the top level, so {},a}b will not expand to anything,
  // but a{},b}c will be expanded to [a}c,abc].
  // One could argue that this is a bug in Bash, but since the goal of
  // this module is to match Bash's rules, we escape a leading {}
  if (str.substr(0, 2) === "{}") str = "\\{\\}" + str.substr(2);
  return $6987d8a3bc270eeb$var$expand(
    $6987d8a3bc270eeb$var$escapeBraces(str),
    true
  ).map($6987d8a3bc270eeb$var$unescapeBraces);
}
function $6987d8a3bc270eeb$var$embrace(str) {
  return "{" + str + "}";
}
function $6987d8a3bc270eeb$var$isPadded(el) {
  return /^-?0\d/.test(el);
}
function $6987d8a3bc270eeb$var$lte(i, y) {
  return i <= y;
}
function $6987d8a3bc270eeb$var$gte(i, y) {
  return i >= y;
}
function $6987d8a3bc270eeb$var$expand(str, isTop) {
  var expansions = [];
  var m = $2ae6ea8ede36a0bb$exports("{", "}", str);
  if (!m) return [str];
  // no need to expand pre, since it is guaranteed to be free of brace-sets
  var pre = m.pre;
  var post = m.post.length ? $6987d8a3bc270eeb$var$expand(m.post, false) : [""];
  if (/\$$/.test(m.pre))
    for (var k = 0; k < post.length; k++) {
      var expansion = pre + "{" + m.body + "}" + post[k];
      expansions.push(expansion);
    }
  else {
    var isNumericSequence = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(m.body);
    var isAlphaSequence = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(m.body);
    var isSequence = isNumericSequence || isAlphaSequence;
    var isOptions = m.body.indexOf(",") >= 0;
    if (!isSequence && !isOptions) {
      // {a},b}
      if (m.post.match(/,.*\}/)) {
        str = m.pre + "{" + m.body + $6987d8a3bc270eeb$var$escClose + m.post;
        return $6987d8a3bc270eeb$var$expand(str);
      }
      return [str];
    }
    var n;
    if (isSequence) n = m.body.split(/\.\./);
    else {
      n = $6987d8a3bc270eeb$var$parseCommaParts(m.body);
      if (n.length === 1) {
        // x{{a,b}}y ==> x{a}y x{b}y
        n = $6987d8a3bc270eeb$var$expand(n[0], false).map(
          $6987d8a3bc270eeb$var$embrace
        );
        if (n.length === 1)
          return post.map(function (p) {
            return m.pre + n[0] + p;
          });
      }
    }
    // at this point, n is the parts, and we know it's not a comma set
    // with a single entry.
    var N;
    if (isSequence) {
      var x = $6987d8a3bc270eeb$var$numeric(n[0]);
      var y = $6987d8a3bc270eeb$var$numeric(n[1]);
      var width = Math.max(n[0].length, n[1].length);
      var incr =
        n.length == 3 ? Math.abs($6987d8a3bc270eeb$var$numeric(n[2])) : 1;
      var test = $6987d8a3bc270eeb$var$lte;
      var reverse = y < x;
      if (reverse) {
        incr *= -1;
        test = $6987d8a3bc270eeb$var$gte;
      }
      var pad = n.some($6987d8a3bc270eeb$var$isPadded);
      N = [];
      for (var i = x; test(i, y); i += incr) {
        var c;
        if (isAlphaSequence) {
          c = String.fromCharCode(i);
          if (c === "\\") c = "";
        } else {
          c = String(i);
          if (pad) {
            var need = width - c.length;
            if (need > 0) {
              var z = new Array(need + 1).join("0");
              if (i < 0) c = "-" + z + c.slice(1);
              else c = z + c;
            }
          }
        }
        N.push(c);
      }
    } else {
      N = [];
      for (var j = 0; j < n.length; j++)
        N.push.apply(N, $6987d8a3bc270eeb$var$expand(n[j], false));
    }
    for (var j = 0; j < N.length; j++)
      for (var k = 0; k < post.length; k++) {
        var expansion = pre + N[j] + post[k];
        if (!isTop || isSequence || expansion) expansions.push(expansion);
      }
  }
  return expansions;
}

const $afaed03bf32d35b0$var$MAX_PATTERN_LENGTH = 65536;
const $afaed03bf32d35b0$export$fd15c38a89c33022 = (pattern) => {
  if (typeof pattern !== "string") throw new TypeError("invalid pattern");
  if (pattern.length > $afaed03bf32d35b0$var$MAX_PATTERN_LENGTH)
    throw new TypeError("pattern is too long");
};

// parse a single path portion
// translate the various posix character classes into unicode properties
// this works across all unicode locales
// { <posix class>: [<translation>, /u flag required, negated]
const $946c1c364336b54b$var$posixClasses = {
  "[:alnum:]": ["\\p{L}\\p{Nl}\\p{Nd}", true],
  "[:alpha:]": ["\\p{L}\\p{Nl}", true],
  "[:ascii:]": ["\\x00-\\x7f", false],
  "[:blank:]": ["\\p{Zs}\\t", true],
  "[:cntrl:]": ["\\p{Cc}", true],
  "[:digit:]": ["\\p{Nd}", true],
  "[:graph:]": ["\\p{Z}\\p{C}", true, true],
  "[:lower:]": ["\\p{Ll}", true],
  "[:print:]": ["\\p{C}", true],
  "[:punct:]": ["\\p{P}", true],
  "[:space:]": ["\\p{Z}\\t\\r\\n\\v\\f", true],
  "[:upper:]": ["\\p{Lu}", true],
  "[:word:]": ["\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}", true],
  "[:xdigit:]": ["A-Fa-f0-9", false],
};
// only need to escape a few things inside of brace expressions
// escapes: [ \ ] -
const $946c1c364336b54b$var$braceEscape = (s) => s.replace(/[[\]\\-]/g, "\\$&");
// escape all regexp magic characters
const $946c1c364336b54b$var$regexpEscape = (s) =>
  s.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
// everything has already been escaped, we just have to join
const $946c1c364336b54b$var$rangesToString = (ranges) => ranges.join("");
const $946c1c364336b54b$export$542081d93172af = (glob, position) => {
  const pos = position;
  /* c8 ignore start */ if (glob.charAt(pos) !== "[")
    throw new Error("not in a brace expression");
  /* c8 ignore stop */ const ranges = [];
  const negs = [];
  let i = pos + 1;
  let sawStart = false;
  let uflag = false;
  let escaping = false;
  let negate = false;
  let endPos = pos;
  let rangeStart = "";
  WHILE: while (i < glob.length) {
    const c = glob.charAt(i);
    if ((c === "!" || c === "^") && i === pos + 1) {
      negate = true;
      i++;
      continue;
    }
    if (c === "]" && sawStart && !escaping) {
      endPos = i + 1;
      break;
    }
    sawStart = true;
    if (c === "\\") {
      if (!escaping) {
        escaping = true;
        i++;
        continue;
      }
    }
    if (c === "[" && !escaping) {
      // either a posix class, a collation equivalent, or just a [
      for (const [cls, [unip, u, neg]] of Object.entries(
        $946c1c364336b54b$var$posixClasses
      ))
        if (glob.startsWith(cls, i)) {
          // invalid, [a-[] is fine, but not [a-[:alpha]]
          if (rangeStart) return ["$.", false, glob.length - pos, true];
          i += cls.length;
          if (neg) negs.push(unip);
          else ranges.push(unip);
          uflag = uflag || u;
          continue WHILE;
        }
    }
    // now it's just a normal character, effectively
    escaping = false;
    if (rangeStart) {
      // throw this range away if it's not valid, but others
      // can still match.
      if (c > rangeStart)
        ranges.push(
          $946c1c364336b54b$var$braceEscape(rangeStart) +
            "-" +
            $946c1c364336b54b$var$braceEscape(c)
        );
      else if (c === rangeStart)
        ranges.push($946c1c364336b54b$var$braceEscape(c));
      rangeStart = "";
      i++;
      continue;
    }
    // now might be the start of a range.
    // can be either c-d or c-] or c<more...>] or c] at this point
    if (glob.startsWith("-]", i + 1)) {
      ranges.push($946c1c364336b54b$var$braceEscape(c + "-"));
      i += 2;
      continue;
    }
    if (glob.startsWith("-", i + 1)) {
      rangeStart = c;
      i += 2;
      continue;
    }
    // not the start of a range, just a single character
    ranges.push($946c1c364336b54b$var$braceEscape(c));
    i++;
  }
  if (endPos < i)
    // didn't see the end of the class, not a valid class,
    // but might still be valid as a literal match.
    return ["", false, 0, false];
  // if we got no ranges and no negates, then we have a range that
  // cannot possibly match anything, and that poisons the whole glob
  if (!ranges.length && !negs.length)
    return ["$.", false, glob.length - pos, true];
  // if we got one positive range, and it's a single character, then that's
  // not actually a magic pattern, it's just that one literal character.
  // we should not treat that as "magic", we should just return the literal
  // character. [_] is a perfectly valid way to escape glob magic chars.
  if (
    negs.length === 0 &&
    ranges.length === 1 &&
    /^\\?.$/.test(ranges[0]) &&
    !negate
  ) {
    const r = ranges[0].length === 2 ? ranges[0].slice(-1) : ranges[0];
    return [$946c1c364336b54b$var$regexpEscape(r), false, endPos - pos, false];
  }
  const sranges =
    "[" +
    (negate ? "^" : "") +
    $946c1c364336b54b$var$rangesToString(ranges) +
    "]";
  const snegs =
    "[" +
    (negate ? "" : "^") +
    $946c1c364336b54b$var$rangesToString(negs) +
    "]";
  const comb =
    ranges.length && negs.length
      ? "(" + sranges + "|" + snegs + ")"
      : ranges.length
      ? sranges
      : snegs;
  return [comb, uflag, endPos - pos, true];
};

/**
 * Un-escape a string that has been escaped with {@link escape}.
 *
 * If the {@link windowsPathsNoEscape} option is used, then square-brace
 * escapes are removed, but not backslash escapes.  For example, it will turn
 * the string `'[*]'` into `*`, but it will not turn `'\\*'` into `'*'`,
 * becuase `\` is a path separator in `windowsPathsNoEscape` mode.
 *
 * When `windowsPathsNoEscape` is not set, then both brace escapes and
 * backslash escapes are removed.
 *
 * Slashes (and backslashes in `windowsPathsNoEscape` mode) cannot be escaped
 * or unescaped.
 */ const $9a5d707f365da16b$export$e8bacd2802a88316 = (
  s,
  { windowsPathsNoEscape: windowsPathsNoEscape = false } = {}
) => {
  return windowsPathsNoEscape
    ? s.replace(/\[([^\/\\])\]/g, "$1")
    : s
        .replace(/((?!\\).|^)\[([^\/\\])\]/g, "$1$2")
        .replace(/\\([^\/])/g, "$1");
};

const $97faf752f93e772e$var$types = new Set(["!", "?", "+", "*", "@"]);
const $97faf752f93e772e$var$isExtglobType = (c) =>
  $97faf752f93e772e$var$types.has(c);
// Patterns that get prepended to bind to the start of either the
// entire string, or just a single path portion, to prevent dots
// and/or traversal patterns, when needed.
// Exts don't need the ^ or / bit, because the root binds that already.
const $97faf752f93e772e$var$startNoTraversal = "(?!\\.\\.?(?:$|/))";
const $97faf752f93e772e$var$startNoDot = "(?!\\.)";
// characters that indicate a start of pattern needs the "no dots" bit,
// because a dot *might* be matched. ( is not in the list, because in
// the case of a child extglob, it will handle the prevention itself.
const $97faf752f93e772e$var$addPatternStart = new Set(["[", "."]);
// cases where traversal is A-OK, no dot prevention needed
const $97faf752f93e772e$var$justDots = new Set(["..", "."]);
const $97faf752f93e772e$var$reSpecials = new Set("().*{}+?[]^$\\!");
const $97faf752f93e772e$var$regExpEscape = (s) =>
  s.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
// any single thing other than /
const $97faf752f93e772e$var$qmark = "[^/]";
// * => any number of characters
const $97faf752f93e772e$var$star = $97faf752f93e772e$var$qmark + "*?";
// use + when we need to ensure that *something* matches, because the * is
// the only thing in the path portion.
const $97faf752f93e772e$var$starNoEmpty = $97faf752f93e772e$var$qmark + "+?";
class $97faf752f93e772e$export$f65a2bad84928952 {
  type;
  #root;
  #hasMagic;
  #uflag = false;
  #parts = [];
  #parent;
  #parentIndex;
  #negs;
  #filledNegs = false;
  #options;
  #toString;
  // set to true if it's an extglob with no children
  // (which really means one child of '')
  #emptyExt = false;
  constructor(type, parent, options = {}) {
    this.type = type;
    // extglobs are inherently magical
    if (type) this.#hasMagic = true;
    this.#parent = parent;
    this.#root = this.#parent ? this.#parent.#root : this;
    this.#options = this.#root === this ? options : this.#root.#options;
    this.#negs = this.#root === this ? [] : this.#root.#negs;
    if (type === "!" && !this.#root.#filledNegs) this.#negs.push(this);
    this.#parentIndex = this.#parent ? this.#parent.#parts.length : 0;
  }
  get hasMagic() {
    /* c8 ignore start */ if (this.#hasMagic !== undefined)
      return this.#hasMagic;
    /* c8 ignore stop */ for (const p of this.#parts) {
      if (typeof p === "string") continue;
      if (p.type || p.hasMagic) return (this.#hasMagic = true);
    }
    // note: will be undefined until we generate the regexp src and find out
    return this.#hasMagic;
  }
  // reconstructs the pattern
  toString() {
    if (this.#toString !== undefined) return this.#toString;
    if (!this.type)
      return (this.#toString = this.#parts.map((p) => String(p)).join(""));
    else
      return (this.#toString =
        this.type + "(" + this.#parts.map((p) => String(p)).join("|") + ")");
  }
  #fillNegs() {
    /* c8 ignore start */ if (this !== this.#root)
      throw new Error("should only call on root");
    if (this.#filledNegs) return this;
    /* c8 ignore stop */ // call toString() once to fill this out
    this.toString();
    this.#filledNegs = true;
    let n;
    while ((n = this.#negs.pop())) {
      if (n.type !== "!") continue;
      // walk up the tree, appending everthing that comes AFTER parentIndex
      let p = n;
      let pp = p.#parent;
      while (pp) {
        for (let i = p.#parentIndex + 1; !pp.type && i < pp.#parts.length; i++)
          for (const part of n.#parts) {
            /* c8 ignore start */ if (typeof part === "string")
              throw new Error("string part in extglob AST??");
            /* c8 ignore stop */ part.copyIn(pp.#parts[i]);
          }
        p = pp;
        pp = p.#parent;
      }
    }
    return this;
  }
  push(...parts) {
    for (const p of parts) {
      if (p === "") continue;
      /* c8 ignore start */ if (
        typeof p !== "string" &&
        !(
          p instanceof $97faf752f93e772e$export$f65a2bad84928952 &&
          p.#parent === this
        )
      )
        throw new Error("invalid part: " + p);
      /* c8 ignore stop */ this.#parts.push(p);
    }
  }
  toJSON() {
    const ret =
      this.type === null
        ? this.#parts
            .slice()
            .map((p) => (typeof p === "string" ? p : p.toJSON()))
        : [this.type, ...this.#parts.map((p) => p.toJSON())];
    if (this.isStart() && !this.type) ret.unshift([]);
    if (
      this.isEnd() &&
      (this === this.#root ||
        (this.#root.#filledNegs && this.#parent?.type === "!"))
    )
      ret.push({});
    return ret;
  }
  isStart() {
    if (this.#root === this) return true;
    // if (this.type) return !!this.#parent?.isStart()
    if (!this.#parent?.isStart()) return false;
    if (this.#parentIndex === 0) return true;
    // if everything AHEAD of this is a negation, then it's still the "start"
    const p = this.#parent;
    for (let i = 0; i < this.#parentIndex; i++) {
      const pp = p.#parts[i];
      if (
        !(
          pp instanceof $97faf752f93e772e$export$f65a2bad84928952 &&
          pp.type === "!"
        )
      )
        return false;
    }
    return true;
  }
  isEnd() {
    if (this.#root === this) return true;
    if (this.#parent?.type === "!") return true;
    if (!this.#parent?.isEnd()) return false;
    if (!this.type) return this.#parent?.isEnd();
    // if not root, it'll always have a parent
    /* c8 ignore start */ const pl = this.#parent
      ? this.#parent.#parts.length
      : 0;
    /* c8 ignore stop */ return this.#parentIndex === pl - 1;
  }
  copyIn(part) {
    if (typeof part === "string") this.push(part);
    else this.push(part.clone(this));
  }
  clone(parent) {
    const c = new $97faf752f93e772e$export$f65a2bad84928952(this.type, parent);
    for (const p of this.#parts) c.copyIn(p);
    return c;
  }
  static #parseAST(str, ast, pos, opt) {
    let escaping = false;
    let inBrace = false;
    let braceStart = -1;
    let braceNeg = false;
    if (ast.type === null) {
      // outside of a extglob, append until we find a start
      let i = pos;
      let acc = "";
      while (i < str.length) {
        const c = str.charAt(i++);
        // still accumulate escapes at this point, but we do ignore
        // starts that are escaped
        if (escaping || c === "\\") {
          escaping = !escaping;
          acc += c;
          continue;
        }
        if (inBrace) {
          if (i === braceStart + 1) {
            if (c === "^" || c === "!") braceNeg = true;
          } else if (c === "]" && !(i === braceStart + 2 && braceNeg))
            inBrace = false;
          acc += c;
          continue;
        } else if (c === "[") {
          inBrace = true;
          braceStart = i;
          braceNeg = false;
          acc += c;
          continue;
        }
        if (
          !opt.noext &&
          $97faf752f93e772e$var$isExtglobType(c) &&
          str.charAt(i) === "("
        ) {
          ast.push(acc);
          acc = "";
          const ext = new $97faf752f93e772e$export$f65a2bad84928952(c, ast);
          i = $97faf752f93e772e$export$f65a2bad84928952.#parseAST(
            str,
            ext,
            i,
            opt
          );
          ast.push(ext);
          continue;
        }
        acc += c;
      }
      ast.push(acc);
      return i;
    }
    // some kind of extglob, pos is at the (
    // find the next | or )
    let i = pos + 1;
    let part = new $97faf752f93e772e$export$f65a2bad84928952(null, ast);
    const parts = [];
    let acc = "";
    while (i < str.length) {
      const c = str.charAt(i++);
      // still accumulate escapes at this point, but we do ignore
      // starts that are escaped
      if (escaping || c === "\\") {
        escaping = !escaping;
        acc += c;
        continue;
      }
      if (inBrace) {
        if (i === braceStart + 1) {
          if (c === "^" || c === "!") braceNeg = true;
        } else if (c === "]" && !(i === braceStart + 2 && braceNeg))
          inBrace = false;
        acc += c;
        continue;
      } else if (c === "[") {
        inBrace = true;
        braceStart = i;
        braceNeg = false;
        acc += c;
        continue;
      }
      if ($97faf752f93e772e$var$isExtglobType(c) && str.charAt(i) === "(") {
        part.push(acc);
        acc = "";
        const ext = new $97faf752f93e772e$export$f65a2bad84928952(c, part);
        part.push(ext);
        i = $97faf752f93e772e$export$f65a2bad84928952.#parseAST(
          str,
          ext,
          i,
          opt
        );
        continue;
      }
      if (c === "|") {
        part.push(acc);
        acc = "";
        parts.push(part);
        part = new $97faf752f93e772e$export$f65a2bad84928952(null, ast);
        continue;
      }
      if (c === ")") {
        if (acc === "" && ast.#parts.length === 0) ast.#emptyExt = true;
        part.push(acc);
        acc = "";
        ast.push(...parts, part);
        return i;
      }
      acc += c;
    }
    // unfinished extglob
    // if we got here, it was a malformed extglob! not an extglob, but
    // maybe something else in there.
    ast.type = null;
    ast.#hasMagic = undefined;
    ast.#parts = [str.substring(pos - 1)];
    return i;
  }
  static fromGlob(pattern, options = {}) {
    const ast = new $97faf752f93e772e$export$f65a2bad84928952(
      null,
      undefined,
      options
    );
    $97faf752f93e772e$export$f65a2bad84928952.#parseAST(
      pattern,
      ast,
      0,
      options
    );
    return ast;
  }
  // returns the regular expression if there's magic, or the unescaped
  // string if not.
  toMMPattern() {
    // should only be called on root
    /* c8 ignore start */ if (this !== this.#root)
      return this.#root.toMMPattern();
    /* c8 ignore stop */ const glob = this.toString();
    const [re, body, hasMagic, uflag] = this.toRegExpSource();
    // if we're in nocase mode, and not nocaseMagicOnly, then we do
    // still need a regular expression if we have to case-insensitively
    // match capital/lowercase characters.
    const anyMagic =
      hasMagic ||
      this.#hasMagic ||
      (this.#options.nocase &&
        !this.#options.nocaseMagicOnly &&
        glob.toUpperCase() !== glob.toLowerCase());
    if (!anyMagic) return body;
    const flags = (this.#options.nocase ? "i" : "") + (uflag ? "u" : "");
    return Object.assign(new RegExp(`^${re}$`, flags), {
      _src: re,
      _glob: glob,
    });
  }
  // returns the string match, the regexp source, whether there's magic
  // in the regexp (so a regular expression is required) and whether or
  // not the uflag is needed for the regular expression (for posix classes)
  // TODO: instead of injecting the start/end at this point, just return
  // the BODY of the regexp, along with the start/end portions suitable
  // for binding the start/end in either a joined full-path makeRe context
  // (where we bind to (^|/), or a standalone matchPart context (where
  // we bind to ^, and not /).  Otherwise slashes get duped!
  //
  // In part-matching mode, the start is:
  // - if not isStart: nothing
  // - if traversal possible, but not allowed: ^(?!\.\.?$)
  // - if dots allowed or not possible: ^
  // - if dots possible and not allowed: ^(?!\.)
  // end is:
  // - if not isEnd(): nothing
  // - else: $
  //
  // In full-path matching mode, we put the slash at the START of the
  // pattern, so start is:
  // - if first pattern: same as part-matching mode
  // - if not isStart(): nothing
  // - if traversal possible, but not allowed: /(?!\.\.?(?:$|/))
  // - if dots allowed or not possible: /
  // - if dots possible and not allowed: /(?!\.)
  // end is:
  // - if last pattern, same as part-matching mode
  // - else nothing
  //
  // Always put the (?:$|/) on negated tails, though, because that has to be
  // there to bind the end of the negated pattern portion, and it's easier to
  // just stick it in now rather than try to inject it later in the middle of
  // the pattern.
  //
  // We can just always return the same end, and leave it up to the caller
  // to know whether it's going to be used joined or in parts.
  // And, if the start is adjusted slightly, can do the same there:
  // - if not isStart: nothing
  // - if traversal possible, but not allowed: (?:/|^)(?!\.\.?$)
  // - if dots allowed or not possible: (?:/|^)
  // - if dots possible and not allowed: (?:/|^)(?!\.)
  //
  // But it's better to have a simpler binding without a conditional, for
  // performance, so probably better to return both start options.
  //
  // Then the caller just ignores the end if it's not the first pattern,
  // and the start always gets applied.
  //
  // But that's always going to be $ if it's the ending pattern, or nothing,
  // so the caller can just attach $ at the end of the pattern when building.
  //
  // So the todo is:
  // - better detect what kind of start is needed
  // - return both flavors of starting pattern
  // - attach $ at the end of the pattern when creating the actual RegExp
  //
  // Ah, but wait, no, that all only applies to the root when the first pattern
  // is not an extglob. If the first pattern IS an extglob, then we need all
  // that dot prevention biz to live in the extglob portions, because eg
  // +(*|.x*) can match .xy but not .yx.
  //
  // So, return the two flavors if it's #root and the first child is not an
  // AST, otherwise leave it to the child AST to handle it, and there,
  // use the (?:^|/) style of start binding.
  //
  // Even simplified further:
  // - Since the start for a join is eg /(?!\.) and the start for a part
  // is ^(?!\.), we can just prepend (?!\.) to the pattern (either root
  // or start or whatever) and prepend ^ or / at the Regexp construction.
  toRegExpSource() {
    if (this.#root === this) this.#fillNegs();
    if (!this.type) {
      const noEmpty = this.isStart() && this.isEnd();
      const src = this.#parts
        .map((p) => {
          const [re, _, hasMagic, uflag] =
            typeof p === "string"
              ? $97faf752f93e772e$export$f65a2bad84928952.#parseGlob(
                  p,
                  this.#hasMagic,
                  noEmpty
                )
              : p.toRegExpSource();
          this.#hasMagic = this.#hasMagic || hasMagic;
          this.#uflag = this.#uflag || uflag;
          return re;
        })
        .join("");
      let start = "";
      if (this.isStart()) {
        if (typeof this.#parts[0] === "string") {
          // this is the string that will match the start of the pattern,
          // so we need to protect against dots and such.
          // '.' and '..' cannot match unless the pattern is that exactly,
          // even if it starts with . or dot:true is set.
          const dotTravAllowed =
            this.#parts.length === 1 &&
            $97faf752f93e772e$var$justDots.has(this.#parts[0]);
          if (!dotTravAllowed) {
            const aps = $97faf752f93e772e$var$addPatternStart;
            // check if we have a possibility of matching . or ..,
            // and prevent that.
            const needNoTrav = // dots are allowed, and the pattern starts with [ or .
              (this.#options.dot && aps.has(src.charAt(0))) || // the pattern starts with \., and then [ or .
              (src.startsWith("\\.") && aps.has(src.charAt(2))) || // the pattern starts with \.\., and then [ or .
              (src.startsWith("\\.\\.") && aps.has(src.charAt(4)));
            // no need to prevent dots if it can't match a dot, or if a
            // sub-pattern will be preventing it anyway.
            const needNoDot = !this.#options.dot && aps.has(src.charAt(0));
            start = needNoTrav
              ? $97faf752f93e772e$var$startNoTraversal
              : needNoDot
              ? $97faf752f93e772e$var$startNoDot
              : "";
          }
        }
      }
      // append the "end of path portion" pattern to negation tails
      let end = "";
      if (this.isEnd() && this.#root.#filledNegs && this.#parent?.type === "!")
        end = "(?:$|\\/)";
      const final = start + src + end;
      return [
        final,
        (0, $9a5d707f365da16b$export$e8bacd2802a88316)(src),
        (this.#hasMagic = !!this.#hasMagic),
        this.#uflag,
      ];
    }
    // some kind of extglob
    const start = this.type === "!" ? "(?:(?!(?:" : "(?:";
    const body = this.#parts
      .map((p) => {
        // extglob ASTs should only contain parent ASTs
        /* c8 ignore start */ if (typeof p === "string")
          throw new Error("string type in extglob ast??");
        /* c8 ignore stop */ // can ignore hasMagic, because extglobs are already always magic
        const [re, _, _hasMagic, uflag] = p.toRegExpSource();
        this.#uflag = this.#uflag || uflag;
        return re;
      })
      .filter((p) => !(this.isStart() && this.isEnd()) || !!p)
      .join("|");
    if (this.isStart() && this.isEnd() && !body && this.type !== "!") {
      // invalid extglob, has to at least be *something* present, if it's
      // the entire path portion.
      const s = this.toString();
      this.#parts = [s];
      this.type = null;
      this.#hasMagic = undefined;
      return [
        s,
        (0, $9a5d707f365da16b$export$e8bacd2802a88316)(this.toString()),
        false,
        false,
      ];
    }
    // an empty !() is exactly equivalent to a starNoEmpty
    let final = "";
    if (this.type === "!" && this.#emptyExt)
      final =
        (this.isStart() && !this.#options.dot
          ? $97faf752f93e772e$var$startNoDot
          : "") + $97faf752f93e772e$var$starNoEmpty;
    else {
      const close =
        this.type === "!"
          ? "))" +
            (this.isStart() && !this.#options.dot
              ? $97faf752f93e772e$var$startNoDot
              : "") +
            $97faf752f93e772e$var$star +
            ")"
          : this.type === "@"
          ? ")"
          : `)${this.type}`;
      final = start + body + close;
    }
    return [
      final,
      (0, $9a5d707f365da16b$export$e8bacd2802a88316)(body),
      (this.#hasMagic = !!this.#hasMagic),
      this.#uflag,
    ];
  }
  static #parseGlob(glob, hasMagic, noEmpty = false) {
    let escaping = false;
    let re = "";
    let uflag = false;
    for (let i = 0; i < glob.length; i++) {
      const c = glob.charAt(i);
      if (escaping) {
        escaping = false;
        re += ($97faf752f93e772e$var$reSpecials.has(c) ? "\\" : "") + c;
        continue;
      }
      if (c === "\\") {
        if (i === glob.length - 1) re += "\\\\";
        else escaping = true;
        continue;
      }
      if (c === "[") {
        const [src, needUflag, consumed, magic] = (0,
        $946c1c364336b54b$export$542081d93172af)(glob, i);
        if (consumed) {
          re += src;
          uflag = uflag || needUflag;
          i += consumed - 1;
          hasMagic = hasMagic || magic;
          continue;
        }
      }
      if (c === "*") {
        if (noEmpty && glob === "*") re += $97faf752f93e772e$var$starNoEmpty;
        else re += $97faf752f93e772e$var$star;
        hasMagic = true;
        continue;
      }
      if (c === "?") {
        re += $97faf752f93e772e$var$qmark;
        hasMagic = true;
        continue;
      }
      re += $97faf752f93e772e$var$regExpEscape(c);
    }
    return [
      re,
      (0, $9a5d707f365da16b$export$e8bacd2802a88316)(glob),
      !!hasMagic,
      uflag,
    ];
  }
}

/**
 * Escape all magic characters in a glob pattern.
 *
 * If the {@link windowsPathsNoEscape | GlobOptions.windowsPathsNoEscape}
 * option is used, then characters are escaped by wrapping in `[]`, because
 * a magic character wrapped in a character class can only be satisfied by
 * that exact character.  In this mode, `\` is _not_ escaped, because it is
 * not interpreted as a magic character, but instead as a path separator.
 */ const $31a1de2fefb04f89$export$4e7f196112fea3c5 = (
  s,
  { windowsPathsNoEscape: windowsPathsNoEscape = false } = {}
) => {
  // don't need to escape +@! because we escape the parens
  // that make those magic, and escaping ! as [!] isn't valid,
  // because [!]] is a valid glob class meaning not ']'.
  return windowsPathsNoEscape
    ? s.replace(/[?*()[\]]/g, "[$&]")
    : s.replace(/[?*()[\]\\]/g, "\\$&");
};

const $0d8ee287c81875a0$export$262af1bf5171b3a1 = (
  p,
  pattern,
  options = {}
) => {
  (0, $afaed03bf32d35b0$export$fd15c38a89c33022)(pattern);
  // shortcut: comments match nothing.
  if (!options.nocomment && pattern.charAt(0) === "#") return false;
  return new $0d8ee287c81875a0$export$cdceb28afdae3ea9(pattern, options).match(
    p
  );
};
var $0d8ee287c81875a0$export$2e2bcd8739ae039 =
  $0d8ee287c81875a0$export$262af1bf5171b3a1;
// Optimized checking for the most common glob patterns.
const $0d8ee287c81875a0$var$starDotExtRE = /^\*+([^+@!?\*\[\(]*)$/;
const $0d8ee287c81875a0$var$starDotExtTest = (ext) => (f) =>
  !f.startsWith(".") && f.endsWith(ext);
const $0d8ee287c81875a0$var$starDotExtTestDot = (ext) => (f) => f.endsWith(ext);
const $0d8ee287c81875a0$var$starDotExtTestNocase = (ext) => {
  ext = ext.toLowerCase();
  return (f) => !f.startsWith(".") && f.toLowerCase().endsWith(ext);
};
const $0d8ee287c81875a0$var$starDotExtTestNocaseDot = (ext) => {
  ext = ext.toLowerCase();
  return (f) => f.toLowerCase().endsWith(ext);
};
const $0d8ee287c81875a0$var$starDotStarRE = /^\*+\.\*+$/;
const $0d8ee287c81875a0$var$starDotStarTest = (f) =>
  !f.startsWith(".") && f.includes(".");
const $0d8ee287c81875a0$var$starDotStarTestDot = (f) =>
  f !== "." && f !== ".." && f.includes(".");
const $0d8ee287c81875a0$var$dotStarRE = /^\.\*+$/;
const $0d8ee287c81875a0$var$dotStarTest = (f) =>
  f !== "." && f !== ".." && f.startsWith(".");
const $0d8ee287c81875a0$var$starRE = /^\*+$/;
const $0d8ee287c81875a0$var$starTest = (f) =>
  f.length !== 0 && !f.startsWith(".");
const $0d8ee287c81875a0$var$starTestDot = (f) =>
  f.length !== 0 && f !== "." && f !== "..";
const $0d8ee287c81875a0$var$qmarksRE = /^\?+([^+@!?\*\[\(]*)?$/;
const $0d8ee287c81875a0$var$qmarksTestNocase = ([$0, ext = ""]) => {
  const noext = $0d8ee287c81875a0$var$qmarksTestNoExt([$0]);
  if (!ext) return noext;
  ext = ext.toLowerCase();
  return (f) => noext(f) && f.toLowerCase().endsWith(ext);
};
const $0d8ee287c81875a0$var$qmarksTestNocaseDot = ([$0, ext = ""]) => {
  const noext = $0d8ee287c81875a0$var$qmarksTestNoExtDot([$0]);
  if (!ext) return noext;
  ext = ext.toLowerCase();
  return (f) => noext(f) && f.toLowerCase().endsWith(ext);
};
const $0d8ee287c81875a0$var$qmarksTestDot = ([$0, ext = ""]) => {
  const noext = $0d8ee287c81875a0$var$qmarksTestNoExtDot([$0]);
  return !ext ? noext : (f) => noext(f) && f.endsWith(ext);
};
const $0d8ee287c81875a0$var$qmarksTest = ([$0, ext = ""]) => {
  const noext = $0d8ee287c81875a0$var$qmarksTestNoExt([$0]);
  return !ext ? noext : (f) => noext(f) && f.endsWith(ext);
};
const $0d8ee287c81875a0$var$qmarksTestNoExt = ([$0]) => {
  const len = $0.length;
  return (f) => f.length === len && !f.startsWith(".");
};
const $0d8ee287c81875a0$var$qmarksTestNoExtDot = ([$0]) => {
  const len = $0.length;
  return (f) => f.length === len && f !== "." && f !== "..";
};
/* c8 ignore start */ const $0d8ee287c81875a0$var$defaultPlatform =
  typeof process === "object" && process
    ? (typeof process.env === "object" &&
        process.env &&
        process.env.__MINIMATCH_TESTING_PLATFORM__) ||
      process.platform
    : "posix";
const $0d8ee287c81875a0$var$path = {
  win32: {
    sep: "\\",
  },
  posix: {
    sep: "/",
  },
};
const $0d8ee287c81875a0$export$5aee1a5bd9743d8f =
  $0d8ee287c81875a0$var$defaultPlatform === "win32"
    ? $0d8ee287c81875a0$var$path.win32.sep
    : $0d8ee287c81875a0$var$path.posix.sep;
$0d8ee287c81875a0$export$262af1bf5171b3a1.sep =
  $0d8ee287c81875a0$export$5aee1a5bd9743d8f;
const $0d8ee287c81875a0$export$6c01ffe652e570ac = Symbol("globstar **");
$0d8ee287c81875a0$export$262af1bf5171b3a1.GLOBSTAR =
  $0d8ee287c81875a0$export$6c01ffe652e570ac;
// any single thing other than /
// don't need to escape / when using new RegExp()
const $0d8ee287c81875a0$var$qmark = "[^/]";
// * => any number of characters
const $0d8ee287c81875a0$var$star = $0d8ee287c81875a0$var$qmark + "*?";
// ** when dots are allowed.  Anything goes, except .. and .
// not (^ or / followed by one or two dots followed by $ or /),
// followed by anything, any number of times.
const $0d8ee287c81875a0$var$twoStarDot =
  "(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?";
// not a ^ or / followed by a dot,
// followed by anything, any number of times.
const $0d8ee287c81875a0$var$twoStarNoDot = "(?:(?!(?:\\/|^)\\.).)*?";
const $0d8ee287c81875a0$export$3dea766d36a8935f =
  (pattern, options = {}) =>
  (p) =>
    $0d8ee287c81875a0$export$262af1bf5171b3a1(p, pattern, options);
$0d8ee287c81875a0$export$262af1bf5171b3a1.filter =
  $0d8ee287c81875a0$export$3dea766d36a8935f;
const $0d8ee287c81875a0$var$ext = (a, b = {}) => Object.assign({}, a, b);
const $0d8ee287c81875a0$export$ebe90cb607ad99e = (def) => {
  if (!def || typeof def !== "object" || !Object.keys(def).length)
    return $0d8ee287c81875a0$export$262af1bf5171b3a1;
  const orig = $0d8ee287c81875a0$export$262af1bf5171b3a1;
  const m = (p, pattern, options = {}) =>
    orig(p, pattern, $0d8ee287c81875a0$var$ext(def, options));
  return Object.assign(m, {
    Minimatch: class Minimatch extends orig.Minimatch {
      constructor(pattern, options = {}) {
        super(pattern, $0d8ee287c81875a0$var$ext(def, options));
      }
      static defaults(options) {
        return orig.defaults($0d8ee287c81875a0$var$ext(def, options)).Minimatch;
      }
    },
    AST: class AST extends orig.AST {
      /* c8 ignore start */ constructor(type, parent, options = {}) {
        super(type, parent, $0d8ee287c81875a0$var$ext(def, options));
      }
      /* c8 ignore stop */ static fromGlob(pattern, options = {}) {
        return orig.AST.fromGlob(
          pattern,
          $0d8ee287c81875a0$var$ext(def, options)
        );
      }
    },
    unescape: (s, options = {}) =>
      orig.unescape(s, $0d8ee287c81875a0$var$ext(def, options)),
    escape: (s, options = {}) =>
      orig.escape(s, $0d8ee287c81875a0$var$ext(def, options)),
    filter: (pattern, options = {}) =>
      orig.filter(pattern, $0d8ee287c81875a0$var$ext(def, options)),
    defaults: (options) =>
      orig.defaults($0d8ee287c81875a0$var$ext(def, options)),
    makeRe: (pattern, options = {}) =>
      orig.makeRe(pattern, $0d8ee287c81875a0$var$ext(def, options)),
    braceExpand: (pattern, options = {}) =>
      orig.braceExpand(pattern, $0d8ee287c81875a0$var$ext(def, options)),
    match: (list, pattern, options = {}) =>
      orig.match(list, pattern, $0d8ee287c81875a0$var$ext(def, options)),
    sep: orig.sep,
    GLOBSTAR: $0d8ee287c81875a0$export$6c01ffe652e570ac,
  });
};
$0d8ee287c81875a0$export$262af1bf5171b3a1.defaults =
  $0d8ee287c81875a0$export$ebe90cb607ad99e;
const $0d8ee287c81875a0$export$3dcea0790d30fa81 = (pattern, options = {}) => {
  (0, $afaed03bf32d35b0$export$fd15c38a89c33022)(pattern);
  // Thanks to Yeting Li <https://github.com/yetingli> for
  // improving this regexp to avoid a ReDOS vulnerability.
  if (options.nobrace || !/\{(?:(?!\{).)*\}/.test(pattern))
    // shortcut. no need to expand.
    return [pattern];
  return (0, /*@__PURE__*/ $parcel$interopDefault($6987d8a3bc270eeb$exports))(
    pattern
  );
};
$0d8ee287c81875a0$export$262af1bf5171b3a1.braceExpand =
  $0d8ee287c81875a0$export$3dcea0790d30fa81;
const $0d8ee287c81875a0$export$db5325c3ebfcff08 = (pattern, options = {}) =>
  new $0d8ee287c81875a0$export$cdceb28afdae3ea9(pattern, options).makeRe();
$0d8ee287c81875a0$export$262af1bf5171b3a1.makeRe =
  $0d8ee287c81875a0$export$db5325c3ebfcff08;
const $0d8ee287c81875a0$export$4659b591c19bdf3d = (
  list,
  pattern,
  options = {}
) => {
  const mm = new $0d8ee287c81875a0$export$cdceb28afdae3ea9(pattern, options);
  list = list.filter((f) => mm.match(f));
  if (mm.options.nonull && !list.length) list.push(pattern);
  return list;
};
$0d8ee287c81875a0$export$262af1bf5171b3a1.match =
  $0d8ee287c81875a0$export$4659b591c19bdf3d;
// replace stuff like \* with *
const $0d8ee287c81875a0$var$globMagic = /[?*]|[+@!]\(.*?\)|\[|\]/;
const $0d8ee287c81875a0$var$regExpEscape = (s) =>
  s.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
class $0d8ee287c81875a0$export$cdceb28afdae3ea9 {
  options;
  set;
  pattern;
  windowsPathsNoEscape;
  nonegate;
  negate;
  comment;
  empty;
  preserveMultipleSlashes;
  partial;
  globSet;
  globParts;
  nocase;
  isWindows;
  platform;
  windowsNoMagicRoot;
  regexp;
  constructor(pattern, options = {}) {
    (0, $afaed03bf32d35b0$export$fd15c38a89c33022)(pattern);
    options = options || {};
    this.options = options;
    this.pattern = pattern;
    this.platform = options.platform || $0d8ee287c81875a0$var$defaultPlatform;
    this.isWindows = this.platform === "win32";
    this.windowsPathsNoEscape =
      !!options.windowsPathsNoEscape || options.allowWindowsEscape === false;
    if (this.windowsPathsNoEscape)
      this.pattern = this.pattern.replace(/\\/g, "/");
    this.preserveMultipleSlashes = !!options.preserveMultipleSlashes;
    this.regexp = null;
    this.negate = false;
    this.nonegate = !!options.nonegate;
    this.comment = false;
    this.empty = false;
    this.partial = !!options.partial;
    this.nocase = !!this.options.nocase;
    this.windowsNoMagicRoot =
      options.windowsNoMagicRoot !== undefined
        ? options.windowsNoMagicRoot
        : !!(this.isWindows && this.nocase);
    this.globSet = [];
    this.globParts = [];
    this.set = [];
    // make the set of regexps etc.
    this.make();
  }
  hasMagic() {
    if (this.options.magicalBraces && this.set.length > 1) return true;
    for (const pattern of this.set)
      for (const part of pattern) {
        if (typeof part !== "string") return true;
      }
    return false;
  }
  debug(..._) {}
  make() {
    const pattern = this.pattern;
    const options = this.options;
    // empty patterns and comments match nothing.
    if (!options.nocomment && pattern.charAt(0) === "#") {
      this.comment = true;
      return;
    }
    if (!pattern) {
      this.empty = true;
      return;
    }
    // step 1: figure out negation, etc.
    this.parseNegate();
    // step 2: expand braces
    this.globSet = [...new Set(this.braceExpand())];
    if (options.debug) this.debug = (...args) => console.error(...args);
    this.debug(this.pattern, this.globSet);
    // step 3: now we have a set, so turn each one into a series of
    // path-portion matching patterns.
    // These will be regexps, except in the case of "**", which is
    // set to the GLOBSTAR object for globstar behavior,
    // and will not contain any / characters
    //
    // First, we preprocess to make the glob pattern sets a bit simpler
    // and deduped.  There are some perf-killing patterns that can cause
    // problems with a glob walk, but we can simplify them down a bit.
    const rawGlobParts = this.globSet.map((s) => this.slashSplit(s));
    this.globParts = this.preprocess(rawGlobParts);
    this.debug(this.pattern, this.globParts);
    // glob --> regexps
    let set = this.globParts.map((s, _, __) => {
      if (this.isWindows && this.windowsNoMagicRoot) {
        // check if it's a drive or unc path.
        const isUNC =
          s[0] === "" &&
          s[1] === "" &&
          (s[2] === "?" || !$0d8ee287c81875a0$var$globMagic.test(s[2])) &&
          !$0d8ee287c81875a0$var$globMagic.test(s[3]);
        const isDrive = /^[a-z]:/i.test(s[0]);
        if (isUNC)
          return [...s.slice(0, 4), ...s.slice(4).map((ss) => this.parse(ss))];
        else if (isDrive)
          return [s[0], ...s.slice(1).map((ss) => this.parse(ss))];
      }
      return s.map((ss) => this.parse(ss));
    });
    this.debug(this.pattern, set);
    // filter out everything that didn't compile properly.
    this.set = set.filter((s) => s.indexOf(false) === -1);
    // do not treat the ? in UNC paths as magic
    if (this.isWindows)
      for (let i = 0; i < this.set.length; i++) {
        const p = this.set[i];
        if (
          p[0] === "" &&
          p[1] === "" &&
          this.globParts[i][2] === "?" &&
          typeof p[3] === "string" &&
          /^[a-z]:$/i.test(p[3])
        )
          p[2] = "?";
      }
    this.debug(this.pattern, this.set);
  }
  // various transforms to equivalent pattern sets that are
  // faster to process in a filesystem walk.  The goal is to
  // eliminate what we can, and push all ** patterns as far
  // to the right as possible, even if it increases the number
  // of patterns that we have to process.
  preprocess(globParts) {
    // if we're not in globstar mode, then turn all ** into *
    if (this.options.noglobstar)
      for (let i = 0; i < globParts.length; i++) {
        for (let j = 0; j < globParts[i].length; j++)
          if (globParts[i][j] === "**") globParts[i][j] = "*";
      }
    const { optimizationLevel: optimizationLevel = 1 } = this.options;
    if (optimizationLevel >= 2) {
      // aggressive optimization for the purpose of fs walking
      globParts = this.firstPhasePreProcess(globParts);
      globParts = this.secondPhasePreProcess(globParts);
    } else if (optimizationLevel >= 1)
      // just basic optimizations to remove some .. parts
      globParts = this.levelOneOptimize(globParts);
    else globParts = this.adjascentGlobstarOptimize(globParts);
    return globParts;
  }
  // just get rid of adjascent ** portions
  adjascentGlobstarOptimize(globParts) {
    return globParts.map((parts) => {
      let gs = -1;
      while (-1 !== (gs = parts.indexOf("**", gs + 1))) {
        let i = gs;
        while (parts[i + 1] === "**") i++;
        if (i !== gs) parts.splice(gs, i - gs);
      }
      return parts;
    });
  }
  // get rid of adjascent ** and resolve .. portions
  levelOneOptimize(globParts) {
    return globParts.map((parts) => {
      parts = parts.reduce((set, part) => {
        const prev = set[set.length - 1];
        if (part === "**" && prev === "**") return set;
        if (part === "..") {
          if (prev && prev !== ".." && prev !== "." && prev !== "**") {
            set.pop();
            return set;
          }
        }
        set.push(part);
        return set;
      }, []);
      return parts.length === 0 ? [""] : parts;
    });
  }
  levelTwoFileOptimize(parts) {
    if (!Array.isArray(parts)) parts = this.slashSplit(parts);
    let didSomething = false;
    do {
      didSomething = false;
      // <pre>/<e>/<rest> -> <pre>/<rest>
      if (!this.preserveMultipleSlashes) {
        for (let i = 1; i < parts.length - 1; i++) {
          const p = parts[i];
          // don't squeeze out UNC patterns
          if (i === 1 && p === "" && parts[0] === "") continue;
          if (p === "." || p === "") {
            didSomething = true;
            parts.splice(i, 1);
            i--;
          }
        }
        if (
          parts[0] === "." &&
          parts.length === 2 &&
          (parts[1] === "." || parts[1] === "")
        ) {
          didSomething = true;
          parts.pop();
        }
      }
      // <pre>/<p>/../<rest> -> <pre>/<rest>
      let dd = 0;
      while (-1 !== (dd = parts.indexOf("..", dd + 1))) {
        const p = parts[dd - 1];
        if (p && p !== "." && p !== ".." && p !== "**") {
          didSomething = true;
          parts.splice(dd - 1, 2);
          dd -= 2;
        }
      }
    } while (didSomething);
    return parts.length === 0 ? [""] : parts;
  }
  // First phase: single-pattern processing
  // <pre> is 1 or more portions
  // <rest> is 1 or more portions
  // <p> is any portion other than ., .., '', or **
  // <e> is . or ''
  //
  // **/.. is *brutal* for filesystem walking performance, because
  // it effectively resets the recursive walk each time it occurs,
  // and ** cannot be reduced out by a .. pattern part like a regexp
  // or most strings (other than .., ., and '') can be.
  //
  // <pre>/**/../<p>/<p>/<rest> -> {<pre>/../<p>/<p>/<rest>,<pre>/**/<p>/<p>/<rest>}
  // <pre>/<e>/<rest> -> <pre>/<rest>
  // <pre>/<p>/../<rest> -> <pre>/<rest>
  // **/**/<rest> -> **/<rest>
  //
  // **/*/<rest> -> */**/<rest> <== not valid because ** doesn't follow
  // this WOULD be allowed if ** did follow symlinks, or * didn't
  firstPhasePreProcess(globParts) {
    let didSomething = false;
    do {
      didSomething = false;
      // <pre>/**/../<p>/<p>/<rest> -> {<pre>/../<p>/<p>/<rest>,<pre>/**/<p>/<p>/<rest>}
      for (let parts of globParts) {
        let gs = -1;
        while (-1 !== (gs = parts.indexOf("**", gs + 1))) {
          let gss = gs;
          while (parts[gss + 1] === "**")
            // <pre>/**/**/<rest> -> <pre>/**/<rest>
            gss++;
          // eg, if gs is 2 and gss is 4, that means we have 3 **
          // parts, and can remove 2 of them.
          if (gss > gs) parts.splice(gs + 1, gss - gs);
          let next = parts[gs + 1];
          const p = parts[gs + 2];
          const p2 = parts[gs + 3];
          if (next !== "..") continue;
          if (!p || p === "." || p === ".." || !p2 || p2 === "." || p2 === "..")
            continue;
          didSomething = true;
          // edit parts in place, and push the new one
          parts.splice(gs, 1);
          const other = parts.slice(0);
          other[gs] = "**";
          globParts.push(other);
          gs--;
        }
        // <pre>/<e>/<rest> -> <pre>/<rest>
        if (!this.preserveMultipleSlashes) {
          for (let i = 1; i < parts.length - 1; i++) {
            const p = parts[i];
            // don't squeeze out UNC patterns
            if (i === 1 && p === "" && parts[0] === "") continue;
            if (p === "." || p === "") {
              didSomething = true;
              parts.splice(i, 1);
              i--;
            }
          }
          if (
            parts[0] === "." &&
            parts.length === 2 &&
            (parts[1] === "." || parts[1] === "")
          ) {
            didSomething = true;
            parts.pop();
          }
        }
        // <pre>/<p>/../<rest> -> <pre>/<rest>
        let dd = 0;
        while (-1 !== (dd = parts.indexOf("..", dd + 1))) {
          const p = parts[dd - 1];
          if (p && p !== "." && p !== ".." && p !== "**") {
            didSomething = true;
            const needDot = dd === 1 && parts[dd + 1] === "**";
            const splin = needDot ? ["."] : [];
            parts.splice(dd - 1, 2, ...splin);
            if (parts.length === 0) parts.push("");
            dd -= 2;
          }
        }
      }
    } while (didSomething);
    return globParts;
  }
  // second phase: multi-pattern dedupes
  // {<pre>/*/<rest>,<pre>/<p>/<rest>} -> <pre>/*/<rest>
  // {<pre>/<rest>,<pre>/<rest>} -> <pre>/<rest>
  // {<pre>/**/<rest>,<pre>/<rest>} -> <pre>/**/<rest>
  //
  // {<pre>/**/<rest>,<pre>/**/<p>/<rest>} -> <pre>/**/<rest>
  // ^-- not valid because ** doens't follow symlinks
  secondPhasePreProcess(globParts) {
    for (let i = 0; i < globParts.length - 1; i++)
      for (let j = i + 1; j < globParts.length; j++) {
        const matched = this.partsMatch(
          globParts[i],
          globParts[j],
          !this.preserveMultipleSlashes
        );
        if (!matched) continue;
        globParts[i] = matched;
        globParts[j] = [];
      }
    return globParts.filter((gs) => gs.length);
  }
  partsMatch(a, b, emptyGSMatch = false) {
    let ai = 0;
    let bi = 0;
    let result = [];
    let which = "";
    while (ai < a.length && bi < b.length) {
      if (a[ai] === b[bi]) {
        result.push(which === "b" ? b[bi] : a[ai]);
        ai++;
        bi++;
      } else if (emptyGSMatch && a[ai] === "**" && b[bi] === a[ai + 1]) {
        result.push(a[ai]);
        ai++;
      } else if (emptyGSMatch && b[bi] === "**" && a[ai] === b[bi + 1]) {
        result.push(b[bi]);
        bi++;
      } else if (
        a[ai] === "*" &&
        b[bi] &&
        (this.options.dot || !b[bi].startsWith(".")) &&
        b[bi] !== "**"
      ) {
        if (which === "b") return false;
        which = "a";
        result.push(a[ai]);
        ai++;
        bi++;
      } else if (
        b[bi] === "*" &&
        a[ai] &&
        (this.options.dot || !a[ai].startsWith(".")) &&
        a[ai] !== "**"
      ) {
        if (which === "a") return false;
        which = "b";
        result.push(b[bi]);
        ai++;
        bi++;
      } else return false;
    }
    // if we fall out of the loop, it means they two are identical
    // as long as their lengths match
    return a.length === b.length && result;
  }
  parseNegate() {
    if (this.nonegate) return;
    const pattern = this.pattern;
    let negate = false;
    let negateOffset = 0;
    for (let i = 0; i < pattern.length && pattern.charAt(i) === "!"; i++) {
      negate = !negate;
      negateOffset++;
    }
    if (negateOffset) this.pattern = pattern.slice(negateOffset);
    this.negate = negate;
  }
  // set partial to true to test if, for example,
  // "/a/b" matches the start of "/*/b/*/d"
  // Partial means, if you run out of file before you run
  // out of pattern, then that's fine, as long as all
  // the parts match.
  matchOne(file, pattern, partial = false) {
    const options = this.options;
    // a UNC pattern like //?/c:/* can match a path like c:/x
    // and vice versa
    if (this.isWindows) {
      const fileUNC =
        file[0] === "" &&
        file[1] === "" &&
        file[2] === "?" &&
        typeof file[3] === "string" &&
        /^[a-z]:$/i.test(file[3]);
      const patternUNC =
        pattern[0] === "" &&
        pattern[1] === "" &&
        pattern[2] === "?" &&
        typeof pattern[3] === "string" &&
        /^[a-z]:$/i.test(pattern[3]);
      if (fileUNC && patternUNC) {
        const fd = file[3];
        const pd = pattern[3];
        if (fd.toLowerCase() === pd.toLowerCase()) file[3] = pd;
      } else if (patternUNC && typeof file[0] === "string") {
        const pd = pattern[3];
        const fd = file[0];
        if (pd.toLowerCase() === fd.toLowerCase()) {
          pattern[3] = fd;
          pattern = pattern.slice(3);
        }
      } else if (fileUNC && typeof pattern[0] === "string") {
        const fd = file[3];
        if (fd.toLowerCase() === pattern[0].toLowerCase()) {
          pattern[0] = fd;
          file = file.slice(3);
        }
      }
    }
    // resolve and reduce . and .. portions in the file as well.
    // dont' need to do the second phase, because it's only one string[]
    const { optimizationLevel: optimizationLevel = 1 } = this.options;
    if (optimizationLevel >= 2) file = this.levelTwoFileOptimize(file);
    this.debug("matchOne", this, {
      file: file,
      pattern: pattern,
    });
    this.debug("matchOne", file.length, pattern.length);
    for (
      var fi = 0, pi = 0, fl = file.length, pl = pattern.length;
      fi < fl && pi < pl;
      fi++, pi++
    ) {
      this.debug("matchOne loop");
      var p = pattern[pi];
      var f = file[fi];
      this.debug(pattern, p, f);
      // should be impossible.
      // some invalid regexp stuff in the set.
      /* c8 ignore start */ if (p === false) return false;
      /* c8 ignore stop */ if (
        p === $0d8ee287c81875a0$export$6c01ffe652e570ac
      ) {
        this.debug("GLOBSTAR", [pattern, p, f]);
        // "**"
        // a/**/b/**/c would match the following:
        // a/b/x/y/z/c
        // a/x/y/z/b/c
        // a/b/x/b/x/c
        // a/b/c
        // To do this, take the rest of the pattern after
        // the **, and see if it would match the file remainder.
        // If so, return success.
        // If not, the ** "swallows" a segment, and try again.
        // This is recursively awful.
        //
        // a/**/b/**/c matching a/b/x/y/z/c
        // - a matches a
        // - doublestar
        //   - matchOne(b/x/y/z/c, b/**/c)
        //     - b matches b
        //     - doublestar
        //       - matchOne(x/y/z/c, c) -> no
        //       - matchOne(y/z/c, c) -> no
        //       - matchOne(z/c, c) -> no
        //       - matchOne(c, c) yes, hit
        var fr = fi;
        var pr = pi + 1;
        if (pr === pl) {
          this.debug("** at the end");
          // a ** at the end will just swallow the rest.
          // We have found a match.
          // however, it will not swallow /.x, unless
          // options.dot is set.
          // . and .. are *never* matched by **, for explosively
          // exponential reasons.
          for (; fi < fl; fi++) {
            if (
              file[fi] === "." ||
              file[fi] === ".." ||
              (!options.dot && file[fi].charAt(0) === ".")
            )
              return false;
          }
          return true;
        }
        // ok, let's see if we can swallow whatever we can.
        while (fr < fl) {
          var swallowee = file[fr];
          this.debug("\nglobstar while", file, fr, pattern, pr, swallowee);
          // XXX remove this slice.  Just pass the start index.
          if (this.matchOne(file.slice(fr), pattern.slice(pr), partial)) {
            this.debug("globstar found match!", fr, fl, swallowee);
            // found a match.
            return true;
          } else {
            // can't swallow "." or ".." ever.
            // can only swallow ".foo" when explicitly asked.
            if (
              swallowee === "." ||
              swallowee === ".." ||
              (!options.dot && swallowee.charAt(0) === ".")
            ) {
              this.debug("dot detected!", file, fr, pattern, pr);
              break;
            }
            // ** swallows a segment, and continue.
            this.debug("globstar swallow a segment, and continue");
            fr++;
          }
        }
        // no match was found.
        // However, in partial mode, we can't say this is necessarily over.
        /* c8 ignore start */ if (partial) {
          // ran out of file
          this.debug("\n>>> no match, partial?", file, fr, pattern, pr);
          if (fr === fl) return true;
        }
        /* c8 ignore stop */ return false;
      }
      // something other than **
      // non-magic patterns just have to match exactly
      // patterns with magic have been turned into regexps.
      let hit;
      if (typeof p === "string") {
        hit = f === p;
        this.debug("string match", p, f, hit);
      } else {
        hit = p.test(f);
        this.debug("pattern match", p, f, hit);
      }
      if (!hit) return false;
    }
    // Note: ending in / means that we'll get a final ""
    // at the end of the pattern.  This can only match a
    // corresponding "" at the end of the file.
    // If the file ends in /, then it can only match a
    // a pattern that ends in /, unless the pattern just
    // doesn't have any more for it. But, a/b/ should *not*
    // match "a/b/*", even though "" matches against the
    // [^/]*? pattern, except in partial mode, where it might
    // simply not be reached yet.
    // However, a/b/ should still satisfy a/*
    // now either we fell off the end of the pattern, or we're done.
    if (fi === fl && pi === pl)
      // ran out of pattern and filename at the same time.
      // an exact hit!
      return true;
    else if (fi === fl)
      // ran out of file, but still had pattern left.
      // this is ok if we're doing the match as part of
      // a glob fs traversal.
      return partial;
    else if (pi === pl)
      // ran out of pattern, still have file left.
      // this is only acceptable if we're on the very last
      // empty segment of a file with a trailing slash.
      // a/* should match a/b/
      return fi === fl - 1 && file[fi] === "";
    // should be unreachable.
    else throw new Error("wtf?");
    /* c8 ignore stop */
  }
  braceExpand() {
    return $0d8ee287c81875a0$export$3dcea0790d30fa81(
      this.pattern,
      this.options
    );
  }
  parse(pattern) {
    (0, $afaed03bf32d35b0$export$fd15c38a89c33022)(pattern);
    const options = this.options;
    // shortcuts
    if (pattern === "**") return $0d8ee287c81875a0$export$6c01ffe652e570ac;
    if (pattern === "") return "";
    // far and away, the most common glob pattern parts are
    // *, *.*, and *.<ext>  Add a fast check method for those.
    let m;
    let fastTest = null;
    if ((m = pattern.match($0d8ee287c81875a0$var$starRE)))
      fastTest = options.dot
        ? $0d8ee287c81875a0$var$starTestDot
        : $0d8ee287c81875a0$var$starTest;
    else if ((m = pattern.match($0d8ee287c81875a0$var$starDotExtRE)))
      fastTest = (
        options.nocase
          ? options.dot
            ? $0d8ee287c81875a0$var$starDotExtTestNocaseDot
            : $0d8ee287c81875a0$var$starDotExtTestNocase
          : options.dot
          ? $0d8ee287c81875a0$var$starDotExtTestDot
          : $0d8ee287c81875a0$var$starDotExtTest
      )(m[1]);
    else if ((m = pattern.match($0d8ee287c81875a0$var$qmarksRE)))
      fastTest = (
        options.nocase
          ? options.dot
            ? $0d8ee287c81875a0$var$qmarksTestNocaseDot
            : $0d8ee287c81875a0$var$qmarksTestNocase
          : options.dot
          ? $0d8ee287c81875a0$var$qmarksTestDot
          : $0d8ee287c81875a0$var$qmarksTest
      )(m);
    else if ((m = pattern.match($0d8ee287c81875a0$var$starDotStarRE)))
      fastTest = options.dot
        ? $0d8ee287c81875a0$var$starDotStarTestDot
        : $0d8ee287c81875a0$var$starDotStarTest;
    else if ((m = pattern.match($0d8ee287c81875a0$var$dotStarRE)))
      fastTest = $0d8ee287c81875a0$var$dotStarTest;
    const re = (0, $97faf752f93e772e$export$f65a2bad84928952)
      .fromGlob(pattern, this.options)
      .toMMPattern();
    return fastTest
      ? Object.assign(re, {
          test: fastTest,
        })
      : re;
  }
  makeRe() {
    if (this.regexp || this.regexp === false) return this.regexp;
    // at this point, this.set is a 2d array of partial
    // pattern strings, or "**".
    //
    // It's better to use .match().  This function shouldn't
    // be used, really, but it's pretty convenient sometimes,
    // when you just want to work with a regex.
    const set = this.set;
    if (!set.length) {
      this.regexp = false;
      return this.regexp;
    }
    const options = this.options;
    const twoStar = options.noglobstar
      ? $0d8ee287c81875a0$var$star
      : options.dot
      ? $0d8ee287c81875a0$var$twoStarDot
      : $0d8ee287c81875a0$var$twoStarNoDot;
    const flags = new Set(options.nocase ? ["i"] : []);
    // regexpify non-globstar patterns
    // if ** is only item, then we just do one twoStar
    // if ** is first, and there are more, prepend (\/|twoStar\/)? to next
    // if ** is last, append (\/twoStar|) to previous
    // if ** is in the middle, append (\/|\/twoStar\/) to previous
    // then filter out GLOBSTAR symbols
    let re = set
      .map((pattern) => {
        const pp = pattern.map((p) => {
          if (p instanceof RegExp)
            for (const f of p.flags.split("")) flags.add(f);
          return typeof p === "string"
            ? $0d8ee287c81875a0$var$regExpEscape(p)
            : p === $0d8ee287c81875a0$export$6c01ffe652e570ac
            ? $0d8ee287c81875a0$export$6c01ffe652e570ac
            : p._src;
        });
        pp.forEach((p, i) => {
          const next = pp[i + 1];
          const prev = pp[i - 1];
          if (
            p !== $0d8ee287c81875a0$export$6c01ffe652e570ac ||
            prev === $0d8ee287c81875a0$export$6c01ffe652e570ac
          )
            return;
          if (prev === undefined) {
            if (
              next !== undefined &&
              next !== $0d8ee287c81875a0$export$6c01ffe652e570ac
            )
              pp[i + 1] = "(?:\\/|" + twoStar + "\\/)?" + next;
            else pp[i] = twoStar;
          } else if (next === undefined)
            pp[i - 1] = prev + "(?:\\/|" + twoStar + ")?";
          else if (next !== $0d8ee287c81875a0$export$6c01ffe652e570ac) {
            pp[i - 1] = prev + "(?:\\/|\\/" + twoStar + "\\/)" + next;
            pp[i + 1] = $0d8ee287c81875a0$export$6c01ffe652e570ac;
          }
        });
        return pp
          .filter((p) => p !== $0d8ee287c81875a0$export$6c01ffe652e570ac)
          .join("/");
      })
      .join("|");
    // need to wrap in parens if we had more than one thing with |,
    // otherwise only the first will be anchored to ^ and the last to $
    const [open, close] = set.length > 1 ? ["(?:", ")"] : ["", ""];
    // must match entire pattern
    // ending in a * or ** will make it less strict.
    re = "^" + open + re + close + "$";
    // can match anything, as long as it's not this.
    if (this.negate) re = "^(?!" + re + ").+$";
    try {
      this.regexp = new RegExp(re, [...flags].join(""));
      /* c8 ignore start */
    } catch (ex) {
      // should be impossible
      this.regexp = false;
    }
    /* c8 ignore stop */ return this.regexp;
  }
  slashSplit(p) {
    // if p starts with // on windows, we preserve that
    // so that UNC paths aren't broken.  Otherwise, any number of
    // / characters are coalesced into one, unless
    // preserveMultipleSlashes is set to true.
    if (this.preserveMultipleSlashes) return p.split("/");
    else if (this.isWindows && /^\/\/[^\/]+/.test(p))
      // add an extra '' for the one we lose
      return ["", ...p.split(/\/+/)];
    else return p.split(/\/+/);
  }
  match(f, partial = this.partial) {
    this.debug("match", f, this.pattern);
    // short-circuit in the case of busted things.
    // comments, etc.
    if (this.comment) return false;
    if (this.empty) return f === "";
    if (f === "/" && partial) return true;
    const options = this.options;
    // windows: need to use /, not \
    if (this.isWindows) f = f.split("\\").join("/");
    // treat the test path as a set of pathparts.
    const ff = this.slashSplit(f);
    this.debug(this.pattern, "split", ff);
    // just ONE of the pattern sets in this.set needs to match
    // in order for it to be valid.  If negating, then just one
    // match means that we have failed.
    // Either way, return on the first hit.
    const set = this.set;
    this.debug(this.pattern, "set", set);
    // Find the basename of the path by looking for the last non-empty segment
    let filename = ff[ff.length - 1];
    if (!filename)
      for (let i = ff.length - 2; !filename && i >= 0; i--) filename = ff[i];
    for (let i = 0; i < set.length; i++) {
      const pattern = set[i];
      let file = ff;
      if (options.matchBase && pattern.length === 1) file = [filename];
      const hit = this.matchOne(file, pattern, partial);
      if (hit) {
        if (options.flipNegate) return true;
        return !this.negate;
      }
    }
    // didn't get any hits.  this is success if it's a negative
    // pattern, failure otherwise.
    if (options.flipNegate) return false;
    return this.negate;
  }
  static defaults(def) {
    return $0d8ee287c81875a0$export$262af1bf5171b3a1.defaults(def).Minimatch;
  }
}
/* c8 ignore stop */ $0d8ee287c81875a0$export$262af1bf5171b3a1.AST =
  (0, $97faf752f93e772e$export$f65a2bad84928952);
$0d8ee287c81875a0$export$262af1bf5171b3a1.Minimatch =
  $0d8ee287c81875a0$export$cdceb28afdae3ea9;
$0d8ee287c81875a0$export$262af1bf5171b3a1.escape =
  (0, $31a1de2fefb04f89$export$4e7f196112fea3c5);
$0d8ee287c81875a0$export$262af1bf5171b3a1.unescape =
  (0, $9a5d707f365da16b$export$e8bacd2802a88316);

/**
 * @module LRUCache
 */ const $9f84c49e4e1e7706$var$perf =
  typeof performance === "object" &&
  performance &&
  typeof performance.now === "function"
    ? performance
    : Date;
const $9f84c49e4e1e7706$var$warned = new Set();
/* c8 ignore start */ const $9f84c49e4e1e7706$var$PROCESS =
  typeof process === "object" && !!process ? process : {};
/* c8 ignore start */ const $9f84c49e4e1e7706$var$emitWarning = (
  msg,
  type,
  code,
  fn
) => {
  typeof $9f84c49e4e1e7706$var$PROCESS.emitWarning === "function"
    ? $9f84c49e4e1e7706$var$PROCESS.emitWarning(msg, type, code, fn)
    : console.error(`[${code}] ${type}: ${msg}`);
};
let $9f84c49e4e1e7706$var$AC = globalThis.AbortController;
let $9f84c49e4e1e7706$var$AS = globalThis.AbortSignal;
/* c8 ignore start */ if (typeof $9f84c49e4e1e7706$var$AC === "undefined") {
  //@ts-ignore
  $9f84c49e4e1e7706$var$AS = class AbortSignal {
    onabort;
    _onabort = [];
    reason;
    aborted = false;
    addEventListener(_, fn) {
      this._onabort.push(fn);
    }
  };
  //@ts-ignore
  $9f84c49e4e1e7706$var$AC = class AbortController {
    constructor() {
      warnACPolyfill();
    }
    signal = new $9f84c49e4e1e7706$var$AS();
    abort(reason) {
      if (this.signal.aborted) return;
      //@ts-ignore
      this.signal.reason = reason;
      //@ts-ignore
      this.signal.aborted = true;
      //@ts-ignore
      for (const fn of this.signal._onabort) fn(reason);
      this.signal.onabort?.(reason);
    }
  };
  let printACPolyfillWarning =
    $9f84c49e4e1e7706$var$PROCESS.env?.LRU_CACHE_IGNORE_AC_WARNING !== "1";
  const warnACPolyfill = () => {
    if (!printACPolyfillWarning) return;
    printACPolyfillWarning = false;
    $9f84c49e4e1e7706$var$emitWarning(
      "AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.",
      "NO_ABORT_CONTROLLER",
      "ENOTSUP",
      warnACPolyfill
    );
  };
}
/* c8 ignore stop */ const $9f84c49e4e1e7706$var$shouldWarn = (code) =>
  !$9f84c49e4e1e7706$var$warned.has(code);
const $9f84c49e4e1e7706$var$TYPE = Symbol("type");
const $9f84c49e4e1e7706$var$isPosInt = (n) =>
  n && n === Math.floor(n) && n > 0 && isFinite(n);
/* c8 ignore start */ // This is a little bit ridiculous, tbh.
// The maximum array length is 2^32-1 or thereabouts on most JS impls.
// And well before that point, you're caching the entire world, I mean,
// that's ~32GB of just integers for the next/prev links, plus whatever
// else to hold that many keys and values.  Just filling the memory with
// zeroes at init time is brutal when you get that big.
// But why not be complete?
// Maybe in the future, these limits will have expanded.
const $9f84c49e4e1e7706$var$getUintArray = (max) =>
  !$9f84c49e4e1e7706$var$isPosInt(max)
    ? null
    : max <= Math.pow(2, 8)
    ? Uint8Array
    : max <= Math.pow(2, 16)
    ? Uint16Array
    : max <= Math.pow(2, 32)
    ? Uint32Array
    : max <= Number.MAX_SAFE_INTEGER
    ? $9f84c49e4e1e7706$var$ZeroArray
    : null;
/* c8 ignore stop */ class $9f84c49e4e1e7706$var$ZeroArray extends Array {
  constructor(size) {
    super(size);
    this.fill(0);
  }
}
class $9f84c49e4e1e7706$var$Stack {
  heap;
  length;
  // private constructor
  static #constructing = false;
  static create(max) {
    const HeapCls = $9f84c49e4e1e7706$var$getUintArray(max);
    if (!HeapCls) return [];
    $9f84c49e4e1e7706$var$Stack.#constructing = true;
    const s = new $9f84c49e4e1e7706$var$Stack(max, HeapCls);
    $9f84c49e4e1e7706$var$Stack.#constructing = false;
    return s;
  }
  constructor(max, HeapCls) {
    /* c8 ignore start */ if (!$9f84c49e4e1e7706$var$Stack.#constructing)
      throw new TypeError("instantiate Stack using Stack.create(n)");
    /* c8 ignore stop */ this.heap = new HeapCls(max);
    this.length = 0;
  }
  push(n) {
    this.heap[this.length++] = n;
  }
  pop() {
    return this.heap[--this.length];
  }
}
class $9f84c49e4e1e7706$export$182500e6725aad9a {
  // properties coming in from the options of these, only max and maxSize
  // really *need* to be protected. The rest can be modified, as they just
  // set defaults for various methods.
  #max;
  #maxSize;
  #dispose;
  #disposeAfter;
  #fetchMethod;
  /**
   * {@link LRUCache.OptionsBase.ttl}
   */ ttl;
  /**
   * {@link LRUCache.OptionsBase.ttlResolution}
   */ ttlResolution;
  /**
   * {@link LRUCache.OptionsBase.ttlAutopurge}
   */ ttlAutopurge;
  /**
   * {@link LRUCache.OptionsBase.updateAgeOnGet}
   */ updateAgeOnGet;
  /**
   * {@link LRUCache.OptionsBase.updateAgeOnHas}
   */ updateAgeOnHas;
  /**
   * {@link LRUCache.OptionsBase.allowStale}
   */ allowStale;
  /**
   * {@link LRUCache.OptionsBase.noDisposeOnSet}
   */ noDisposeOnSet;
  /**
   * {@link LRUCache.OptionsBase.noUpdateTTL}
   */ noUpdateTTL;
  /**
   * {@link LRUCache.OptionsBase.maxEntrySize}
   */ maxEntrySize;
  /**
   * {@link LRUCache.OptionsBase.sizeCalculation}
   */ sizeCalculation;
  /**
   * {@link LRUCache.OptionsBase.noDeleteOnFetchRejection}
   */ noDeleteOnFetchRejection;
  /**
   * {@link LRUCache.OptionsBase.noDeleteOnStaleGet}
   */ noDeleteOnStaleGet;
  /**
   * {@link LRUCache.OptionsBase.allowStaleOnFetchAbort}
   */ allowStaleOnFetchAbort;
  /**
   * {@link LRUCache.OptionsBase.allowStaleOnFetchRejection}
   */ allowStaleOnFetchRejection;
  /**
   * {@link LRUCache.OptionsBase.ignoreFetchAbort}
   */ ignoreFetchAbort;
  // computed properties
  #size;
  #calculatedSize;
  #keyMap;
  #keyList;
  #valList;
  #next;
  #prev;
  #head;
  #tail;
  #free;
  #disposed;
  #sizes;
  #starts;
  #ttls;
  #hasDispose;
  #hasFetchMethod;
  #hasDisposeAfter;
  /**
   * Do not call this method unless you need to inspect the
   * inner workings of the cache.  If anything returned by this
   * object is modified in any way, strange breakage may occur.
   *
   * These fields are private for a reason!
   *
   * @internal
   */ static unsafeExposeInternals(c) {
    return {
      // properties
      starts: c.#starts,
      ttls: c.#ttls,
      sizes: c.#sizes,
      keyMap: c.#keyMap,
      keyList: c.#keyList,
      valList: c.#valList,
      next: c.#next,
      prev: c.#prev,
      get head() {
        return c.#head;
      },
      get tail() {
        return c.#tail;
      },
      free: c.#free,
      // methods
      isBackgroundFetch: (p) => c.#isBackgroundFetch(p),
      backgroundFetch: (k, index, options, context) =>
        c.#backgroundFetch(k, index, options, context),
      moveToTail: (index) => c.#moveToTail(index),
      indexes: (options) => c.#indexes(options),
      rindexes: (options) => c.#rindexes(options),
      isStale: (index) => c.#isStale(index),
    };
  }
  // Protected read-only members
  /**
   * {@link LRUCache.OptionsBase.max} (read-only)
   */ get max() {
    return this.#max;
  }
  /**
   * {@link LRUCache.OptionsBase.maxSize} (read-only)
   */ get maxSize() {
    return this.#maxSize;
  }
  /**
   * The total computed size of items in the cache (read-only)
   */ get calculatedSize() {
    return this.#calculatedSize;
  }
  /**
   * The number of items stored in the cache (read-only)
   */ get size() {
    return this.#size;
  }
  /**
   * {@link LRUCache.OptionsBase.fetchMethod} (read-only)
   */ get fetchMethod() {
    return this.#fetchMethod;
  }
  /**
   * {@link LRUCache.OptionsBase.dispose} (read-only)
   */ get dispose() {
    return this.#dispose;
  }
  /**
   * {@link LRUCache.OptionsBase.disposeAfter} (read-only)
   */ get disposeAfter() {
    return this.#disposeAfter;
  }
  constructor(options) {
    const {
      max: max = 0,
      ttl: ttl,
      ttlResolution: ttlResolution = 1,
      ttlAutopurge: ttlAutopurge,
      updateAgeOnGet: updateAgeOnGet,
      updateAgeOnHas: updateAgeOnHas,
      allowStale: allowStale,
      dispose: dispose,
      disposeAfter: disposeAfter,
      noDisposeOnSet: noDisposeOnSet,
      noUpdateTTL: noUpdateTTL,
      maxSize: maxSize = 0,
      maxEntrySize: maxEntrySize = 0,
      sizeCalculation: sizeCalculation,
      fetchMethod: fetchMethod,
      noDeleteOnFetchRejection: noDeleteOnFetchRejection,
      noDeleteOnStaleGet: noDeleteOnStaleGet,
      allowStaleOnFetchRejection: allowStaleOnFetchRejection,
      allowStaleOnFetchAbort: allowStaleOnFetchAbort,
      ignoreFetchAbort: ignoreFetchAbort,
    } = options;
    if (max !== 0 && !$9f84c49e4e1e7706$var$isPosInt(max))
      throw new TypeError("max option must be a nonnegative integer");
    const UintArray = max ? $9f84c49e4e1e7706$var$getUintArray(max) : Array;
    if (!UintArray) throw new Error("invalid max value: " + max);
    this.#max = max;
    this.#maxSize = maxSize;
    this.maxEntrySize = maxEntrySize || this.#maxSize;
    this.sizeCalculation = sizeCalculation;
    if (this.sizeCalculation) {
      if (!this.#maxSize && !this.maxEntrySize)
        throw new TypeError(
          "cannot set sizeCalculation without setting maxSize or maxEntrySize"
        );
      if (typeof this.sizeCalculation !== "function")
        throw new TypeError("sizeCalculation set to non-function");
    }
    if (fetchMethod !== undefined && typeof fetchMethod !== "function")
      throw new TypeError("fetchMethod must be a function if specified");
    this.#fetchMethod = fetchMethod;
    this.#hasFetchMethod = !!fetchMethod;
    this.#keyMap = new Map();
    this.#keyList = new Array(max).fill(undefined);
    this.#valList = new Array(max).fill(undefined);
    this.#next = new UintArray(max);
    this.#prev = new UintArray(max);
    this.#head = 0;
    this.#tail = 0;
    this.#free = $9f84c49e4e1e7706$var$Stack.create(max);
    this.#size = 0;
    this.#calculatedSize = 0;
    if (typeof dispose === "function") this.#dispose = dispose;
    if (typeof disposeAfter === "function") {
      this.#disposeAfter = disposeAfter;
      this.#disposed = [];
    } else {
      this.#disposeAfter = undefined;
      this.#disposed = undefined;
    }
    this.#hasDispose = !!this.#dispose;
    this.#hasDisposeAfter = !!this.#disposeAfter;
    this.noDisposeOnSet = !!noDisposeOnSet;
    this.noUpdateTTL = !!noUpdateTTL;
    this.noDeleteOnFetchRejection = !!noDeleteOnFetchRejection;
    this.allowStaleOnFetchRejection = !!allowStaleOnFetchRejection;
    this.allowStaleOnFetchAbort = !!allowStaleOnFetchAbort;
    this.ignoreFetchAbort = !!ignoreFetchAbort;
    // NB: maxEntrySize is set to maxSize if it's set
    if (this.maxEntrySize !== 0) {
      if (this.#maxSize !== 0) {
        if (!$9f84c49e4e1e7706$var$isPosInt(this.#maxSize))
          throw new TypeError(
            "maxSize must be a positive integer if specified"
          );
      }
      if (!$9f84c49e4e1e7706$var$isPosInt(this.maxEntrySize))
        throw new TypeError(
          "maxEntrySize must be a positive integer if specified"
        );
      this.#initializeSizeTracking();
    }
    this.allowStale = !!allowStale;
    this.noDeleteOnStaleGet = !!noDeleteOnStaleGet;
    this.updateAgeOnGet = !!updateAgeOnGet;
    this.updateAgeOnHas = !!updateAgeOnHas;
    this.ttlResolution =
      $9f84c49e4e1e7706$var$isPosInt(ttlResolution) || ttlResolution === 0
        ? ttlResolution
        : 1;
    this.ttlAutopurge = !!ttlAutopurge;
    this.ttl = ttl || 0;
    if (this.ttl) {
      if (!$9f84c49e4e1e7706$var$isPosInt(this.ttl))
        throw new TypeError("ttl must be a positive integer if specified");
      this.#initializeTTLTracking();
    }
    // do not allow completely unbounded caches
    if (this.#max === 0 && this.ttl === 0 && this.#maxSize === 0)
      throw new TypeError("At least one of max, maxSize, or ttl is required");
    if (!this.ttlAutopurge && !this.#max && !this.#maxSize) {
      const code = "LRU_CACHE_UNBOUNDED";
      if ($9f84c49e4e1e7706$var$shouldWarn(code)) {
        $9f84c49e4e1e7706$var$warned.add(code);
        const msg =
          "TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.";
        $9f84c49e4e1e7706$var$emitWarning(
          msg,
          "UnboundedCacheWarning",
          code,
          $9f84c49e4e1e7706$export$182500e6725aad9a
        );
      }
    }
  }
  /**
   * Return the remaining TTL time for a given entry key
   */ getRemainingTTL(key) {
    return this.#keyMap.has(key) ? Infinity : 0;
  }
  #initializeTTLTracking() {
    const ttls = new $9f84c49e4e1e7706$var$ZeroArray(this.#max);
    const starts = new $9f84c49e4e1e7706$var$ZeroArray(this.#max);
    this.#ttls = ttls;
    this.#starts = starts;
    this.#setItemTTL = (
      index,
      ttl,
      start = $9f84c49e4e1e7706$var$perf.now()
    ) => {
      starts[index] = ttl !== 0 ? start : 0;
      ttls[index] = ttl;
      if (ttl !== 0 && this.ttlAutopurge) {
        const t = setTimeout(() => {
          if (this.#isStale(index)) this.delete(this.#keyList[index]);
        }, ttl + 1);
        // unref() not supported on all platforms
        /* c8 ignore start */ if (t.unref) t.unref();
        /* c8 ignore stop */
      }
    };
    this.#updateItemAge = (index) => {
      starts[index] = ttls[index] !== 0 ? $9f84c49e4e1e7706$var$perf.now() : 0;
    };
    this.#statusTTL = (status, index) => {
      if (ttls[index]) {
        const ttl = ttls[index];
        const start = starts[index];
        status.ttl = ttl;
        status.start = start;
        status.now = cachedNow || getNow();
        status.remainingTTL = status.now + ttl - start;
      }
    };
    // debounce calls to perf.now() to 1s so we're not hitting
    // that costly call repeatedly.
    let cachedNow = 0;
    const getNow = () => {
      const n = $9f84c49e4e1e7706$var$perf.now();
      if (this.ttlResolution > 0) {
        cachedNow = n;
        const t = setTimeout(() => (cachedNow = 0), this.ttlResolution);
        // not available on all platforms
        /* c8 ignore start */ if (t.unref) t.unref();
        /* c8 ignore stop */
      }
      return n;
    };
    this.getRemainingTTL = (key) => {
      const index = this.#keyMap.get(key);
      if (index === undefined) return 0;
      return ttls[index] === 0 || starts[index] === 0
        ? Infinity
        : starts[index] + ttls[index] - (cachedNow || getNow());
    };
    this.#isStale = (index) => {
      return (
        ttls[index] !== 0 &&
        starts[index] !== 0 &&
        (cachedNow || getNow()) - starts[index] > ttls[index]
      );
    };
  }
  // conditionally set private methods related to TTL
  #updateItemAge = () => {};
  #statusTTL = () => {};
  #setItemTTL = () => {};
  /* c8 ignore stop */ #isStale = () => false;
  #initializeSizeTracking() {
    const sizes = new $9f84c49e4e1e7706$var$ZeroArray(this.#max);
    this.#calculatedSize = 0;
    this.#sizes = sizes;
    this.#removeItemSize = (index) => {
      this.#calculatedSize -= sizes[index];
      sizes[index] = 0;
    };
    this.#requireSize = (k, v, size, sizeCalculation) => {
      // provisionally accept background fetches.
      // actual value size will be checked when they return.
      if (this.#isBackgroundFetch(v)) return 0;
      if (!$9f84c49e4e1e7706$var$isPosInt(size)) {
        if (sizeCalculation) {
          if (typeof sizeCalculation !== "function")
            throw new TypeError("sizeCalculation must be a function");
          size = sizeCalculation(v, k);
          if (!$9f84c49e4e1e7706$var$isPosInt(size))
            throw new TypeError(
              "sizeCalculation return invalid (expect positive integer)"
            );
        } else
          throw new TypeError(
            "invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set."
          );
      }
      return size;
    };
    this.#addItemSize = (index, size, status) => {
      sizes[index] = size;
      if (this.#maxSize) {
        const maxSize = this.#maxSize - sizes[index];
        while (this.#calculatedSize > maxSize) this.#evict(true);
      }
      this.#calculatedSize += sizes[index];
      if (status) {
        status.entrySize = size;
        status.totalCalculatedSize = this.#calculatedSize;
      }
    };
  }
  #removeItemSize = (_i) => {};
  #addItemSize = (_i, _s, _st) => {};
  #requireSize = (_k, _v, size, sizeCalculation) => {
    if (size || sizeCalculation)
      throw new TypeError(
        "cannot set size without setting maxSize or maxEntrySize on cache"
      );
    return 0;
  };
  *#indexes({ allowStale: allowStale = this.allowStale } = {}) {
    if (this.#size)
      for (let i = this.#tail; ; ) {
        if (!this.#isValidIndex(i)) break;
        if (allowStale || !this.#isStale(i)) yield i;
        if (i === this.#head) break;
        else i = this.#prev[i];
      }
  }
  *#rindexes({ allowStale: allowStale1 = this.allowStale } = {}) {
    if (this.#size)
      for (let i = this.#head; ; ) {
        if (!this.#isValidIndex(i)) break;
        if (allowStale1 || !this.#isStale(i)) yield i;
        if (i === this.#tail) break;
        else i = this.#next[i];
      }
  }
  #isValidIndex(index) {
    return (
      index !== undefined && this.#keyMap.get(this.#keyList[index]) === index
    );
  }
  /**
   * Return a generator yielding `[key, value]` pairs,
   * in order from most recently used to least recently used.
   */ *entries() {
    for (const i of this.#indexes())
      if (
        this.#valList[i] !== undefined &&
        this.#keyList[i] !== undefined &&
        !this.#isBackgroundFetch(this.#valList[i])
      )
        yield [this.#keyList[i], this.#valList[i]];
  }
  /**
   * Inverse order version of {@link LRUCache.entries}
   *
   * Return a generator yielding `[key, value]` pairs,
   * in order from least recently used to most recently used.
   */ *rentries() {
    for (const i of this.#rindexes())
      if (
        this.#valList[i] !== undefined &&
        this.#keyList[i] !== undefined &&
        !this.#isBackgroundFetch(this.#valList[i])
      )
        yield [this.#keyList[i], this.#valList[i]];
  }
  /**
   * Return a generator yielding the keys in the cache,
   * in order from most recently used to least recently used.
   */ *keys() {
    for (const i of this.#indexes()) {
      const k = this.#keyList[i];
      if (k !== undefined && !this.#isBackgroundFetch(this.#valList[i]))
        yield k;
    }
  }
  /**
   * Inverse order version of {@link LRUCache.keys}
   *
   * Return a generator yielding the keys in the cache,
   * in order from least recently used to most recently used.
   */ *rkeys() {
    for (const i of this.#rindexes()) {
      const k = this.#keyList[i];
      if (k !== undefined && !this.#isBackgroundFetch(this.#valList[i]))
        yield k;
    }
  }
  /**
   * Return a generator yielding the values in the cache,
   * in order from most recently used to least recently used.
   */ *values() {
    for (const i of this.#indexes()) {
      const v = this.#valList[i];
      if (v !== undefined && !this.#isBackgroundFetch(this.#valList[i]))
        yield this.#valList[i];
    }
  }
  /**
   * Inverse order version of {@link LRUCache.values}
   *
   * Return a generator yielding the values in the cache,
   * in order from least recently used to most recently used.
   */ *rvalues() {
    for (const i of this.#rindexes()) {
      const v = this.#valList[i];
      if (v !== undefined && !this.#isBackgroundFetch(this.#valList[i]))
        yield this.#valList[i];
    }
  }
  /**
   * Iterating over the cache itself yields the same results as
   * {@link LRUCache.entries}
   */ [Symbol.iterator]() {
    return this.entries();
  }
  /**
   * Find a value for which the supplied fn method returns a truthy value,
   * similar to Array.find().  fn is called as fn(value, key, cache).
   */ find(fn, getOptions = {}) {
    for (const i of this.#indexes()) {
      const v = this.#valList[i];
      const value = this.#isBackgroundFetch(v) ? v.__staleWhileFetching : v;
      if (value === undefined) continue;
      if (fn(value, this.#keyList[i], this))
        return this.get(this.#keyList[i], getOptions);
    }
  }
  /**
   * Call the supplied function on each item in the cache, in order from
   * most recently used to least recently used.  fn is called as
   * fn(value, key, cache).  Does not update age or recenty of use.
   * Does not iterate over stale values.
   */ forEach(fn, thisp = this) {
    for (const i of this.#indexes()) {
      const v = this.#valList[i];
      const value = this.#isBackgroundFetch(v) ? v.__staleWhileFetching : v;
      if (value === undefined) continue;
      fn.call(thisp, value, this.#keyList[i], this);
    }
  }
  /**
   * The same as {@link LRUCache.forEach} but items are iterated over in
   * reverse order.  (ie, less recently used items are iterated over first.)
   */ rforEach(fn, thisp = this) {
    for (const i of this.#rindexes()) {
      const v = this.#valList[i];
      const value = this.#isBackgroundFetch(v) ? v.__staleWhileFetching : v;
      if (value === undefined) continue;
      fn.call(thisp, value, this.#keyList[i], this);
    }
  }
  /**
   * Delete any stale entries. Returns true if anything was removed,
   * false otherwise.
   */ purgeStale() {
    let deleted = false;
    for (const i of this.#rindexes({
      allowStale: true,
    }))
      if (this.#isStale(i)) {
        this.delete(this.#keyList[i]);
        deleted = true;
      }
    return deleted;
  }
  /**
   * Return an array of [key, {@link LRUCache.Entry}] tuples which can be
   * passed to cache.load()
   */ dump() {
    const arr = [];
    for (const i of this.#indexes({
      allowStale: true,
    })) {
      const key = this.#keyList[i];
      const v = this.#valList[i];
      const value = this.#isBackgroundFetch(v) ? v.__staleWhileFetching : v;
      if (value === undefined || key === undefined) continue;
      const entry = {
        value: value,
      };
      if (this.#ttls && this.#starts) {
        entry.ttl = this.#ttls[i];
        // always dump the start relative to a portable timestamp
        // it's ok for this to be a bit slow, it's a rare operation.
        const age = $9f84c49e4e1e7706$var$perf.now() - this.#starts[i];
        entry.start = Math.floor(Date.now() - age);
      }
      if (this.#sizes) entry.size = this.#sizes[i];
      arr.unshift([key, entry]);
    }
    return arr;
  }
  /**
   * Reset the cache and load in the items in entries in the order listed.
   * Note that the shape of the resulting cache may be different if the
   * same options are not used in both caches.
   */ load(arr) {
    this.clear();
    for (const [key, entry] of arr) {
      if (entry.start) {
        // entry.start is a portable timestamp, but we may be using
        // node's performance.now(), so calculate the offset, so that
        // we get the intended remaining TTL, no matter how long it's
        // been on ice.
        //
        // it's ok for this to be a bit slow, it's a rare operation.
        const age = Date.now() - entry.start;
        entry.start = $9f84c49e4e1e7706$var$perf.now() - age;
      }
      this.set(key, entry.value, entry);
    }
  }
  /**
   * Add a value to the cache.
   *
   * Note: if `undefined` is specified as a value, this is an alias for
   * {@link LRUCache#delete}
   */ set(k, v, setOptions = {}) {
    if (v === undefined) {
      this.delete(k);
      return this;
    }
    const {
      ttl: ttl = this.ttl,
      start: start,
      noDisposeOnSet: noDisposeOnSet = this.noDisposeOnSet,
      sizeCalculation: sizeCalculation = this.sizeCalculation,
      status: status,
    } = setOptions;
    let { noUpdateTTL: noUpdateTTL = this.noUpdateTTL } = setOptions;
    const size = this.#requireSize(k, v, setOptions.size || 0, sizeCalculation);
    // if the item doesn't fit, don't do anything
    // NB: maxEntrySize set to maxSize by default
    if (this.maxEntrySize && size > this.maxEntrySize) {
      if (status) {
        status.set = "miss";
        status.maxEntrySizeExceeded = true;
      }
      // have to delete, in case something is there already.
      this.delete(k);
      return this;
    }
    let index = this.#size === 0 ? undefined : this.#keyMap.get(k);
    if (index === undefined) {
      // addition
      index =
        this.#size === 0
          ? this.#tail
          : this.#free.length !== 0
          ? this.#free.pop()
          : this.#size === this.#max
          ? this.#evict(false)
          : this.#size;
      this.#keyList[index] = k;
      this.#valList[index] = v;
      this.#keyMap.set(k, index);
      this.#next[this.#tail] = index;
      this.#prev[index] = this.#tail;
      this.#tail = index;
      this.#size++;
      this.#addItemSize(index, size, status);
      if (status) status.set = "add";
      noUpdateTTL = false;
    } else {
      // update
      this.#moveToTail(index);
      const oldVal = this.#valList[index];
      if (v !== oldVal) {
        if (this.#hasFetchMethod && this.#isBackgroundFetch(oldVal))
          oldVal.__abortController.abort(new Error("replaced"));
        else if (!noDisposeOnSet) {
          if (this.#hasDispose) this.#dispose?.(oldVal, k, "set");
          if (this.#hasDisposeAfter) this.#disposed?.push([oldVal, k, "set"]);
        }
        this.#removeItemSize(index);
        this.#addItemSize(index, size, status);
        this.#valList[index] = v;
        if (status) {
          status.set = "replace";
          const oldValue =
            oldVal && this.#isBackgroundFetch(oldVal)
              ? oldVal.__staleWhileFetching
              : oldVal;
          if (oldValue !== undefined) status.oldValue = oldValue;
        }
      } else if (status) status.set = "update";
    }
    if (ttl !== 0 && !this.#ttls) this.#initializeTTLTracking();
    if (this.#ttls) {
      if (!noUpdateTTL) this.#setItemTTL(index, ttl, start);
      if (status) this.#statusTTL(status, index);
    }
    if (!noDisposeOnSet && this.#hasDisposeAfter && this.#disposed) {
      const dt = this.#disposed;
      let task;
      while ((task = dt?.shift())) this.#disposeAfter?.(...task);
    }
    return this;
  }
  /**
   * Evict the least recently used item, returning its value or
   * `undefined` if cache is empty.
   */ pop() {
    try {
      while (this.#size) {
        const val = this.#valList[this.#head];
        this.#evict(true);
        if (this.#isBackgroundFetch(val)) {
          if (val.__staleWhileFetching) return val.__staleWhileFetching;
        } else if (val !== undefined) return val;
      }
    } finally {
      if (this.#hasDisposeAfter && this.#disposed) {
        const dt = this.#disposed;
        let task;
        while ((task = dt?.shift())) this.#disposeAfter?.(...task);
      }
    }
  }
  #evict(free) {
    const head = this.#head;
    const k = this.#keyList[head];
    const v = this.#valList[head];
    if (this.#hasFetchMethod && this.#isBackgroundFetch(v))
      v.__abortController.abort(new Error("evicted"));
    else if (this.#hasDispose || this.#hasDisposeAfter) {
      if (this.#hasDispose) this.#dispose?.(v, k, "evict");
      if (this.#hasDisposeAfter) this.#disposed?.push([v, k, "evict"]);
    }
    this.#removeItemSize(head);
    // if we aren't about to use the index, then null these out
    if (free) {
      this.#keyList[head] = undefined;
      this.#valList[head] = undefined;
      this.#free.push(head);
    }
    if (this.#size === 1) {
      this.#head = this.#tail = 0;
      this.#free.length = 0;
    } else this.#head = this.#next[head];
    this.#keyMap.delete(k);
    this.#size--;
    return head;
  }
  /**
   * Check if a key is in the cache, without updating the recency of use.
   * Will return false if the item is stale, even though it is technically
   * in the cache.
   *
   * Will not update item age unless
   * {@link LRUCache.OptionsBase.updateAgeOnHas} is set.
   */ has(k, hasOptions = {}) {
    const {
      updateAgeOnHas: updateAgeOnHas = this.updateAgeOnHas,
      status: status,
    } = hasOptions;
    const index = this.#keyMap.get(k);
    if (index !== undefined) {
      const v = this.#valList[index];
      if (this.#isBackgroundFetch(v) && v.__staleWhileFetching === undefined)
        return false;
      if (!this.#isStale(index)) {
        if (updateAgeOnHas) this.#updateItemAge(index);
        if (status) {
          status.has = "hit";
          this.#statusTTL(status, index);
        }
        return true;
      } else if (status) {
        status.has = "stale";
        this.#statusTTL(status, index);
      }
    } else if (status) status.has = "miss";
    return false;
  }
  /**
   * Like {@link LRUCache#get} but doesn't update recency or delete stale
   * items.
   *
   * Returns `undefined` if the item is stale, unless
   * {@link LRUCache.OptionsBase.allowStale} is set.
   */ peek(k, peekOptions = {}) {
    const { allowStale: allowStale = this.allowStale } = peekOptions;
    const index = this.#keyMap.get(k);
    if (index !== undefined && (allowStale || !this.#isStale(index))) {
      const v = this.#valList[index];
      // either stale and allowed, or forcing a refresh of non-stale value
      return this.#isBackgroundFetch(v) ? v.__staleWhileFetching : v;
    }
  }
  #backgroundFetch(k, index1, options, context) {
    const v = index1 === undefined ? undefined : this.#valList[index1];
    if (this.#isBackgroundFetch(v)) return v;
    const ac = new $9f84c49e4e1e7706$var$AC();
    const { signal: signal } = options;
    // when/if our AC signals, then stop listening to theirs.
    signal?.addEventListener("abort", () => ac.abort(signal.reason), {
      signal: ac.signal,
    });
    const fetchOpts = {
      signal: ac.signal,
      options: options,
      context: context,
    };
    const cb = (v, updateCache = false) => {
      const { aborted: aborted } = ac.signal;
      const ignoreAbort = options.ignoreFetchAbort && v !== undefined;
      if (options.status) {
        if (aborted && !updateCache) {
          options.status.fetchAborted = true;
          options.status.fetchError = ac.signal.reason;
          if (ignoreAbort) options.status.fetchAbortIgnored = true;
        } else options.status.fetchResolved = true;
      }
      if (aborted && !ignoreAbort && !updateCache)
        return fetchFail(ac.signal.reason);
      // either we didn't abort, and are still here, or we did, and ignored
      const bf = p;
      if (this.#valList[index1] === p) {
        if (v === undefined) {
          if (bf.__staleWhileFetching)
            this.#valList[index1] = bf.__staleWhileFetching;
          else this.delete(k);
        } else {
          if (options.status) options.status.fetchUpdated = true;
          this.set(k, v, fetchOpts.options);
        }
      }
      return v;
    };
    const eb = (er) => {
      if (options.status) {
        options.status.fetchRejected = true;
        options.status.fetchError = er;
      }
      return fetchFail(er);
    };
    const fetchFail = (er) => {
      const { aborted: aborted } = ac.signal;
      const allowStaleAborted = aborted && options.allowStaleOnFetchAbort;
      const allowStale =
        allowStaleAborted || options.allowStaleOnFetchRejection;
      const noDelete = allowStale || options.noDeleteOnFetchRejection;
      const bf = p;
      if (this.#valList[index1] === p) {
        // if we allow stale on fetch rejections, then we need to ensure that
        // the stale value is not removed from the cache when the fetch fails.
        const del = !noDelete || bf.__staleWhileFetching === undefined;
        if (del) this.delete(k);
        else if (!allowStaleAborted)
          // still replace the *promise* with the stale value,
          // since we are done with the promise at this point.
          // leave it untouched if we're still waiting for an
          // aborted background fetch that hasn't yet returned.
          this.#valList[index1] = bf.__staleWhileFetching;
      }
      if (allowStale) {
        if (options.status && bf.__staleWhileFetching !== undefined)
          options.status.returnedStale = true;
        return bf.__staleWhileFetching;
      } else if (bf.__returned === bf) throw er;
    };
    const pcall = (res, rej) => {
      const fmp = this.#fetchMethod?.(k, v, fetchOpts);
      if (fmp && fmp instanceof Promise) fmp.then((v) => res(v), rej);
      // ignored, we go until we finish, regardless.
      // defer check until we are actually aborting,
      // so fetchMethod can override.
      ac.signal.addEventListener("abort", () => {
        if (!options.ignoreFetchAbort || options.allowStaleOnFetchAbort) {
          res();
          // when it eventually resolves, update the cache.
          if (options.allowStaleOnFetchAbort) res = (v) => cb(v, true);
        }
      });
    };
    if (options.status) options.status.fetchDispatched = true;
    const p = new Promise(pcall).then(cb, eb);
    const bf = Object.assign(p, {
      __abortController: ac,
      __staleWhileFetching: v,
      __returned: undefined,
    });
    if (index1 === undefined) {
      // internal, don't expose status.
      this.set(k, bf, {
        ...fetchOpts.options,
        status: undefined,
      });
      index1 = this.#keyMap.get(k);
    } else this.#valList[index1] = bf;
    return bf;
  }
  #isBackgroundFetch(p) {
    if (!this.#hasFetchMethod) return false;
    const b = p;
    return (
      !!b &&
      b instanceof Promise &&
      b.hasOwnProperty("__staleWhileFetching") &&
      b.__abortController instanceof $9f84c49e4e1e7706$var$AC
    );
  }
  async fetch(k, fetchOptions = {}) {
    const {
      // get options
      allowStale: allowStale = this.allowStale,
      updateAgeOnGet: updateAgeOnGet = this.updateAgeOnGet,
      noDeleteOnStaleGet: noDeleteOnStaleGet = this.noDeleteOnStaleGet,
      // set options
      ttl: ttl = this.ttl,
      noDisposeOnSet: noDisposeOnSet = this.noDisposeOnSet,
      size: size = 0,
      sizeCalculation: sizeCalculation = this.sizeCalculation,
      noUpdateTTL: noUpdateTTL = this.noUpdateTTL,
      // fetch exclusive options
      noDeleteOnFetchRejection: noDeleteOnFetchRejection = this
        .noDeleteOnFetchRejection,
      allowStaleOnFetchRejection: allowStaleOnFetchRejection = this
        .allowStaleOnFetchRejection,
      ignoreFetchAbort: ignoreFetchAbort = this.ignoreFetchAbort,
      allowStaleOnFetchAbort: allowStaleOnFetchAbort = this
        .allowStaleOnFetchAbort,
      context: context,
      forceRefresh: forceRefresh = false,
      status: status,
      signal: signal,
    } = fetchOptions;
    if (!this.#hasFetchMethod) {
      if (status) status.fetch = "get";
      return this.get(k, {
        allowStale: allowStale,
        updateAgeOnGet: updateAgeOnGet,
        noDeleteOnStaleGet: noDeleteOnStaleGet,
        status: status,
      });
    }
    const options = {
      allowStale: allowStale,
      updateAgeOnGet: updateAgeOnGet,
      noDeleteOnStaleGet: noDeleteOnStaleGet,
      ttl: ttl,
      noDisposeOnSet: noDisposeOnSet,
      size: size,
      sizeCalculation: sizeCalculation,
      noUpdateTTL: noUpdateTTL,
      noDeleteOnFetchRejection: noDeleteOnFetchRejection,
      allowStaleOnFetchRejection: allowStaleOnFetchRejection,
      allowStaleOnFetchAbort: allowStaleOnFetchAbort,
      ignoreFetchAbort: ignoreFetchAbort,
      status: status,
      signal: signal,
    };
    let index = this.#keyMap.get(k);
    if (index === undefined) {
      if (status) status.fetch = "miss";
      const p = this.#backgroundFetch(k, index, options, context);
      return (p.__returned = p);
    } else {
      // in cache, maybe already fetching
      const v = this.#valList[index];
      if (this.#isBackgroundFetch(v)) {
        const stale = allowStale && v.__staleWhileFetching !== undefined;
        if (status) {
          status.fetch = "inflight";
          if (stale) status.returnedStale = true;
        }
        return stale ? v.__staleWhileFetching : (v.__returned = v);
      }
      // if we force a refresh, that means do NOT serve the cached value,
      // unless we are already in the process of refreshing the cache.
      const isStale = this.#isStale(index);
      if (!forceRefresh && !isStale) {
        if (status) status.fetch = "hit";
        this.#moveToTail(index);
        if (updateAgeOnGet) this.#updateItemAge(index);
        if (status) this.#statusTTL(status, index);
        return v;
      }
      // ok, it is stale or a forced refresh, and not already fetching.
      // refresh the cache.
      const p = this.#backgroundFetch(k, index, options, context);
      const hasStale = p.__staleWhileFetching !== undefined;
      const staleVal = hasStale && allowStale;
      if (status) {
        status.fetch = isStale ? "stale" : "refresh";
        if (staleVal && isStale) status.returnedStale = true;
      }
      return staleVal ? p.__staleWhileFetching : (p.__returned = p);
    }
  }
  /**
   * Return a value from the cache. Will update the recency of the cache
   * entry found.
   *
   * If the key is not found, get() will return `undefined`.
   */ get(k, getOptions = {}) {
    const {
      allowStale: allowStale = this.allowStale,
      updateAgeOnGet: updateAgeOnGet = this.updateAgeOnGet,
      noDeleteOnStaleGet: noDeleteOnStaleGet = this.noDeleteOnStaleGet,
      status: status,
    } = getOptions;
    const index = this.#keyMap.get(k);
    if (index !== undefined) {
      const value = this.#valList[index];
      const fetching = this.#isBackgroundFetch(value);
      if (status) this.#statusTTL(status, index);
      if (this.#isStale(index)) {
        if (status) status.get = "stale";
        // delete only if not an in-flight background fetch
        if (!fetching) {
          if (!noDeleteOnStaleGet) this.delete(k);
          if (status && allowStale) status.returnedStale = true;
          return allowStale ? value : undefined;
        } else {
          if (status && allowStale && value.__staleWhileFetching !== undefined)
            status.returnedStale = true;
          return allowStale ? value.__staleWhileFetching : undefined;
        }
      } else {
        if (status) status.get = "hit";
        // if we're currently fetching it, we don't actually have it yet
        // it's not stale, which means this isn't a staleWhileRefetching.
        // If it's not stale, and fetching, AND has a __staleWhileFetching
        // value, then that means the user fetched with {forceRefresh:true},
        // so it's safe to return that value.
        if (fetching) return value.__staleWhileFetching;
        this.#moveToTail(index);
        if (updateAgeOnGet) this.#updateItemAge(index);
        return value;
      }
    } else if (status) status.get = "miss";
  }
  #connect(p1, n) {
    this.#prev[n] = p1;
    this.#next[p1] = n;
  }
  #moveToTail(index2) {
    // if tail already, nothing to do
    // if head, move head to next[index]
    // else
    //   move next[prev[index]] to next[index] (head has no prev)
    //   move prev[next[index]] to prev[index]
    // prev[index] = tail
    // next[tail] = index
    // tail = index
    if (index2 !== this.#tail) {
      if (index2 === this.#head) this.#head = this.#next[index2];
      else this.#connect(this.#prev[index2], this.#next[index2]);
      this.#connect(this.#tail, index2);
      this.#tail = index2;
    }
  }
  /**
   * Deletes a key out of the cache.
   * Returns true if the key was deleted, false otherwise.
   */ delete(k) {
    let deleted = false;
    if (this.#size !== 0) {
      const index = this.#keyMap.get(k);
      if (index !== undefined) {
        deleted = true;
        if (this.#size === 1) this.clear();
        else {
          this.#removeItemSize(index);
          const v = this.#valList[index];
          if (this.#isBackgroundFetch(v))
            v.__abortController.abort(new Error("deleted"));
          else if (this.#hasDispose || this.#hasDisposeAfter) {
            if (this.#hasDispose) this.#dispose?.(v, k, "delete");
            if (this.#hasDisposeAfter) this.#disposed?.push([v, k, "delete"]);
          }
          this.#keyMap.delete(k);
          this.#keyList[index] = undefined;
          this.#valList[index] = undefined;
          if (index === this.#tail) this.#tail = this.#prev[index];
          else if (index === this.#head) this.#head = this.#next[index];
          else {
            this.#next[this.#prev[index]] = this.#next[index];
            this.#prev[this.#next[index]] = this.#prev[index];
          }
          this.#size--;
          this.#free.push(index);
        }
      }
    }
    if (this.#hasDisposeAfter && this.#disposed?.length) {
      const dt = this.#disposed;
      let task;
      while ((task = dt?.shift())) this.#disposeAfter?.(...task);
    }
    return deleted;
  }
  /**
   * Clear the cache entirely, throwing away all values.
   */ clear() {
    for (const index of this.#rindexes({
      allowStale: true,
    })) {
      const v = this.#valList[index];
      if (this.#isBackgroundFetch(v))
        v.__abortController.abort(new Error("deleted"));
      else {
        const k = this.#keyList[index];
        if (this.#hasDispose) this.#dispose?.(v, k, "delete");
        if (this.#hasDisposeAfter) this.#disposed?.push([v, k, "delete"]);
      }
    }
    this.#keyMap.clear();
    this.#valList.fill(undefined);
    this.#keyList.fill(undefined);
    if (this.#ttls && this.#starts) {
      this.#ttls.fill(0);
      this.#starts.fill(0);
    }
    if (this.#sizes) this.#sizes.fill(0);
    this.#head = 0;
    this.#tail = 0;
    this.#free.length = 0;
    this.#calculatedSize = 0;
    this.#size = 0;
    if (this.#hasDisposeAfter && this.#disposed) {
      const dt = this.#disposed;
      let task;
      while ((task = dt?.shift())) this.#disposeAfter?.(...task);
    }
  }
}

("use strict");
const $da6b0864edd7829e$var$proc =
  typeof process === "object" && process
    ? process
    : {
        stdout: null,
        stderr: null,
      };
const $da6b0864edd7829e$var$SD = (0, $hDD1p$string_decoder).StringDecoder;
const $da6b0864edd7829e$var$EOF = Symbol("EOF");
const $da6b0864edd7829e$var$MAYBE_EMIT_END = Symbol("maybeEmitEnd");
const $da6b0864edd7829e$var$EMITTED_END = Symbol("emittedEnd");
const $da6b0864edd7829e$var$EMITTING_END = Symbol("emittingEnd");
const $da6b0864edd7829e$var$EMITTED_ERROR = Symbol("emittedError");
const $da6b0864edd7829e$var$CLOSED = Symbol("closed");
const $da6b0864edd7829e$var$READ = Symbol("read");
const $da6b0864edd7829e$var$FLUSH = Symbol("flush");
const $da6b0864edd7829e$var$FLUSHCHUNK = Symbol("flushChunk");
const $da6b0864edd7829e$var$ENCODING = Symbol("encoding");
const $da6b0864edd7829e$var$DECODER = Symbol("decoder");
const $da6b0864edd7829e$var$FLOWING = Symbol("flowing");
const $da6b0864edd7829e$var$PAUSED = Symbol("paused");
const $da6b0864edd7829e$var$RESUME = Symbol("resume");
const $da6b0864edd7829e$var$BUFFER = Symbol("buffer");
const $da6b0864edd7829e$var$PIPES = Symbol("pipes");
const $da6b0864edd7829e$var$BUFFERLENGTH = Symbol("bufferLength");
const $da6b0864edd7829e$var$BUFFERPUSH = Symbol("bufferPush");
const $da6b0864edd7829e$var$BUFFERSHIFT = Symbol("bufferShift");
const $da6b0864edd7829e$var$OBJECTMODE = Symbol("objectMode");
// internal event when stream is destroyed
const $da6b0864edd7829e$var$DESTROYED = Symbol("destroyed");
// internal event when stream has an error
const $da6b0864edd7829e$var$ERROR = Symbol("error");
const $da6b0864edd7829e$var$EMITDATA = Symbol("emitData");
const $da6b0864edd7829e$var$EMITEND = Symbol("emitEnd");
const $da6b0864edd7829e$var$EMITEND2 = Symbol("emitEnd2");
const $da6b0864edd7829e$var$ASYNC = Symbol("async");
const $da6b0864edd7829e$var$ABORT = Symbol("abort");
const $da6b0864edd7829e$var$ABORTED = Symbol("aborted");
const $da6b0864edd7829e$var$SIGNAL = Symbol("signal");
const $da6b0864edd7829e$var$defer = (fn) => Promise.resolve().then(fn);
// TODO remove when Node v8 support drops
const $da6b0864edd7829e$var$doIter =
  $parcel$global._MP_NO_ITERATOR_SYMBOLS_ !== "1";
const $da6b0864edd7829e$var$ASYNCITERATOR =
  ($da6b0864edd7829e$var$doIter && Symbol.asyncIterator) ||
  Symbol("asyncIterator not implemented");
const $da6b0864edd7829e$var$ITERATOR =
  ($da6b0864edd7829e$var$doIter && Symbol.iterator) ||
  Symbol("iterator not implemented");
// events that mean 'the stream is over'
// these are treated specially, and re-emitted
// if they are listened for after emitting.
const $da6b0864edd7829e$var$isEndish = (ev) =>
  ev === "end" || ev === "finish" || ev === "prefinish";
const $da6b0864edd7829e$var$isArrayBuffer = (b) =>
  b instanceof ArrayBuffer ||
  (typeof b === "object" &&
    b.constructor &&
    b.constructor.name === "ArrayBuffer" &&
    b.byteLength >= 0);
const $da6b0864edd7829e$var$isArrayBufferView = (b) =>
  !Buffer.isBuffer(b) && ArrayBuffer.isView(b);
class $da6b0864edd7829e$var$Pipe {
  constructor(src, dest, opts) {
    this.src = src;
    this.dest = dest;
    this.opts = opts;
    this.ondrain = () => src[$da6b0864edd7829e$var$RESUME]();
    dest.on("drain", this.ondrain);
  }
  unpipe() {
    this.dest.removeListener("drain", this.ondrain);
  }
  // istanbul ignore next - only here for the prototype
  proxyErrors() {}
  end() {
    this.unpipe();
    if (this.opts.end) this.dest.end();
  }
}
class $da6b0864edd7829e$var$PipeProxyErrors extends $da6b0864edd7829e$var$Pipe {
  unpipe() {
    this.src.removeListener("error", this.proxyErrors);
    super.unpipe();
  }
  constructor(src, dest, opts) {
    super(src, dest, opts);
    this.proxyErrors = (er) => dest.emit("error", er);
    src.on("error", this.proxyErrors);
  }
}
class $da6b0864edd7829e$export$b58754842f4821b1 extends (0, $hDD1p$stream) {
  constructor(options) {
    super();
    this[$da6b0864edd7829e$var$FLOWING] = false;
    // whether we're explicitly paused
    this[$da6b0864edd7829e$var$PAUSED] = false;
    this[$da6b0864edd7829e$var$PIPES] = [];
    this[$da6b0864edd7829e$var$BUFFER] = [];
    this[$da6b0864edd7829e$var$OBJECTMODE] =
      (options && options.objectMode) || false;
    if (this[$da6b0864edd7829e$var$OBJECTMODE])
      this[$da6b0864edd7829e$var$ENCODING] = null;
    else
      this[$da6b0864edd7829e$var$ENCODING] =
        (options && options.encoding) || null;
    if (this[$da6b0864edd7829e$var$ENCODING] === "buffer")
      this[$da6b0864edd7829e$var$ENCODING] = null;
    this[$da6b0864edd7829e$var$ASYNC] = (options && !!options.async) || false;
    this[$da6b0864edd7829e$var$DECODER] = this[$da6b0864edd7829e$var$ENCODING]
      ? new $da6b0864edd7829e$var$SD(this[$da6b0864edd7829e$var$ENCODING])
      : null;
    this[$da6b0864edd7829e$var$EOF] = false;
    this[$da6b0864edd7829e$var$EMITTED_END] = false;
    this[$da6b0864edd7829e$var$EMITTING_END] = false;
    this[$da6b0864edd7829e$var$CLOSED] = false;
    this[$da6b0864edd7829e$var$EMITTED_ERROR] = null;
    this.writable = true;
    this.readable = true;
    this[$da6b0864edd7829e$var$BUFFERLENGTH] = 0;
    this[$da6b0864edd7829e$var$DESTROYED] = false;
    if (options && options.debugExposeBuffer === true)
      Object.defineProperty(this, "buffer", {
        get: () => this[$da6b0864edd7829e$var$BUFFER],
      });
    if (options && options.debugExposePipes === true)
      Object.defineProperty(this, "pipes", {
        get: () => this[$da6b0864edd7829e$var$PIPES],
      });
    this[$da6b0864edd7829e$var$SIGNAL] = options && options.signal;
    this[$da6b0864edd7829e$var$ABORTED] = false;
    if (this[$da6b0864edd7829e$var$SIGNAL]) {
      this[$da6b0864edd7829e$var$SIGNAL].addEventListener("abort", () =>
        this[$da6b0864edd7829e$var$ABORT]()
      );
      if (this[$da6b0864edd7829e$var$SIGNAL].aborted)
        this[$da6b0864edd7829e$var$ABORT]();
    }
  }
  get bufferLength() {
    return this[$da6b0864edd7829e$var$BUFFERLENGTH];
  }
  get encoding() {
    return this[$da6b0864edd7829e$var$ENCODING];
  }
  set encoding(enc) {
    if (this[$da6b0864edd7829e$var$OBJECTMODE])
      throw new Error("cannot set encoding in objectMode");
    if (
      this[$da6b0864edd7829e$var$ENCODING] &&
      enc !== this[$da6b0864edd7829e$var$ENCODING] &&
      ((this[$da6b0864edd7829e$var$DECODER] &&
        this[$da6b0864edd7829e$var$DECODER].lastNeed) ||
        this[$da6b0864edd7829e$var$BUFFERLENGTH])
    )
      throw new Error("cannot change encoding");
    if (this[$da6b0864edd7829e$var$ENCODING] !== enc) {
      this[$da6b0864edd7829e$var$DECODER] = enc
        ? new $da6b0864edd7829e$var$SD(enc)
        : null;
      if (this[$da6b0864edd7829e$var$BUFFER].length)
        this[$da6b0864edd7829e$var$BUFFER] = this[
          $da6b0864edd7829e$var$BUFFER
        ].map((chunk) => this[$da6b0864edd7829e$var$DECODER].write(chunk));
    }
    this[$da6b0864edd7829e$var$ENCODING] = enc;
  }
  setEncoding(enc) {
    this.encoding = enc;
  }
  get objectMode() {
    return this[$da6b0864edd7829e$var$OBJECTMODE];
  }
  set objectMode(om) {
    this[$da6b0864edd7829e$var$OBJECTMODE] =
      this[$da6b0864edd7829e$var$OBJECTMODE] || !!om;
  }
  get ["async"]() {
    return this[$da6b0864edd7829e$var$ASYNC];
  }
  set ["async"](a) {
    this[$da6b0864edd7829e$var$ASYNC] =
      this[$da6b0864edd7829e$var$ASYNC] || !!a;
  }
  // drop everything and get out of the flow completely
  [$da6b0864edd7829e$var$ABORT]() {
    this[$da6b0864edd7829e$var$ABORTED] = true;
    this.emit("abort", this[$da6b0864edd7829e$var$SIGNAL].reason);
    this.destroy(this[$da6b0864edd7829e$var$SIGNAL].reason);
  }
  get aborted() {
    return this[$da6b0864edd7829e$var$ABORTED];
  }
  set aborted(_) {}
  write(chunk, encoding, cb) {
    if (this[$da6b0864edd7829e$var$ABORTED]) return false;
    if (this[$da6b0864edd7829e$var$EOF]) throw new Error("write after end");
    if (this[$da6b0864edd7829e$var$DESTROYED]) {
      this.emit(
        "error",
        Object.assign(
          new Error("Cannot call write after a stream was destroyed"),
          {
            code: "ERR_STREAM_DESTROYED",
          }
        )
      );
      return true;
    }
    if (typeof encoding === "function") (cb = encoding), (encoding = "utf8");
    if (!encoding) encoding = "utf8";
    const fn = this[$da6b0864edd7829e$var$ASYNC]
      ? $da6b0864edd7829e$var$defer
      : (f) => f();
    // convert array buffers and typed array views into buffers
    // at some point in the future, we may want to do the opposite!
    // leave strings and buffers as-is
    // anything else switches us into object mode
    if (!this[$da6b0864edd7829e$var$OBJECTMODE] && !Buffer.isBuffer(chunk)) {
      if ($da6b0864edd7829e$var$isArrayBufferView(chunk))
        chunk = Buffer.from(chunk.buffer, chunk.byteOffset, chunk.byteLength);
      else if ($da6b0864edd7829e$var$isArrayBuffer(chunk))
        chunk = Buffer.from(chunk);
      else if (typeof chunk !== "string")
        // use the setter so we throw if we have encoding set
        this.objectMode = true;
    }
    // handle object mode up front, since it's simpler
    // this yields better performance, fewer checks later.
    if (this[$da6b0864edd7829e$var$OBJECTMODE]) {
      /* istanbul ignore if - maybe impossible? */ if (
        this.flowing &&
        this[$da6b0864edd7829e$var$BUFFERLENGTH] !== 0
      )
        this[$da6b0864edd7829e$var$FLUSH](true);
      if (this.flowing) this.emit("data", chunk);
      else this[$da6b0864edd7829e$var$BUFFERPUSH](chunk);
      if (this[$da6b0864edd7829e$var$BUFFERLENGTH] !== 0) this.emit("readable");
      if (cb) fn(cb);
      return this.flowing;
    }
    // at this point the chunk is a buffer or string
    // don't buffer it up or send it to the decoder
    if (!chunk.length) {
      if (this[$da6b0864edd7829e$var$BUFFERLENGTH] !== 0) this.emit("readable");
      if (cb) fn(cb);
      return this.flowing;
    }
    // fast-path writing strings of same encoding to a stream with
    // an empty buffer, skipping the buffer/decoder dance
    if (
      typeof chunk === "string" && // unless it is a string already ready for us to use
      !(
        encoding === this[$da6b0864edd7829e$var$ENCODING] &&
        !this[$da6b0864edd7829e$var$DECODER].lastNeed
      )
    )
      chunk = Buffer.from(chunk, encoding);
    if (Buffer.isBuffer(chunk) && this[$da6b0864edd7829e$var$ENCODING])
      chunk = this[$da6b0864edd7829e$var$DECODER].write(chunk);
    // Note: flushing CAN potentially switch us into not-flowing mode
    if (this.flowing && this[$da6b0864edd7829e$var$BUFFERLENGTH] !== 0)
      this[$da6b0864edd7829e$var$FLUSH](true);
    if (this.flowing) this.emit("data", chunk);
    else this[$da6b0864edd7829e$var$BUFFERPUSH](chunk);
    if (this[$da6b0864edd7829e$var$BUFFERLENGTH] !== 0) this.emit("readable");
    if (cb) fn(cb);
    return this.flowing;
  }
  read(n) {
    if (this[$da6b0864edd7829e$var$DESTROYED]) return null;
    if (
      this[$da6b0864edd7829e$var$BUFFERLENGTH] === 0 ||
      n === 0 ||
      n > this[$da6b0864edd7829e$var$BUFFERLENGTH]
    ) {
      this[$da6b0864edd7829e$var$MAYBE_EMIT_END]();
      return null;
    }
    if (this[$da6b0864edd7829e$var$OBJECTMODE]) n = null;
    if (
      this[$da6b0864edd7829e$var$BUFFER].length > 1 &&
      !this[$da6b0864edd7829e$var$OBJECTMODE]
    ) {
      if (this.encoding)
        this[$da6b0864edd7829e$var$BUFFER] = [
          this[$da6b0864edd7829e$var$BUFFER].join(""),
        ];
      else
        this[$da6b0864edd7829e$var$BUFFER] = [
          Buffer.concat(
            this[$da6b0864edd7829e$var$BUFFER],
            this[$da6b0864edd7829e$var$BUFFERLENGTH]
          ),
        ];
    }
    const ret = this[$da6b0864edd7829e$var$READ](
      n || null,
      this[$da6b0864edd7829e$var$BUFFER][0]
    );
    this[$da6b0864edd7829e$var$MAYBE_EMIT_END]();
    return ret;
  }
  [$da6b0864edd7829e$var$READ](n, chunk) {
    if (n === chunk.length || n === null)
      this[$da6b0864edd7829e$var$BUFFERSHIFT]();
    else {
      this[$da6b0864edd7829e$var$BUFFER][0] = chunk.slice(n);
      chunk = chunk.slice(0, n);
      this[$da6b0864edd7829e$var$BUFFERLENGTH] -= n;
    }
    this.emit("data", chunk);
    if (
      !this[$da6b0864edd7829e$var$BUFFER].length &&
      !this[$da6b0864edd7829e$var$EOF]
    )
      this.emit("drain");
    return chunk;
  }
  end(chunk, encoding, cb) {
    if (typeof chunk === "function") (cb = chunk), (chunk = null);
    if (typeof encoding === "function") (cb = encoding), (encoding = "utf8");
    if (chunk) this.write(chunk, encoding);
    if (cb) this.once("end", cb);
    this[$da6b0864edd7829e$var$EOF] = true;
    this.writable = false;
    // if we haven't written anything, then go ahead and emit,
    // even if we're not reading.
    // we'll re-emit if a new 'end' listener is added anyway.
    // This makes MP more suitable to write-only use cases.
    if (this.flowing || !this[$da6b0864edd7829e$var$PAUSED])
      this[$da6b0864edd7829e$var$MAYBE_EMIT_END]();
    return this;
  }
  // don't let the internal resume be overwritten
  [$da6b0864edd7829e$var$RESUME]() {
    if (this[$da6b0864edd7829e$var$DESTROYED]) return;
    this[$da6b0864edd7829e$var$PAUSED] = false;
    this[$da6b0864edd7829e$var$FLOWING] = true;
    this.emit("resume");
    if (this[$da6b0864edd7829e$var$BUFFER].length)
      this[$da6b0864edd7829e$var$FLUSH]();
    else if (this[$da6b0864edd7829e$var$EOF])
      this[$da6b0864edd7829e$var$MAYBE_EMIT_END]();
    else this.emit("drain");
  }
  resume() {
    return this[$da6b0864edd7829e$var$RESUME]();
  }
  pause() {
    this[$da6b0864edd7829e$var$FLOWING] = false;
    this[$da6b0864edd7829e$var$PAUSED] = true;
  }
  get destroyed() {
    return this[$da6b0864edd7829e$var$DESTROYED];
  }
  get flowing() {
    return this[$da6b0864edd7829e$var$FLOWING];
  }
  get paused() {
    return this[$da6b0864edd7829e$var$PAUSED];
  }
  [$da6b0864edd7829e$var$BUFFERPUSH](chunk) {
    if (this[$da6b0864edd7829e$var$OBJECTMODE])
      this[$da6b0864edd7829e$var$BUFFERLENGTH] += 1;
    else this[$da6b0864edd7829e$var$BUFFERLENGTH] += chunk.length;
    this[$da6b0864edd7829e$var$BUFFER].push(chunk);
  }
  [$da6b0864edd7829e$var$BUFFERSHIFT]() {
    if (this[$da6b0864edd7829e$var$OBJECTMODE])
      this[$da6b0864edd7829e$var$BUFFERLENGTH] -= 1;
    else
      this[$da6b0864edd7829e$var$BUFFERLENGTH] -=
        this[$da6b0864edd7829e$var$BUFFER][0].length;
    return this[$da6b0864edd7829e$var$BUFFER].shift();
  }
  [$da6b0864edd7829e$var$FLUSH](noDrain) {
    do;
    while (
      this[$da6b0864edd7829e$var$FLUSHCHUNK](
        this[$da6b0864edd7829e$var$BUFFERSHIFT]()
      ) &&
      this[$da6b0864edd7829e$var$BUFFER].length
    );
    if (
      !noDrain &&
      !this[$da6b0864edd7829e$var$BUFFER].length &&
      !this[$da6b0864edd7829e$var$EOF]
    )
      this.emit("drain");
  }
  [$da6b0864edd7829e$var$FLUSHCHUNK](chunk) {
    this.emit("data", chunk);
    return this.flowing;
  }
  pipe(dest, opts) {
    if (this[$da6b0864edd7829e$var$DESTROYED]) return;
    const ended = this[$da6b0864edd7829e$var$EMITTED_END];
    opts = opts || {};
    if (
      dest === $da6b0864edd7829e$var$proc.stdout ||
      dest === $da6b0864edd7829e$var$proc.stderr
    )
      opts.end = false;
    else opts.end = opts.end !== false;
    opts.proxyErrors = !!opts.proxyErrors;
    // piping an ended stream ends immediately
    if (ended) {
      if (opts.end) dest.end();
    } else {
      this[$da6b0864edd7829e$var$PIPES].push(
        !opts.proxyErrors
          ? new $da6b0864edd7829e$var$Pipe(this, dest, opts)
          : new $da6b0864edd7829e$var$PipeProxyErrors(this, dest, opts)
      );
      if (this[$da6b0864edd7829e$var$ASYNC])
        $da6b0864edd7829e$var$defer(() => this[$da6b0864edd7829e$var$RESUME]());
      else this[$da6b0864edd7829e$var$RESUME]();
    }
    return dest;
  }
  unpipe(dest) {
    const p = this[$da6b0864edd7829e$var$PIPES].find((p) => p.dest === dest);
    if (p) {
      this[$da6b0864edd7829e$var$PIPES].splice(
        this[$da6b0864edd7829e$var$PIPES].indexOf(p),
        1
      );
      p.unpipe();
    }
  }
  addListener(ev, fn) {
    return this.on(ev, fn);
  }
  on(ev, fn) {
    const ret = super.on(ev, fn);
    if (
      ev === "data" &&
      !this[$da6b0864edd7829e$var$PIPES].length &&
      !this.flowing
    )
      this[$da6b0864edd7829e$var$RESUME]();
    else if (
      ev === "readable" &&
      this[$da6b0864edd7829e$var$BUFFERLENGTH] !== 0
    )
      super.emit("readable");
    else if (
      $da6b0864edd7829e$var$isEndish(ev) &&
      this[$da6b0864edd7829e$var$EMITTED_END]
    ) {
      super.emit(ev);
      this.removeAllListeners(ev);
    } else if (ev === "error" && this[$da6b0864edd7829e$var$EMITTED_ERROR]) {
      if (this[$da6b0864edd7829e$var$ASYNC])
        $da6b0864edd7829e$var$defer(() =>
          fn.call(this, this[$da6b0864edd7829e$var$EMITTED_ERROR])
        );
      else fn.call(this, this[$da6b0864edd7829e$var$EMITTED_ERROR]);
    }
    return ret;
  }
  get emittedEnd() {
    return this[$da6b0864edd7829e$var$EMITTED_END];
  }
  [$da6b0864edd7829e$var$MAYBE_EMIT_END]() {
    if (
      !this[$da6b0864edd7829e$var$EMITTING_END] &&
      !this[$da6b0864edd7829e$var$EMITTED_END] &&
      !this[$da6b0864edd7829e$var$DESTROYED] &&
      this[$da6b0864edd7829e$var$BUFFER].length === 0 &&
      this[$da6b0864edd7829e$var$EOF]
    ) {
      this[$da6b0864edd7829e$var$EMITTING_END] = true;
      this.emit("end");
      this.emit("prefinish");
      this.emit("finish");
      if (this[$da6b0864edd7829e$var$CLOSED]) this.emit("close");
      this[$da6b0864edd7829e$var$EMITTING_END] = false;
    }
  }
  emit(ev, data, ...extra) {
    // error and close are only events allowed after calling destroy()
    if (
      ev !== "error" &&
      ev !== "close" &&
      ev !== $da6b0864edd7829e$var$DESTROYED &&
      this[$da6b0864edd7829e$var$DESTROYED]
    )
      return;
    else if (ev === "data")
      return !this[$da6b0864edd7829e$var$OBJECTMODE] && !data
        ? false
        : this[$da6b0864edd7829e$var$ASYNC]
        ? $da6b0864edd7829e$var$defer(() =>
            this[$da6b0864edd7829e$var$EMITDATA](data)
          )
        : this[$da6b0864edd7829e$var$EMITDATA](data);
    else if (ev === "end") return this[$da6b0864edd7829e$var$EMITEND]();
    else if (ev === "close") {
      this[$da6b0864edd7829e$var$CLOSED] = true;
      // don't emit close before 'end' and 'finish'
      if (
        !this[$da6b0864edd7829e$var$EMITTED_END] &&
        !this[$da6b0864edd7829e$var$DESTROYED]
      )
        return;
      const ret = super.emit("close");
      this.removeAllListeners("close");
      return ret;
    } else if (ev === "error") {
      this[$da6b0864edd7829e$var$EMITTED_ERROR] = data;
      super.emit($da6b0864edd7829e$var$ERROR, data);
      const ret =
        !this[$da6b0864edd7829e$var$SIGNAL] || this.listeners("error").length
          ? super.emit("error", data)
          : false;
      this[$da6b0864edd7829e$var$MAYBE_EMIT_END]();
      return ret;
    } else if (ev === "resume") {
      const ret = super.emit("resume");
      this[$da6b0864edd7829e$var$MAYBE_EMIT_END]();
      return ret;
    } else if (ev === "finish" || ev === "prefinish") {
      const ret = super.emit(ev);
      this.removeAllListeners(ev);
      return ret;
    }
    // Some other unknown event
    const ret = super.emit(ev, data, ...extra);
    this[$da6b0864edd7829e$var$MAYBE_EMIT_END]();
    return ret;
  }
  [$da6b0864edd7829e$var$EMITDATA](data) {
    for (const p of this[$da6b0864edd7829e$var$PIPES])
      if (p.dest.write(data) === false) this.pause();
    const ret = super.emit("data", data);
    this[$da6b0864edd7829e$var$MAYBE_EMIT_END]();
    return ret;
  }
  [$da6b0864edd7829e$var$EMITEND]() {
    if (this[$da6b0864edd7829e$var$EMITTED_END]) return;
    this[$da6b0864edd7829e$var$EMITTED_END] = true;
    this.readable = false;
    if (this[$da6b0864edd7829e$var$ASYNC])
      $da6b0864edd7829e$var$defer(() => this[$da6b0864edd7829e$var$EMITEND2]());
    else this[$da6b0864edd7829e$var$EMITEND2]();
  }
  [$da6b0864edd7829e$var$EMITEND2]() {
    if (this[$da6b0864edd7829e$var$DECODER]) {
      const data = this[$da6b0864edd7829e$var$DECODER].end();
      if (data) {
        for (const p of this[$da6b0864edd7829e$var$PIPES]) p.dest.write(data);
        super.emit("data", data);
      }
    }
    for (const p of this[$da6b0864edd7829e$var$PIPES]) p.end();
    const ret = super.emit("end");
    this.removeAllListeners("end");
    return ret;
  }
  // const all = await stream.collect()
  collect() {
    const buf = [];
    if (!this[$da6b0864edd7829e$var$OBJECTMODE]) buf.dataLength = 0;
    // set the promise first, in case an error is raised
    // by triggering the flow here.
    const p = this.promise();
    this.on("data", (c) => {
      buf.push(c);
      if (!this[$da6b0864edd7829e$var$OBJECTMODE]) buf.dataLength += c.length;
    });
    return p.then(() => buf);
  }
  // const data = await stream.concat()
  concat() {
    return this[$da6b0864edd7829e$var$OBJECTMODE]
      ? Promise.reject(new Error("cannot concat in objectMode"))
      : this.collect().then((buf) =>
          this[$da6b0864edd7829e$var$OBJECTMODE]
            ? Promise.reject(new Error("cannot concat in objectMode"))
            : this[$da6b0864edd7829e$var$ENCODING]
            ? buf.join("")
            : Buffer.concat(buf, buf.dataLength)
        );
  }
  // stream.promise().then(() => done, er => emitted error)
  promise() {
    return new Promise((resolve, reject) => {
      this.on($da6b0864edd7829e$var$DESTROYED, () =>
        reject(new Error("stream destroyed"))
      );
      this.on("error", (er) => reject(er));
      this.on("end", () => resolve());
    });
  }
  // for await (let chunk of stream)
  [$da6b0864edd7829e$var$ASYNCITERATOR]() {
    let stopped = false;
    const stop = () => {
      this.pause();
      stopped = true;
      return Promise.resolve({
        done: true,
      });
    };
    const next = () => {
      if (stopped) return stop();
      const res = this.read();
      if (res !== null)
        return Promise.resolve({
          done: false,
          value: res,
        });
      if (this[$da6b0864edd7829e$var$EOF]) return stop();
      let resolve = null;
      let reject = null;
      const onerr = (er) => {
        this.removeListener("data", ondata);
        this.removeListener("end", onend);
        this.removeListener($da6b0864edd7829e$var$DESTROYED, ondestroy);
        stop();
        reject(er);
      };
      const ondata = (value) => {
        this.removeListener("error", onerr);
        this.removeListener("end", onend);
        this.removeListener($da6b0864edd7829e$var$DESTROYED, ondestroy);
        this.pause();
        resolve({
          value: value,
          done: !!this[$da6b0864edd7829e$var$EOF],
        });
      };
      const onend = () => {
        this.removeListener("error", onerr);
        this.removeListener("data", ondata);
        this.removeListener($da6b0864edd7829e$var$DESTROYED, ondestroy);
        stop();
        resolve({
          done: true,
        });
      };
      const ondestroy = () => onerr(new Error("stream destroyed"));
      return new Promise((res, rej) => {
        reject = rej;
        resolve = res;
        this.once($da6b0864edd7829e$var$DESTROYED, ondestroy);
        this.once("error", onerr);
        this.once("end", onend);
        this.once("data", ondata);
      });
    };
    return {
      next: next,
      throw: stop,
      return: stop,
      [$da6b0864edd7829e$var$ASYNCITERATOR]() {
        return this;
      },
    };
  }
  // for (let chunk of stream)
  [$da6b0864edd7829e$var$ITERATOR]() {
    let stopped = false;
    const stop = () => {
      this.pause();
      this.removeListener($da6b0864edd7829e$var$ERROR, stop);
      this.removeListener($da6b0864edd7829e$var$DESTROYED, stop);
      this.removeListener("end", stop);
      stopped = true;
      return {
        done: true,
      };
    };
    const next = () => {
      if (stopped) return stop();
      const value = this.read();
      return value === null
        ? stop()
        : {
            value: value,
          };
    };
    this.once("end", stop);
    this.once($da6b0864edd7829e$var$ERROR, stop);
    this.once($da6b0864edd7829e$var$DESTROYED, stop);
    return {
      next: next,
      throw: stop,
      return: stop,
      [$da6b0864edd7829e$var$ITERATOR]() {
        return this;
      },
    };
  }
  destroy(er) {
    if (this[$da6b0864edd7829e$var$DESTROYED]) {
      if (er) this.emit("error", er);
      else this.emit($da6b0864edd7829e$var$DESTROYED);
      return this;
    }
    this[$da6b0864edd7829e$var$DESTROYED] = true;
    // throw away all buffered data, it's never coming out
    this[$da6b0864edd7829e$var$BUFFER].length = 0;
    this[$da6b0864edd7829e$var$BUFFERLENGTH] = 0;
    if (typeof this.close === "function" && !this[$da6b0864edd7829e$var$CLOSED])
      this.close();
    if (er) this.emit("error", er);
    else this.emit($da6b0864edd7829e$var$DESTROYED);
    return this;
  }
  static isStream(s) {
    return (
      !!s &&
      (s instanceof $da6b0864edd7829e$export$b58754842f4821b1 ||
        s instanceof (0, $hDD1p$stream) ||
        (s instanceof (0, $hDD1p$events) && // readable
          (typeof s.pipe === "function" || // writable
            (typeof s.write === "function" && typeof s.end === "function"))))
    );
  }
}

const $9693cbad3f50557b$var$realpathSync = (0, $hDD1p$realpathSync).native;
const $9693cbad3f50557b$var$defaultFS = {
  lstatSync: $hDD1p$lstatSync,
  readdir: (0, $hDD1p$readdir),
  readdirSync: $hDD1p$readdirSync,
  readlinkSync: $hDD1p$readlinkSync,
  realpathSync: $9693cbad3f50557b$var$realpathSync,
  promises: {
    lstat: $hDD1p$lstat,
    readdir: $hDD1p$readdir1,
    readlink: $hDD1p$readlink,
    realpath: $hDD1p$realpath,
  },
};
// if they just gave us require('fs') then use our default
const $9693cbad3f50557b$var$fsFromOption = (fsOption) =>
  !fsOption ||
  fsOption === $9693cbad3f50557b$var$defaultFS ||
  fsOption === $hDD1p$fs
    ? $9693cbad3f50557b$var$defaultFS
    : {
        ...$9693cbad3f50557b$var$defaultFS,
        ...fsOption,
        promises: {
          ...$9693cbad3f50557b$var$defaultFS.promises,
          ...(fsOption.promises || {}),
        },
      };
// turn something like //?/c:/ into c:\
const $9693cbad3f50557b$var$uncDriveRegexp = /^\\\\\?\\([a-z]:)\\?$/i;
const $9693cbad3f50557b$var$uncToDrive = (rootPath) =>
  rootPath
    .replace(/\//g, "\\")
    .replace($9693cbad3f50557b$var$uncDriveRegexp, "$1\\");
// windows paths are separated by either / or \
const $9693cbad3f50557b$var$eitherSep = /[\\\/]/;
const $9693cbad3f50557b$var$UNKNOWN = 0; // may not even exist, for all we know
const $9693cbad3f50557b$var$IFIFO = 1;
const $9693cbad3f50557b$var$IFCHR = 2;
const $9693cbad3f50557b$var$IFDIR = 4;
const $9693cbad3f50557b$var$IFBLK = 6;
const $9693cbad3f50557b$var$IFREG = 8;
const $9693cbad3f50557b$var$IFLNK = 10;
const $9693cbad3f50557b$var$IFSOCK = 12;
const $9693cbad3f50557b$var$IFMT = 15;
// mask to unset low 4 bits
const $9693cbad3f50557b$var$IFMT_UNKNOWN = ~$9693cbad3f50557b$var$IFMT;
// set after successfully calling readdir() and getting entries.
const $9693cbad3f50557b$var$READDIR_CALLED = 16;
// set after a successful lstat()
const $9693cbad3f50557b$var$LSTAT_CALLED = 32;
// set if an entry (or one of its parents) is definitely not a dir
const $9693cbad3f50557b$var$ENOTDIR = 64;
// set if an entry (or one of its parents) does not exist
// (can also be set on lstat errors like EACCES or ENAMETOOLONG)
const $9693cbad3f50557b$var$ENOENT = 128;
// cannot have child entries -- also verify &IFMT is either IFDIR or IFLNK
// set if we fail to readlink
const $9693cbad3f50557b$var$ENOREADLINK = 256;
// set if we know realpath() will fail
const $9693cbad3f50557b$var$ENOREALPATH = 512;
const $9693cbad3f50557b$var$ENOCHILD =
  $9693cbad3f50557b$var$ENOTDIR |
  $9693cbad3f50557b$var$ENOENT |
  $9693cbad3f50557b$var$ENOREALPATH;
const $9693cbad3f50557b$var$TYPEMASK = 1023;
const $9693cbad3f50557b$var$entToType = (s) =>
  s.isFile()
    ? $9693cbad3f50557b$var$IFREG
    : s.isDirectory()
    ? $9693cbad3f50557b$var$IFDIR
    : s.isSymbolicLink()
    ? $9693cbad3f50557b$var$IFLNK
    : s.isCharacterDevice()
    ? $9693cbad3f50557b$var$IFCHR
    : s.isBlockDevice()
    ? $9693cbad3f50557b$var$IFBLK
    : s.isSocket()
    ? $9693cbad3f50557b$var$IFSOCK
    : s.isFIFO()
    ? $9693cbad3f50557b$var$IFIFO
    : $9693cbad3f50557b$var$UNKNOWN;
// normalize unicode path names
const $9693cbad3f50557b$var$normalizeCache = new Map();
const $9693cbad3f50557b$var$normalize = (s) => {
  const c = $9693cbad3f50557b$var$normalizeCache.get(s);
  if (c) return c;
  const n = s.normalize("NFKD");
  $9693cbad3f50557b$var$normalizeCache.set(s, n);
  return n;
};
const $9693cbad3f50557b$var$normalizeNocaseCache = new Map();
const $9693cbad3f50557b$var$normalizeNocase = (s) => {
  const c = $9693cbad3f50557b$var$normalizeNocaseCache.get(s);
  if (c) return c;
  const n = $9693cbad3f50557b$var$normalize(s.toLowerCase());
  $9693cbad3f50557b$var$normalizeNocaseCache.set(s, n);
  return n;
};
class $9693cbad3f50557b$export$f7b701b00235eba8 extends (0,
$9f84c49e4e1e7706$export$182500e6725aad9a) {
  constructor() {
    super({
      max: 256,
    });
  }
}
class $9693cbad3f50557b$export$b3c20b4c0ffb92d extends (0,
$9f84c49e4e1e7706$export$182500e6725aad9a) {
  constructor(maxSize = 16384) {
    super({
      maxSize: maxSize,
      // parent + children
      sizeCalculation: (a) => a.length + 1,
    });
  }
}
class $9693cbad3f50557b$export$c621ee89e184566e {
  /**
   * the basename of this path
   *
   * **Important**: *always* test the path name against any test string
   * usingthe {@link isNamed} method, and not by directly comparing this
   * string. Otherwise, unicode path strings that the system sees as identical
   * will not be properly treated as the same path, leading to incorrect
   * behavior and possible security issues.
   */ name;
  /**
   * the Path entry corresponding to the path root.
   *
   * @internal
   */ root;
  /**
   * All roots found within the current PathScurry family
   *
   * @internal
   */ roots;
  /**
   * a reference to the parent path, or undefined in the case of root entries
   *
   * @internal
   */ parent;
  /**
   * boolean indicating whether paths are compared case-insensitively
   * @internal
   */ nocase;
  // potential default fs override
  #fs;
  // Stats fields
  #dev;
  get dev() {
    return this.#dev;
  }
  #mode;
  get mode() {
    return this.#mode;
  }
  #nlink;
  get nlink() {
    return this.#nlink;
  }
  #uid;
  get uid() {
    return this.#uid;
  }
  #gid;
  get gid() {
    return this.#gid;
  }
  #rdev;
  get rdev() {
    return this.#rdev;
  }
  #blksize;
  get blksize() {
    return this.#blksize;
  }
  #ino;
  get ino() {
    return this.#ino;
  }
  #size;
  get size() {
    return this.#size;
  }
  #blocks;
  get blocks() {
    return this.#blocks;
  }
  #atimeMs;
  get atimeMs() {
    return this.#atimeMs;
  }
  #mtimeMs;
  get mtimeMs() {
    return this.#mtimeMs;
  }
  #ctimeMs;
  get ctimeMs() {
    return this.#ctimeMs;
  }
  #birthtimeMs;
  get birthtimeMs() {
    return this.#birthtimeMs;
  }
  #atime;
  get atime() {
    return this.#atime;
  }
  #mtime;
  get mtime() {
    return this.#mtime;
  }
  #ctime;
  get ctime() {
    return this.#ctime;
  }
  #birthtime;
  get birthtime() {
    return this.#birthtime;
  }
  #matchName;
  #depth;
  #fullpath;
  #fullpathPosix;
  #relative;
  #relativePosix;
  #type;
  #children;
  #linkTarget;
  #realpath;
  /**
   * Do not create new Path objects directly.  They should always be accessed
   * via the PathScurry class or other methods on the Path class.
   *
   * @internal
   */ constructor(
    name,
    type = $9693cbad3f50557b$var$UNKNOWN,
    root,
    roots,
    nocase,
    children,
    opts
  ) {
    this.name = name;
    this.#matchName = nocase
      ? $9693cbad3f50557b$var$normalizeNocase(name)
      : $9693cbad3f50557b$var$normalize(name);
    this.#type = type & $9693cbad3f50557b$var$TYPEMASK;
    this.nocase = nocase;
    this.roots = roots;
    this.root = root || this;
    this.#children = children;
    this.#fullpath = opts.fullpath;
    this.#relative = opts.relative;
    this.#relativePosix = opts.relativePosix;
    this.parent = opts.parent;
    if (this.parent) this.#fs = this.parent.#fs;
    else this.#fs = $9693cbad3f50557b$var$fsFromOption(opts.fs);
  }
  /**
   * Returns the depth of the Path object from its root.
   *
   * For example, a path at `/foo/bar` would have a depth of 2.
   */ depth() {
    if (this.#depth !== undefined) return this.#depth;
    if (!this.parent) return (this.#depth = 0);
    return (this.#depth = this.parent.depth() + 1);
  }
  /**
   * @internal
   */ childrenCache() {
    return this.#children;
  }
  /**
   * Get the Path object referenced by the string path, resolved from this Path
   */ resolve(path) {
    if (!path) return this;
    const rootPath = this.getRootString(path);
    const dir = path.substring(rootPath.length);
    const dirParts = dir.split(this.splitSep);
    const result = rootPath
      ? this.getRoot(rootPath).#resolveParts(dirParts)
      : this.#resolveParts(dirParts);
    return result;
  }
  #resolveParts(dirParts) {
    let p = this;
    for (const part of dirParts) p = p.child(part);
    return p;
  }
  /**
   * Returns the cached children Path objects, if still available.  If they
   * have fallen out of the cache, then returns an empty array, and resets the
   * READDIR_CALLED bit, so that future calls to readdir() will require an fs
   * lookup.
   *
   * @internal
   */ children() {
    const cached = this.#children.get(this);
    if (cached) return cached;
    const children = Object.assign([], {
      provisional: 0,
    });
    this.#children.set(this, children);
    this.#type &= ~$9693cbad3f50557b$var$READDIR_CALLED;
    return children;
  }
  /**
   * Resolves a path portion and returns or creates the child Path.
   *
   * Returns `this` if pathPart is `''` or `'.'`, or `parent` if pathPart is
   * `'..'`.
   *
   * This should not be called directly.  If `pathPart` contains any path
   * separators, it will lead to unsafe undefined behavior.
   *
   * Use `Path.resolve()` instead.
   *
   * @internal
   */ child(pathPart, opts) {
    if (pathPart === "" || pathPart === ".") return this;
    if (pathPart === "..") return this.parent || this;
    // find the child
    const children = this.children();
    const name = this.nocase
      ? $9693cbad3f50557b$var$normalizeNocase(pathPart)
      : $9693cbad3f50557b$var$normalize(pathPart);
    for (const p of children) {
      if (p.#matchName === name) return p;
    }
    // didn't find it, create provisional child, since it might not
    // actually exist.  If we know the parent isn't a dir, then
    // in fact it CAN'T exist.
    const s = this.parent ? this.sep : "";
    const fullpath = this.#fullpath ? this.#fullpath + s + pathPart : undefined;
    const pchild = this.newChild(pathPart, $9693cbad3f50557b$var$UNKNOWN, {
      ...opts,
      parent: this,
      fullpath: fullpath,
    });
    if (!this.canReaddir()) pchild.#type |= $9693cbad3f50557b$var$ENOENT;
    // don't have to update provisional, because if we have real children,
    // then provisional is set to children.length, otherwise a lower number
    children.push(pchild);
    return pchild;
  }
  /**
   * The relative path from the cwd. If it does not share an ancestor with
   * the cwd, then this ends up being equivalent to the fullpath()
   */ relative() {
    if (this.#relative !== undefined) return this.#relative;
    const name = this.name;
    const p = this.parent;
    if (!p) return (this.#relative = this.name);
    const pv = p.relative();
    const rp = pv + (!pv || !p.parent ? "" : this.sep) + name;
    return (this.#relative = rp);
  }
  /**
   * The relative path from the cwd, using / as the path separator.
   * If it does not share an ancestor with
   * the cwd, then this ends up being equivalent to the fullpathPosix()
   * On posix systems, this is identical to relative().
   */ relativePosix() {
    if (this.sep === "/") return this.relative();
    if (this.#relativePosix !== undefined) return this.#relativePosix;
    const name = this.name;
    const p = this.parent;
    if (!p) return (this.#relativePosix = this.fullpathPosix());
    const pv = p.relativePosix();
    const rp = pv + (!pv || !p.parent ? "" : "/") + name;
    return (this.#relativePosix = rp);
  }
  /**
   * The fully resolved path string for this Path entry
   */ fullpath() {
    if (this.#fullpath !== undefined) return this.#fullpath;
    const name = this.name;
    const p = this.parent;
    if (!p) return (this.#fullpath = this.name);
    const pv = p.fullpath();
    const fp = pv + (!p.parent ? "" : this.sep) + name;
    return (this.#fullpath = fp);
  }
  /**
   * On platforms other than windows, this is identical to fullpath.
   *
   * On windows, this is overridden to return the forward-slash form of the
   * full UNC path.
   */ fullpathPosix() {
    if (this.#fullpathPosix !== undefined) return this.#fullpathPosix;
    if (this.sep === "/") return (this.#fullpathPosix = this.fullpath());
    if (!this.parent) {
      const p = this.fullpath().replace(/\\/g, "/");
      if (/^[a-z]:\//i.test(p)) return (this.#fullpathPosix = `//?/${p}`);
      else return (this.#fullpathPosix = p);
    }
    const p = this.parent;
    const pfpp = p.fullpathPosix();
    const fpp = pfpp + (!pfpp || !p.parent ? "" : "/") + this.name;
    return (this.#fullpathPosix = fpp);
  }
  /**
   * Is the Path of an unknown type?
   *
   * Note that we might know *something* about it if there has been a previous
   * filesystem operation, for example that it does not exist, or is not a
   * link, or whether it has child entries.
   */ isUnknown() {
    return (
      (this.#type & $9693cbad3f50557b$var$IFMT) ===
      $9693cbad3f50557b$var$UNKNOWN
    );
  }
  /**
   * Is the Path a regular file?
   */ isFile() {
    return (
      (this.#type & $9693cbad3f50557b$var$IFMT) === $9693cbad3f50557b$var$IFREG
    );
  }
  /**
   * Is the Path a directory?
   */ isDirectory() {
    return (
      (this.#type & $9693cbad3f50557b$var$IFMT) === $9693cbad3f50557b$var$IFDIR
    );
  }
  /**
   * Is the path a character device?
   */ isCharacterDevice() {
    return (
      (this.#type & $9693cbad3f50557b$var$IFMT) === $9693cbad3f50557b$var$IFCHR
    );
  }
  /**
   * Is the path a block device?
   */ isBlockDevice() {
    return (
      (this.#type & $9693cbad3f50557b$var$IFMT) === $9693cbad3f50557b$var$IFBLK
    );
  }
  /**
   * Is the path a FIFO pipe?
   */ isFIFO() {
    return (
      (this.#type & $9693cbad3f50557b$var$IFMT) === $9693cbad3f50557b$var$IFIFO
    );
  }
  /**
   * Is the path a socket?
   */ isSocket() {
    return (
      (this.#type & $9693cbad3f50557b$var$IFMT) === $9693cbad3f50557b$var$IFSOCK
    );
  }
  /**
   * Is the path a symbolic link?
   */ isSymbolicLink() {
    return (
      (this.#type & $9693cbad3f50557b$var$IFLNK) === $9693cbad3f50557b$var$IFLNK
    );
  }
  /**
   * Return the entry if it has been subject of a successful lstat, or
   * undefined otherwise.
   *
   * Does not read the filesystem, so an undefined result *could* simply
   * mean that we haven't called lstat on it.
   */ lstatCached() {
    return this.#type & $9693cbad3f50557b$var$LSTAT_CALLED ? this : undefined;
  }
  /**
   * Return the cached link target if the entry has been the subject of a
   * successful readlink, or undefined otherwise.
   *
   * Does not read the filesystem, so an undefined result *could* just mean we
   * don't have any cached data. Only use it if you are very sure that a
   * readlink() has been called at some point.
   */ readlinkCached() {
    return this.#linkTarget;
  }
  /**
   * Returns the cached realpath target if the entry has been the subject
   * of a successful realpath, or undefined otherwise.
   *
   * Does not read the filesystem, so an undefined result *could* just mean we
   * don't have any cached data. Only use it if you are very sure that a
   * realpath() has been called at some point.
   */ realpathCached() {
    return this.#realpath;
  }
  /**
   * Returns the cached child Path entries array if the entry has been the
   * subject of a successful readdir(), or [] otherwise.
   *
   * Does not read the filesystem, so an empty array *could* just mean we
   * don't have any cached data. Only use it if you are very sure that a
   * readdir() has been called recently enough to still be valid.
   */ readdirCached() {
    const children = this.children();
    return children.slice(0, children.provisional);
  }
  /**
   * Return true if it's worth trying to readlink.  Ie, we don't (yet) have
   * any indication that readlink will definitely fail.
   *
   * Returns false if the path is known to not be a symlink, if a previous
   * readlink failed, or if the entry does not exist.
   */ canReadlink() {
    if (this.#linkTarget) return true;
    if (!this.parent) return false;
    // cases where it cannot possibly succeed
    const ifmt = this.#type & $9693cbad3f50557b$var$IFMT;
    return !(
      (ifmt !== $9693cbad3f50557b$var$UNKNOWN &&
        ifmt !== $9693cbad3f50557b$var$IFLNK) ||
      this.#type & $9693cbad3f50557b$var$ENOREADLINK ||
      this.#type & $9693cbad3f50557b$var$ENOENT
    );
  }
  /**
   * Return true if readdir has previously been successfully called on this
   * path, indicating that cachedReaddir() is likely valid.
   */ calledReaddir() {
    return !!(this.#type & $9693cbad3f50557b$var$READDIR_CALLED);
  }
  /**
   * Returns true if the path is known to not exist. That is, a previous lstat
   * or readdir failed to verify its existence when that would have been
   * expected, or a parent entry was marked either enoent or enotdir.
   */ isENOENT() {
    return !!(this.#type & $9693cbad3f50557b$var$ENOENT);
  }
  /**
   * Return true if the path is a match for the given path name.  This handles
   * case sensitivity and unicode normalization.
   *
   * Note: even on case-sensitive systems, it is **not** safe to test the
   * equality of the `.name` property to determine whether a given pathname
   * matches, due to unicode normalization mismatches.
   *
   * Always use this method instead of testing the `path.name` property
   * directly.
   */ isNamed(n) {
    return !this.nocase
      ? this.#matchName === $9693cbad3f50557b$var$normalize(n)
      : this.#matchName === $9693cbad3f50557b$var$normalizeNocase(n);
  }
  /**
   * Return the Path object corresponding to the target of a symbolic link.
   *
   * If the Path is not a symbolic link, or if the readlink call fails for any
   * reason, `undefined` is returned.
   *
   * Result is cached, and thus may be outdated if the filesystem is mutated.
   */ async readlink() {
    const target = this.#linkTarget;
    if (target) return target;
    if (!this.canReadlink()) return undefined;
    /* c8 ignore start */ // already covered by the canReadlink test, here for ts grumples
    if (!this.parent) return undefined;
    /* c8 ignore stop */ try {
      const read = await this.#fs.promises.readlink(this.fullpath());
      const linkTarget = this.parent.resolve(read);
      if (linkTarget) return (this.#linkTarget = linkTarget);
    } catch (er) {
      this.#readlinkFail(er.code);
      return undefined;
    }
  }
  /**
   * Synchronous {@link PathBase.readlink}
   */ readlinkSync() {
    const target = this.#linkTarget;
    if (target) return target;
    if (!this.canReadlink()) return undefined;
    /* c8 ignore start */ // already covered by the canReadlink test, here for ts grumples
    if (!this.parent) return undefined;
    /* c8 ignore stop */ try {
      const read = this.#fs.readlinkSync(this.fullpath());
      const linkTarget = this.parent.resolve(read);
      if (linkTarget) return (this.#linkTarget = linkTarget);
    } catch (er) {
      this.#readlinkFail(er.code);
      return undefined;
    }
  }
  #readdirSuccess(children) {
    // succeeded, mark readdir called bit
    this.#type |= $9693cbad3f50557b$var$READDIR_CALLED;
    // mark all remaining provisional children as ENOENT
    for (let p = children.provisional; p < children.length; p++)
      children[p].#markENOENT();
  }
  #markENOENT() {
    // mark as UNKNOWN and ENOENT
    if (this.#type & $9693cbad3f50557b$var$ENOENT) return;
    this.#type =
      (this.#type | $9693cbad3f50557b$var$ENOENT) &
      $9693cbad3f50557b$var$IFMT_UNKNOWN;
    this.#markChildrenENOENT();
  }
  #markChildrenENOENT() {
    // all children are provisional and do not exist
    const children = this.children();
    children.provisional = 0;
    for (const p of children) p.#markENOENT();
  }
  #markENOREALPATH() {
    this.#type |= $9693cbad3f50557b$var$ENOREALPATH;
    this.#markENOTDIR();
  }
  // save the information when we know the entry is not a dir
  #markENOTDIR() {
    // entry is not a directory, so any children can't exist.
    // this *should* be impossible, since any children created
    // after it's been marked ENOTDIR should be marked ENOENT,
    // so it won't even get to this point.
    /* c8 ignore start */ if (this.#type & $9693cbad3f50557b$var$ENOTDIR)
      return;
    /* c8 ignore stop */ let t = this.#type;
    // this could happen if we stat a dir, then delete it,
    // then try to read it or one of its children.
    if ((t & $9693cbad3f50557b$var$IFMT) === $9693cbad3f50557b$var$IFDIR)
      t &= $9693cbad3f50557b$var$IFMT_UNKNOWN;
    this.#type = t | $9693cbad3f50557b$var$ENOTDIR;
    this.#markChildrenENOENT();
  }
  #readdirFail(code = "") {
    // markENOTDIR and markENOENT also set provisional=0
    if (code === "ENOTDIR" || code === "EPERM") this.#markENOTDIR();
    else if (code === "ENOENT") this.#markENOENT();
    else this.children().provisional = 0;
  }
  #lstatFail(code1 = "") {
    // Windows just raises ENOENT in this case, disable for win CI
    /* c8 ignore start */ if (code1 === "ENOTDIR") {
      // already know it has a parent by this point
      const p = this.parent;
      p.#markENOTDIR();
    } else if (code1 === "ENOENT") /* c8 ignore stop */ this.#markENOENT();
  }
  #readlinkFail(code2 = "") {
    let ter = this.#type;
    ter |= $9693cbad3f50557b$var$ENOREADLINK;
    if (code2 === "ENOENT") ter |= $9693cbad3f50557b$var$ENOENT;
    // windows gets a weird error when you try to readlink a file
    if (code2 === "EINVAL" || code2 === "UNKNOWN")
      // exists, but not a symlink, we don't know WHAT it is, so remove
      // all IFMT bits.
      ter &= $9693cbad3f50557b$var$IFMT_UNKNOWN;
    this.#type = ter;
    // windows just gets ENOENT in this case.  We do cover the case,
    // just disabled because it's impossible on Windows CI
    /* c8 ignore start */ if (code2 === "ENOTDIR" && this.parent)
      this.parent.#markENOTDIR();
    /* c8 ignore stop */
  }
  #readdirAddChild(e, c) {
    return (
      this.#readdirMaybePromoteChild(e, c) || this.#readdirAddNewChild(e, c)
    );
  }
  #readdirAddNewChild(e1, c1) {
    // alloc new entry at head, so it's never provisional
    const type = $9693cbad3f50557b$var$entToType(e1);
    const child = this.newChild(e1.name, type, {
      parent: this,
    });
    const ifmt = child.#type & $9693cbad3f50557b$var$IFMT;
    if (
      ifmt !== $9693cbad3f50557b$var$IFDIR &&
      ifmt !== $9693cbad3f50557b$var$IFLNK &&
      ifmt !== $9693cbad3f50557b$var$UNKNOWN
    )
      child.#type |= $9693cbad3f50557b$var$ENOTDIR;
    c1.unshift(child);
    c1.provisional++;
    return child;
  }
  #readdirMaybePromoteChild(e2, c2) {
    for (let p = c2.provisional; p < c2.length; p++) {
      const pchild = c2[p];
      const name = this.nocase
        ? $9693cbad3f50557b$var$normalizeNocase(e2.name)
        : $9693cbad3f50557b$var$normalize(e2.name);
      if (name !== pchild.#matchName) continue;
      return this.#readdirPromoteChild(e2, pchild, p, c2);
    }
  }
  #readdirPromoteChild(e3, p, index, c3) {
    const v = p.name;
    // retain any other flags, but set ifmt from dirent
    p.#type =
      (p.#type & $9693cbad3f50557b$var$IFMT_UNKNOWN) |
      $9693cbad3f50557b$var$entToType(e3);
    // case sensitivity fixing when we learn the true name.
    if (v !== e3.name) p.name = e3.name;
    // just advance provisional index (potentially off the list),
    // otherwise we have to splice/pop it out and re-insert at head
    if (index !== c3.provisional) {
      if (index === c3.length - 1) c3.pop();
      else c3.splice(index, 1);
      c3.unshift(p);
    }
    c3.provisional++;
    return p;
  }
  /**
   * Call lstat() on this Path, and update all known information that can be
   * determined.
   *
   * Note that unlike `fs.lstat()`, the returned value does not contain some
   * information, such as `mode`, `dev`, `nlink`, and `ino`.  If that
   * information is required, you will need to call `fs.lstat` yourself.
   *
   * If the Path refers to a nonexistent file, or if the lstat call fails for
   * any reason, `undefined` is returned.  Otherwise the updated Path object is
   * returned.
   *
   * Results are cached, and thus may be out of date if the filesystem is
   * mutated.
   */ async lstat() {
    if ((this.#type & $9693cbad3f50557b$var$ENOENT) === 0)
      try {
        this.#applyStat(await this.#fs.promises.lstat(this.fullpath()));
        return this;
      } catch (er) {
        this.#lstatFail(er.code);
      }
  }
  /**
   * synchronous {@link PathBase.lstat}
   */ lstatSync() {
    if ((this.#type & $9693cbad3f50557b$var$ENOENT) === 0)
      try {
        this.#applyStat(this.#fs.lstatSync(this.fullpath()));
        return this;
      } catch (er) {
        this.#lstatFail(er.code);
      }
  }
  #applyStat(st) {
    const {
      atime: atime,
      atimeMs: atimeMs,
      birthtime: birthtime,
      birthtimeMs: birthtimeMs,
      blksize: blksize,
      blocks: blocks,
      ctime: ctime,
      ctimeMs: ctimeMs,
      dev: dev,
      gid: gid,
      ino: ino,
      mode: mode,
      mtime: mtime,
      mtimeMs: mtimeMs,
      nlink: nlink,
      rdev: rdev,
      size: size,
      uid: uid,
    } = st;
    this.#atime = atime;
    this.#atimeMs = atimeMs;
    this.#birthtime = birthtime;
    this.#birthtimeMs = birthtimeMs;
    this.#blksize = blksize;
    this.#blocks = blocks;
    this.#ctime = ctime;
    this.#ctimeMs = ctimeMs;
    this.#dev = dev;
    this.#gid = gid;
    this.#ino = ino;
    this.#mode = mode;
    this.#mtime = mtime;
    this.#mtimeMs = mtimeMs;
    this.#nlink = nlink;
    this.#rdev = rdev;
    this.#size = size;
    this.#uid = uid;
    const ifmt = $9693cbad3f50557b$var$entToType(st);
    // retain any other flags, but set the ifmt
    this.#type =
      (this.#type & $9693cbad3f50557b$var$IFMT_UNKNOWN) |
      ifmt |
      $9693cbad3f50557b$var$LSTAT_CALLED;
    if (
      ifmt !== $9693cbad3f50557b$var$UNKNOWN &&
      ifmt !== $9693cbad3f50557b$var$IFDIR &&
      ifmt !== $9693cbad3f50557b$var$IFLNK
    )
      this.#type |= $9693cbad3f50557b$var$ENOTDIR;
  }
  #onReaddirCB = [];
  #readdirCBInFlight = false;
  #callOnReaddirCB(children1) {
    this.#readdirCBInFlight = false;
    const cbs = this.#onReaddirCB.slice();
    this.#onReaddirCB.length = 0;
    cbs.forEach((cb) => cb(null, children1));
  }
  /**
   * Standard node-style callback interface to get list of directory entries.
   *
   * If the Path cannot or does not contain any children, then an empty array
   * is returned.
   *
   * Results are cached, and thus may be out of date if the filesystem is
   * mutated.
   *
   * @param cb The callback called with (er, entries).  Note that the `er`
   * param is somewhat extraneous, as all readdir() errors are handled and
   * simply result in an empty set of entries being returned.
   * @param allowZalgo Boolean indicating that immediately known results should
   * *not* be deferred with `queueMicrotask`. Defaults to `false`. Release
   * zalgo at your peril, the dark pony lord is devious and unforgiving.
   */ readdirCB(cb, allowZalgo = false) {
    if (!this.canReaddir()) {
      if (allowZalgo) cb(null, []);
      else queueMicrotask(() => cb(null, []));
      return;
    }
    const children = this.children();
    if (this.calledReaddir()) {
      const c = children.slice(0, children.provisional);
      if (allowZalgo) cb(null, c);
      else queueMicrotask(() => cb(null, c));
      return;
    }
    // don't have to worry about zalgo at this point.
    this.#onReaddirCB.push(cb);
    if (this.#readdirCBInFlight) return;
    this.#readdirCBInFlight = true;
    // else read the directory, fill up children
    // de-provisionalize any provisional children.
    const fullpath = this.fullpath();
    this.#fs.readdir(
      fullpath,
      {
        withFileTypes: true,
      },
      (er, entries) => {
        if (er) {
          this.#readdirFail(er.code);
          children.provisional = 0;
        } else {
          // if we didn't get an error, we always get entries.
          //@ts-ignore
          for (const e of entries) this.#readdirAddChild(e, children);
          this.#readdirSuccess(children);
        }
        this.#callOnReaddirCB(children.slice(0, children.provisional));
        return;
      }
    );
  }
  #asyncReaddirInFlight;
  /**
   * Return an array of known child entries.
   *
   * If the Path cannot or does not contain any children, then an empty array
   * is returned.
   *
   * Results are cached, and thus may be out of date if the filesystem is
   * mutated.
   */ async readdir() {
    if (!this.canReaddir()) return [];
    const children = this.children();
    if (this.calledReaddir()) return children.slice(0, children.provisional);
    // else read the directory, fill up children
    // de-provisionalize any provisional children.
    const fullpath = this.fullpath();
    if (this.#asyncReaddirInFlight) await this.#asyncReaddirInFlight;
    else {
      /* c8 ignore start */ let resolve = () => {};
      /* c8 ignore stop */ this.#asyncReaddirInFlight = new Promise(
        (res) => (resolve = res)
      );
      try {
        for (const e of await this.#fs.promises.readdir(fullpath, {
          withFileTypes: true,
        }))
          this.#readdirAddChild(e, children);
        this.#readdirSuccess(children);
      } catch (er) {
        this.#readdirFail(er.code);
        children.provisional = 0;
      }
      this.#asyncReaddirInFlight = undefined;
      resolve();
    }
    return children.slice(0, children.provisional);
  }
  /**
   * synchronous {@link PathBase.readdir}
   */ readdirSync() {
    if (!this.canReaddir()) return [];
    const children = this.children();
    if (this.calledReaddir()) return children.slice(0, children.provisional);
    // else read the directory, fill up children
    // de-provisionalize any provisional children.
    const fullpath = this.fullpath();
    try {
      for (const e of this.#fs.readdirSync(fullpath, {
        withFileTypes: true,
      }))
        this.#readdirAddChild(e, children);
      this.#readdirSuccess(children);
    } catch (er) {
      this.#readdirFail(er.code);
      children.provisional = 0;
    }
    return children.slice(0, children.provisional);
  }
  canReaddir() {
    if (this.#type & $9693cbad3f50557b$var$ENOCHILD) return false;
    const ifmt = $9693cbad3f50557b$var$IFMT & this.#type;
    // we always set ENOTDIR when setting IFMT, so should be impossible
    /* c8 ignore start */ if (
      !(
        ifmt === $9693cbad3f50557b$var$UNKNOWN ||
        ifmt === $9693cbad3f50557b$var$IFDIR ||
        ifmt === $9693cbad3f50557b$var$IFLNK
      )
    )
      return false;
    /* c8 ignore stop */ return true;
  }
  shouldWalk(dirs, walkFilter) {
    return (
      (this.#type & $9693cbad3f50557b$var$IFDIR) ===
        $9693cbad3f50557b$var$IFDIR &&
      !(this.#type & $9693cbad3f50557b$var$ENOCHILD) &&
      !dirs.has(this) &&
      (!walkFilter || walkFilter(this))
    );
  }
  /**
   * Return the Path object corresponding to path as resolved
   * by realpath(3).
   *
   * If the realpath call fails for any reason, `undefined` is returned.
   *
   * Result is cached, and thus may be outdated if the filesystem is mutated.
   * On success, returns a Path object.
   */ async realpath() {
    if (this.#realpath) return this.#realpath;
    if (
      ($9693cbad3f50557b$var$ENOREALPATH |
        $9693cbad3f50557b$var$ENOREADLINK |
        $9693cbad3f50557b$var$ENOENT) &
      this.#type
    )
      return undefined;
    try {
      const rp = await this.#fs.promises.realpath(this.fullpath());
      return (this.#realpath = this.resolve(rp));
    } catch (_) {
      this.#markENOREALPATH();
    }
  }
  /**
   * Synchronous {@link realpath}
   */ realpathSync() {
    if (this.#realpath) return this.#realpath;
    if (
      ($9693cbad3f50557b$var$ENOREALPATH |
        $9693cbad3f50557b$var$ENOREADLINK |
        $9693cbad3f50557b$var$ENOENT) &
      this.#type
    )
      return undefined;
    try {
      const rp = this.#fs.realpathSync(this.fullpath());
      return (this.#realpath = this.resolve(rp));
    } catch (_) {
      this.#markENOREALPATH();
    }
  }
}
class $9693cbad3f50557b$export$2c925c1f0fc8307d extends $9693cbad3f50557b$export$c621ee89e184566e {
  /**
   * Separator for generating path strings.
   */ sep = "\\";
  /**
   * Separator for parsing path strings.
   */ splitSep = $9693cbad3f50557b$var$eitherSep;
  /**
   * Do not create new Path objects directly.  They should always be accessed
   * via the PathScurry class or other methods on the Path class.
   *
   * @internal
   */ constructor(
    name,
    type = $9693cbad3f50557b$var$UNKNOWN,
    root,
    roots,
    nocase,
    children,
    opts
  ) {
    super(name, type, root, roots, nocase, children, opts);
  }
  /**
   * @internal
   */ newChild(name, type = $9693cbad3f50557b$var$UNKNOWN, opts = {}) {
    return new $9693cbad3f50557b$export$2c925c1f0fc8307d(
      name,
      type,
      this.root,
      this.roots,
      this.nocase,
      this.childrenCache(),
      opts
    );
  }
  /**
   * @internal
   */ getRootString(path) {
    return (0, $hDD1p$win32).parse(path).root;
  }
  /**
   * @internal
   */ getRoot(rootPath) {
    rootPath = $9693cbad3f50557b$var$uncToDrive(rootPath.toUpperCase());
    if (rootPath === this.root.name) return this.root;
    // ok, not that one, check if it matches another we know about
    for (const [compare, root] of Object.entries(this.roots)) {
      if (this.sameRoot(rootPath, compare))
        return (this.roots[rootPath] = root);
    }
    // otherwise, have to create a new one.
    return (this.roots[rootPath] =
      new $9693cbad3f50557b$export$a0220c82ee548576(rootPath, this).root);
  }
  /**
   * @internal
   */ sameRoot(rootPath, compare = this.root.name) {
    // windows can (rarely) have case-sensitive filesystem, but
    // UNC and drive letters are always case-insensitive, and canonically
    // represented uppercase.
    rootPath = rootPath
      .toUpperCase()
      .replace(/\//g, "\\")
      .replace($9693cbad3f50557b$var$uncDriveRegexp, "$1\\");
    return rootPath === compare;
  }
}
class $9693cbad3f50557b$export$bc4289a1f512bf0 extends $9693cbad3f50557b$export$c621ee89e184566e {
  /**
   * separator for parsing path strings
   */ splitSep = "/";
  /**
   * separator for generating path strings
   */ sep = "/";
  /**
   * Do not create new Path objects directly.  They should always be accessed
   * via the PathScurry class or other methods on the Path class.
   *
   * @internal
   */ constructor(
    name,
    type = $9693cbad3f50557b$var$UNKNOWN,
    root,
    roots,
    nocase,
    children,
    opts
  ) {
    super(name, type, root, roots, nocase, children, opts);
  }
  /**
   * @internal
   */ getRootString(path) {
    return path.startsWith("/") ? "/" : "";
  }
  /**
   * @internal
   */ getRoot(_rootPath) {
    return this.root;
  }
  /**
   * @internal
   */ newChild(name, type = $9693cbad3f50557b$var$UNKNOWN, opts = {}) {
    return new $9693cbad3f50557b$export$bc4289a1f512bf0(
      name,
      type,
      this.root,
      this.roots,
      this.nocase,
      this.childrenCache(),
      opts
    );
  }
}
class $9693cbad3f50557b$export$8fbe38ce532e888d {
  /**
   * The root Path entry for the current working directory of this Scurry
   */ root;
  /**
   * The string path for the root of this Scurry's current working directory
   */ rootPath;
  /**
   * A collection of all roots encountered, referenced by rootPath
   */ roots;
  /**
   * The Path entry corresponding to this PathScurry's current working directory.
   */ cwd;
  #resolveCache;
  #resolvePosixCache;
  #children;
  /**
   * Perform path comparisons case-insensitively.
   *
   * Defaults true on Darwin and Windows systems, false elsewhere.
   */ nocase;
  #fs;
  /**
   * This class should not be instantiated directly.
   *
   * Use PathScurryWin32, PathScurryDarwin, PathScurryPosix, or PathScurry
   *
   * @internal
   */ constructor(
    cwd = process.cwd(),
    pathImpl,
    sep,
    {
      nocase: nocase,
      childrenCacheSize: childrenCacheSize = 16384,
      fs: fs = $9693cbad3f50557b$var$defaultFS,
    } = {}
  ) {
    this.#fs = $9693cbad3f50557b$var$fsFromOption(fs);
    if (cwd instanceof URL || cwd.startsWith("file://"))
      cwd = (0, $hDD1p$fileURLToPath)(cwd);
    // resolve and split root, and then add to the store.
    // this is the only time we call path.resolve()
    const cwdPath = pathImpl.resolve(cwd);
    this.roots = Object.create(null);
    this.rootPath = this.parseRootPath(cwdPath);
    this.#resolveCache = new $9693cbad3f50557b$export$f7b701b00235eba8();
    this.#resolvePosixCache = new $9693cbad3f50557b$export$f7b701b00235eba8();
    this.#children = new $9693cbad3f50557b$export$b3c20b4c0ffb92d(
      childrenCacheSize
    );
    const split = cwdPath.substring(this.rootPath.length).split(sep);
    // resolve('/') leaves '', splits to [''], we don't want that.
    if (split.length === 1 && !split[0]) split.pop();
    /* c8 ignore start */ if (nocase === undefined)
      throw new TypeError("must provide nocase setting to PathScurryBase ctor");
    /* c8 ignore stop */ this.nocase = nocase;
    this.root = this.newRoot(this.#fs);
    this.roots[this.rootPath] = this.root;
    let prev = this.root;
    let len = split.length - 1;
    const joinSep = pathImpl.sep;
    let abs = this.rootPath;
    let sawFirst = false;
    for (const part of split) {
      const l = len--;
      prev = prev.child(part, {
        relative: new Array(l).fill("..").join(joinSep),
        relativePosix: new Array(l).fill("..").join("/"),
        fullpath: (abs += (sawFirst ? "" : joinSep) + part),
      });
      sawFirst = true;
    }
    this.cwd = prev;
  }
  /**
   * Get the depth of a provided path, string, or the cwd
   */ depth(path = this.cwd) {
    if (typeof path === "string") path = this.cwd.resolve(path);
    return path.depth();
  }
  /**
   * Return the cache of child entries.  Exposed so subclasses can create
   * child Path objects in a platform-specific way.
   *
   * @internal
   */ childrenCache() {
    return this.#children;
  }
  /**
   * Resolve one or more path strings to a resolved string
   *
   * Same interface as require('path').resolve.
   *
   * Much faster than path.resolve() when called multiple times for the same
   * path, because the resolved Path objects are cached.  Much slower
   * otherwise.
   */ resolve(...paths) {
    // first figure out the minimum number of paths we have to test
    // we always start at cwd, but any absolutes will bump the start
    let r = "";
    for (let i = paths.length - 1; i >= 0; i--) {
      const p = paths[i];
      if (!p || p === ".") continue;
      r = r ? `${p}/${r}` : p;
      if (this.isAbsolute(p)) break;
    }
    const cached = this.#resolveCache.get(r);
    if (cached !== undefined) return cached;
    const result = this.cwd.resolve(r).fullpath();
    this.#resolveCache.set(r, result);
    return result;
  }
  /**
   * Resolve one or more path strings to a resolved string, returning
   * the posix path.  Identical to .resolve() on posix systems, but on
   * windows will return a forward-slash separated UNC path.
   *
   * Same interface as require('path').resolve.
   *
   * Much faster than path.resolve() when called multiple times for the same
   * path, because the resolved Path objects are cached.  Much slower
   * otherwise.
   */ resolvePosix(...paths) {
    // first figure out the minimum number of paths we have to test
    // we always start at cwd, but any absolutes will bump the start
    let r = "";
    for (let i = paths.length - 1; i >= 0; i--) {
      const p = paths[i];
      if (!p || p === ".") continue;
      r = r ? `${p}/${r}` : p;
      if (this.isAbsolute(p)) break;
    }
    const cached = this.#resolvePosixCache.get(r);
    if (cached !== undefined) return cached;
    const result = this.cwd.resolve(r).fullpathPosix();
    this.#resolvePosixCache.set(r, result);
    return result;
  }
  /**
   * find the relative path from the cwd to the supplied path string or entry
   */ relative(entry = this.cwd) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    return entry.relative();
  }
  /**
   * find the relative path from the cwd to the supplied path string or
   * entry, using / as the path delimiter, even on Windows.
   */ relativePosix(entry = this.cwd) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    return entry.relativePosix();
  }
  /**
   * Return the basename for the provided string or Path object
   */ basename(entry = this.cwd) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    return entry.name;
  }
  /**
   * Return the dirname for the provided string or Path object
   */ dirname(entry = this.cwd) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    return (entry.parent || entry).fullpath();
  }
  async readdir(
    entry = this.cwd,
    opts = {
      withFileTypes: true,
    }
  ) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      opts = entry;
      entry = this.cwd;
    }
    const { withFileTypes: withFileTypes } = opts;
    if (!entry.canReaddir()) return [];
    else {
      const p = await entry.readdir();
      return withFileTypes ? p : p.map((e) => e.name);
    }
  }
  readdirSync(
    entry = this.cwd,
    opts = {
      withFileTypes: true,
    }
  ) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      opts = entry;
      entry = this.cwd;
    }
    const { withFileTypes: withFileTypes = true } = opts;
    if (!entry.canReaddir()) return [];
    else if (withFileTypes) return entry.readdirSync();
    else return entry.readdirSync().map((e) => e.name);
  }
  /**
   * Call lstat() on the string or Path object, and update all known
   * information that can be determined.
   *
   * Note that unlike `fs.lstat()`, the returned value does not contain some
   * information, such as `mode`, `dev`, `nlink`, and `ino`.  If that
   * information is required, you will need to call `fs.lstat` yourself.
   *
   * If the Path refers to a nonexistent file, or if the lstat call fails for
   * any reason, `undefined` is returned.  Otherwise the updated Path object is
   * returned.
   *
   * Results are cached, and thus may be out of date if the filesystem is
   * mutated.
   */ async lstat(entry = this.cwd) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    return entry.lstat();
  }
  /**
   * synchronous {@link PathScurryBase.lstat}
   */ lstatSync(entry = this.cwd) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    return entry.lstatSync();
  }
  async readlink(
    entry = this.cwd,
    { withFileTypes: withFileTypes } = {
      withFileTypes: false,
    }
  ) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      withFileTypes = entry.withFileTypes;
      entry = this.cwd;
    }
    const e = await entry.readlink();
    return withFileTypes ? e : e?.fullpath();
  }
  readlinkSync(
    entry = this.cwd,
    { withFileTypes: withFileTypes } = {
      withFileTypes: false,
    }
  ) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      withFileTypes = entry.withFileTypes;
      entry = this.cwd;
    }
    const e = entry.readlinkSync();
    return withFileTypes ? e : e?.fullpath();
  }
  async realpath(
    entry = this.cwd,
    { withFileTypes: withFileTypes } = {
      withFileTypes: false,
    }
  ) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      withFileTypes = entry.withFileTypes;
      entry = this.cwd;
    }
    const e = await entry.realpath();
    return withFileTypes ? e : e?.fullpath();
  }
  realpathSync(
    entry = this.cwd,
    { withFileTypes: withFileTypes } = {
      withFileTypes: false,
    }
  ) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      withFileTypes = entry.withFileTypes;
      entry = this.cwd;
    }
    const e = entry.realpathSync();
    return withFileTypes ? e : e?.fullpath();
  }
  async walk(entry = this.cwd, opts = {}) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      opts = entry;
      entry = this.cwd;
    }
    const {
      withFileTypes: withFileTypes = true,
      follow: follow = false,
      filter: filter,
      walkFilter: walkFilter,
    } = opts;
    const results = [];
    if (!filter || filter(entry))
      results.push(withFileTypes ? entry : entry.fullpath());
    const dirs = new Set();
    const walk = (dir, cb) => {
      dirs.add(dir);
      dir.readdirCB((er, entries) => {
        /* c8 ignore start */ if (er) return cb(er);
        /* c8 ignore stop */ let len = entries.length;
        if (!len) return cb();
        const next = () => {
          if (--len === 0) cb();
        };
        for (const e of entries) {
          if (!filter || filter(e))
            results.push(withFileTypes ? e : e.fullpath());
          if (follow && e.isSymbolicLink())
            e.realpath()
              .then((r) => (r?.isUnknown() ? r.lstat() : r))
              .then((r) =>
                r?.shouldWalk(dirs, walkFilter) ? walk(r, next) : next()
              );
          else if (e.shouldWalk(dirs, walkFilter)) walk(e, next);
          else next();
        }
      }, true); // zalgooooooo
    };
    const start = entry;
    return new Promise((res, rej) => {
      walk(start, (er) => {
        /* c8 ignore start */ if (er) return rej(er);
        /* c8 ignore stop */ res(results);
      });
    });
  }
  walkSync(entry = this.cwd, opts = {}) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      opts = entry;
      entry = this.cwd;
    }
    const {
      withFileTypes: withFileTypes = true,
      follow: follow = false,
      filter: filter,
      walkFilter: walkFilter,
    } = opts;
    const results = [];
    if (!filter || filter(entry))
      results.push(withFileTypes ? entry : entry.fullpath());
    const dirs = new Set([entry]);
    for (const dir of dirs) {
      const entries = dir.readdirSync();
      for (const e of entries) {
        if (!filter || filter(e))
          results.push(withFileTypes ? e : e.fullpath());
        let r = e;
        if (e.isSymbolicLink()) {
          if (!(follow && (r = e.realpathSync()))) continue;
          if (r.isUnknown()) r.lstatSync();
        }
        if (r.shouldWalk(dirs, walkFilter)) dirs.add(r);
      }
    }
    return results;
  }
  /**
   * Support for `for await`
   *
   * Alias for {@link PathScurryBase.iterate}
   *
   * Note: As of Node 19, this is very slow, compared to other methods of
   * walking.  Consider using {@link PathScurryBase.stream} if memory overhead
   * and backpressure are concerns, or {@link PathScurryBase.walk} if not.
   */ [Symbol.asyncIterator]() {
    return this.iterate();
  }
  iterate(entry = this.cwd, options = {}) {
    // iterating async over the stream is significantly more performant,
    // especially in the warm-cache scenario, because it buffers up directory
    // entries in the background instead of waiting for a yield for each one.
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      options = entry;
      entry = this.cwd;
    }
    return this.stream(entry, options)[Symbol.asyncIterator]();
  }
  /**
   * Iterating over a PathScurry performs a synchronous walk.
   *
   * Alias for {@link PathScurryBase.iterateSync}
   */ [Symbol.iterator]() {
    return this.iterateSync();
  }
  *iterateSync(entry = this.cwd, opts = {}) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      opts = entry;
      entry = this.cwd;
    }
    const {
      withFileTypes: withFileTypes = true,
      follow: follow = false,
      filter: filter,
      walkFilter: walkFilter,
    } = opts;
    if (!filter || filter(entry))
      yield withFileTypes ? entry : entry.fullpath();
    const dirs = new Set([entry]);
    for (const dir of dirs) {
      const entries = dir.readdirSync();
      for (const e of entries) {
        if (!filter || filter(e)) yield withFileTypes ? e : e.fullpath();
        let r = e;
        if (e.isSymbolicLink()) {
          if (!(follow && (r = e.realpathSync()))) continue;
          if (r.isUnknown()) r.lstatSync();
        }
        if (r.shouldWalk(dirs, walkFilter)) dirs.add(r);
      }
    }
  }
  stream(entry = this.cwd, opts = {}) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      opts = entry;
      entry = this.cwd;
    }
    const {
      withFileTypes: withFileTypes = true,
      follow: follow = false,
      filter: filter,
      walkFilter: walkFilter,
    } = opts;
    const results = new (0, $da6b0864edd7829e$export$b58754842f4821b1)({
      objectMode: true,
    });
    if (!filter || filter(entry))
      results.write(withFileTypes ? entry : entry.fullpath());
    const dirs = new Set();
    const queue = [entry];
    let processing = 0;
    const process1 = () => {
      let paused = false;
      while (!paused) {
        const dir = queue.shift();
        if (!dir) {
          if (processing === 0) results.end();
          return;
        }
        processing++;
        dirs.add(dir);
        const onReaddir = (er, entries, didRealpaths = false) => {
          /* c8 ignore start */ if (er) return results.emit("error", er);
          /* c8 ignore stop */ if (follow && !didRealpaths) {
            const promises = [];
            for (const e of entries)
              if (e.isSymbolicLink())
                promises.push(
                  e.realpath().then((r) => (r?.isUnknown() ? r.lstat() : r))
                );
            if (promises.length) {
              Promise.all(promises).then(() => onReaddir(null, entries, true));
              return;
            }
          }
          for (const e of entries) {
            if (e && (!filter || filter(e))) {
              if (!results.write(withFileTypes ? e : e.fullpath()))
                paused = true;
            }
          }
          processing--;
          for (const e of entries) {
            const r = e.realpathCached() || e;
            if (r.shouldWalk(dirs, walkFilter)) queue.push(r);
          }
          if (paused && !results.flowing) results.once("drain", process1);
          else if (!sync) process1();
        };
        // zalgo containment
        let sync = true;
        dir.readdirCB(onReaddir, true);
        sync = false;
      }
    };
    process1();
    return results;
  }
  streamSync(entry = this.cwd, opts = {}) {
    if (typeof entry === "string") entry = this.cwd.resolve(entry);
    else if (!(entry instanceof $9693cbad3f50557b$export$c621ee89e184566e)) {
      opts = entry;
      entry = this.cwd;
    }
    const {
      withFileTypes: withFileTypes = true,
      follow: follow = false,
      filter: filter,
      walkFilter: walkFilter,
    } = opts;
    const results = new (0, $da6b0864edd7829e$export$b58754842f4821b1)({
      objectMode: true,
    });
    const dirs = new Set();
    if (!filter || filter(entry))
      results.write(withFileTypes ? entry : entry.fullpath());
    const queue = [entry];
    let processing = 0;
    const process1 = () => {
      let paused = false;
      while (!paused) {
        const dir = queue.shift();
        if (!dir) {
          if (processing === 0) results.end();
          return;
        }
        processing++;
        dirs.add(dir);
        const entries = dir.readdirSync();
        for (const e of entries) {
          if (!filter || filter(e)) {
            if (!results.write(withFileTypes ? e : e.fullpath())) paused = true;
          }
        }
        processing--;
        for (const e of entries) {
          let r = e;
          if (e.isSymbolicLink()) {
            if (!(follow && (r = e.realpathSync()))) continue;
            if (r.isUnknown()) r.lstatSync();
          }
          if (r.shouldWalk(dirs, walkFilter)) queue.push(r);
        }
      }
      if (paused && !results.flowing) results.once("drain", process1);
    };
    process1();
    return results;
  }
}
class $9693cbad3f50557b$export$a0220c82ee548576 extends $9693cbad3f50557b$export$8fbe38ce532e888d {
  /**
   * separator for generating path strings
   */ sep = "\\";
  constructor(cwd = process.cwd(), opts = {}) {
    const { nocase: nocase = true } = opts;
    super(cwd, (0, $hDD1p$win32), "\\", {
      ...opts,
      nocase: nocase,
    });
    this.nocase = nocase;
    for (let p = this.cwd; p; p = p.parent) p.nocase = this.nocase;
  }
  /**
   * @internal
   */ parseRootPath(dir) {
    // if the path starts with a single separator, it's not a UNC, and we'll
    // just get separator as the root, and driveFromUNC will return \
    // In that case, mount \ on the root from the cwd.
    return (0, $hDD1p$win32).parse(dir).root.toUpperCase();
  }
  /**
   * @internal
   */ newRoot(fs) {
    return new $9693cbad3f50557b$export$2c925c1f0fc8307d(
      this.rootPath,
      $9693cbad3f50557b$var$IFDIR,
      undefined,
      this.roots,
      this.nocase,
      this.childrenCache(),
      {
        fs: fs,
      }
    );
  }
  /**
   * Return true if the provided path string is an absolute path
   */ isAbsolute(p) {
    return p.startsWith("/") || p.startsWith("\\") || /^[a-z]:(\/|\\)/i.test(p);
  }
}
class $9693cbad3f50557b$export$89019861ba1f0ca0 extends $9693cbad3f50557b$export$8fbe38ce532e888d {
  /**
   * separator for generating path strings
   */ sep = "/";
  constructor(cwd = process.cwd(), opts = {}) {
    const { nocase: nocase = false } = opts;
    super(cwd, (0, $hDD1p$posix), "/", {
      ...opts,
      nocase: nocase,
    });
    this.nocase = nocase;
  }
  /**
   * @internal
   */ parseRootPath(_dir) {
    return "/";
  }
  /**
   * @internal
   */ newRoot(fs) {
    return new $9693cbad3f50557b$export$bc4289a1f512bf0(
      this.rootPath,
      $9693cbad3f50557b$var$IFDIR,
      undefined,
      this.roots,
      this.nocase,
      this.childrenCache(),
      {
        fs: fs,
      }
    );
  }
  /**
   * Return true if the provided path string is an absolute path
   */ isAbsolute(p) {
    return p.startsWith("/");
  }
}
class $9693cbad3f50557b$export$533a18f6e39f5257 extends $9693cbad3f50557b$export$89019861ba1f0ca0 {
  constructor(cwd = process.cwd(), opts = {}) {
    const { nocase: nocase = true } = opts;
    super(cwd, {
      ...opts,
      nocase: nocase,
    });
  }
}
const $9693cbad3f50557b$export$4b2950bdac9b6ee9 =
  process.platform === "win32"
    ? $9693cbad3f50557b$export$2c925c1f0fc8307d
    : $9693cbad3f50557b$export$bc4289a1f512bf0;
const $9693cbad3f50557b$export$da03c98b1969becc =
  process.platform === "win32"
    ? $9693cbad3f50557b$export$a0220c82ee548576
    : process.platform === "darwin"
    ? $9693cbad3f50557b$export$533a18f6e39f5257
    : $9693cbad3f50557b$export$89019861ba1f0ca0;

// this is just a very light wrapper around 2 arrays with an offset index

const $f1eda55b9b67670f$var$isPatternList = (pl) => pl.length >= 1;
const $f1eda55b9b67670f$var$isGlobList = (gl) => gl.length >= 1;
class $f1eda55b9b67670f$export$47606a6ae3eaed8e {
  #patternList;
  #globList;
  #index;
  length;
  #platform;
  #rest;
  #globString;
  #isDrive;
  #isUNC;
  #isAbsolute;
  #followGlobstar = true;
  constructor(patternList, globList, index, platform) {
    if (!$f1eda55b9b67670f$var$isPatternList(patternList))
      throw new TypeError("empty pattern list");
    if (!$f1eda55b9b67670f$var$isGlobList(globList))
      throw new TypeError("empty glob list");
    if (globList.length !== patternList.length)
      throw new TypeError("mismatched pattern list and glob list lengths");
    this.length = patternList.length;
    if (index < 0 || index >= this.length)
      throw new TypeError("index out of range");
    this.#patternList = patternList;
    this.#globList = globList;
    this.#index = index;
    this.#platform = platform;
    // normalize root entries of absolute patterns on initial creation.
    if (this.#index === 0) {
      // c: => ['c:/']
      // C:/ => ['C:/']
      // C:/x => ['C:/', 'x']
      // //host/share => ['//host/share/']
      // //host/share/ => ['//host/share/']
      // //host/share/x => ['//host/share/', 'x']
      // /etc => ['/', 'etc']
      // / => ['/']
      if (this.isUNC()) {
        // '' / '' / 'host' / 'share'
        const [p0, p1, p2, p3, ...prest] = this.#patternList;
        const [g0, g1, g2, g3, ...grest] = this.#globList;
        if (prest[0] === "") {
          // ends in /
          prest.shift();
          grest.shift();
        }
        const p = [p0, p1, p2, p3, ""].join("/");
        const g = [g0, g1, g2, g3, ""].join("/");
        this.#patternList = [p, ...prest];
        this.#globList = [g, ...grest];
        this.length = this.#patternList.length;
      } else if (this.isDrive() || this.isAbsolute()) {
        const [p1, ...prest] = this.#patternList;
        const [g1, ...grest] = this.#globList;
        if (prest[0] === "") {
          // ends in /
          prest.shift();
          grest.shift();
        }
        const p = p1 + "/";
        const g = g1 + "/";
        this.#patternList = [p, ...prest];
        this.#globList = [g, ...grest];
        this.length = this.#patternList.length;
      }
    }
  }
  /**
   * The first entry in the parsed list of patterns
   */ pattern() {
    return this.#patternList[this.#index];
  }
  /**
   * true of if pattern() returns a string
   */ isString() {
    return typeof this.#patternList[this.#index] === "string";
  }
  /**
   * true of if pattern() returns GLOBSTAR
   */ isGlobstar() {
    return (
      this.#patternList[this.#index] ===
      (0, $0d8ee287c81875a0$export$6c01ffe652e570ac)
    );
  }
  /**
   * true if pattern() returns a regexp
   */ isRegExp() {
    return this.#patternList[this.#index] instanceof RegExp;
  }
  /**
   * The /-joined set of glob parts that make up this pattern
   */ globString() {
    return (this.#globString =
      this.#globString ||
      (this.#index === 0
        ? this.isAbsolute()
          ? this.#globList[0] + this.#globList.slice(1).join("/")
          : this.#globList.join("/")
        : this.#globList.slice(this.#index).join("/")));
  }
  /**
   * true if there are more pattern parts after this one
   */ hasMore() {
    return this.length > this.#index + 1;
  }
  /**
   * The rest of the pattern after this part, or null if this is the end
   */ rest() {
    if (this.#rest !== undefined) return this.#rest;
    if (!this.hasMore()) return (this.#rest = null);
    this.#rest = new $f1eda55b9b67670f$export$47606a6ae3eaed8e(
      this.#patternList,
      this.#globList,
      this.#index + 1,
      this.#platform
    );
    this.#rest.#isAbsolute = this.#isAbsolute;
    this.#rest.#isUNC = this.#isUNC;
    this.#rest.#isDrive = this.#isDrive;
    return this.#rest;
  }
  /**
   * true if the pattern represents a //unc/path/ on windows
   */ isUNC() {
    const pl = this.#patternList;
    return this.#isUNC !== undefined
      ? this.#isUNC
      : (this.#isUNC =
          this.#platform === "win32" &&
          this.#index === 0 &&
          pl[0] === "" &&
          pl[1] === "" &&
          typeof pl[2] === "string" &&
          !!pl[2] &&
          typeof pl[3] === "string" &&
          !!pl[3]);
  }
  // pattern like C:/...
  // split = ['C:', ...]
  // XXX: would be nice to handle patterns like `c:*` to test the cwd
  // in c: for *, but I don't know of a way to even figure out what that
  // cwd is without actually chdir'ing into it?
  /**
   * True if the pattern starts with a drive letter on Windows
   */ isDrive() {
    const pl = this.#patternList;
    return this.#isDrive !== undefined
      ? this.#isDrive
      : (this.#isDrive =
          this.#platform === "win32" &&
          this.#index === 0 &&
          this.length > 1 &&
          typeof pl[0] === "string" &&
          /^[a-z]:$/i.test(pl[0]));
  }
  // pattern = '/' or '/...' or '/x/...'
  // split = ['', ''] or ['', ...] or ['', 'x', ...]
  // Drive and UNC both considered absolute on windows
  /**
   * True if the pattern is rooted on an absolute path
   */ isAbsolute() {
    const pl = this.#patternList;
    return this.#isAbsolute !== undefined
      ? this.#isAbsolute
      : (this.#isAbsolute =
          (pl[0] === "" && pl.length > 1) || this.isDrive() || this.isUNC());
  }
  /**
   * consume the root of the pattern, and return it
   */ root() {
    const p = this.#patternList[0];
    return typeof p === "string" && this.isAbsolute() && this.#index === 0
      ? p
      : "";
  }
  /**
   * Check to see if the current globstar pattern is allowed to follow
   * a symbolic link.
   */ checkFollowGlobstar() {
    return !(this.#index === 0 || !this.isGlobstar() || !this.#followGlobstar);
  }
  /**
   * Mark that the current globstar pattern is following a symbolic link
   */ markFollowGlobstar() {
    if (this.#index === 0 || !this.isGlobstar() || !this.#followGlobstar)
      return false;
    this.#followGlobstar = false;
    return true;
  }
}

/**
 * Single-use utility classes to provide functionality to the {@link Glob}
 * methods.
 *
 * @module
 */

("use strict");
const $8f9843605d409b03$var$proc =
  typeof process === "object" && process
    ? process
    : {
        stdout: null,
        stderr: null,
      };
const $8f9843605d409b03$var$SD = (0, $hDD1p$string_decoder).StringDecoder;
const $8f9843605d409b03$var$EOF = Symbol("EOF");
const $8f9843605d409b03$var$MAYBE_EMIT_END = Symbol("maybeEmitEnd");
const $8f9843605d409b03$var$EMITTED_END = Symbol("emittedEnd");
const $8f9843605d409b03$var$EMITTING_END = Symbol("emittingEnd");
const $8f9843605d409b03$var$EMITTED_ERROR = Symbol("emittedError");
const $8f9843605d409b03$var$CLOSED = Symbol("closed");
const $8f9843605d409b03$var$READ = Symbol("read");
const $8f9843605d409b03$var$FLUSH = Symbol("flush");
const $8f9843605d409b03$var$FLUSHCHUNK = Symbol("flushChunk");
const $8f9843605d409b03$var$ENCODING = Symbol("encoding");
const $8f9843605d409b03$var$DECODER = Symbol("decoder");
const $8f9843605d409b03$var$FLOWING = Symbol("flowing");
const $8f9843605d409b03$var$PAUSED = Symbol("paused");
const $8f9843605d409b03$var$RESUME = Symbol("resume");
const $8f9843605d409b03$var$BUFFER = Symbol("buffer");
const $8f9843605d409b03$var$PIPES = Symbol("pipes");
const $8f9843605d409b03$var$BUFFERLENGTH = Symbol("bufferLength");
const $8f9843605d409b03$var$BUFFERPUSH = Symbol("bufferPush");
const $8f9843605d409b03$var$BUFFERSHIFT = Symbol("bufferShift");
const $8f9843605d409b03$var$OBJECTMODE = Symbol("objectMode");
// internal event when stream is destroyed
const $8f9843605d409b03$var$DESTROYED = Symbol("destroyed");
// internal event when stream has an error
const $8f9843605d409b03$var$ERROR = Symbol("error");
const $8f9843605d409b03$var$EMITDATA = Symbol("emitData");
const $8f9843605d409b03$var$EMITEND = Symbol("emitEnd");
const $8f9843605d409b03$var$EMITEND2 = Symbol("emitEnd2");
const $8f9843605d409b03$var$ASYNC = Symbol("async");
const $8f9843605d409b03$var$ABORT = Symbol("abort");
const $8f9843605d409b03$var$ABORTED = Symbol("aborted");
const $8f9843605d409b03$var$SIGNAL = Symbol("signal");
const $8f9843605d409b03$var$defer = (fn) => Promise.resolve().then(fn);
// TODO remove when Node v8 support drops
const $8f9843605d409b03$var$doIter =
  $parcel$global._MP_NO_ITERATOR_SYMBOLS_ !== "1";
const $8f9843605d409b03$var$ASYNCITERATOR =
  ($8f9843605d409b03$var$doIter && Symbol.asyncIterator) ||
  Symbol("asyncIterator not implemented");
const $8f9843605d409b03$var$ITERATOR =
  ($8f9843605d409b03$var$doIter && Symbol.iterator) ||
  Symbol("iterator not implemented");
// events that mean 'the stream is over'
// these are treated specially, and re-emitted
// if they are listened for after emitting.
const $8f9843605d409b03$var$isEndish = (ev) =>
  ev === "end" || ev === "finish" || ev === "prefinish";
const $8f9843605d409b03$var$isArrayBuffer = (b) =>
  b instanceof ArrayBuffer ||
  (typeof b === "object" &&
    b.constructor &&
    b.constructor.name === "ArrayBuffer" &&
    b.byteLength >= 0);
const $8f9843605d409b03$var$isArrayBufferView = (b) =>
  !Buffer.isBuffer(b) && ArrayBuffer.isView(b);
class $8f9843605d409b03$var$Pipe {
  constructor(src, dest, opts) {
    this.src = src;
    this.dest = dest;
    this.opts = opts;
    this.ondrain = () => src[$8f9843605d409b03$var$RESUME]();
    dest.on("drain", this.ondrain);
  }
  unpipe() {
    this.dest.removeListener("drain", this.ondrain);
  }
  // istanbul ignore next - only here for the prototype
  proxyErrors() {}
  end() {
    this.unpipe();
    if (this.opts.end) this.dest.end();
  }
}
class $8f9843605d409b03$var$PipeProxyErrors extends $8f9843605d409b03$var$Pipe {
  unpipe() {
    this.src.removeListener("error", this.proxyErrors);
    super.unpipe();
  }
  constructor(src, dest, opts) {
    super(src, dest, opts);
    this.proxyErrors = (er) => dest.emit("error", er);
    src.on("error", this.proxyErrors);
  }
}
class $8f9843605d409b03$var$Minipass extends (0, $hDD1p$stream) {
  constructor(options) {
    super();
    this[$8f9843605d409b03$var$FLOWING] = false;
    // whether we're explicitly paused
    this[$8f9843605d409b03$var$PAUSED] = false;
    this[$8f9843605d409b03$var$PIPES] = [];
    this[$8f9843605d409b03$var$BUFFER] = [];
    this[$8f9843605d409b03$var$OBJECTMODE] =
      (options && options.objectMode) || false;
    if (this[$8f9843605d409b03$var$OBJECTMODE])
      this[$8f9843605d409b03$var$ENCODING] = null;
    else
      this[$8f9843605d409b03$var$ENCODING] =
        (options && options.encoding) || null;
    if (this[$8f9843605d409b03$var$ENCODING] === "buffer")
      this[$8f9843605d409b03$var$ENCODING] = null;
    this[$8f9843605d409b03$var$ASYNC] = (options && !!options.async) || false;
    this[$8f9843605d409b03$var$DECODER] = this[$8f9843605d409b03$var$ENCODING]
      ? new $8f9843605d409b03$var$SD(this[$8f9843605d409b03$var$ENCODING])
      : null;
    this[$8f9843605d409b03$var$EOF] = false;
    this[$8f9843605d409b03$var$EMITTED_END] = false;
    this[$8f9843605d409b03$var$EMITTING_END] = false;
    this[$8f9843605d409b03$var$CLOSED] = false;
    this[$8f9843605d409b03$var$EMITTED_ERROR] = null;
    this.writable = true;
    this.readable = true;
    this[$8f9843605d409b03$var$BUFFERLENGTH] = 0;
    this[$8f9843605d409b03$var$DESTROYED] = false;
    if (options && options.debugExposeBuffer === true)
      Object.defineProperty(this, "buffer", {
        get: () => this[$8f9843605d409b03$var$BUFFER],
      });
    if (options && options.debugExposePipes === true)
      Object.defineProperty(this, "pipes", {
        get: () => this[$8f9843605d409b03$var$PIPES],
      });
    this[$8f9843605d409b03$var$SIGNAL] = options && options.signal;
    this[$8f9843605d409b03$var$ABORTED] = false;
    if (this[$8f9843605d409b03$var$SIGNAL]) {
      this[$8f9843605d409b03$var$SIGNAL].addEventListener("abort", () =>
        this[$8f9843605d409b03$var$ABORT]()
      );
      if (this[$8f9843605d409b03$var$SIGNAL].aborted)
        this[$8f9843605d409b03$var$ABORT]();
    }
  }
  get bufferLength() {
    return this[$8f9843605d409b03$var$BUFFERLENGTH];
  }
  get encoding() {
    return this[$8f9843605d409b03$var$ENCODING];
  }
  set encoding(enc) {
    if (this[$8f9843605d409b03$var$OBJECTMODE])
      throw new Error("cannot set encoding in objectMode");
    if (
      this[$8f9843605d409b03$var$ENCODING] &&
      enc !== this[$8f9843605d409b03$var$ENCODING] &&
      ((this[$8f9843605d409b03$var$DECODER] &&
        this[$8f9843605d409b03$var$DECODER].lastNeed) ||
        this[$8f9843605d409b03$var$BUFFERLENGTH])
    )
      throw new Error("cannot change encoding");
    if (this[$8f9843605d409b03$var$ENCODING] !== enc) {
      this[$8f9843605d409b03$var$DECODER] = enc
        ? new $8f9843605d409b03$var$SD(enc)
        : null;
      if (this[$8f9843605d409b03$var$BUFFER].length)
        this[$8f9843605d409b03$var$BUFFER] = this[
          $8f9843605d409b03$var$BUFFER
        ].map((chunk) => this[$8f9843605d409b03$var$DECODER].write(chunk));
    }
    this[$8f9843605d409b03$var$ENCODING] = enc;
  }
  setEncoding(enc) {
    this.encoding = enc;
  }
  get objectMode() {
    return this[$8f9843605d409b03$var$OBJECTMODE];
  }
  set objectMode(om) {
    this[$8f9843605d409b03$var$OBJECTMODE] =
      this[$8f9843605d409b03$var$OBJECTMODE] || !!om;
  }
  get ["async"]() {
    return this[$8f9843605d409b03$var$ASYNC];
  }
  set ["async"](a) {
    this[$8f9843605d409b03$var$ASYNC] =
      this[$8f9843605d409b03$var$ASYNC] || !!a;
  }
  // drop everything and get out of the flow completely
  [$8f9843605d409b03$var$ABORT]() {
    this[$8f9843605d409b03$var$ABORTED] = true;
    this.emit("abort", this[$8f9843605d409b03$var$SIGNAL].reason);
    this.destroy(this[$8f9843605d409b03$var$SIGNAL].reason);
  }
  get aborted() {
    return this[$8f9843605d409b03$var$ABORTED];
  }
  set aborted(_) {}
  write(chunk, encoding, cb) {
    if (this[$8f9843605d409b03$var$ABORTED]) return false;
    if (this[$8f9843605d409b03$var$EOF]) throw new Error("write after end");
    if (this[$8f9843605d409b03$var$DESTROYED]) {
      this.emit(
        "error",
        Object.assign(
          new Error("Cannot call write after a stream was destroyed"),
          {
            code: "ERR_STREAM_DESTROYED",
          }
        )
      );
      return true;
    }
    if (typeof encoding === "function") (cb = encoding), (encoding = "utf8");
    if (!encoding) encoding = "utf8";
    const fn = this[$8f9843605d409b03$var$ASYNC]
      ? $8f9843605d409b03$var$defer
      : (f) => f();
    // convert array buffers and typed array views into buffers
    // at some point in the future, we may want to do the opposite!
    // leave strings and buffers as-is
    // anything else switches us into object mode
    if (!this[$8f9843605d409b03$var$OBJECTMODE] && !Buffer.isBuffer(chunk)) {
      if ($8f9843605d409b03$var$isArrayBufferView(chunk))
        chunk = Buffer.from(chunk.buffer, chunk.byteOffset, chunk.byteLength);
      else if ($8f9843605d409b03$var$isArrayBuffer(chunk))
        chunk = Buffer.from(chunk);
      else if (typeof chunk !== "string")
        // use the setter so we throw if we have encoding set
        this.objectMode = true;
    }
    // handle object mode up front, since it's simpler
    // this yields better performance, fewer checks later.
    if (this[$8f9843605d409b03$var$OBJECTMODE]) {
      /* istanbul ignore if - maybe impossible? */ if (
        this.flowing &&
        this[$8f9843605d409b03$var$BUFFERLENGTH] !== 0
      )
        this[$8f9843605d409b03$var$FLUSH](true);
      if (this.flowing) this.emit("data", chunk);
      else this[$8f9843605d409b03$var$BUFFERPUSH](chunk);
      if (this[$8f9843605d409b03$var$BUFFERLENGTH] !== 0) this.emit("readable");
      if (cb) fn(cb);
      return this.flowing;
    }
    // at this point the chunk is a buffer or string
    // don't buffer it up or send it to the decoder
    if (!chunk.length) {
      if (this[$8f9843605d409b03$var$BUFFERLENGTH] !== 0) this.emit("readable");
      if (cb) fn(cb);
      return this.flowing;
    }
    // fast-path writing strings of same encoding to a stream with
    // an empty buffer, skipping the buffer/decoder dance
    if (
      typeof chunk === "string" && // unless it is a string already ready for us to use
      !(
        encoding === this[$8f9843605d409b03$var$ENCODING] &&
        !this[$8f9843605d409b03$var$DECODER].lastNeed
      )
    )
      chunk = Buffer.from(chunk, encoding);
    if (Buffer.isBuffer(chunk) && this[$8f9843605d409b03$var$ENCODING])
      chunk = this[$8f9843605d409b03$var$DECODER].write(chunk);
    // Note: flushing CAN potentially switch us into not-flowing mode
    if (this.flowing && this[$8f9843605d409b03$var$BUFFERLENGTH] !== 0)
      this[$8f9843605d409b03$var$FLUSH](true);
    if (this.flowing) this.emit("data", chunk);
    else this[$8f9843605d409b03$var$BUFFERPUSH](chunk);
    if (this[$8f9843605d409b03$var$BUFFERLENGTH] !== 0) this.emit("readable");
    if (cb) fn(cb);
    return this.flowing;
  }
  read(n) {
    if (this[$8f9843605d409b03$var$DESTROYED]) return null;
    if (
      this[$8f9843605d409b03$var$BUFFERLENGTH] === 0 ||
      n === 0 ||
      n > this[$8f9843605d409b03$var$BUFFERLENGTH]
    ) {
      this[$8f9843605d409b03$var$MAYBE_EMIT_END]();
      return null;
    }
    if (this[$8f9843605d409b03$var$OBJECTMODE]) n = null;
    if (
      this[$8f9843605d409b03$var$BUFFER].length > 1 &&
      !this[$8f9843605d409b03$var$OBJECTMODE]
    ) {
      if (this.encoding)
        this[$8f9843605d409b03$var$BUFFER] = [
          this[$8f9843605d409b03$var$BUFFER].join(""),
        ];
      else
        this[$8f9843605d409b03$var$BUFFER] = [
          Buffer.concat(
            this[$8f9843605d409b03$var$BUFFER],
            this[$8f9843605d409b03$var$BUFFERLENGTH]
          ),
        ];
    }
    const ret = this[$8f9843605d409b03$var$READ](
      n || null,
      this[$8f9843605d409b03$var$BUFFER][0]
    );
    this[$8f9843605d409b03$var$MAYBE_EMIT_END]();
    return ret;
  }
  [$8f9843605d409b03$var$READ](n, chunk) {
    if (n === chunk.length || n === null)
      this[$8f9843605d409b03$var$BUFFERSHIFT]();
    else {
      this[$8f9843605d409b03$var$BUFFER][0] = chunk.slice(n);
      chunk = chunk.slice(0, n);
      this[$8f9843605d409b03$var$BUFFERLENGTH] -= n;
    }
    this.emit("data", chunk);
    if (
      !this[$8f9843605d409b03$var$BUFFER].length &&
      !this[$8f9843605d409b03$var$EOF]
    )
      this.emit("drain");
    return chunk;
  }
  end(chunk, encoding, cb) {
    if (typeof chunk === "function") (cb = chunk), (chunk = null);
    if (typeof encoding === "function") (cb = encoding), (encoding = "utf8");
    if (chunk) this.write(chunk, encoding);
    if (cb) this.once("end", cb);
    this[$8f9843605d409b03$var$EOF] = true;
    this.writable = false;
    // if we haven't written anything, then go ahead and emit,
    // even if we're not reading.
    // we'll re-emit if a new 'end' listener is added anyway.
    // This makes MP more suitable to write-only use cases.
    if (this.flowing || !this[$8f9843605d409b03$var$PAUSED])
      this[$8f9843605d409b03$var$MAYBE_EMIT_END]();
    return this;
  }
  // don't let the internal resume be overwritten
  [$8f9843605d409b03$var$RESUME]() {
    if (this[$8f9843605d409b03$var$DESTROYED]) return;
    this[$8f9843605d409b03$var$PAUSED] = false;
    this[$8f9843605d409b03$var$FLOWING] = true;
    this.emit("resume");
    if (this[$8f9843605d409b03$var$BUFFER].length)
      this[$8f9843605d409b03$var$FLUSH]();
    else if (this[$8f9843605d409b03$var$EOF])
      this[$8f9843605d409b03$var$MAYBE_EMIT_END]();
    else this.emit("drain");
  }
  resume() {
    return this[$8f9843605d409b03$var$RESUME]();
  }
  pause() {
    this[$8f9843605d409b03$var$FLOWING] = false;
    this[$8f9843605d409b03$var$PAUSED] = true;
  }
  get destroyed() {
    return this[$8f9843605d409b03$var$DESTROYED];
  }
  get flowing() {
    return this[$8f9843605d409b03$var$FLOWING];
  }
  get paused() {
    return this[$8f9843605d409b03$var$PAUSED];
  }
  [$8f9843605d409b03$var$BUFFERPUSH](chunk) {
    if (this[$8f9843605d409b03$var$OBJECTMODE])
      this[$8f9843605d409b03$var$BUFFERLENGTH] += 1;
    else this[$8f9843605d409b03$var$BUFFERLENGTH] += chunk.length;
    this[$8f9843605d409b03$var$BUFFER].push(chunk);
  }
  [$8f9843605d409b03$var$BUFFERSHIFT]() {
    if (this[$8f9843605d409b03$var$OBJECTMODE])
      this[$8f9843605d409b03$var$BUFFERLENGTH] -= 1;
    else
      this[$8f9843605d409b03$var$BUFFERLENGTH] -=
        this[$8f9843605d409b03$var$BUFFER][0].length;
    return this[$8f9843605d409b03$var$BUFFER].shift();
  }
  [$8f9843605d409b03$var$FLUSH](noDrain) {
    do;
    while (
      this[$8f9843605d409b03$var$FLUSHCHUNK](
        this[$8f9843605d409b03$var$BUFFERSHIFT]()
      ) &&
      this[$8f9843605d409b03$var$BUFFER].length
    );
    if (
      !noDrain &&
      !this[$8f9843605d409b03$var$BUFFER].length &&
      !this[$8f9843605d409b03$var$EOF]
    )
      this.emit("drain");
  }
  [$8f9843605d409b03$var$FLUSHCHUNK](chunk) {
    this.emit("data", chunk);
    return this.flowing;
  }
  pipe(dest, opts) {
    if (this[$8f9843605d409b03$var$DESTROYED]) return;
    const ended = this[$8f9843605d409b03$var$EMITTED_END];
    opts = opts || {};
    if (
      dest === $8f9843605d409b03$var$proc.stdout ||
      dest === $8f9843605d409b03$var$proc.stderr
    )
      opts.end = false;
    else opts.end = opts.end !== false;
    opts.proxyErrors = !!opts.proxyErrors;
    // piping an ended stream ends immediately
    if (ended) {
      if (opts.end) dest.end();
    } else {
      this[$8f9843605d409b03$var$PIPES].push(
        !opts.proxyErrors
          ? new $8f9843605d409b03$var$Pipe(this, dest, opts)
          : new $8f9843605d409b03$var$PipeProxyErrors(this, dest, opts)
      );
      if (this[$8f9843605d409b03$var$ASYNC])
        $8f9843605d409b03$var$defer(() => this[$8f9843605d409b03$var$RESUME]());
      else this[$8f9843605d409b03$var$RESUME]();
    }
    return dest;
  }
  unpipe(dest) {
    const p = this[$8f9843605d409b03$var$PIPES].find((p) => p.dest === dest);
    if (p) {
      this[$8f9843605d409b03$var$PIPES].splice(
        this[$8f9843605d409b03$var$PIPES].indexOf(p),
        1
      );
      p.unpipe();
    }
  }
  addListener(ev, fn) {
    return this.on(ev, fn);
  }
  on(ev, fn) {
    const ret = super.on(ev, fn);
    if (
      ev === "data" &&
      !this[$8f9843605d409b03$var$PIPES].length &&
      !this.flowing
    )
      this[$8f9843605d409b03$var$RESUME]();
    else if (
      ev === "readable" &&
      this[$8f9843605d409b03$var$BUFFERLENGTH] !== 0
    )
      super.emit("readable");
    else if (
      $8f9843605d409b03$var$isEndish(ev) &&
      this[$8f9843605d409b03$var$EMITTED_END]
    ) {
      super.emit(ev);
      this.removeAllListeners(ev);
    } else if (ev === "error" && this[$8f9843605d409b03$var$EMITTED_ERROR]) {
      if (this[$8f9843605d409b03$var$ASYNC])
        $8f9843605d409b03$var$defer(() =>
          fn.call(this, this[$8f9843605d409b03$var$EMITTED_ERROR])
        );
      else fn.call(this, this[$8f9843605d409b03$var$EMITTED_ERROR]);
    }
    return ret;
  }
  get emittedEnd() {
    return this[$8f9843605d409b03$var$EMITTED_END];
  }
  [$8f9843605d409b03$var$MAYBE_EMIT_END]() {
    if (
      !this[$8f9843605d409b03$var$EMITTING_END] &&
      !this[$8f9843605d409b03$var$EMITTED_END] &&
      !this[$8f9843605d409b03$var$DESTROYED] &&
      this[$8f9843605d409b03$var$BUFFER].length === 0 &&
      this[$8f9843605d409b03$var$EOF]
    ) {
      this[$8f9843605d409b03$var$EMITTING_END] = true;
      this.emit("end");
      this.emit("prefinish");
      this.emit("finish");
      if (this[$8f9843605d409b03$var$CLOSED]) this.emit("close");
      this[$8f9843605d409b03$var$EMITTING_END] = false;
    }
  }
  emit(ev, data, ...extra) {
    // error and close are only events allowed after calling destroy()
    if (
      ev !== "error" &&
      ev !== "close" &&
      ev !== $8f9843605d409b03$var$DESTROYED &&
      this[$8f9843605d409b03$var$DESTROYED]
    )
      return;
    else if (ev === "data")
      return !this[$8f9843605d409b03$var$OBJECTMODE] && !data
        ? false
        : this[$8f9843605d409b03$var$ASYNC]
        ? $8f9843605d409b03$var$defer(() =>
            this[$8f9843605d409b03$var$EMITDATA](data)
          )
        : this[$8f9843605d409b03$var$EMITDATA](data);
    else if (ev === "end") return this[$8f9843605d409b03$var$EMITEND]();
    else if (ev === "close") {
      this[$8f9843605d409b03$var$CLOSED] = true;
      // don't emit close before 'end' and 'finish'
      if (
        !this[$8f9843605d409b03$var$EMITTED_END] &&
        !this[$8f9843605d409b03$var$DESTROYED]
      )
        return;
      const ret = super.emit("close");
      this.removeAllListeners("close");
      return ret;
    } else if (ev === "error") {
      this[$8f9843605d409b03$var$EMITTED_ERROR] = data;
      super.emit($8f9843605d409b03$var$ERROR, data);
      const ret =
        !this[$8f9843605d409b03$var$SIGNAL] || this.listeners("error").length
          ? super.emit("error", data)
          : false;
      this[$8f9843605d409b03$var$MAYBE_EMIT_END]();
      return ret;
    } else if (ev === "resume") {
      const ret = super.emit("resume");
      this[$8f9843605d409b03$var$MAYBE_EMIT_END]();
      return ret;
    } else if (ev === "finish" || ev === "prefinish") {
      const ret = super.emit(ev);
      this.removeAllListeners(ev);
      return ret;
    }
    // Some other unknown event
    const ret = super.emit(ev, data, ...extra);
    this[$8f9843605d409b03$var$MAYBE_EMIT_END]();
    return ret;
  }
  [$8f9843605d409b03$var$EMITDATA](data) {
    for (const p of this[$8f9843605d409b03$var$PIPES])
      if (p.dest.write(data) === false) this.pause();
    const ret = super.emit("data", data);
    this[$8f9843605d409b03$var$MAYBE_EMIT_END]();
    return ret;
  }
  [$8f9843605d409b03$var$EMITEND]() {
    if (this[$8f9843605d409b03$var$EMITTED_END]) return;
    this[$8f9843605d409b03$var$EMITTED_END] = true;
    this.readable = false;
    if (this[$8f9843605d409b03$var$ASYNC])
      $8f9843605d409b03$var$defer(() => this[$8f9843605d409b03$var$EMITEND2]());
    else this[$8f9843605d409b03$var$EMITEND2]();
  }
  [$8f9843605d409b03$var$EMITEND2]() {
    if (this[$8f9843605d409b03$var$DECODER]) {
      const data = this[$8f9843605d409b03$var$DECODER].end();
      if (data) {
        for (const p of this[$8f9843605d409b03$var$PIPES]) p.dest.write(data);
        super.emit("data", data);
      }
    }
    for (const p of this[$8f9843605d409b03$var$PIPES]) p.end();
    const ret = super.emit("end");
    this.removeAllListeners("end");
    return ret;
  }
  // const all = await stream.collect()
  collect() {
    const buf = [];
    if (!this[$8f9843605d409b03$var$OBJECTMODE]) buf.dataLength = 0;
    // set the promise first, in case an error is raised
    // by triggering the flow here.
    const p = this.promise();
    this.on("data", (c) => {
      buf.push(c);
      if (!this[$8f9843605d409b03$var$OBJECTMODE]) buf.dataLength += c.length;
    });
    return p.then(() => buf);
  }
  // const data = await stream.concat()
  concat() {
    return this[$8f9843605d409b03$var$OBJECTMODE]
      ? Promise.reject(new Error("cannot concat in objectMode"))
      : this.collect().then((buf) =>
          this[$8f9843605d409b03$var$OBJECTMODE]
            ? Promise.reject(new Error("cannot concat in objectMode"))
            : this[$8f9843605d409b03$var$ENCODING]
            ? buf.join("")
            : Buffer.concat(buf, buf.dataLength)
        );
  }
  // stream.promise().then(() => done, er => emitted error)
  promise() {
    return new Promise((resolve, reject) => {
      this.on($8f9843605d409b03$var$DESTROYED, () =>
        reject(new Error("stream destroyed"))
      );
      this.on("error", (er) => reject(er));
      this.on("end", () => resolve());
    });
  }
  // for await (let chunk of stream)
  [$8f9843605d409b03$var$ASYNCITERATOR]() {
    let stopped = false;
    const stop = () => {
      this.pause();
      stopped = true;
      return Promise.resolve({
        done: true,
      });
    };
    const next = () => {
      if (stopped) return stop();
      const res = this.read();
      if (res !== null)
        return Promise.resolve({
          done: false,
          value: res,
        });
      if (this[$8f9843605d409b03$var$EOF]) return stop();
      let resolve = null;
      let reject = null;
      const onerr = (er) => {
        this.removeListener("data", ondata);
        this.removeListener("end", onend);
        this.removeListener($8f9843605d409b03$var$DESTROYED, ondestroy);
        stop();
        reject(er);
      };
      const ondata = (value) => {
        this.removeListener("error", onerr);
        this.removeListener("end", onend);
        this.removeListener($8f9843605d409b03$var$DESTROYED, ondestroy);
        this.pause();
        resolve({
          value: value,
          done: !!this[$8f9843605d409b03$var$EOF],
        });
      };
      const onend = () => {
        this.removeListener("error", onerr);
        this.removeListener("data", ondata);
        this.removeListener($8f9843605d409b03$var$DESTROYED, ondestroy);
        stop();
        resolve({
          done: true,
        });
      };
      const ondestroy = () => onerr(new Error("stream destroyed"));
      return new Promise((res, rej) => {
        reject = rej;
        resolve = res;
        this.once($8f9843605d409b03$var$DESTROYED, ondestroy);
        this.once("error", onerr);
        this.once("end", onend);
        this.once("data", ondata);
      });
    };
    return {
      next: next,
      throw: stop,
      return: stop,
      [$8f9843605d409b03$var$ASYNCITERATOR]() {
        return this;
      },
    };
  }
  // for (let chunk of stream)
  [$8f9843605d409b03$var$ITERATOR]() {
    let stopped = false;
    const stop = () => {
      this.pause();
      this.removeListener($8f9843605d409b03$var$ERROR, stop);
      this.removeListener($8f9843605d409b03$var$DESTROYED, stop);
      this.removeListener("end", stop);
      stopped = true;
      return {
        done: true,
      };
    };
    const next = () => {
      if (stopped) return stop();
      const value = this.read();
      return value === null
        ? stop()
        : {
            value: value,
          };
    };
    this.once("end", stop);
    this.once($8f9843605d409b03$var$ERROR, stop);
    this.once($8f9843605d409b03$var$DESTROYED, stop);
    return {
      next: next,
      throw: stop,
      return: stop,
      [$8f9843605d409b03$var$ITERATOR]() {
        return this;
      },
    };
  }
  destroy(er) {
    if (this[$8f9843605d409b03$var$DESTROYED]) {
      if (er) this.emit("error", er);
      else this.emit($8f9843605d409b03$var$DESTROYED);
      return this;
    }
    this[$8f9843605d409b03$var$DESTROYED] = true;
    // throw away all buffered data, it's never coming out
    this[$8f9843605d409b03$var$BUFFER].length = 0;
    this[$8f9843605d409b03$var$BUFFERLENGTH] = 0;
    if (typeof this.close === "function" && !this[$8f9843605d409b03$var$CLOSED])
      this.close();
    if (er) this.emit("error", er);
    else this.emit($8f9843605d409b03$var$DESTROYED);
    return this;
  }
  static isStream(s) {
    return (
      !!s &&
      (s instanceof $8f9843605d409b03$var$Minipass ||
        s instanceof (0, $hDD1p$stream) ||
        (s instanceof (0, $hDD1p$events) && // readable
          (typeof s.pipe === "function" || // writable
            (typeof s.write === "function" && typeof s.end === "function"))))
    );
  }
}
var $8f9843605d409b03$export$2e2bcd8739ae039 = $8f9843605d409b03$var$Minipass;

// give it a pattern, and it'll be able to tell you if
// a given path should be ignored.
// Ignoring a path ignores its children if the pattern ends in /**
// Ignores are always parsed in dot:true mode

const $f1d02400f0986aac$var$defaultPlatform =
  typeof process === "object" && process && typeof process.platform === "string"
    ? process.platform
    : "linux";
class $f1d02400f0986aac$export$e92c65af050aed9a {
  relative;
  relativeChildren;
  absolute;
  absoluteChildren;
  constructor(
    ignored,
    {
      nobrace: nobrace,
      nocase: nocase,
      noext: noext,
      noglobstar: noglobstar,
      platform: platform = $f1d02400f0986aac$var$defaultPlatform,
    }
  ) {
    this.relative = [];
    this.absolute = [];
    this.relativeChildren = [];
    this.absoluteChildren = [];
    const mmopts = {
      dot: true,
      nobrace: nobrace,
      nocase: nocase,
      noext: noext,
      noglobstar: noglobstar,
      optimizationLevel: 2,
      platform: platform,
      nocomment: true,
      nonegate: true,
    };
    // this is a little weird, but it gives us a clean set of optimized
    // minimatch matchers, without getting tripped up if one of them
    // ends in /** inside a brace section, and it's only inefficient at
    // the start of the walk, not along it.
    // It'd be nice if the Pattern class just had a .test() method, but
    // handling globstars is a bit of a pita, and that code already lives
    // in minimatch anyway.
    // Another way would be if maybe Minimatch could take its set/globParts
    // as an option, and then we could at least just use Pattern to test
    // for absolute-ness.
    // Yet another way, Minimatch could take an array of glob strings, and
    // a cwd option, and do the right thing.
    for (const ign of ignored) {
      const mm = new (0, $0d8ee287c81875a0$export$cdceb28afdae3ea9)(
        ign,
        mmopts
      );
      for (let i = 0; i < mm.set.length; i++) {
        const parsed = mm.set[i];
        const globParts = mm.globParts[i];
        const p = new (0, $f1eda55b9b67670f$export$47606a6ae3eaed8e)(
          parsed,
          globParts,
          0,
          platform
        );
        const m = new (0, $0d8ee287c81875a0$export$cdceb28afdae3ea9)(
          p.globString(),
          mmopts
        );
        const children = globParts[globParts.length - 1] === "**";
        const absolute = p.isAbsolute();
        if (absolute) this.absolute.push(m);
        else this.relative.push(m);
        if (children) {
          if (absolute) this.absoluteChildren.push(m);
          else this.relativeChildren.push(m);
        }
      }
    }
  }
  ignored(p) {
    const fullpath = p.fullpath();
    const fullpaths = `${fullpath}/`;
    const relative = p.relative() || ".";
    const relatives = `${relative}/`;
    for (const m of this.relative) {
      if (m.match(relative) || m.match(relatives)) return true;
    }
    for (const m of this.absolute) {
      if (m.match(fullpath) || m.match(fullpaths)) return true;
    }
    return false;
  }
  childrenIgnored(p) {
    const fullpath = p.fullpath() + "/";
    const relative = (p.relative() || ".") + "/";
    for (const m of this.relativeChildren) {
      if (m.match(relative)) return true;
    }
    for (const m of this.absoluteChildren) m.match(fullpath);
    return false;
  }
}

// synchronous utility for filtering entries and calculating subwalks

class $e79fb2596e967714$export$af10a44c2e3b6171 {
  store;
  constructor(store = new Map()) {
    this.store = store;
  }
  copy() {
    return new $e79fb2596e967714$export$af10a44c2e3b6171(new Map(this.store));
  }
  hasWalked(target, pattern) {
    return this.store.get(target.fullpath())?.has(pattern.globString());
  }
  storeWalked(target, pattern) {
    const fullpath = target.fullpath();
    const cached = this.store.get(fullpath);
    if (cached) cached.add(pattern.globString());
    else this.store.set(fullpath, new Set([pattern.globString()]));
  }
}
class $e79fb2596e967714$export$2d29a491d0f5def0 {
  store = new Map();
  add(target, absolute, ifDir) {
    const n = (absolute ? 2 : 0) | (ifDir ? 1 : 0);
    const current = this.store.get(target);
    this.store.set(target, current === undefined ? n : n & current);
  }
  // match, absolute, ifdir
  entries() {
    return [...this.store.entries()].map(([path, n]) => [
      path,
      !!(n & 2),
      !!(n & 1),
    ]);
  }
}
class $e79fb2596e967714$export$c32232ab2dd0a665 {
  store = new Map();
  add(target, pattern) {
    if (!target.canReaddir()) return;
    const subs = this.store.get(target);
    if (subs) {
      if (!subs.find((p) => p.globString() === pattern.globString()))
        subs.push(pattern);
    } else this.store.set(target, [pattern]);
  }
  get(target) {
    const subs = this.store.get(target);
    /* c8 ignore start */ if (!subs)
      throw new Error("attempting to walk unknown path");
    /* c8 ignore stop */ return subs;
  }
  entries() {
    return this.keys().map((k) => [k, this.store.get(k)]);
  }
  keys() {
    return [...this.store.keys()].filter((t) => t.canReaddir());
  }
}
class $e79fb2596e967714$export$c30cd198d731db19 {
  hasWalkedCache;
  matches = new $e79fb2596e967714$export$2d29a491d0f5def0();
  subwalks = new $e79fb2596e967714$export$c32232ab2dd0a665();
  patterns;
  follow;
  dot;
  opts;
  constructor(opts, hasWalkedCache) {
    this.opts = opts;
    this.follow = !!opts.follow;
    this.dot = !!opts.dot;
    this.hasWalkedCache = hasWalkedCache
      ? hasWalkedCache.copy()
      : new $e79fb2596e967714$export$af10a44c2e3b6171();
  }
  processPatterns(target, patterns) {
    this.patterns = patterns;
    const processingSet = patterns.map((p) => [target, p]);
    // map of paths to the magic-starting subwalks they need to walk
    // first item in patterns is the filter
    for (let [t, pattern] of processingSet) {
      this.hasWalkedCache.storeWalked(t, pattern);
      const root = pattern.root();
      const absolute = pattern.isAbsolute() && this.opts.absolute !== false;
      // start absolute patterns at root
      if (root) {
        t = t.resolve(
          root === "/" && this.opts.root !== undefined ? this.opts.root : root
        );
        const rest = pattern.rest();
        if (!rest) {
          this.matches.add(t, true, false);
          continue;
        } else pattern = rest;
      }
      if (t.isENOENT()) continue;
      let p;
      let rest;
      let changed = false;
      while (
        typeof (p = pattern.pattern()) === "string" &&
        (rest = pattern.rest())
      ) {
        const c = t.resolve(p);
        // we can be reasonably sure that .. is a readable dir
        if (c.isUnknown() && p !== "..") break;
        t = c;
        pattern = rest;
        changed = true;
      }
      p = pattern.pattern();
      rest = pattern.rest();
      if (changed) {
        if (this.hasWalkedCache.hasWalked(t, pattern)) continue;
        this.hasWalkedCache.storeWalked(t, pattern);
      }
      // now we have either a final string for a known entry,
      // more strings for an unknown entry,
      // or a pattern starting with magic, mounted on t.
      if (typeof p === "string") {
        // must be final entry
        if (!rest) {
          const ifDir = p === ".." || p === "" || p === ".";
          this.matches.add(t.resolve(p), absolute, ifDir);
        } else this.subwalks.add(t, pattern);
        continue;
      } else if (p === (0, $0d8ee287c81875a0$export$6c01ffe652e570ac)) {
        // if no rest, match and subwalk pattern
        // if rest, process rest and subwalk pattern
        // if it's a symlink, but we didn't get here by way of a
        // globstar match (meaning it's the first time THIS globstar
        // has traversed a symlink), then we follow it. Otherwise, stop.
        if (!t.isSymbolicLink() || this.follow || pattern.checkFollowGlobstar())
          this.subwalks.add(t, pattern);
        const rp = rest?.pattern();
        const rrest = rest?.rest();
        if (!rest || ((rp === "" || rp === ".") && !rrest))
          // only HAS to be a dir if it ends in **/ or **/.
          // but ending in ** will match files as well.
          this.matches.add(t, absolute, rp === "" || rp === ".");
        else if (rp === "..") {
          // this would mean you're matching **/.. at the fs root,
          // and no thanks, I'm not gonna test that specific case.
          /* c8 ignore start */ const tp = t.parent || t;
          /* c8 ignore stop */ if (!rrest) this.matches.add(tp, absolute, true);
          else if (!this.hasWalkedCache.hasWalked(tp, rrest))
            this.subwalks.add(tp, rrest);
        }
      } else if (p instanceof RegExp) this.subwalks.add(t, pattern);
    }
    return this;
  }
  subwalkTargets() {
    return this.subwalks.keys();
  }
  child() {
    return new $e79fb2596e967714$export$c30cd198d731db19(
      this.opts,
      this.hasWalkedCache
    );
  }
  // return a new Processor containing the subwalks for each
  // child entry, and a set of matches, and
  // a hasWalkedCache that's a copy of this one
  // then we're going to call
  filterEntries(parent, entries) {
    const patterns = this.subwalks.get(parent);
    // put matches and entry walks into the results processor
    const results = this.child();
    for (const e of entries)
      for (const pattern of patterns) {
        const absolute = pattern.isAbsolute();
        const p = pattern.pattern();
        const rest = pattern.rest();
        if (p === (0, $0d8ee287c81875a0$export$6c01ffe652e570ac))
          results.testGlobstar(e, pattern, rest, absolute);
        else if (p instanceof RegExp) results.testRegExp(e, p, rest, absolute);
        else results.testString(e, p, rest, absolute);
      }
    return results;
  }
  testGlobstar(e, pattern, rest, absolute) {
    if (this.dot || !e.name.startsWith(".")) {
      if (!pattern.hasMore()) this.matches.add(e, absolute, false);
      if (e.canReaddir()) {
        // if we're in follow mode or it's not a symlink, just keep
        // testing the same pattern. If there's more after the globstar,
        // then this symlink consumes the globstar. If not, then we can
        // follow at most ONE symlink along the way, so we mark it, which
        // also checks to ensure that it wasn't already marked.
        if (this.follow || !e.isSymbolicLink()) this.subwalks.add(e, pattern);
        else if (e.isSymbolicLink()) {
          if (rest && pattern.checkFollowGlobstar()) this.subwalks.add(e, rest);
          else if (pattern.markFollowGlobstar()) this.subwalks.add(e, pattern);
        }
      }
    }
    // if the NEXT thing matches this entry, then also add
    // the rest.
    if (rest) {
      const rp = rest.pattern();
      if (
        typeof rp === "string" && // dots and empty were handled already
        rp !== ".." &&
        rp !== "" &&
        rp !== "."
      )
        this.testString(e, rp, rest.rest(), absolute);
      else if (rp === "..") {
        /* c8 ignore start */ const ep = e.parent || e;
        /* c8 ignore stop */ this.subwalks.add(ep, rest);
      } else if (rp instanceof RegExp)
        this.testRegExp(e, rp, rest.rest(), absolute);
    }
  }
  testRegExp(e, p, rest, absolute) {
    if (!p.test(e.name)) return;
    if (!rest) this.matches.add(e, absolute, false);
    else this.subwalks.add(e, rest);
  }
  testString(e, p, rest, absolute) {
    // should never happen?
    if (!e.isNamed(p)) return;
    if (!rest) this.matches.add(e, absolute, false);
    else this.subwalks.add(e, rest);
  }
}

const $70ca550a65561b05$var$makeIgnore = (ignore, opts) =>
  typeof ignore === "string"
    ? new (0, $f1d02400f0986aac$export$e92c65af050aed9a)([ignore], opts)
    : Array.isArray(ignore)
    ? new (0, $f1d02400f0986aac$export$e92c65af050aed9a)(ignore, opts)
    : ignore;
class $70ca550a65561b05$export$3165cefe45946982 {
  path;
  patterns;
  opts;
  seen = new Set();
  paused = false;
  aborted = false;
  #onResume = [];
  #ignore;
  #sep;
  signal;
  maxDepth;
  constructor(patterns, path, opts) {
    this.patterns = patterns;
    this.path = path;
    this.opts = opts;
    this.#sep = opts.platform === "win32" ? "\\" : "/";
    if (opts.ignore)
      this.#ignore = $70ca550a65561b05$var$makeIgnore(opts.ignore, opts);
    // ignore, always set with maxDepth, but it's optional on the
    // GlobOptions type
    /* c8 ignore start */ this.maxDepth = opts.maxDepth || Infinity;
    /* c8 ignore stop */ if (opts.signal) {
      this.signal = opts.signal;
      this.signal.addEventListener("abort", () => {
        this.#onResume.length = 0;
      });
    }
  }
  #ignored(path) {
    return this.seen.has(path) || !!this.#ignore?.ignored?.(path);
  }
  #childrenIgnored(path1) {
    return !!this.#ignore?.childrenIgnored?.(path1);
  }
  // backpressure mechanism
  pause() {
    this.paused = true;
  }
  resume() {
    /* c8 ignore start */ if (this.signal?.aborted) return;
    /* c8 ignore stop */ this.paused = false;
    let fn = undefined;
    while (!this.paused && (fn = this.#onResume.shift())) fn();
  }
  onResume(fn) {
    if (this.signal?.aborted) return;
    /* c8 ignore start */ if (!this.paused) fn();
    /* c8 ignore stop */ else this.#onResume.push(fn);
  }
  // do the requisite realpath/stat checking, and return the path
  // to add or undefined to filter it out.
  async matchCheck(e, ifDir) {
    if (ifDir && this.opts.nodir) return undefined;
    let rpc;
    if (this.opts.realpath) {
      rpc = e.realpathCached() || (await e.realpath());
      if (!rpc) return undefined;
      e = rpc;
    }
    const needStat = e.isUnknown() || this.opts.stat;
    return this.matchCheckTest(needStat ? await e.lstat() : e, ifDir);
  }
  matchCheckTest(e, ifDir) {
    return e &&
      (this.maxDepth === Infinity || e.depth() <= this.maxDepth) &&
      (!ifDir || e.canReaddir()) &&
      (!this.opts.nodir || !e.isDirectory()) &&
      !this.#ignored(e)
      ? e
      : undefined;
  }
  matchCheckSync(e, ifDir) {
    if (ifDir && this.opts.nodir) return undefined;
    let rpc;
    if (this.opts.realpath) {
      rpc = e.realpathCached() || e.realpathSync();
      if (!rpc) return undefined;
      e = rpc;
    }
    const needStat = e.isUnknown() || this.opts.stat;
    return this.matchCheckTest(needStat ? e.lstatSync() : e, ifDir);
  }
  matchFinish(e, absolute) {
    if (this.#ignored(e)) return;
    const abs =
      this.opts.absolute === undefined ? absolute : this.opts.absolute;
    this.seen.add(e);
    const mark = this.opts.mark && e.isDirectory() ? this.#sep : "";
    // ok, we have what we need!
    if (this.opts.withFileTypes) this.matchEmit(e);
    else if (abs) this.matchEmit(e.fullpath() + mark);
    else {
      const rel = e.relative();
      const pre =
        this.opts.dotRelative && !rel.startsWith(".." + this.#sep)
          ? "." + this.#sep
          : "";
      this.matchEmit(!rel && mark ? "." + mark : pre + rel + mark);
    }
  }
  async match(e, absolute, ifDir) {
    const p = await this.matchCheck(e, ifDir);
    if (p) this.matchFinish(p, absolute);
  }
  matchSync(e, absolute, ifDir) {
    const p = this.matchCheckSync(e, ifDir);
    if (p) this.matchFinish(p, absolute);
  }
  walkCB(target, patterns, cb) {
    /* c8 ignore start */ if (this.signal?.aborted) cb();
    /* c8 ignore stop */ this.walkCB2(
      target,
      patterns,
      new (0, $e79fb2596e967714$export$c30cd198d731db19)(this.opts),
      cb
    );
  }
  walkCB2(target, patterns, processor, cb) {
    if (this.#childrenIgnored(target)) return cb();
    if (this.signal?.aborted) cb();
    if (this.paused) {
      this.onResume(() => this.walkCB2(target, patterns, processor, cb));
      return;
    }
    processor.processPatterns(target, patterns);
    // done processing.  all of the above is sync, can be abstracted out.
    // subwalks is a map of paths to the entry filters they need
    // matches is a map of paths to [absolute, ifDir] tuples.
    let tasks = 1;
    const next = () => {
      if (--tasks === 0) cb();
    };
    for (const [m, absolute, ifDir] of processor.matches.entries()) {
      if (this.#ignored(m)) continue;
      tasks++;
      this.match(m, absolute, ifDir).then(() => next());
    }
    for (const t of processor.subwalkTargets()) {
      if (this.maxDepth !== Infinity && t.depth() >= this.maxDepth) continue;
      tasks++;
      const childrenCached = t.readdirCached();
      if (t.calledReaddir()) this.walkCB3(t, childrenCached, processor, next);
      else
        t.readdirCB(
          (_, entries) => this.walkCB3(t, entries, processor, next),
          true
        );
    }
    next();
  }
  walkCB3(target, entries, processor, cb) {
    processor = processor.filterEntries(target, entries);
    let tasks = 1;
    const next = () => {
      if (--tasks === 0) cb();
    };
    for (const [m, absolute, ifDir] of processor.matches.entries()) {
      if (this.#ignored(m)) continue;
      tasks++;
      this.match(m, absolute, ifDir).then(() => next());
    }
    for (const [target, patterns] of processor.subwalks.entries()) {
      tasks++;
      this.walkCB2(target, patterns, processor.child(), next);
    }
    next();
  }
  walkCBSync(target, patterns, cb) {
    /* c8 ignore start */ if (this.signal?.aborted) cb();
    /* c8 ignore stop */ this.walkCB2Sync(
      target,
      patterns,
      new (0, $e79fb2596e967714$export$c30cd198d731db19)(this.opts),
      cb
    );
  }
  walkCB2Sync(target, patterns, processor, cb) {
    if (this.#childrenIgnored(target)) return cb();
    if (this.signal?.aborted) cb();
    if (this.paused) {
      this.onResume(() => this.walkCB2Sync(target, patterns, processor, cb));
      return;
    }
    processor.processPatterns(target, patterns);
    // done processing.  all of the above is sync, can be abstracted out.
    // subwalks is a map of paths to the entry filters they need
    // matches is a map of paths to [absolute, ifDir] tuples.
    let tasks = 1;
    const next = () => {
      if (--tasks === 0) cb();
    };
    for (const [m, absolute, ifDir] of processor.matches.entries()) {
      if (this.#ignored(m)) continue;
      this.matchSync(m, absolute, ifDir);
    }
    for (const t of processor.subwalkTargets()) {
      if (this.maxDepth !== Infinity && t.depth() >= this.maxDepth) continue;
      tasks++;
      const children = t.readdirSync();
      this.walkCB3Sync(t, children, processor, next);
    }
    next();
  }
  walkCB3Sync(target, entries, processor, cb) {
    processor = processor.filterEntries(target, entries);
    let tasks = 1;
    const next = () => {
      if (--tasks === 0) cb();
    };
    for (const [m, absolute, ifDir] of processor.matches.entries()) {
      if (this.#ignored(m)) continue;
      this.matchSync(m, absolute, ifDir);
    }
    for (const [target, patterns] of processor.subwalks.entries()) {
      tasks++;
      this.walkCB2Sync(target, patterns, processor.child(), next);
    }
    next();
  }
}
class $70ca550a65561b05$export$d7e1bc779906c157 extends $70ca550a65561b05$export$3165cefe45946982 {
  matches;
  constructor(patterns, path, opts) {
    super(patterns, path, opts);
    this.matches = new Set();
  }
  matchEmit(e) {
    this.matches.add(e);
  }
  async walk() {
    if (this.signal?.aborted) throw this.signal.reason;
    if (this.path.isUnknown()) await this.path.lstat();
    await new Promise((res, rej) => {
      this.walkCB(this.path, this.patterns, () => {
        if (this.signal?.aborted) rej(this.signal.reason);
        else res(this.matches);
      });
    });
    return this.matches;
  }
  walkSync() {
    if (this.signal?.aborted) throw this.signal.reason;
    if (this.path.isUnknown()) this.path.lstatSync();
    // nothing for the callback to do, because this never pauses
    this.walkCBSync(this.path, this.patterns, () => {
      if (this.signal?.aborted) throw this.signal.reason;
    });
    return this.matches;
  }
}
class $70ca550a65561b05$export$1a663810fc090d93 extends $70ca550a65561b05$export$3165cefe45946982 {
  results;
  constructor(patterns, path, opts) {
    super(patterns, path, opts);
    this.results = new (0, $8f9843605d409b03$export$2e2bcd8739ae039)({
      signal: this.signal,
      objectMode: true,
    });
    this.results.on("drain", () => this.resume());
    this.results.on("resume", () => this.resume());
  }
  matchEmit(e) {
    this.results.write(e);
    if (!this.results.flowing) this.pause();
  }
  stream() {
    const target = this.path;
    if (target.isUnknown())
      target.lstat().then(() => {
        this.walkCB(target, this.patterns, () => this.results.end());
      });
    else this.walkCB(target, this.patterns, () => this.results.end());
    return this.results;
  }
  streamSync() {
    if (this.path.isUnknown()) this.path.lstatSync();
    this.walkCBSync(this.path, this.patterns, () => this.results.end());
    return this.results;
  }
}

// if no process global, just call it linux.
// so we default to case-sensitive, / separators
const $a7d3f9c6f47d49b4$var$defaultPlatform =
  typeof process === "object" && process && typeof process.platform === "string"
    ? process.platform
    : "linux";
class $a7d3f9c6f47d49b4$export$e1c4d8357a9b5598 {
  absolute;
  cwd;
  root;
  dot;
  dotRelative;
  follow;
  ignore;
  magicalBraces;
  mark;
  matchBase;
  maxDepth;
  nobrace;
  nocase;
  nodir;
  noext;
  noglobstar;
  pattern;
  platform;
  realpath;
  scurry;
  stat;
  signal;
  windowsPathsNoEscape;
  withFileTypes;
  /**
   * The options provided to the constructor.
   */ opts;
  /**
   * An array of parsed immutable {@link Pattern} objects.
   */ patterns;
  /**
   * All options are stored as properties on the `Glob` object.
   *
   * See {@link GlobOptions} for full options descriptions.
   *
   * Note that a previous `Glob` object can be passed as the
   * `GlobOptions` to another `Glob` instantiation to re-use settings
   * and caches with a new pattern.
   *
   * Traversal functions can be called multiple times to run the walk
   * again.
   */ constructor(pattern, opts) {
    this.withFileTypes = !!opts.withFileTypes;
    this.signal = opts.signal;
    this.follow = !!opts.follow;
    this.dot = !!opts.dot;
    this.dotRelative = !!opts.dotRelative;
    this.nodir = !!opts.nodir;
    this.mark = !!opts.mark;
    if (!opts.cwd) this.cwd = "";
    else if (opts.cwd instanceof URL || opts.cwd.startsWith("file://"))
      opts.cwd = (0, $hDD1p$fileURLToPath)(opts.cwd);
    this.cwd = opts.cwd || "";
    this.root = opts.root;
    this.magicalBraces = !!opts.magicalBraces;
    this.nobrace = !!opts.nobrace;
    this.noext = !!opts.noext;
    this.realpath = !!opts.realpath;
    this.absolute = opts.absolute;
    this.noglobstar = !!opts.noglobstar;
    this.matchBase = !!opts.matchBase;
    this.maxDepth =
      typeof opts.maxDepth === "number" ? opts.maxDepth : Infinity;
    this.stat = !!opts.stat;
    this.ignore = opts.ignore;
    if (this.withFileTypes && this.absolute !== undefined)
      throw new Error("cannot set absolute and withFileTypes:true");
    if (typeof pattern === "string") pattern = [pattern];
    this.windowsPathsNoEscape =
      !!opts.windowsPathsNoEscape || opts.allowWindowsEscape === false;
    if (this.windowsPathsNoEscape)
      pattern = pattern.map((p) => p.replace(/\\/g, "/"));
    if (this.matchBase) {
      if (opts.noglobstar)
        throw new TypeError("base matching requires globstar");
      pattern = pattern.map((p) => (p.includes("/") ? p : `./**/${p}`));
    }
    this.pattern = pattern;
    this.platform = opts.platform || $a7d3f9c6f47d49b4$var$defaultPlatform;
    this.opts = {
      ...opts,
      platform: this.platform,
    };
    if (opts.scurry) {
      this.scurry = opts.scurry;
      if (opts.nocase !== undefined && opts.nocase !== opts.scurry.nocase)
        throw new Error("nocase option contradicts provided scurry option");
    } else {
      const Scurry =
        opts.platform === "win32"
          ? (0, $9693cbad3f50557b$export$a0220c82ee548576)
          : opts.platform === "darwin"
          ? (0, $9693cbad3f50557b$export$533a18f6e39f5257)
          : opts.platform
          ? (0, $9693cbad3f50557b$export$89019861ba1f0ca0)
          : (0, $9693cbad3f50557b$export$da03c98b1969becc);
      this.scurry = new Scurry(this.cwd, {
        nocase: opts.nocase,
        fs: opts.fs,
      });
    }
    this.nocase = this.scurry.nocase;
    const mmo = {
      // default nocase based on platform
      ...opts,
      dot: this.dot,
      matchBase: this.matchBase,
      nobrace: this.nobrace,
      nocase: this.nocase,
      nocaseMagicOnly: true,
      nocomment: true,
      noext: this.noext,
      nonegate: true,
      optimizationLevel: 2,
      platform: this.platform,
      windowsPathsNoEscape: this.windowsPathsNoEscape,
      debug: !!this.opts.debug,
    };
    const mms = this.pattern.map(
      (p) => new (0, $0d8ee287c81875a0$export$cdceb28afdae3ea9)(p, mmo)
    );
    const [matchSet, globParts] = mms.reduce(
      (set, m) => {
        set[0].push(...m.set);
        set[1].push(...m.globParts);
        return set;
      },
      [[], []]
    );
    this.patterns = matchSet.map((set, i) => {
      return new (0, $f1eda55b9b67670f$export$47606a6ae3eaed8e)(
        set,
        globParts[i],
        0,
        this.platform
      );
    });
  }
  async walk() {
    // Walkers always return array of Path objects, so we just have to
    // coerce them into the right shape.  It will have already called
    // realpath() if the option was set to do so, so we know that's cached.
    // start out knowing the cwd, at least
    return [
      ...(await new (0, $70ca550a65561b05$export$d7e1bc779906c157)(
        this.patterns,
        this.scurry.cwd,
        {
          ...this.opts,
          maxDepth:
            this.maxDepth !== Infinity
              ? this.maxDepth + this.scurry.cwd.depth()
              : Infinity,
          platform: this.platform,
          nocase: this.nocase,
        }
      ).walk()),
    ];
  }
  walkSync() {
    return [
      ...new (0, $70ca550a65561b05$export$d7e1bc779906c157)(
        this.patterns,
        this.scurry.cwd,
        {
          ...this.opts,
          maxDepth:
            this.maxDepth !== Infinity
              ? this.maxDepth + this.scurry.cwd.depth()
              : Infinity,
          platform: this.platform,
          nocase: this.nocase,
        }
      ).walkSync(),
    ];
  }
  stream() {
    return new (0, $70ca550a65561b05$export$1a663810fc090d93)(
      this.patterns,
      this.scurry.cwd,
      {
        ...this.opts,
        maxDepth:
          this.maxDepth !== Infinity
            ? this.maxDepth + this.scurry.cwd.depth()
            : Infinity,
        platform: this.platform,
        nocase: this.nocase,
      }
    ).stream();
  }
  streamSync() {
    return new (0, $70ca550a65561b05$export$1a663810fc090d93)(
      this.patterns,
      this.scurry.cwd,
      {
        ...this.opts,
        maxDepth:
          this.maxDepth !== Infinity
            ? this.maxDepth + this.scurry.cwd.depth()
            : Infinity,
        platform: this.platform,
        nocase: this.nocase,
      }
    ).streamSync();
  }
  /**
   * Default sync iteration function. Returns a Generator that
   * iterates over the results.
   */ iterateSync() {
    return this.streamSync()[Symbol.iterator]();
  }
  [Symbol.iterator]() {
    return this.iterateSync();
  }
  /**
   * Default async iteration function. Returns an AsyncGenerator that
   * iterates over the results.
   */ iterate() {
    return this.stream()[Symbol.asyncIterator]();
  }
  [Symbol.asyncIterator]() {
    return this.iterate();
  }
}

const $18cd18b3c4b7ebaf$export$5827b259f9bc75ad = (pattern, options = {}) => {
  if (!Array.isArray(pattern)) pattern = [pattern];
  for (const p of pattern) {
    if (
      new (0, $0d8ee287c81875a0$export$cdceb28afdae3ea9)(p, options).hasMagic()
    )
      return true;
  }
  return false;
};

function $c27fd43c3128ace2$export$1cd6fcc327dcced6(pattern, options = {}) {
  return new (0, $a7d3f9c6f47d49b4$export$e1c4d8357a9b5598)(
    pattern,
    options
  ).streamSync();
}
function $c27fd43c3128ace2$export$35a98d5687b39067(pattern, options = {}) {
  return new (0, $a7d3f9c6f47d49b4$export$e1c4d8357a9b5598)(
    pattern,
    options
  ).stream();
}
function $c27fd43c3128ace2$export$42275ba87174c828(pattern, options = {}) {
  return new (0, $a7d3f9c6f47d49b4$export$e1c4d8357a9b5598)(
    pattern,
    options
  ).walkSync();
}
async function $c27fd43c3128ace2$export$442f1a04865e4790(
  pattern,
  options = {}
) {
  return new (0, $a7d3f9c6f47d49b4$export$e1c4d8357a9b5598)(
    pattern,
    options
  ).walk();
}
function $c27fd43c3128ace2$export$8a4b1ec4aab5a609(pattern, options = {}) {
  return new (0, $a7d3f9c6f47d49b4$export$e1c4d8357a9b5598)(
    pattern,
    options
  ).iterateSync();
}
function $c27fd43c3128ace2$export$92a34a48fc0f2337(pattern, options = {}) {
  return new (0, $a7d3f9c6f47d49b4$export$e1c4d8357a9b5598)(
    pattern,
    options
  ).iterate();
}
const $c27fd43c3128ace2$export$13dba9b86051d7d8 =
  $c27fd43c3128ace2$export$1cd6fcc327dcced6;
const $c27fd43c3128ace2$export$4938110305e6185f = Object.assign(
  $c27fd43c3128ace2$export$35a98d5687b39067,
  {
    sync: $c27fd43c3128ace2$export$1cd6fcc327dcced6,
  }
);
const $c27fd43c3128ace2$export$65bf8fd3304d501a =
  $c27fd43c3128ace2$export$8a4b1ec4aab5a609;
const $c27fd43c3128ace2$export$c1a059043cc9c119 = Object.assign(
  $c27fd43c3128ace2$export$92a34a48fc0f2337,
  {
    sync: $c27fd43c3128ace2$export$8a4b1ec4aab5a609,
  }
);
const $c27fd43c3128ace2$export$92d6409d68f0739a = Object.assign(
  $c27fd43c3128ace2$export$42275ba87174c828,
  {
    stream: $c27fd43c3128ace2$export$1cd6fcc327dcced6,
    iterate: $c27fd43c3128ace2$export$8a4b1ec4aab5a609,
  }
);
var /* c8 ignore stop */ $c27fd43c3128ace2$export$2e2bcd8739ae039 =
    Object.assign($c27fd43c3128ace2$export$442f1a04865e4790, {
      glob: $c27fd43c3128ace2$export$442f1a04865e4790,
      globSync: $c27fd43c3128ace2$export$42275ba87174c828,
      sync: $c27fd43c3128ace2$export$92d6409d68f0739a,
      globStream: $c27fd43c3128ace2$export$35a98d5687b39067,
      stream: $c27fd43c3128ace2$export$4938110305e6185f,
      globStreamSync: $c27fd43c3128ace2$export$1cd6fcc327dcced6,
      streamSync: $c27fd43c3128ace2$export$13dba9b86051d7d8,
      globIterate: $c27fd43c3128ace2$export$92a34a48fc0f2337,
      iterate: $c27fd43c3128ace2$export$c1a059043cc9c119,
      globIterateSync: $c27fd43c3128ace2$export$8a4b1ec4aab5a609,
      iterateSync: $c27fd43c3128ace2$export$65bf8fd3304d501a,
      Glob: $a7d3f9c6f47d49b4$export$e1c4d8357a9b5598,
      hasMagic: $18cd18b3c4b7ebaf$export$5827b259f9bc75ad,
      escape: $31a1de2fefb04f89$export$4e7f196112fea3c5,
      unescape: $9a5d707f365da16b$export$e8bacd2802a88316,
    });

const $ca99d95c14c87147$var$parser = new (0,
/*@__PURE__*/ $parcel$interopDefault($lVwi9))();
$ca99d95c14c87147$var$parser.setLanguage(
  (0, /*@__PURE__*/ $parcel$interopDefault($03d9652d795660b5$exports))
);
const $ca99d95c14c87147$var$identifyMutations = (fileName) => {
  const sourceCode = (0, $hDD1p$nodefs).readFileSync(fileName, "utf8");
  console.log("identifyng mutations in", sourceCode);
  const tree = $ca99d95c14c87147$var$parser.parse(sourceCode);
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
        fileName: fileName,
        type: "binary_expression",
        text: cursor.nodeText,
        index: cursor.currentNode.startIndex,
      };
      const id = $ca99d95c14c87147$var$getMutationHash(mutationInfo);
      mutations[`${id}`] = {
        id: id,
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
      cursor.currentNode.nextSibling;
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
const $ca99d95c14c87147$var$mutateAndTest = async (mutations, fileName) => {
  const sourceCode = (0, $hDD1p$nodefs).readFileSync(fileName, "utf8");
  // console.log(sourceCode);
  const tree = $ca99d95c14c87147$var$parser.parse(sourceCode);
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
    (0, $hDD1p$nodefs).writeFileSync(fileName, mutatedSourceCode);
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
    const testSucceeded = await $ca99d95c14c87147$var$executeScript(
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
      if (ifStatement.issueCreated) {
        const issueKey = ifStatement.issueCreated
          .split("issues/")[1]
          .replaceAll(/\n/g, "");
        console.log("closing issue ", issueKey);
        await $ca99d95c14c87147$var$executeScript(`gh issue close ${issueKey}`);
      }
      // todo: close issue if there was already one made previously
    }
    (0, $hDD1p$nodefs).writeFileSync(fileName, sourceCode);
  }
  return mutations;
};
const $ca99d95c14c87147$var$executeScript = async (script) =>
  new Promise((resolve) => {
    (0, $hDD1p$exec)(script, (error, stdout, stderr) => {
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
const $ca99d95c14c87147$var$processMutationResults = async (mutations) => {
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
    const issueCreated = await $ca99d95c14c87147$var$executeScript(
      `gh issue create --title "Mutation survived in ${mutation.fileName} (${
        mutation.id
      })" --body "${$ca99d95c14c87147$var$getIssueBody(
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
const $ca99d95c14c87147$var$getIssueBody = (mutation) => {
  return `Parse location ${mutation.index}
      
	  ${mutation.text}


		`.replaceAll(`"`, `'`);
};
const $ca99d95c14c87147$var$mergeMutations = (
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
const $ca99d95c14c87147$var$closeObsoleteIssues = async (mutations) => {
  const existingIssues = await $ca99d95c14c87147$var$executeScript(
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
      await $ca99d95c14c87147$var$executeScript(`gh issue close ${issueKey}`);
    } else {
      const mutationKey = Object.keys(mutations).find((mutationKey) =>
        issue.includes(mutationKey)
      );
      const issueKey = issue.split("	")[0];
      console.log(
        `issue ${issueKey} exists for mutation`,
        mutations[mutationKey]
      );
      const existingIssue = await $ca99d95c14c87147$var$executeScript(
        `gh issue edit ${issueKey} --body "${$ca99d95c14c87147$var$getIssueBody(
          mutations[mutationKey]
        )}"`
      );
    }
    // todo: remove these from mutations json too?
  }
};
const $ca99d95c14c87147$var$getMutationHash = (mutation) =>
  (0, $hDD1p$crypto)
    .createHash("md5")
    .update(
      `${mutation.index}-${mutation.fileName}-${mutation.type}-${mutation.text}`
    )
    .digest("hex");
console.log("before iffe");
(async () => {
  const fileName = "./test/source.js";
  const sourceFiles = await (0, $c27fd43c3128ace2$export$2e2bcd8739ae039)(
    "**/test/!(*.test).js",
    {
      ignore: "node_modules/**",
    }
  );
  console.log("sourceFiles", sourceFiles);
  const existingMutations = JSON.parse(
    (0, $hDD1p$nodefs).readFileSync("./mutations.json", "utf-8")
  );
  // todo: check if the open issues linked to these existingMutations are still open
  let newMutations = {};
  for (const fileName of sourceFiles)
    newMutations = {
      ...newMutations,
      ...$ca99d95c14c87147$var$identifyMutations(fileName),
    };
  console.log("merging old and new mutations");
  const mutations = $ca99d95c14c87147$var$mergeMutations(
    existingMutations,
    newMutations
  );
  const oldMutations = Object.keys(existingMutations).filter(
    (existingKey) => !Object.keys(newMutations).includes(existingKey)
  );
  console.log("old mutations", oldMutations);
  for (const oldMutation of oldMutations) delete mutations[oldMutation];
  (0, $hDD1p$nodefs).writeFileSync(
    "./mutations.json",
    JSON.stringify(mutations, null, 2)
  );
  console.log(mutations);
  console.log("mutating ifs");
  const mutationsWithResults = await $ca99d95c14c87147$var$mutateAndTest(
    mutations,
    fileName
  );
  (0, $hDD1p$nodefs).writeFileSync(
    "./mutations.json",
    JSON.stringify(mutationsWithResults, null, 2)
  );
  const mutationsAfterIssueCreation =
    await $ca99d95c14c87147$var$processMutationResults(mutationsWithResults);
  await $ca99d95c14c87147$var$closeObsoleteIssues(mutationsAfterIssueCreation);
  (0, $hDD1p$nodefs).writeFileSync(
    "./mutations.json",
    JSON.stringify(mutationsAfterIssueCreation, null, 2)
  );
})();

//# sourceMappingURL=main.js.map
