#!/usr/bin/env node
var $7bVUU$util = require('util'),
  $7bVUU$nodefs = require('node:fs'),
  $7bVUU$nodechild_process = require('node:child_process'),
  $7bVUU$nodecrypto = require('node:crypto'),
  $7bVUU$url = require('url'),
  $7bVUU$path = require('path'),
  $7bVUU$fs = require('fs'),
  $7bVUU$fspromises = require('fs/promises'),
  $7bVUU$events = require('events'),
  $7bVUU$stream = require('stream'),
  $7bVUU$string_decoder = require('string_decoder'),
  $7bVUU$nodepath = require('node:path');
function $parcel$interopDefault(e) {
  return e && e.__esModule ? e.default : e;
}
var $parcel$global =
    'undefined' != typeof globalThis
      ? globalThis
      : 'undefined' != typeof self
      ? self
      : 'undefined' != typeof window
      ? window
      : 'undefined' != typeof global
      ? global
      : {},
  $parcel$modules = {},
  $parcel$inits = {},
  parcelRequire = $parcel$global.parcelRequire33ce;
null == parcelRequire &&
  ((parcelRequire = function (e) {
    if (e in $parcel$modules) return $parcel$modules[e].exports;
    if (e in $parcel$inits) {
      var t = $parcel$inits[e];
      delete $parcel$inits[e];
      var r = { id: e, exports: {} };
      return (
        ($parcel$modules[e] = r), t.call(r.exports, r, r.exports), r.exports
      );
    }
    var a = new Error("Cannot find module '" + e + "'");
    throw ((a.code = 'MODULE_NOT_FOUND'), a);
  }),
  (parcelRequire.register = function (e, t) {
    $parcel$inits[e] = t;
  }),
  ($parcel$global.parcelRequire33ce = parcelRequire)),
  parcelRequire.register('j5ndy', function (module, exports) {
    let binding;
    try {
      binding = $de507e7a34be48d3$import$ec48ffe56a7f0be;
    } catch (e) {
      try {
        binding = $de507e7a34be48d3$import$21b02283f5e34e08;
      } catch (t) {
        throw e;
      }
    }
    const {
        Query: Query,
        Parser: Parser,
        NodeMethods: NodeMethods,
        Tree: Tree,
        TreeCursor: TreeCursor,
      } = binding,
      { rootNode: rootNode, edit: edit } = Tree.prototype;
    Object.defineProperty(Tree.prototype, 'rootNode', {
      get() {
        return unmarshalNode(rootNode.call(this), this);
      },
    }),
      (Tree.prototype.edit = function (e) {
        edit.call(
          this,
          e.startPosition.row,
          e.startPosition.column,
          e.oldEndPosition.row,
          e.oldEndPosition.column,
          e.newEndPosition.row,
          e.newEndPosition.column,
          e.startIndex,
          e.oldEndIndex,
          e.newEndIndex,
        );
      }),
      (Tree.prototype.walk = function () {
        return this.rootNode.walk();
      });
    class SyntaxNode {
      constructor(e) {
        this.tree = e;
      }
      [$7bVUU$util.inspect.custom]() {
        return (
          this.constructor.name +
          ' {\n  type: ' +
          this.type +
          ',\n  startPosition: ' +
          pointToString(this.startPosition) +
          ',\n  endPosition: ' +
          pointToString(this.endPosition) +
          ',\n  childCount: ' +
          this.childCount +
          ',\n}'
        );
      }
      get type() {
        return marshalNode(this), NodeMethods.type(this.tree);
      }
      get typeId() {
        return marshalNode(this), NodeMethods.typeId(this.tree);
      }
      get isNamed() {
        return marshalNode(this), NodeMethods.isNamed(this.tree);
      }
      get text() {
        return this.tree.getText(this);
      }
      get startPosition() {
        return (
          marshalNode(this),
          NodeMethods.startPosition(this.tree),
          unmarshalPoint()
        );
      }
      get endPosition() {
        return (
          marshalNode(this),
          NodeMethods.endPosition(this.tree),
          unmarshalPoint()
        );
      }
      get startIndex() {
        return marshalNode(this), NodeMethods.startIndex(this.tree);
      }
      get endIndex() {
        return marshalNode(this), NodeMethods.endIndex(this.tree);
      }
      get parent() {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.parent(this.tree), this.tree)
        );
      }
      get children() {
        return (
          marshalNode(this),
          unmarshalNodes(NodeMethods.children(this.tree), this.tree)
        );
      }
      get namedChildren() {
        return (
          marshalNode(this),
          unmarshalNodes(NodeMethods.namedChildren(this.tree), this.tree)
        );
      }
      get childCount() {
        return marshalNode(this), NodeMethods.childCount(this.tree);
      }
      get namedChildCount() {
        return marshalNode(this), NodeMethods.namedChildCount(this.tree);
      }
      get firstChild() {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.firstChild(this.tree), this.tree)
        );
      }
      get firstNamedChild() {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.firstNamedChild(this.tree), this.tree)
        );
      }
      get lastChild() {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.lastChild(this.tree), this.tree)
        );
      }
      get lastNamedChild() {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.lastNamedChild(this.tree), this.tree)
        );
      }
      get nextSibling() {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.nextSibling(this.tree), this.tree)
        );
      }
      get nextNamedSibling() {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.nextNamedSibling(this.tree), this.tree)
        );
      }
      get previousSibling() {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.previousSibling(this.tree), this.tree)
        );
      }
      get previousNamedSibling() {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.previousNamedSibling(this.tree), this.tree)
        );
      }
      hasChanges() {
        return marshalNode(this), NodeMethods.hasChanges(this.tree);
      }
      hasError() {
        return marshalNode(this), NodeMethods.hasError(this.tree);
      }
      isMissing() {
        return marshalNode(this), NodeMethods.isMissing(this.tree);
      }
      toString() {
        return marshalNode(this), NodeMethods.toString(this.tree);
      }
      child(e) {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.child(this.tree, e), this.tree)
        );
      }
      namedChild(e) {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.namedChild(this.tree, e), this.tree)
        );
      }
      firstChildForIndex(e) {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.firstChildForIndex(this.tree, e), this.tree)
        );
      }
      firstNamedChildForIndex(e) {
        return (
          marshalNode(this),
          unmarshalNode(
            NodeMethods.firstNamedChildForIndex(this.tree, e),
            this.tree,
          )
        );
      }
      namedDescendantForIndex(e, t) {
        return (
          marshalNode(this),
          null == t && (t = e),
          unmarshalNode(
            NodeMethods.namedDescendantForIndex(this.tree, e, t),
            this.tree,
          )
        );
      }
      descendantForIndex(e, t) {
        return (
          marshalNode(this),
          null == t && (t = e),
          unmarshalNode(
            NodeMethods.descendantForIndex(this.tree, e, t),
            this.tree,
          )
        );
      }
      descendantsOfType(e, t, r) {
        return (
          marshalNode(this),
          'string' == typeof e && (e = [e]),
          unmarshalNodes(
            NodeMethods.descendantsOfType(this.tree, e, t, r),
            this.tree,
          )
        );
      }
      namedDescendantForPosition(e, t) {
        return (
          marshalNode(this),
          null == t && (t = e),
          unmarshalNode(
            NodeMethods.namedDescendantForPosition(this.tree, e, t),
            this.tree,
          )
        );
      }
      descendantForPosition(e, t) {
        return (
          marshalNode(this),
          null == t && (t = e),
          unmarshalNode(
            NodeMethods.descendantForPosition(this.tree, e, t),
            this.tree,
          )
        );
      }
      closest(e) {
        return (
          marshalNode(this),
          'string' == typeof e && (e = [e]),
          unmarshalNode(NodeMethods.closest(this.tree, e), this.tree)
        );
      }
      walk() {
        marshalNode(this);
        const e = NodeMethods.walk(this.tree);
        return (e.tree = this.tree), e;
      }
    }
    const { parse: parse, setLanguage: setLanguage } = Parser.prototype,
      languageSymbol = Symbol('parser.language');
    (Parser.prototype.setLanguage = function (e) {
      return (
        setLanguage.call(this, e),
        (this[languageSymbol] = e),
        e.nodeSubclasses || initializeLanguageNodeClasses(e),
        this
      );
    }),
      (Parser.prototype.getLanguage = function (e) {
        return this[languageSymbol] || null;
      }),
      (Parser.prototype.parse = function (
        e,
        t,
        { bufferSize: r, includedRanges: a } = {},
      ) {
        let s,
          i = e;
        if ('string' == typeof e) {
          const t = e;
          (e = (e, r) => t.slice(e)), (s = getTextFromString);
        } else s = getTextFromFunction;
        const n = parse.call(this, e, t, r, a);
        return (
          n &&
            ((n.input = i), (n.getText = s), (n.language = this.getLanguage())),
          n
        );
      });
    const {
      startPosition: startPosition,
      endPosition: endPosition,
      currentNode: currentNode,
      reset: reset,
    } = TreeCursor.prototype;
    Object.defineProperties(TreeCursor.prototype, {
      currentNode: {
        get() {
          return unmarshalNode(currentNode.call(this), this.tree);
        },
      },
      startPosition: {
        get() {
          return startPosition.call(this), unmarshalPoint();
        },
      },
      endPosition: {
        get() {
          return endPosition.call(this), unmarshalPoint();
        },
      },
      nodeText: {
        get() {
          return this.tree.getText(this);
        },
      },
    }),
      (TreeCursor.prototype.reset = function (e) {
        marshalNode(e), reset.call(this);
      });
    const { _matches: _matches, _captures: _captures } = Query.prototype,
      PREDICATE_STEP_TYPE = { DONE: 0, CAPTURE: 1, STRING: 2 },
      ZERO_POINT = { row: 0, column: 0 };
    function getTextFromString(e) {
      return this.input.substring(e.startIndex, e.endIndex);
    }
    function getTextFromFunction({ startIndex: e, endIndex: t }) {
      const { input: r } = this;
      let a = '';
      const s = t - e;
      for (; a.length < s; ) {
        a += r(e + a.length);
      }
      return a.substr(0, s);
    }
    (Query.prototype._init = function () {
      const e = this._getPredicates(),
        t = e.length,
        r = new Array(t),
        a = new Array(t),
        s = new Array(t),
        i = new Array(t);
      for (let t = 0; t < e.length; t++) {
        i[t] = [];
        for (let n = 0; n < e[t].length; n++) {
          const d = e[t][n],
            p = d.length / 2;
          if (d[0] !== PREDICATE_STEP_TYPE.STRING)
            throw new Error('Predicates must begin with a literal value');
          const l = d[1];
          let u = !0;
          switch (l) {
            case 'not-eq?':
              u = !1;
            case 'eq?':
              if (3 !== p)
                throw new Error(
                  'Wrong number of arguments to `#eq?` predicate. Expected 2, got ' +
                    (p - 1),
                );
              if (d[2] !== PREDICATE_STEP_TYPE.CAPTURE)
                throw new Error(
                  `First argument of \`#eq?\` predicate must be a capture. Got "${d[3]}"`,
                );
              if (d[4] === PREDICATE_STEP_TYPE.CAPTURE) {
                const e = d[3],
                  r = d[5];
                i[t].push(function (t) {
                  let a, s;
                  for (const i of t)
                    i.name === e && (a = i.node), i.name === r && (s = i.node);
                  return (
                    void 0 === a || void 0 === s || (a.text === s.text) === u
                  );
                });
              } else {
                const e = d[3],
                  r = d[5];
                i[t].push(function (t) {
                  for (const a of t)
                    if (a.name === e) return (a.node.text === r) === u;
                  return !0;
                });
              }
              break;
            case 'match?':
              if (3 !== p)
                throw new Error(
                  `Wrong number of arguments to \`#match?\` predicate. Expected 2, got ${
                    p - 1
                  }.`,
                );
              if (d[2] !== PREDICATE_STEP_TYPE.CAPTURE)
                throw new Error(
                  `First argument of \`#match?\` predicate must be a capture. Got "${d[3]}".`,
                );
              if (d[4] !== PREDICATE_STEP_TYPE.STRING)
                throw new Error(
                  `Second argument of \`#match?\` predicate must be a string. Got @${d[5]}.`,
                );
              const e = d[3],
                n = new RegExp(d[5]);
              i[t].push(function (t) {
                for (const r of t) if (r.name === e) return n.test(r.node.text);
                return !0;
              });
              break;
            case 'set!':
              if (p < 2 || p > 3)
                throw new Error(
                  `Wrong number of arguments to \`#set!\` predicate. Expected 1 or 2. Got ${
                    p - 1
                  }.`,
                );
              if (
                d.some((e, t) => t % 2 != 1 && e !== PREDICATE_STEP_TYPE.STRING)
              )
                throw new Error(
                  'Arguments to `#set!` predicate must be a strings.".',
                );
              r[t] || (r[t] = {}), (r[t][d[3]] = d[4] ? d[5] : null);
              break;
            case 'is?':
            case 'is-not?':
              if (p < 2 || p > 3)
                throw new Error(
                  `Wrong number of arguments to \`#${l}\` predicate. Expected 1 or 2. Got ${
                    p - 1
                  }.`,
                );
              if (
                d.some((e, t) => t % 2 != 1 && e !== PREDICATE_STEP_TYPE.STRING)
              )
                throw new Error(
                  `Arguments to \`#${l}\` predicate must be a strings.".`,
                );
              const o = 'is?' === l ? a : s;
              o[t] || (o[t] = {}), (o[t][d[3]] = d[4] ? d[5] : null);
              break;
            default:
              throw new Error(`Unknown query predicate \`#${d[1]}\``);
          }
        }
      }
      (this.predicates = Object.freeze(i)),
        (this.setProperties = Object.freeze(r)),
        (this.assertedProperties = Object.freeze(a)),
        (this.refutedProperties = Object.freeze(s));
    }),
      (Query.prototype.matches = function (e, t = ZERO_POINT, r = ZERO_POINT) {
        marshalNode(e);
        const [a, s] = _matches.call(
            this,
            e.tree,
            t.row,
            t.column,
            r.row,
            r.column,
          ),
          i = unmarshalNodes(s, e.tree),
          n = [];
        let d = 0,
          p = 0;
        for (; d < a.length; ) {
          const e = a[d++],
            t = [];
          for (; d < a.length && 'string' == typeof a[d]; ) {
            const e = a[d++];
            t.push({ name: e, node: i[p++] });
          }
          if (this.predicates[e].every((e) => e(t))) {
            const r = { pattern: e, captures: t },
              a = this.setProperties[e],
              s = this.assertedProperties[e],
              i = this.refutedProperties[e];
            a && (r.setProperties = a),
              s && (r.assertedProperties = s),
              i && (r.refutedProperties = i),
              n.push(r);
          }
        }
        return n;
      }),
      (Query.prototype.captures = function (e, t = ZERO_POINT, r = ZERO_POINT) {
        marshalNode(e);
        const [a, s] = _captures.call(
            this,
            e.tree,
            t.row,
            t.column,
            r.row,
            r.column,
          ),
          i = unmarshalNodes(s, e.tree),
          n = [];
        let d = 0,
          p = 0;
        for (; d < a.length; ) {
          const e = a[d++],
            t = a[d++],
            r = [];
          for (; d < a.length && 'string' == typeof a[d]; ) {
            const e = a[d++];
            r.push({ name: e, node: i[p++] });
          }
          if (this.predicates[e].every((e) => e(r))) {
            const a = r[t],
              s = this.setProperties[e],
              i = this.assertedProperties[e],
              d = this.refutedProperties[e];
            s && (a.setProperties = s),
              i && (a.assertedProperties = i),
              d && (a.refutedProperties = d),
              n.push(a);
          }
        }
        return n;
      });
    const { pointTransferArray: pointTransferArray } = binding,
      NODE_FIELD_COUNT = 6,
      ERROR_TYPE_ID = 65535;
    function getID(e, t) {
      const r = BigInt(e[t]);
      return (BigInt(e[t + 1]) << 32n) + r;
    }
    function unmarshalNode(e, t, r = 0, a = null) {
      if ('object' == typeof e) {
        return e;
      }
      const s = e,
        i = s === ERROR_TYPE_ID ? SyntaxNode : t.language.nodeSubclasses[s],
        { nodeTransferArray: n } = binding,
        d = getID(n, r);
      if (0n === d) return null;
      let p;
      if (a && (p = a.get(d))) return p;
      const l = new i(t);
      for (let e = 0; e < NODE_FIELD_COUNT; e++) l[e] = n[r + e];
      return a ? a.set(d, l) : t._cacheNode(l), l;
    }
    function unmarshalNodes(e, t) {
      const r = new Map();
      let a = 0;
      for (let s = 0, { length: i } = e; s < i; s++) {
        const i = unmarshalNode(e[s], t, a, r);
        i !== e[s] && ((e[s] = i), (a += NODE_FIELD_COUNT));
      }
      return t._cacheNodes(Array.from(r.values())), e;
    }
    function marshalNode(e) {
      const { nodeTransferArray: t } = binding;
      for (let r = 0; r < NODE_FIELD_COUNT; r++) t[r] = e[r];
    }
    function unmarshalPoint() {
      return { row: pointTransferArray[0], column: pointTransferArray[1] };
    }
    function pointToString(e) {
      return `{row: ${e.row}, column: ${e.column}}`;
    }
    function initializeLanguageNodeClasses(language) {
      const nodeTypeNamesById = binding.getNodeTypeNamesById(language),
        nodeFieldNamesById = binding.getNodeFieldNamesById(language),
        nodeTypeInfo = language.nodeTypeInfo || [],
        nodeSubclasses = [];
      for (let id = 0, n = nodeTypeNamesById.length; id < n; id++) {
        nodeSubclasses[id] = SyntaxNode;
        const typeName = nodeTypeNamesById[id];
        if (!typeName) continue;
        const typeInfo = nodeTypeInfo.find(
          (e) => e.named && e.type === typeName,
        );
        if (!typeInfo) continue;
        const fieldNames = [];
        let classBody = '\n';
        if (typeInfo.fields)
          for (const e in typeInfo.fields) {
            const t = nodeFieldNamesById.indexOf(e);
            if (-1 !== t)
              if (typeInfo.fields[e].multiple) {
                const r = camelCase(e) + 'Nodes';
                fieldNames.push(r),
                  (classBody +=
                    `\n            get ${r}() {\n              marshalNode(this);\n              return unmarshalNodes(NodeMethods.childNodesForFieldId(this.tree, ${t}), this.tree);\n            }\n          `.replace(
                      /\s+/g,
                      ' ',
                    ) + '\n');
              } else {
                const r = camelCase(e, !1) + 'Node';
                fieldNames.push(r),
                  (classBody +=
                    `\n            get ${r}() {\n              marshalNode(this);\n              return unmarshalNode(NodeMethods.childNodeForFieldId(this.tree, ${t}), this.tree);\n            }\n          `.replace(
                      /\s+/g,
                      ' ',
                    ) + '\n');
              }
          }
        const className = camelCase(typeName, !0) + 'Node',
          nodeSubclass = eval(
            `class ${className} extends SyntaxNode {${classBody}}; ${className}`,
          );
        (nodeSubclass.prototype.type = typeName),
          (nodeSubclass.prototype.fields = Object.freeze(fieldNames.sort())),
          (nodeSubclasses[id] = nodeSubclass);
      }
      language.nodeSubclasses = nodeSubclasses;
    }
    function camelCase(e, t) {
      return (
        (e = e.replace(/_(\w)/g, (e, t) => t.toUpperCase())),
        t && (e = e[0].toUpperCase() + e.slice(1)),
        e
      );
    }
    (module.exports = Parser),
      (module.exports.Query = Query),
      (module.exports.Tree = Tree),
      (module.exports.SyntaxNode = SyntaxNode),
      (module.exports.TreeCursor = TreeCursor);
  }),
  parcelRequire.register('nheQR', function (e, t) {
    e.exports = JSON.parse(
      '[{"type":"declaration","named":true,"subtypes":[{"type":"class_declaration","named":true},{"type":"function_declaration","named":true},{"type":"generator_function_declaration","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]},{"type":"expression","named":true,"subtypes":[{"type":"assignment_expression","named":true},{"type":"augmented_assignment_expression","named":true},{"type":"await_expression","named":true},{"type":"binary_expression","named":true},{"type":"glimmer_template","named":true},{"type":"jsx_element","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"new_expression","named":true},{"type":"primary_expression","named":true},{"type":"ternary_expression","named":true},{"type":"unary_expression","named":true},{"type":"update_expression","named":true},{"type":"yield_expression","named":true}]},{"type":"pattern","named":true,"subtypes":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},{"type":"primary_expression","named":true,"subtypes":[{"type":"array","named":true},{"type":"arrow_function","named":true},{"type":"call_expression","named":true},{"type":"class","named":true},{"type":"false","named":true},{"type":"function","named":true},{"type":"generator_function","named":true},{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"meta_property","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"object","named":true},{"type":"parenthesized_expression","named":true},{"type":"regex","named":true},{"type":"string","named":true},{"type":"subscript_expression","named":true},{"type":"super","named":true},{"type":"template_string","named":true},{"type":"this","named":true},{"type":"true","named":true},{"type":"undefined","named":true}]},{"type":"statement","named":true,"subtypes":[{"type":"break_statement","named":true},{"type":"continue_statement","named":true},{"type":"debugger_statement","named":true},{"type":"declaration","named":true},{"type":"do_statement","named":true},{"type":"empty_statement","named":true},{"type":"export_statement","named":true},{"type":"expression_statement","named":true},{"type":"for_in_statement","named":true},{"type":"for_statement","named":true},{"type":"if_statement","named":true},{"type":"import_statement","named":true},{"type":"labeled_statement","named":true},{"type":"return_statement","named":true},{"type":"statement_block","named":true},{"type":"switch_statement","named":true},{"type":"throw_statement","named":true},{"type":"try_statement","named":true},{"type":"while_statement","named":true},{"type":"with_statement","named":true}]},{"type":"arguments","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"arrow_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":false,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"augmented_assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"%=","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+=","named":false},{"type":"-=","named":false},{"type":"/=","named":false},{"type":"<<=","named":false},{"type":">>=","named":false},{"type":">>>=","named":false},{"type":"??=","named":false},{"type":"^=","named":false},{"type":"|=","named":false},{"type":"||=","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"await_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"binary_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"private_property_identifier","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!=","named":false},{"type":"!==","named":false},{"type":"%","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"/","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>>","named":false},{"type":"??","named":false},{"type":"^","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"|","named":false},{"type":"||","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"break_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"call_expression","named":true,"fields":{"arguments":{"multiple":false,"required":true,"types":[{"type":"arguments","named":true},{"type":"template_string","named":true}]},"function":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]}}},{"type":"catch_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]}}},{"type":"class","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_body","named":true,"fields":{"member":{"multiple":true,"required":false,"types":[{"type":"class_static_block","named":true},{"type":"field_definition","named":true},{"type":"method_definition","named":true}]},"template":{"multiple":true,"required":false,"types":[{"type":"glimmer_template","named":true}]}}},{"type":"class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_heritage","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"class_static_block","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"computed_property_name","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"continue_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"debugger_statement","named":true,"fields":{}},{"type":"decorator","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true}]}},{"type":"do_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"else_clause","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"empty_statement","named":true,"fields":{}},{"type":"export_clause","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"export_specifier","named":true}]}},{"type":"export_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"export_statement","named":true,"fields":{"declaration":{"multiple":false,"required":false,"types":[{"type":"declaration","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"export_clause","named":true},{"type":"namespace_export","named":true}]}},{"type":"expression_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"field_definition","named":true,"fields":{"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"property":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"finally_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"for_in_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"kind":{"multiple":false,"required":false,"types":[{"type":"const","named":false},{"type":"let","named":false},{"type":"var","named":false}]},"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"in","named":false},{"type":"of","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"for_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true}]},"increment":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"initializer":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]}}},{"type":"formal_parameters","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"generator_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"generator_function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"glimmer_closing_tag","named":true,"fields":{}},{"type":"glimmer_opening_tag","named":true,"fields":{}},{"type":"glimmer_template","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_closing_tag","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_opening_tag","named":true}]}}},{"type":"if_statement","named":true,"fields":{"alternative":{"multiple":false,"required":false,"types":[{"type":"else_clause","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}}},{"type":"import","named":true,"fields":{}},{"type":"import_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"named_imports","named":true},{"type":"namespace_import","named":true}]}},{"type":"import_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"import_statement","named":true,"fields":{"source":{"multiple":false,"required":true,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"import_clause","named":true}]}},{"type":"jsx_attribute","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_namespace_name","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},{"type":"jsx_closing_element","named":true,"fields":{"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]}}},{"type":"jsx_element","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_closing_element","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_opening_element","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true},{"type":"spread_element","named":true}]}},{"type":"jsx_namespace_name","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"jsx_opening_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]}}},{"type":"jsx_self_closing_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]}}},{"type":"jsx_text","named":true,"fields":{}},{"type":"labeled_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"label":{"multiple":false,"required":true,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"lexical_declaration","named":true,"fields":{"kind":{"multiple":false,"required":true,"types":[{"type":"const","named":false},{"type":"let","named":false}]}},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"member_expression","named":true,"fields":{"object":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]},"property":{"multiple":false,"required":false,"types":[{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"property_identifier","named":true}]}},{"type":"meta_property","named":true,"fields":{}},{"type":"method_definition","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"named_imports","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"import_specifier","named":true}]}},{"type":"namespace_export","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}},{"type":"namespace_import","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"new_expression","named":true,"fields":{"arguments":{"multiple":false,"required":false,"types":[{"type":"arguments","named":true}]},"constructor":{"multiple":false,"required":true,"types":[{"type":"new_expression","named":true},{"type":"primary_expression","named":true}]}}},{"type":"object","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"pair","named":true},{"type":"shorthand_property_identifier","named":true},{"type":"spread_element","named":true}]}},{"type":"object_assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"object_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"object_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"object_assignment_pattern","named":true},{"type":"pair_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]}},{"type":"pair","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"pair_pattern","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}}},{"type":"parenthesized_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"program","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"hash_bang_line","named":true},{"type":"statement","named":true}]}},{"type":"regex","named":true,"fields":{"flags":{"multiple":false,"required":false,"types":[{"type":"regex_flags","named":true}]},"pattern":{"multiple":false,"required":true,"types":[{"type":"regex_pattern","named":true}]}}},{"type":"rest_pattern","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]}},{"type":"return_statement","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"sequence_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"spread_element","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"statement_block","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"string_fragment","named":true}]}},{"type":"subscript_expression","named":true,"fields":{"index":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]}}},{"type":"switch_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"switch_case","named":true},{"type":"switch_default","named":true}]}},{"type":"switch_case","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"switch_default","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}}},{"type":"switch_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"switch_body","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"template_string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"template_substitution","named":true}]}},{"type":"template_substitution","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"ternary_expression","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"throw_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"try_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"finalizer":{"multiple":false,"required":false,"types":[{"type":"finally_clause","named":true}]},"handler":{"multiple":false,"required":false,"types":[{"type":"catch_clause","named":true}]}}},{"type":"unary_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"delete","named":false},{"type":"typeof","named":false},{"type":"void","named":false},{"type":"~","named":false}]}}},{"type":"update_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"++","named":false},{"type":"--","named":false}]}}},{"type":"variable_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"variable_declarator","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"while_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"with_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"yield_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"!","named":false},{"type":"!=","named":false},{"type":"!==","named":false},{"type":"\\"","named":false},{"type":"${","named":false},{"type":"%","named":false},{"type":"%=","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"\'","named":false},{"type":"(","named":false},{"type":")","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+","named":false},{"type":"++","named":false},{"type":"+=","named":false},{"type":",","named":false},{"type":"-","named":false},{"type":"--","named":false},{"type":"-=","named":false},{"type":".","named":false},{"type":"...","named":false},{"type":"/","named":false},{"type":"/=","named":false},{"type":"/>","named":false},{"type":":","named":false},{"type":";","named":false},{"type":"<","named":false},{"type":"</","named":false},{"type":"</template>","named":false},{"type":"<<","named":false},{"type":"<<=","named":false},{"type":"<=","named":false},{"type":"<template>","named":false},{"type":"=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":"=>","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>=","named":false},{"type":">>>","named":false},{"type":">>>=","named":false},{"type":"?","named":false},{"type":"??","named":false},{"type":"??=","named":false},{"type":"@","named":false},{"type":"[","named":false},{"type":"]","named":false},{"type":"^","named":false},{"type":"^=","named":false},{"type":"`","named":false},{"type":"as","named":false},{"type":"async","named":false},{"type":"await","named":false},{"type":"break","named":false},{"type":"case","named":false},{"type":"catch","named":false},{"type":"class","named":false},{"type":"comment","named":true},{"type":"const","named":false},{"type":"continue","named":false},{"type":"debugger","named":false},{"type":"default","named":false},{"type":"delete","named":false},{"type":"do","named":false},{"type":"else","named":false},{"type":"escape_sequence","named":true},{"type":"export","named":false},{"type":"extends","named":false},{"type":"false","named":true},{"type":"finally","named":false},{"type":"for","named":false},{"type":"from","named":false},{"type":"function","named":false},{"type":"get","named":false},{"type":"hash_bang_line","named":true},{"type":"identifier","named":true},{"type":"if","named":false},{"type":"import","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"let","named":false},{"type":"new","named":false},{"type":"null","named":true},{"type":"number","named":true},{"type":"of","named":false},{"type":"optional_chain","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"regex_flags","named":true},{"type":"regex_pattern","named":true},{"type":"return","named":false},{"type":"set","named":false},{"type":"shorthand_property_identifier","named":true},{"type":"shorthand_property_identifier_pattern","named":true},{"type":"statement_identifier","named":true},{"type":"static","named":false},{"type":"static get","named":false},{"type":"string_fragment","named":true},{"type":"super","named":true},{"type":"switch","named":false},{"type":"target","named":false},{"type":"this","named":true},{"type":"throw","named":false},{"type":"true","named":true},{"type":"try","named":false},{"type":"typeof","named":false},{"type":"undefined","named":true},{"type":"var","named":false},{"type":"void","named":false},{"type":"while","named":false},{"type":"with","named":false},{"type":"yield","named":false},{"type":"{","named":false},{"type":"|","named":false},{"type":"|=","named":false},{"type":"||","named":false},{"type":"||=","named":false},{"type":"}","named":false},{"type":"~","named":false}]',
    );
  }),
  parcelRequire.register('7cpIH', function (e, t) {
    e.exports = JSON.parse(
      '[{"type":"_primary_type","named":true,"subtypes":[{"type":"array_type","named":true},{"type":"conditional_type","named":true},{"type":"existential_type","named":true},{"type":"flow_maybe_type","named":true},{"type":"generic_type","named":true},{"type":"index_type_query","named":true},{"type":"intersection_type","named":true},{"type":"literal_type","named":true},{"type":"lookup_type","named":true},{"type":"nested_type_identifier","named":true},{"type":"object_type","named":true},{"type":"parenthesized_type","named":true},{"type":"predefined_type","named":true},{"type":"template_literal_type","named":true},{"type":"this_type","named":true},{"type":"tuple_type","named":true},{"type":"type_identifier","named":true},{"type":"type_query","named":true},{"type":"union_type","named":true}]},{"type":"declaration","named":true,"subtypes":[{"type":"abstract_class_declaration","named":true},{"type":"ambient_declaration","named":true},{"type":"class_declaration","named":true},{"type":"enum_declaration","named":true},{"type":"function_declaration","named":true},{"type":"function_signature","named":true},{"type":"generator_function_declaration","named":true},{"type":"import_alias","named":true},{"type":"interface_declaration","named":true},{"type":"internal_module","named":true},{"type":"lexical_declaration","named":true},{"type":"module","named":true},{"type":"type_alias_declaration","named":true},{"type":"variable_declaration","named":true}]},{"type":"expression","named":true,"subtypes":[{"type":"as_expression","named":true},{"type":"assignment_expression","named":true},{"type":"augmented_assignment_expression","named":true},{"type":"await_expression","named":true},{"type":"binary_expression","named":true},{"type":"glimmer_template","named":true},{"type":"instantiation_expression","named":true},{"type":"internal_module","named":true},{"type":"new_expression","named":true},{"type":"primary_expression","named":true},{"type":"satisfies_expression","named":true},{"type":"ternary_expression","named":true},{"type":"type_assertion","named":true},{"type":"unary_expression","named":true},{"type":"update_expression","named":true},{"type":"yield_expression","named":true}]},{"type":"pattern","named":true,"subtypes":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},{"type":"primary_expression","named":true,"subtypes":[{"type":"array","named":true},{"type":"arrow_function","named":true},{"type":"call_expression","named":true},{"type":"class","named":true},{"type":"false","named":true},{"type":"function","named":true},{"type":"generator_function","named":true},{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"meta_property","named":true},{"type":"non_null_expression","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"object","named":true},{"type":"parenthesized_expression","named":true},{"type":"regex","named":true},{"type":"string","named":true},{"type":"subscript_expression","named":true},{"type":"super","named":true},{"type":"template_string","named":true},{"type":"this","named":true},{"type":"true","named":true},{"type":"undefined","named":true}]},{"type":"statement","named":true,"subtypes":[{"type":"break_statement","named":true},{"type":"continue_statement","named":true},{"type":"debugger_statement","named":true},{"type":"declaration","named":true},{"type":"do_statement","named":true},{"type":"empty_statement","named":true},{"type":"export_statement","named":true},{"type":"expression_statement","named":true},{"type":"for_in_statement","named":true},{"type":"for_statement","named":true},{"type":"if_statement","named":true},{"type":"import_statement","named":true},{"type":"labeled_statement","named":true},{"type":"return_statement","named":true},{"type":"statement_block","named":true},{"type":"switch_statement","named":true},{"type":"throw_statement","named":true},{"type":"try_statement","named":true},{"type":"while_statement","named":true},{"type":"with_statement","named":true}]},{"type":"abstract_class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"abstract_method_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"accessibility_modifier","named":true}]}},{"type":"accessibility_modifier","named":true,"fields":{}},{"type":"ambient_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"declaration","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"property_identifier","named":true},{"type":"readonly_type","named":true},{"type":"statement_block","named":true}]}},{"type":"arguments","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"array_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"arrow_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":false,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"as_expression","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"expression","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"asserts","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"this","named":true},{"type":"type_predicate","named":true}]}},{"type":"asserts_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"asserts","named":true}]}},{"type":"assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"augmented_assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"%=","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+=","named":false},{"type":"-=","named":false},{"type":"/=","named":false},{"type":"<<=","named":false},{"type":">>=","named":false},{"type":">>>=","named":false},{"type":"??=","named":false},{"type":"^=","named":false},{"type":"|=","named":false},{"type":"||=","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"await_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"binary_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!=","named":false},{"type":"!==","named":false},{"type":"%","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"/","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>>","named":false},{"type":"??","named":false},{"type":"^","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"|","named":false},{"type":"||","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"break_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"call_expression","named":true,"fields":{"arguments":{"multiple":false,"required":true,"types":[{"type":"arguments","named":true},{"type":"template_string","named":true}]},"function":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"call_signature","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"catch_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}}},{"type":"class","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"abstract_method_signature","named":true},{"type":"class_static_block","named":true},{"type":"decorator","named":true},{"type":"index_signature","named":true},{"type":"method_definition","named":true},{"type":"method_signature","named":true},{"type":"public_field_definition","named":true}]}},{"type":"class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_heritage","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"extends_clause","named":true},{"type":"implements_clause","named":true}]}},{"type":"class_static_block","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"computed_property_name","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"conditional_type","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"left":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"constraint","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"construct_signature","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"constructor_type","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"continue_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"debugger_statement","named":true,"fields":{}},{"type":"decorator","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true}]}},{"type":"default_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"do_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"else_clause","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"empty_statement","named":true,"fields":{}},{"type":"enum_assignment","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"enum_body","named":true,"fields":{"name":{"multiple":true,"required":false,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"enum_assignment","named":true}]}},{"type":"enum_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"enum_body","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}}},{"type":"existential_type","named":true,"fields":{}},{"type":"export_clause","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"export_specifier","named":true}]}},{"type":"export_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"export_statement","named":true,"fields":{"declaration":{"multiple":false,"required":false,"types":[{"type":"declaration","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"export_clause","named":true},{"type":"expression","named":true},{"type":"identifier","named":true},{"type":"namespace_export","named":true}]}},{"type":"expression_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"extends_clause","named":true,"fields":{"type_arguments":{"multiple":true,"required":false,"types":[{"type":"type_arguments","named":true}]},"value":{"multiple":true,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"extends_type_clause","named":true,"fields":{"type":{"multiple":true,"required":true,"types":[{"type":"generic_type","named":true},{"type":"nested_type_identifier","named":true},{"type":"type_identifier","named":true}]}}},{"type":"finally_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"flow_maybe_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"for_in_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"kind":{"multiple":false,"required":false,"types":[{"type":"const","named":false},{"type":"let","named":false},{"type":"var","named":false}]},"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"in","named":false},{"type":"of","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"for_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true}]},"increment":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"initializer":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]}}},{"type":"formal_parameters","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"optional_parameter","named":true},{"type":"required_parameter","named":true}]}},{"type":"function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_type","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"asserts","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true},{"type":"type_predicate","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generator_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generator_function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generic_type","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"nested_type_identifier","named":true},{"type":"type_identifier","named":true}]},"type_arguments":{"multiple":false,"required":true,"types":[{"type":"type_arguments","named":true}]}}},{"type":"glimmer_closing_tag","named":true,"fields":{}},{"type":"glimmer_opening_tag","named":true,"fields":{}},{"type":"glimmer_template","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_closing_tag","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_opening_tag","named":true}]}}},{"type":"identifier","named":true,"fields":{}},{"type":"if_statement","named":true,"fields":{"alternative":{"multiple":false,"required":false,"types":[{"type":"else_clause","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}}},{"type":"implements_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"import","named":true,"fields":{}},{"type":"import_alias","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true}]}},{"type":"import_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"named_imports","named":true},{"type":"namespace_import","named":true}]}},{"type":"import_require_clause","named":true,"fields":{"source":{"multiple":false,"required":true,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"import_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"import_statement","named":true,"fields":{"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"import_clause","named":true},{"type":"import_require_clause","named":true}]}},{"type":"index_signature","named":true,"fields":{"index_type":{"multiple":false,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"sign":{"multiple":false,"required":false,"types":[{"type":"-","named":false}]},"type":{"multiple":false,"required":true,"types":[{"type":"omitting_type_annotation","named":true},{"type":"opting_type_annotation","named":true},{"type":"type_annotation","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"mapped_type_clause","named":true}]}},{"type":"index_type_query","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"infer_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"instantiation_expression","named":true,"fields":{"function":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"subscript_expression","named":true}]},"type_arguments":{"multiple":false,"required":true,"types":[{"type":"type_arguments","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"interface_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"object_type","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"extends_type_clause","named":true}]}},{"type":"internal_module","named":true,"fields":{"body":{"multiple":false,"required":false,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true},{"type":"string","named":true}]}}},{"type":"intersection_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"jsx_attribute","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_namespace_name","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},{"type":"jsx_closing_element","named":true,"fields":{"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]}}},{"type":"jsx_element","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_closing_element","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_opening_element","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true},{"type":"spread_element","named":true}]}},{"type":"jsx_namespace_name","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"jsx_opening_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"jsx_self_closing_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"jsx_text","named":true,"fields":{}},{"type":"labeled_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"label":{"multiple":false,"required":true,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"lexical_declaration","named":true,"fields":{"kind":{"multiple":false,"required":true,"types":[{"type":"const","named":false},{"type":"let","named":false}]}},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"literal_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"false","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"string","named":true},{"type":"true","named":true},{"type":"unary_expression","named":true},{"type":"undefined","named":true}]}},{"type":"lookup_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"mapped_type_clause","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"member_expression","named":true,"fields":{"object":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]},"property":{"multiple":false,"required":false,"types":[{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"property_identifier","named":true}]}},{"type":"meta_property","named":true,"fields":{}},{"type":"method_definition","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"method_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"module","named":true,"fields":{"body":{"multiple":false,"required":false,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true},{"type":"string","named":true}]}}},{"type":"named_imports","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"import_specifier","named":true}]}},{"type":"namespace_export","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}},{"type":"namespace_import","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"nested_identifier","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"property_identifier","named":true}]}},{"type":"nested_type_identifier","named":true,"fields":{"module":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]}}},{"type":"new_expression","named":true,"fields":{"arguments":{"multiple":false,"required":false,"types":[{"type":"arguments","named":true}]},"constructor":{"multiple":false,"required":true,"types":[{"type":"primary_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"non_null_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"object","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"pair","named":true},{"type":"shorthand_property_identifier","named":true},{"type":"spread_element","named":true}]}},{"type":"object_assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"object_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"object_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"object_assignment_pattern","named":true},{"type":"pair_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]}},{"type":"object_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"call_signature","named":true},{"type":"construct_signature","named":true},{"type":"export_statement","named":true},{"type":"index_signature","named":true},{"type":"method_signature","named":true},{"type":"property_signature","named":true}]}},{"type":"omitting_type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"opting_type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"optional_chain","named":true,"fields":{}},{"type":"optional_parameter","named":true,"fields":{"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"pattern":{"multiple":false,"required":false,"types":[{"type":"pattern","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"optional_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"override_modifier","named":true,"fields":{}},{"type":"pair","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"pair_pattern","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}}},{"type":"parenthesized_expression","named":true,"fields":{"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"parenthesized_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"predefined_type","named":true,"fields":{}},{"type":"program","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"hash_bang_line","named":true},{"type":"statement","named":true}]}},{"type":"property_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"public_field_definition","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"readonly_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"regex","named":true,"fields":{"flags":{"multiple":false,"required":false,"types":[{"type":"regex_flags","named":true}]},"pattern":{"multiple":false,"required":true,"types":[{"type":"regex_pattern","named":true}]}}},{"type":"required_parameter","named":true,"fields":{"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"rest_pattern","named":true}]},"pattern":{"multiple":false,"required":false,"types":[{"type":"pattern","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"rest_pattern","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]}},{"type":"rest_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"return_statement","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"satisfies_expression","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"expression","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"sequence_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"spread_element","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"statement_block","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"string_fragment","named":true}]}},{"type":"subscript_expression","named":true,"fields":{"index":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"number","named":true},{"type":"predefined_type","named":true},{"type":"sequence_expression","named":true},{"type":"string","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]}}},{"type":"switch_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"switch_case","named":true},{"type":"switch_default","named":true}]}},{"type":"switch_case","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"switch_default","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}}},{"type":"switch_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"switch_body","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"template_literal_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"template_type","named":true}]}},{"type":"template_string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"template_substitution","named":true}]}},{"type":"template_substitution","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"template_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"infer_type","named":true}]}},{"type":"ternary_expression","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"throw_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"try_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"finalizer":{"multiple":false,"required":false,"types":[{"type":"finally_clause","named":true}]},"handler":{"multiple":false,"required":false,"types":[{"type":"catch_clause","named":true}]}}},{"type":"tuple_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"optional_parameter","named":true},{"type":"optional_type","named":true},{"type":"readonly_type","named":true},{"type":"required_parameter","named":true},{"type":"rest_type","named":true}]}},{"type":"type_alias_declaration","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"type_arguments","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"type_assertion","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"expression","named":true},{"type":"type_arguments","named":true}]}},{"type":"type_parameter","named":true,"fields":{"constraint":{"multiple":false,"required":false,"types":[{"type":"constraint","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"default_type","named":true}]}}},{"type":"type_parameters","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"type_parameter","named":true}]}},{"type":"type_predicate","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"type_predicate_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"type_predicate","named":true}]}},{"type":"type_query","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"instantiation_expression","named":true},{"type":"member_expression","named":true},{"type":"subscript_expression","named":true}]}},{"type":"unary_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"number","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"delete","named":false},{"type":"typeof","named":false},{"type":"void","named":false},{"type":"~","named":false}]}}},{"type":"union_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"update_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"++","named":false},{"type":"--","named":false}]}}},{"type":"variable_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"variable_declarator","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"while_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"with_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"yield_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"!","named":false},{"type":"!=","named":false},{"type":"!==","named":false},{"type":"\\"","named":false},{"type":"${","named":false},{"type":"%","named":false},{"type":"%=","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"\'","named":false},{"type":"(","named":false},{"type":")","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+","named":false},{"type":"++","named":false},{"type":"+=","named":false},{"type":",","named":false},{"type":"-","named":false},{"type":"--","named":false},{"type":"-=","named":false},{"type":"-?:","named":false},{"type":".","named":false},{"type":"...","named":false},{"type":"/","named":false},{"type":"/=","named":false},{"type":"/>","named":false},{"type":":","named":false},{"type":";","named":false},{"type":"<","named":false},{"type":"</","named":false},{"type":"</template>","named":false},{"type":"<<","named":false},{"type":"<<=","named":false},{"type":"<=","named":false},{"type":"<template>","named":false},{"type":"=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":"=>","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>=","named":false},{"type":">>>","named":false},{"type":">>>=","named":false},{"type":"?","named":false},{"type":"?.","named":false},{"type":"?:","named":false},{"type":"??","named":false},{"type":"??=","named":false},{"type":"@","named":false},{"type":"[","named":false},{"type":"]","named":false},{"type":"^","named":false},{"type":"^=","named":false},{"type":"`","named":false},{"type":"abstract","named":false},{"type":"any","named":false},{"type":"as","named":false},{"type":"asserts","named":false},{"type":"async","named":false},{"type":"await","named":false},{"type":"boolean","named":false},{"type":"break","named":false},{"type":"case","named":false},{"type":"catch","named":false},{"type":"class","named":false},{"type":"comment","named":true},{"type":"const","named":false},{"type":"continue","named":false},{"type":"debugger","named":false},{"type":"declare","named":false},{"type":"default","named":false},{"type":"delete","named":false},{"type":"do","named":false},{"type":"else","named":false},{"type":"enum","named":false},{"type":"escape_sequence","named":true},{"type":"export","named":false},{"type":"extends","named":false},{"type":"false","named":true},{"type":"finally","named":false},{"type":"for","named":false},{"type":"from","named":false},{"type":"function","named":false},{"type":"get","named":false},{"type":"global","named":false},{"type":"hash_bang_line","named":true},{"type":"if","named":false},{"type":"implements","named":false},{"type":"import","named":false},{"type":"in","named":false},{"type":"infer","named":false},{"type":"instanceof","named":false},{"type":"interface","named":false},{"type":"is","named":false},{"type":"keyof","named":false},{"type":"let","named":false},{"type":"module","named":false},{"type":"namespace","named":false},{"type":"never","named":false},{"type":"new","named":false},{"type":"null","named":true},{"type":"number","named":true},{"type":"number","named":false},{"type":"object","named":false},{"type":"of","named":false},{"type":"override","named":false},{"type":"private","named":false},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"protected","named":false},{"type":"public","named":false},{"type":"readonly","named":false},{"type":"regex_flags","named":true},{"type":"regex_pattern","named":true},{"type":"require","named":false},{"type":"return","named":false},{"type":"satisfies","named":false},{"type":"set","named":false},{"type":"shorthand_property_identifier","named":true},{"type":"shorthand_property_identifier_pattern","named":true},{"type":"statement_identifier","named":true},{"type":"static","named":false},{"type":"string","named":false},{"type":"string_fragment","named":true},{"type":"super","named":true},{"type":"switch","named":false},{"type":"symbol","named":false},{"type":"target","named":false},{"type":"this","named":true},{"type":"this_type","named":true},{"type":"throw","named":false},{"type":"true","named":true},{"type":"try","named":false},{"type":"type","named":false},{"type":"type_identifier","named":true},{"type":"typeof","named":false},{"type":"undefined","named":true},{"type":"unique symbol","named":false},{"type":"unknown","named":false},{"type":"var","named":false},{"type":"void","named":false},{"type":"while","named":false},{"type":"with","named":false},{"type":"yield","named":false},{"type":"{","named":false},{"type":"{|","named":false},{"type":"|","named":false},{"type":"|=","named":false},{"type":"||","named":false},{"type":"||=","named":false},{"type":"|}","named":false},{"type":"}","named":false},{"type":"~","named":false}]',
    );
  }),
  parcelRequire.register('3Ramg', function (e, t) {
    e.exports = JSON.parse(
      '[{"type":"_primary_type","named":true,"subtypes":[{"type":"array_type","named":true},{"type":"conditional_type","named":true},{"type":"existential_type","named":true},{"type":"flow_maybe_type","named":true},{"type":"generic_type","named":true},{"type":"index_type_query","named":true},{"type":"intersection_type","named":true},{"type":"literal_type","named":true},{"type":"lookup_type","named":true},{"type":"nested_type_identifier","named":true},{"type":"object_type","named":true},{"type":"parenthesized_type","named":true},{"type":"predefined_type","named":true},{"type":"template_literal_type","named":true},{"type":"this_type","named":true},{"type":"tuple_type","named":true},{"type":"type_identifier","named":true},{"type":"type_query","named":true},{"type":"union_type","named":true}]},{"type":"declaration","named":true,"subtypes":[{"type":"abstract_class_declaration","named":true},{"type":"ambient_declaration","named":true},{"type":"class_declaration","named":true},{"type":"enum_declaration","named":true},{"type":"function_declaration","named":true},{"type":"function_signature","named":true},{"type":"generator_function_declaration","named":true},{"type":"import_alias","named":true},{"type":"interface_declaration","named":true},{"type":"internal_module","named":true},{"type":"lexical_declaration","named":true},{"type":"module","named":true},{"type":"type_alias_declaration","named":true},{"type":"variable_declaration","named":true}]},{"type":"expression","named":true,"subtypes":[{"type":"as_expression","named":true},{"type":"assignment_expression","named":true},{"type":"augmented_assignment_expression","named":true},{"type":"await_expression","named":true},{"type":"binary_expression","named":true},{"type":"glimmer_template","named":true},{"type":"instantiation_expression","named":true},{"type":"internal_module","named":true},{"type":"jsx_element","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"new_expression","named":true},{"type":"primary_expression","named":true},{"type":"satisfies_expression","named":true},{"type":"ternary_expression","named":true},{"type":"unary_expression","named":true},{"type":"update_expression","named":true},{"type":"yield_expression","named":true}]},{"type":"pattern","named":true,"subtypes":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},{"type":"primary_expression","named":true,"subtypes":[{"type":"array","named":true},{"type":"arrow_function","named":true},{"type":"call_expression","named":true},{"type":"class","named":true},{"type":"false","named":true},{"type":"function","named":true},{"type":"generator_function","named":true},{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"meta_property","named":true},{"type":"non_null_expression","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"object","named":true},{"type":"parenthesized_expression","named":true},{"type":"regex","named":true},{"type":"string","named":true},{"type":"subscript_expression","named":true},{"type":"super","named":true},{"type":"template_string","named":true},{"type":"this","named":true},{"type":"true","named":true},{"type":"undefined","named":true}]},{"type":"statement","named":true,"subtypes":[{"type":"break_statement","named":true},{"type":"continue_statement","named":true},{"type":"debugger_statement","named":true},{"type":"declaration","named":true},{"type":"do_statement","named":true},{"type":"empty_statement","named":true},{"type":"export_statement","named":true},{"type":"expression_statement","named":true},{"type":"for_in_statement","named":true},{"type":"for_statement","named":true},{"type":"if_statement","named":true},{"type":"import_statement","named":true},{"type":"labeled_statement","named":true},{"type":"return_statement","named":true},{"type":"statement_block","named":true},{"type":"switch_statement","named":true},{"type":"throw_statement","named":true},{"type":"try_statement","named":true},{"type":"while_statement","named":true},{"type":"with_statement","named":true}]},{"type":"abstract_class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"abstract_method_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"accessibility_modifier","named":true}]}},{"type":"accessibility_modifier","named":true,"fields":{}},{"type":"ambient_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"declaration","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"property_identifier","named":true},{"type":"readonly_type","named":true},{"type":"statement_block","named":true}]}},{"type":"arguments","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"array_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"arrow_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":false,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"as_expression","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"expression","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"asserts","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"this","named":true},{"type":"type_predicate","named":true}]}},{"type":"asserts_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"asserts","named":true}]}},{"type":"assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"augmented_assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"%=","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+=","named":false},{"type":"-=","named":false},{"type":"/=","named":false},{"type":"<<=","named":false},{"type":">>=","named":false},{"type":">>>=","named":false},{"type":"??=","named":false},{"type":"^=","named":false},{"type":"|=","named":false},{"type":"||=","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"await_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"binary_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!=","named":false},{"type":"!==","named":false},{"type":"%","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"/","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>>","named":false},{"type":"??","named":false},{"type":"^","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"|","named":false},{"type":"||","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"break_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"call_expression","named":true,"fields":{"arguments":{"multiple":false,"required":true,"types":[{"type":"arguments","named":true},{"type":"template_string","named":true}]},"function":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"call_signature","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"catch_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}}},{"type":"class","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"abstract_method_signature","named":true},{"type":"class_static_block","named":true},{"type":"decorator","named":true},{"type":"index_signature","named":true},{"type":"method_definition","named":true},{"type":"method_signature","named":true},{"type":"public_field_definition","named":true}]}},{"type":"class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_heritage","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"extends_clause","named":true},{"type":"implements_clause","named":true}]}},{"type":"class_static_block","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"computed_property_name","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"conditional_type","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"left":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"constraint","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"construct_signature","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"constructor_type","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"continue_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"debugger_statement","named":true,"fields":{}},{"type":"decorator","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true}]}},{"type":"default_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"do_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"else_clause","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"empty_statement","named":true,"fields":{}},{"type":"enum_assignment","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"enum_body","named":true,"fields":{"name":{"multiple":true,"required":false,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"enum_assignment","named":true}]}},{"type":"enum_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"enum_body","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}}},{"type":"existential_type","named":true,"fields":{}},{"type":"export_clause","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"export_specifier","named":true}]}},{"type":"export_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"export_statement","named":true,"fields":{"declaration":{"multiple":false,"required":false,"types":[{"type":"declaration","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"export_clause","named":true},{"type":"expression","named":true},{"type":"identifier","named":true},{"type":"namespace_export","named":true}]}},{"type":"expression_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"extends_clause","named":true,"fields":{"type_arguments":{"multiple":true,"required":false,"types":[{"type":"type_arguments","named":true}]},"value":{"multiple":true,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"extends_type_clause","named":true,"fields":{"type":{"multiple":true,"required":true,"types":[{"type":"generic_type","named":true},{"type":"nested_type_identifier","named":true},{"type":"type_identifier","named":true}]}}},{"type":"finally_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"flow_maybe_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"for_in_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"kind":{"multiple":false,"required":false,"types":[{"type":"const","named":false},{"type":"let","named":false},{"type":"var","named":false}]},"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"in","named":false},{"type":"of","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"for_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true}]},"increment":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"initializer":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]}}},{"type":"formal_parameters","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"optional_parameter","named":true},{"type":"required_parameter","named":true}]}},{"type":"function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_type","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"asserts","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true},{"type":"type_predicate","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generator_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generator_function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generic_type","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"nested_type_identifier","named":true},{"type":"type_identifier","named":true}]},"type_arguments":{"multiple":false,"required":true,"types":[{"type":"type_arguments","named":true}]}}},{"type":"glimmer_closing_tag","named":true,"fields":{}},{"type":"glimmer_opening_tag","named":true,"fields":{}},{"type":"glimmer_template","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_closing_tag","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_opening_tag","named":true}]}}},{"type":"identifier","named":true,"fields":{}},{"type":"if_statement","named":true,"fields":{"alternative":{"multiple":false,"required":false,"types":[{"type":"else_clause","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}}},{"type":"implements_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"import","named":true,"fields":{}},{"type":"import_alias","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true}]}},{"type":"import_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"named_imports","named":true},{"type":"namespace_import","named":true}]}},{"type":"import_require_clause","named":true,"fields":{"source":{"multiple":false,"required":true,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"import_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"import_statement","named":true,"fields":{"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"import_clause","named":true},{"type":"import_require_clause","named":true}]}},{"type":"index_signature","named":true,"fields":{"index_type":{"multiple":false,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"sign":{"multiple":false,"required":false,"types":[{"type":"-","named":false}]},"type":{"multiple":false,"required":true,"types":[{"type":"omitting_type_annotation","named":true},{"type":"opting_type_annotation","named":true},{"type":"type_annotation","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"mapped_type_clause","named":true}]}},{"type":"index_type_query","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"infer_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"instantiation_expression","named":true,"fields":{"function":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"subscript_expression","named":true}]},"type_arguments":{"multiple":false,"required":true,"types":[{"type":"type_arguments","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"interface_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"object_type","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"extends_type_clause","named":true}]}},{"type":"internal_module","named":true,"fields":{"body":{"multiple":false,"required":false,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true},{"type":"string","named":true}]}}},{"type":"intersection_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"jsx_attribute","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_namespace_name","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},{"type":"jsx_closing_element","named":true,"fields":{"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]}}},{"type":"jsx_element","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_closing_element","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_opening_element","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true},{"type":"spread_element","named":true}]}},{"type":"jsx_namespace_name","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"jsx_opening_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"jsx_self_closing_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"jsx_text","named":true,"fields":{}},{"type":"labeled_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"label":{"multiple":false,"required":true,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"lexical_declaration","named":true,"fields":{"kind":{"multiple":false,"required":true,"types":[{"type":"const","named":false},{"type":"let","named":false}]}},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"literal_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"false","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"string","named":true},{"type":"true","named":true},{"type":"unary_expression","named":true},{"type":"undefined","named":true}]}},{"type":"lookup_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"mapped_type_clause","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"member_expression","named":true,"fields":{"object":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]},"property":{"multiple":false,"required":false,"types":[{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"property_identifier","named":true}]}},{"type":"meta_property","named":true,"fields":{}},{"type":"method_definition","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"method_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"module","named":true,"fields":{"body":{"multiple":false,"required":false,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true},{"type":"string","named":true}]}}},{"type":"named_imports","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"import_specifier","named":true}]}},{"type":"namespace_export","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}},{"type":"namespace_import","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"nested_identifier","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"property_identifier","named":true}]}},{"type":"nested_type_identifier","named":true,"fields":{"module":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]}}},{"type":"new_expression","named":true,"fields":{"arguments":{"multiple":false,"required":false,"types":[{"type":"arguments","named":true}]},"constructor":{"multiple":false,"required":true,"types":[{"type":"primary_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"non_null_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"object","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"pair","named":true},{"type":"shorthand_property_identifier","named":true},{"type":"spread_element","named":true}]}},{"type":"object_assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"object_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"object_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"object_assignment_pattern","named":true},{"type":"pair_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]}},{"type":"object_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"call_signature","named":true},{"type":"construct_signature","named":true},{"type":"export_statement","named":true},{"type":"index_signature","named":true},{"type":"method_signature","named":true},{"type":"property_signature","named":true}]}},{"type":"omitting_type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"opting_type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"optional_chain","named":true,"fields":{}},{"type":"optional_parameter","named":true,"fields":{"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"pattern":{"multiple":false,"required":false,"types":[{"type":"pattern","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"optional_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"override_modifier","named":true,"fields":{}},{"type":"pair","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"pair_pattern","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}}},{"type":"parenthesized_expression","named":true,"fields":{"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"parenthesized_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"predefined_type","named":true,"fields":{}},{"type":"program","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"hash_bang_line","named":true},{"type":"statement","named":true}]}},{"type":"property_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"public_field_definition","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"readonly_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"regex","named":true,"fields":{"flags":{"multiple":false,"required":false,"types":[{"type":"regex_flags","named":true}]},"pattern":{"multiple":false,"required":true,"types":[{"type":"regex_pattern","named":true}]}}},{"type":"required_parameter","named":true,"fields":{"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"rest_pattern","named":true}]},"pattern":{"multiple":false,"required":false,"types":[{"type":"pattern","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"rest_pattern","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]}},{"type":"rest_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"return_statement","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"satisfies_expression","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"expression","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"sequence_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"spread_element","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"statement_block","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"string_fragment","named":true}]}},{"type":"subscript_expression","named":true,"fields":{"index":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"number","named":true},{"type":"predefined_type","named":true},{"type":"sequence_expression","named":true},{"type":"string","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]}}},{"type":"switch_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"switch_case","named":true},{"type":"switch_default","named":true}]}},{"type":"switch_case","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"switch_default","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}}},{"type":"switch_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"switch_body","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"template_literal_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"template_type","named":true}]}},{"type":"template_string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"template_substitution","named":true}]}},{"type":"template_substitution","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"template_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"infer_type","named":true}]}},{"type":"ternary_expression","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"throw_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"try_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"finalizer":{"multiple":false,"required":false,"types":[{"type":"finally_clause","named":true}]},"handler":{"multiple":false,"required":false,"types":[{"type":"catch_clause","named":true}]}}},{"type":"tuple_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"optional_parameter","named":true},{"type":"optional_type","named":true},{"type":"readonly_type","named":true},{"type":"required_parameter","named":true},{"type":"rest_type","named":true}]}},{"type":"type_alias_declaration","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"type_arguments","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"type_parameter","named":true,"fields":{"constraint":{"multiple":false,"required":false,"types":[{"type":"constraint","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"default_type","named":true}]}}},{"type":"type_parameters","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"type_parameter","named":true}]}},{"type":"type_predicate","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"type_predicate_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"type_predicate","named":true}]}},{"type":"type_query","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"instantiation_expression","named":true},{"type":"member_expression","named":true},{"type":"subscript_expression","named":true}]}},{"type":"unary_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"number","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"delete","named":false},{"type":"typeof","named":false},{"type":"void","named":false},{"type":"~","named":false}]}}},{"type":"union_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"update_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"++","named":false},{"type":"--","named":false}]}}},{"type":"variable_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"variable_declarator","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"while_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"with_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"yield_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"!","named":false},{"type":"!=","named":false},{"type":"!==","named":false},{"type":"\\"","named":false},{"type":"${","named":false},{"type":"%","named":false},{"type":"%=","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"\'","named":false},{"type":"(","named":false},{"type":")","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+","named":false},{"type":"++","named":false},{"type":"+=","named":false},{"type":",","named":false},{"type":"-","named":false},{"type":"--","named":false},{"type":"-=","named":false},{"type":"-?:","named":false},{"type":".","named":false},{"type":"...","named":false},{"type":"/","named":false},{"type":"/=","named":false},{"type":"/>","named":false},{"type":":","named":false},{"type":";","named":false},{"type":"<","named":false},{"type":"</","named":false},{"type":"</template>","named":false},{"type":"<<","named":false},{"type":"<<=","named":false},{"type":"<=","named":false},{"type":"<template>","named":false},{"type":"=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":"=>","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>=","named":false},{"type":">>>","named":false},{"type":">>>=","named":false},{"type":"?","named":false},{"type":"?.","named":false},{"type":"?:","named":false},{"type":"??","named":false},{"type":"??=","named":false},{"type":"@","named":false},{"type":"[","named":false},{"type":"]","named":false},{"type":"^","named":false},{"type":"^=","named":false},{"type":"`","named":false},{"type":"abstract","named":false},{"type":"any","named":false},{"type":"as","named":false},{"type":"asserts","named":false},{"type":"async","named":false},{"type":"await","named":false},{"type":"boolean","named":false},{"type":"break","named":false},{"type":"case","named":false},{"type":"catch","named":false},{"type":"class","named":false},{"type":"comment","named":true},{"type":"const","named":false},{"type":"continue","named":false},{"type":"debugger","named":false},{"type":"declare","named":false},{"type":"default","named":false},{"type":"delete","named":false},{"type":"do","named":false},{"type":"else","named":false},{"type":"enum","named":false},{"type":"escape_sequence","named":true},{"type":"export","named":false},{"type":"extends","named":false},{"type":"false","named":true},{"type":"finally","named":false},{"type":"for","named":false},{"type":"from","named":false},{"type":"function","named":false},{"type":"get","named":false},{"type":"global","named":false},{"type":"hash_bang_line","named":true},{"type":"if","named":false},{"type":"implements","named":false},{"type":"import","named":false},{"type":"in","named":false},{"type":"infer","named":false},{"type":"instanceof","named":false},{"type":"interface","named":false},{"type":"is","named":false},{"type":"keyof","named":false},{"type":"let","named":false},{"type":"module","named":false},{"type":"namespace","named":false},{"type":"never","named":false},{"type":"new","named":false},{"type":"null","named":true},{"type":"number","named":true},{"type":"number","named":false},{"type":"object","named":false},{"type":"of","named":false},{"type":"override","named":false},{"type":"private","named":false},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"protected","named":false},{"type":"public","named":false},{"type":"readonly","named":false},{"type":"regex_flags","named":true},{"type":"regex_pattern","named":true},{"type":"require","named":false},{"type":"return","named":false},{"type":"satisfies","named":false},{"type":"set","named":false},{"type":"shorthand_property_identifier","named":true},{"type":"shorthand_property_identifier_pattern","named":true},{"type":"statement_identifier","named":true},{"type":"static","named":false},{"type":"string","named":false},{"type":"string_fragment","named":true},{"type":"super","named":true},{"type":"switch","named":false},{"type":"symbol","named":false},{"type":"target","named":false},{"type":"this","named":true},{"type":"this_type","named":true},{"type":"throw","named":false},{"type":"true","named":true},{"type":"try","named":false},{"type":"type","named":false},{"type":"type_identifier","named":true},{"type":"typeof","named":false},{"type":"undefined","named":true},{"type":"unique symbol","named":false},{"type":"unknown","named":false},{"type":"var","named":false},{"type":"void","named":false},{"type":"while","named":false},{"type":"with","named":false},{"type":"yield","named":false},{"type":"{","named":false},{"type":"{|","named":false},{"type":"|","named":false},{"type":"|=","named":false},{"type":"||","named":false},{"type":"||=","named":false},{"type":"|}","named":false},{"type":"}","named":false},{"type":"~","named":false}]',
    );
  });
const $394c362111c05ced$export$9087f1a05b437404 = async (e) =>
    new Promise((t) => {
      (0, $7bVUU$nodechild_process.exec)(e, (e, r, a) => {
        if (e) return console.log(`error: ${e.message}`, a), void t(!1);
        console.debug(`stdout: ${r}`),
          console.log('script executed succesfully'),
          t(r);
      });
    }),
  $6be7fdedcc278f38$export$b443de428723626 = (e) =>
    `Mutation location: "${e.fileName}:${e.index}"\n\nOriginal statement: \n\`\`\`\n${e.text}\n\`\`\`\n\nMutated code:\n\`\`\`\n${e.mutatedStatement}\n\`\`\`\n`.replaceAll(
      '"',
      "'",
    ),
  $63f317cf941ae627$var$CREATE_ISSUES = 'true' === process.env.CREATE_ISSUES,
  $63f317cf941ae627$export$8837f4fc672e936d = async () =>
    (
      await $394c362111c05ced$export$9087f1a05b437404(
        'gh issue list --state open',
      )
    )
      .split('\n')
      .filter((e) => e.includes('Mutation survived')),
  $63f317cf941ae627$export$8360e631d277ea4d = async (e) => {
    await $394c362111c05ced$export$9087f1a05b437404(`gh issue close ${e}`);
  },
  $63f317cf941ae627$export$185802fd694ee1f5 = async (e) => {
    const t = $6be7fdedcc278f38$export$b443de428723626(e),
      r = '.tmp-issue-body';
    $parcel$interopDefault($7bVUU$nodefs).writeFileSync(r, t);
    const a = $63f317cf941ae627$var$CREATE_ISSUES
      ? await $394c362111c05ced$export$9087f1a05b437404(
          `gh issue create --title "Mutation survived in ${e.fileName} (${e.id})" --body-file "${r}" --assignee gvdp`,
        )
      : `Dummy issue ${e.id}`;
    return (
      $parcel$interopDefault($7bVUU$nodefs).rmSync(r), a.replaceAll('\n', '')
    );
  },
  $63f317cf941ae627$export$722fbec263ad908a = async (e, t) => {
    const r = $6be7fdedcc278f38$export$b443de428723626(e),
      a = '.tmp-issue-body';
    $parcel$interopDefault($7bVUU$nodefs).writeFileSync(a, r),
      await $394c362111c05ced$export$9087f1a05b437404(
        `gh issue edit ${t} --body-file ${a}`,
      ),
      $parcel$interopDefault($7bVUU$nodefs).rmSync(a);
  },
  $f01ac2257014783f$var$closeObsoleteIssues = async (e) => {
    const t = await $63f317cf941ae627$export$8837f4fc672e936d();
    console.log('existingIssues', t);
    for (const r of t) {
      const t = Object.keys(e).some((e) => r.includes(e));
      if ((console.log(r, t), !r)) continue;
      const a = r.split('\t')[0],
        s = Object.keys(e).find((e) => r.includes(e));
      t
        ? (console.log(`issue ${a} exists for mutation`, e[s]),
          console.log('updating issue with latest form of body'),
          await $63f317cf941ae627$export$722fbec263ad908a(e[s], a))
        : (console.log(
            'issue has key which does not exist as mutation, deleting',
          ),
          await $63f317cf941ae627$export$8360e631d277ea4d(a));
    }
    return e;
  },
  $f01ac2257014783f$var$closeIssuesWithKilledMutations = async (e) => {
    for (const t of Object.values(e).filter(
      ({ issueCreated: e, mutationSurvived: t }) => Boolean(e) && !t,
    )) {
      console.log('mutation was killed, closing related issue', t);
      const e = t.issueCreated.replaceAll('\n', '').split('/').pop();
      await $63f317cf941ae627$export$8360e631d277ea4d(e), delete t.issueCreated;
    }
    return e;
  },
  $f01ac2257014783f$export$771976587873f9a3 = async (e) => {
    const t = await $f01ac2257014783f$var$createIssuesForSurvivingMutations(e),
      r = await $f01ac2257014783f$var$closeObsoleteIssues(t);
    return $f01ac2257014783f$var$closeIssuesWithKilledMutations(r);
  },
  $f01ac2257014783f$var$createIssuesForSurvivingMutations = async (e) => {
    console.log('processing mutation results, creating issues if needed');
    for (const t of Object.values(e).filter(({ mutationSurvived: e }) => e)) {
      if (t.issueCreated) {
        console.log('issue', t.issueCreated, 'already exists');
        continue;
      }
      console.log('creating issue for', t);
      const r = await $63f317cf941ae627$export$185802fd694ee1f5(t);
      if (((e[t.id] = { ...t, issueCreated: r }), r)) {
        console.log('created issue', r);
        break;
      }
      throw new Error('Creating issue failed');
    }
    return e;
  };
var $j5ndy = parcelRequire('j5ndy'),
  $97b24d026326cc02$exports = {};
try {
  $97b24d026326cc02$exports = $97b24d026326cc02$import$46964f7cf0d3fdc;
} catch (e) {
  if ('MODULE_NOT_FOUND' !== e.code) throw e;
  try {
    $97b24d026326cc02$exports = $97b24d026326cc02$import$a3631d7eed7145ff;
  } catch (t) {
    if ('MODULE_NOT_FOUND' !== t.code) throw t;
    throw e;
  }
}
try {
  $97b24d026326cc02$exports.nodeTypeInfo = parcelRequire('nheQR');
} catch (e) {}
var $b8859f0703d79476$exports = {};
try {
  $b8859f0703d79476$exports = $b8859f0703d79476$import$e57091fb84ade843;
} catch (e) {
  if ('MODULE_NOT_FOUND' !== e.code) throw e;
  try {
    $b8859f0703d79476$exports = $b8859f0703d79476$import$186f6e9e2421baa5;
  } catch (t) {
    if ('MODULE_NOT_FOUND' !== t.code) throw t;
    throw e;
  }
}
try {
  ($b8859f0703d79476$exports.typescript.nodeTypeInfo = parcelRequire('7cpIH')),
    ($b8859f0703d79476$exports.tsx.nodeTypeInfo = parcelRequire('3Ramg'));
} catch (e) {}
var $9c302df6337b9c1b$exports = {},
  $1cc36badb7e9491b$exports = {};
function $1cc36badb7e9491b$var$balanced(e, t, r) {
  e instanceof RegExp && (e = $1cc36badb7e9491b$var$maybeMatch(e, r)),
    t instanceof RegExp && (t = $1cc36badb7e9491b$var$maybeMatch(t, r));
  var a = $1cc36badb7e9491b$var$range(e, t, r);
  return (
    a && {
      start: a[0],
      end: a[1],
      pre: r.slice(0, a[0]),
      body: r.slice(a[0] + e.length, a[1]),
      post: r.slice(a[1] + t.length),
    }
  );
}
function $1cc36badb7e9491b$var$maybeMatch(e, t) {
  var r = t.match(e);
  return r ? r[0] : null;
}
function $1cc36badb7e9491b$var$range(e, t, r) {
  var a,
    s,
    i,
    n,
    d,
    p = r.indexOf(e),
    l = r.indexOf(t, p + 1),
    u = p;
  if (p >= 0 && l > 0) {
    if (e === t) return [p, l];
    for (a = [], i = r.length; u >= 0 && !d; )
      u == p
        ? (a.push(u), (p = r.indexOf(e, u + 1)))
        : 1 == a.length
        ? (d = [a.pop(), l])
        : ((s = a.pop()) < i && ((i = s), (n = l)), (l = r.indexOf(t, u + 1))),
        (u = p < l && p >= 0 ? p : l);
    a.length && (d = [i, n]);
  }
  return d;
}
($1cc36badb7e9491b$exports = $1cc36badb7e9491b$var$balanced),
  ($1cc36badb7e9491b$var$balanced.range = $1cc36badb7e9491b$var$range),
  ($9c302df6337b9c1b$exports = $9c302df6337b9c1b$var$expandTop);
var $9c302df6337b9c1b$var$escSlash = '\0SLASH' + Math.random() + '\0',
  $9c302df6337b9c1b$var$escOpen = '\0OPEN' + Math.random() + '\0',
  $9c302df6337b9c1b$var$escClose = '\0CLOSE' + Math.random() + '\0',
  $9c302df6337b9c1b$var$escComma = '\0COMMA' + Math.random() + '\0',
  $9c302df6337b9c1b$var$escPeriod = '\0PERIOD' + Math.random() + '\0';
function $9c302df6337b9c1b$var$numeric(e) {
  return parseInt(e, 10) == e ? parseInt(e, 10) : e.charCodeAt(0);
}
function $9c302df6337b9c1b$var$escapeBraces(e) {
  return e
    .split('\\\\')
    .join($9c302df6337b9c1b$var$escSlash)
    .split('\\{')
    .join($9c302df6337b9c1b$var$escOpen)
    .split('\\}')
    .join($9c302df6337b9c1b$var$escClose)
    .split('\\,')
    .join($9c302df6337b9c1b$var$escComma)
    .split('\\.')
    .join($9c302df6337b9c1b$var$escPeriod);
}
function $9c302df6337b9c1b$var$unescapeBraces(e) {
  return e
    .split($9c302df6337b9c1b$var$escSlash)
    .join('\\')
    .split($9c302df6337b9c1b$var$escOpen)
    .join('{')
    .split($9c302df6337b9c1b$var$escClose)
    .join('}')
    .split($9c302df6337b9c1b$var$escComma)
    .join(',')
    .split($9c302df6337b9c1b$var$escPeriod)
    .join('.');
}
function $9c302df6337b9c1b$var$parseCommaParts(e) {
  if (!e) return [''];
  var t = [],
    r = $1cc36badb7e9491b$exports('{', '}', e);
  if (!r) return e.split(',');
  var a = r.pre,
    s = r.body,
    i = r.post,
    n = a.split(',');
  n[n.length - 1] += '{' + s + '}';
  var d = $9c302df6337b9c1b$var$parseCommaParts(i);
  return (
    i.length && ((n[n.length - 1] += d.shift()), n.push.apply(n, d)),
    t.push.apply(t, n),
    t
  );
}
function $9c302df6337b9c1b$var$expandTop(e) {
  return e
    ? ('{}' === e.substr(0, 2) && (e = '\\{\\}' + e.substr(2)),
      $9c302df6337b9c1b$var$expand(
        $9c302df6337b9c1b$var$escapeBraces(e),
        !0,
      ).map($9c302df6337b9c1b$var$unescapeBraces))
    : [];
}
function $9c302df6337b9c1b$var$embrace(e) {
  return '{' + e + '}';
}
function $9c302df6337b9c1b$var$isPadded(e) {
  return /^-?0\d/.test(e);
}
function $9c302df6337b9c1b$var$lte(e, t) {
  return e <= t;
}
function $9c302df6337b9c1b$var$gte(e, t) {
  return e >= t;
}
function $9c302df6337b9c1b$var$expand(e, t) {
  var r = [],
    a = $1cc36badb7e9491b$exports('{', '}', e);
  if (!a) return [e];
  var s = a.pre,
    i = a.post.length ? $9c302df6337b9c1b$var$expand(a.post, !1) : [''];
  if (/\$$/.test(a.pre))
    for (var n = 0; n < i.length; n++) {
      var d = s + '{' + a.body + '}' + i[n];
      r.push(d);
    }
  else {
    var p,
      l,
      u = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(a.body),
      o = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(a.body),
      m = u || o,
      y = a.body.indexOf(',') >= 0;
    if (!m && !y)
      return a.post.match(/,.*\}/)
        ? $9c302df6337b9c1b$var$expand(
            (e =
              a.pre + '{' + a.body + $9c302df6337b9c1b$var$escClose + a.post),
          )
        : [e];
    if (m) p = a.body.split(/\.\./);
    else if (
      1 === (p = $9c302df6337b9c1b$var$parseCommaParts(a.body)).length &&
      1 ===
        (p = $9c302df6337b9c1b$var$expand(p[0], !1).map(
          $9c302df6337b9c1b$var$embrace,
        )).length
    )
      return i.map(function (e) {
        return a.pre + p[0] + e;
      });
    if (m) {
      var f = $9c302df6337b9c1b$var$numeric(p[0]),
        c = $9c302df6337b9c1b$var$numeric(p[1]),
        h = Math.max(p[0].length, p[1].length),
        $ = 3 == p.length ? Math.abs($9c302df6337b9c1b$var$numeric(p[2])) : 1,
        _ = $9c302df6337b9c1b$var$lte;
      c < f && (($ *= -1), (_ = $9c302df6337b9c1b$var$gte));
      var b = p.some($9c302df6337b9c1b$var$isPadded);
      l = [];
      for (var v = f; _(v, c); v += $) {
        var g;
        if (o) '\\' === (g = String.fromCharCode(v)) && (g = '');
        else if (((g = String(v)), b)) {
          var x = h - g.length;
          if (x > 0) {
            var E = new Array(x + 1).join('0');
            g = v < 0 ? '-' + E + g.slice(1) : E + g;
          }
        }
        l.push(g);
      }
    } else {
      l = [];
      for (var q = 0; q < p.length; q++)
        l.push.apply(l, $9c302df6337b9c1b$var$expand(p[q], !1));
    }
    for (q = 0; q < l.length; q++)
      for (n = 0; n < i.length; n++) {
        d = s + l[q] + i[n];
        (!t || m || d) && r.push(d);
      }
  }
  return r;
}
const $55691eba3b64ff49$var$MAX_PATTERN_LENGTH = 65536,
  $55691eba3b64ff49$export$fd15c38a89c33022 = (e) => {
    if ('string' != typeof e) throw new TypeError('invalid pattern');
    if (e.length > $55691eba3b64ff49$var$MAX_PATTERN_LENGTH)
      throw new TypeError('pattern is too long');
  },
  $7ab59614c1db5253$var$posixClasses = {
    '[:alnum:]': ['\\p{L}\\p{Nl}\\p{Nd}', !0],
    '[:alpha:]': ['\\p{L}\\p{Nl}', !0],
    '[:ascii:]': ['\\x00-\\x7f', !1],
    '[:blank:]': ['\\p{Zs}\\t', !0],
    '[:cntrl:]': ['\\p{Cc}', !0],
    '[:digit:]': ['\\p{Nd}', !0],
    '[:graph:]': ['\\p{Z}\\p{C}', !0, !0],
    '[:lower:]': ['\\p{Ll}', !0],
    '[:print:]': ['\\p{C}', !0],
    '[:punct:]': ['\\p{P}', !0],
    '[:space:]': ['\\p{Z}\\t\\r\\n\\v\\f', !0],
    '[:upper:]': ['\\p{Lu}', !0],
    '[:word:]': ['\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}', !0],
    '[:xdigit:]': ['A-Fa-f0-9', !1],
  },
  $7ab59614c1db5253$var$braceEscape = (e) => e.replace(/[[\]\\-]/g, '\\$&'),
  $7ab59614c1db5253$var$regexpEscape = (e) =>
    e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'),
  $7ab59614c1db5253$var$rangesToString = (e) => e.join(''),
  $7ab59614c1db5253$export$542081d93172af = (e, t) => {
    const r = t;
    if ('[' !== e.charAt(r)) throw new Error('not in a brace expression');
    const a = [],
      s = [];
    let i = r + 1,
      n = !1,
      d = !1,
      p = !1,
      l = !1,
      u = r,
      o = '';
    e: for (; i < e.length; ) {
      const t = e.charAt(i);
      if (('!' !== t && '^' !== t) || i !== r + 1) {
        if (']' === t && n && !p) {
          u = i + 1;
          break;
        }
        if (((n = !0), '\\' !== t || p)) {
          if ('[' === t && !p)
            for (const [t, [n, p, l]] of Object.entries(
              $7ab59614c1db5253$var$posixClasses,
            ))
              if (e.startsWith(t, i)) {
                if (o) return ['$.', !1, e.length - r, !0];
                (i += t.length), l ? s.push(n) : a.push(n), (d = d || p);
                continue e;
              }
          (p = !1),
            o
              ? (t > o
                  ? a.push(
                      $7ab59614c1db5253$var$braceEscape(o) +
                        '-' +
                        $7ab59614c1db5253$var$braceEscape(t),
                    )
                  : t === o && a.push($7ab59614c1db5253$var$braceEscape(t)),
                (o = ''),
                i++)
              : e.startsWith('-]', i + 1)
              ? (a.push($7ab59614c1db5253$var$braceEscape(t + '-')), (i += 2))
              : e.startsWith('-', i + 1)
              ? ((o = t), (i += 2))
              : (a.push($7ab59614c1db5253$var$braceEscape(t)), i++);
        } else (p = !0), i++;
      } else (l = !0), i++;
    }
    if (u < i) return ['', !1, 0, !1];
    if (!a.length && !s.length) return ['$.', !1, e.length - r, !0];
    if (0 === s.length && 1 === a.length && /^\\?.$/.test(a[0]) && !l) {
      const e = 2 === a[0].length ? a[0].slice(-1) : a[0];
      return [$7ab59614c1db5253$var$regexpEscape(e), !1, u - r, !1];
    }
    const m =
        '[' + (l ? '^' : '') + $7ab59614c1db5253$var$rangesToString(a) + ']',
      y = '[' + (l ? '' : '^') + $7ab59614c1db5253$var$rangesToString(s) + ']';
    return [
      a.length && s.length ? '(' + m + '|' + y + ')' : a.length ? m : y,
      d,
      u - r,
      !0,
    ];
  },
  $c1f1f150d511627a$export$e8bacd2802a88316 = (
    e,
    { windowsPathsNoEscape: t = !1 } = {},
  ) =>
    t
      ? e.replace(/\[([^\/\\])\]/g, '$1')
      : e
          .replace(/((?!\\).|^)\[([^\/\\])\]/g, '$1$2')
          .replace(/\\([^\/])/g, '$1'),
  $3b0b72abd2ede558$var$types = new Set(['!', '?', '+', '*', '@']),
  $3b0b72abd2ede558$var$isExtglobType = (e) =>
    $3b0b72abd2ede558$var$types.has(e),
  $3b0b72abd2ede558$var$startNoTraversal = '(?!\\.\\.?(?:$|/))',
  $3b0b72abd2ede558$var$startNoDot = '(?!\\.)',
  $3b0b72abd2ede558$var$addPatternStart = new Set(['[', '.']),
  $3b0b72abd2ede558$var$justDots = new Set(['..', '.']),
  $3b0b72abd2ede558$var$reSpecials = new Set('().*{}+?[]^$\\!'),
  $3b0b72abd2ede558$var$regExpEscape = (e) =>
    e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'),
  $3b0b72abd2ede558$var$qmark = '[^/]',
  $3b0b72abd2ede558$var$star = $3b0b72abd2ede558$var$qmark + '*?',
  $3b0b72abd2ede558$var$starNoEmpty = $3b0b72abd2ede558$var$qmark + '+?';
class $3b0b72abd2ede558$export$f65a2bad84928952 {
  type;
  #e;
  #t;
  #r = !1;
  #a = [];
  #s;
  #i;
  #n;
  #d = !1;
  #p;
  #l;
  #u = !1;
  constructor(e, t, r = {}) {
    (this.type = e),
      e && (this.#t = !0),
      (this.#s = t),
      (this.#e = this.#s ? this.#s.#e : this),
      (this.#p = this.#e === this ? r : this.#e.#p),
      (this.#n = this.#e === this ? [] : this.#e.#n),
      '!' !== e || this.#e.#d || this.#n.push(this),
      (this.#i = this.#s ? this.#s.#a.length : 0);
  }
  get hasMagic() {
    if (void 0 !== this.#t) return this.#t;
    for (const e of this.#a)
      if ('string' != typeof e && (e.type || e.hasMagic)) return (this.#t = !0);
    return this.#t;
  }
  toString() {
    return void 0 !== this.#l
      ? this.#l
      : this.type
      ? (this.#l =
          this.type + '(' + this.#a.map((e) => String(e)).join('|') + ')')
      : (this.#l = this.#a.map((e) => String(e)).join(''));
  }
  #o() {
    if (this !== this.#e) throw new Error('should only call on root');
    if (this.#d) return this;
    let e;
    for (this.toString(), this.#d = !0; (e = this.#n.pop()); ) {
      if ('!' !== e.type) continue;
      let t = e,
        r = t.#s;
      for (; r; ) {
        for (let a = t.#i + 1; !r.type && a < r.#a.length; a++)
          for (const t of e.#a) {
            if ('string' == typeof t)
              throw new Error('string part in extglob AST??');
            t.copyIn(r.#a[a]);
          }
        (t = r), (r = t.#s);
      }
    }
    return this;
  }
  push(...e) {
    for (const t of e)
      if ('' !== t) {
        if (
          'string' != typeof t &&
          !(
            t instanceof $3b0b72abd2ede558$export$f65a2bad84928952 &&
            t.#s === this
          )
        )
          throw new Error('invalid part: ' + t);
        this.#a.push(t);
      }
  }
  toJSON() {
    const e =
      null === this.type
        ? this.#a.slice().map((e) => ('string' == typeof e ? e : e.toJSON()))
        : [this.type, ...this.#a.map((e) => e.toJSON())];
    return (
      this.isStart() && !this.type && e.unshift([]),
      this.isEnd() &&
        (this === this.#e || (this.#e.#d && '!' === this.#s?.type)) &&
        e.push({}),
      e
    );
  }
  isStart() {
    if (this.#e === this) return !0;
    if (!this.#s?.isStart()) return !1;
    if (0 === this.#i) return !0;
    const e = this.#s;
    for (let t = 0; t < this.#i; t++) {
      const r = e.#a[t];
      if (
        !(
          r instanceof $3b0b72abd2ede558$export$f65a2bad84928952 &&
          '!' === r.type
        )
      )
        return !1;
    }
    return !0;
  }
  isEnd() {
    if (this.#e === this) return !0;
    if ('!' === this.#s?.type) return !0;
    if (!this.#s?.isEnd()) return !1;
    if (!this.type) return this.#s?.isEnd();
    const e = this.#s ? this.#s.#a.length : 0;
    return this.#i === e - 1;
  }
  copyIn(e) {
    'string' == typeof e ? this.push(e) : this.push(e.clone(this));
  }
  clone(e) {
    const t = new $3b0b72abd2ede558$export$f65a2bad84928952(this.type, e);
    for (const e of this.#a) t.copyIn(e);
    return t;
  }
  static #m(e, t, r, a) {
    let s = !1,
      i = !1,
      n = -1,
      d = !1;
    if (null === t.type) {
      let p = r,
        l = '';
      for (; p < e.length; ) {
        const r = e.charAt(p++);
        if (s || '\\' === r) (s = !s), (l += r);
        else if (i)
          p === n + 1
            ? ('^' !== r && '!' !== r) || (d = !0)
            : ']' !== r || (p === n + 2 && d) || (i = !1),
            (l += r);
        else if ('[' !== r)
          if (
            a.noext ||
            !$3b0b72abd2ede558$var$isExtglobType(r) ||
            '(' !== e.charAt(p)
          )
            l += r;
          else {
            t.push(l), (l = '');
            const s = new $3b0b72abd2ede558$export$f65a2bad84928952(r, t);
            (p = $3b0b72abd2ede558$export$f65a2bad84928952.#m(e, s, p, a)),
              t.push(s);
          }
        else (i = !0), (n = p), (d = !1), (l += r);
      }
      return t.push(l), p;
    }
    let p = r + 1,
      l = new $3b0b72abd2ede558$export$f65a2bad84928952(null, t);
    const u = [];
    let o = '';
    for (; p < e.length; ) {
      const r = e.charAt(p++);
      if (s || '\\' === r) (s = !s), (o += r);
      else if (i)
        p === n + 1
          ? ('^' !== r && '!' !== r) || (d = !0)
          : ']' !== r || (p === n + 2 && d) || (i = !1),
          (o += r);
      else if ('[' !== r)
        if ($3b0b72abd2ede558$var$isExtglobType(r) && '(' === e.charAt(p)) {
          l.push(o), (o = '');
          const t = new $3b0b72abd2ede558$export$f65a2bad84928952(r, l);
          l.push(t),
            (p = $3b0b72abd2ede558$export$f65a2bad84928952.#m(e, t, p, a));
        } else if ('|' !== r) {
          if (')' === r)
            return (
              '' === o && 0 === t.#a.length && (t.#u = !0),
              l.push(o),
              (o = ''),
              t.push(...u, l),
              p
            );
          o += r;
        } else
          l.push(o),
            (o = ''),
            u.push(l),
            (l = new $3b0b72abd2ede558$export$f65a2bad84928952(null, t));
      else (i = !0), (n = p), (d = !1), (o += r);
    }
    return (t.type = null), (t.#t = void 0), (t.#a = [e.substring(r - 1)]), p;
  }
  static fromGlob(e, t = {}) {
    const r = new $3b0b72abd2ede558$export$f65a2bad84928952(null, void 0, t);
    return $3b0b72abd2ede558$export$f65a2bad84928952.#m(e, r, 0, t), r;
  }
  toMMPattern() {
    if (this !== this.#e) return this.#e.toMMPattern();
    const e = this.toString(),
      [t, r, a, s] = this.toRegExpSource();
    if (
      !(
        a ||
        this.#t ||
        (this.#p.nocase &&
          !this.#p.nocaseMagicOnly &&
          e.toUpperCase() !== e.toLowerCase())
      )
    )
      return r;
    const i = (this.#p.nocase ? 'i' : '') + (s ? 'u' : '');
    return Object.assign(new RegExp(`^${t}$`, i), { _src: t, _glob: e });
  }
  toRegExpSource() {
    if ((this.#e === this && this.#o(), !this.type)) {
      const e = this.isStart() && this.isEnd(),
        t = this.#a
          .map((t) => {
            const [r, a, s, i] =
              'string' == typeof t
                ? $3b0b72abd2ede558$export$f65a2bad84928952.#y(t, this.#t, e)
                : t.toRegExpSource();
            return (this.#t = this.#t || s), (this.#r = this.#r || i), r;
          })
          .join('');
      let r = '';
      if (this.isStart() && 'string' == typeof this.#a[0]) {
        if (
          !(
            1 === this.#a.length &&
            $3b0b72abd2ede558$var$justDots.has(this.#a[0])
          )
        ) {
          const e = $3b0b72abd2ede558$var$addPatternStart,
            a =
              (this.#p.dot && e.has(t.charAt(0))) ||
              (t.startsWith('\\.') && e.has(t.charAt(2))) ||
              (t.startsWith('\\.\\.') && e.has(t.charAt(4))),
            s = !this.#p.dot && e.has(t.charAt(0));
          r = a
            ? $3b0b72abd2ede558$var$startNoTraversal
            : s
            ? $3b0b72abd2ede558$var$startNoDot
            : '';
        }
      }
      let a = '';
      this.isEnd() && this.#e.#d && '!' === this.#s?.type && (a = '(?:$|\\/)');
      return [
        r + t + a,
        $c1f1f150d511627a$export$e8bacd2802a88316(t),
        (this.#t = !!this.#t),
        this.#r,
      ];
    }
    const e = '!' === this.type ? '(?:(?!(?:' : '(?:',
      t = this.#a
        .map((e) => {
          if ('string' == typeof e)
            throw new Error('string type in extglob ast??');
          const [t, r, a, s] = e.toRegExpSource();
          return (this.#r = this.#r || s), t;
        })
        .filter((e) => !(this.isStart() && this.isEnd() && !e))
        .join('|');
    if (this.isStart() && this.isEnd() && !t && '!' !== this.type) {
      const e = this.toString();
      return (
        (this.#a = [e]),
        (this.type = null),
        (this.#t = void 0),
        [e, $c1f1f150d511627a$export$e8bacd2802a88316(this.toString()), !1, !1]
      );
    }
    let r = '';
    if ('!' === this.type && this.#u)
      r =
        (this.isStart() && !this.#p.dot
          ? $3b0b72abd2ede558$var$startNoDot
          : '') + $3b0b72abd2ede558$var$starNoEmpty;
    else {
      r =
        e +
        t +
        ('!' === this.type
          ? '))' +
            (this.isStart() && !this.#p.dot
              ? $3b0b72abd2ede558$var$startNoDot
              : '') +
            $3b0b72abd2ede558$var$star +
            ')'
          : '@' === this.type
          ? ')'
          : `)${this.type}`);
    }
    return [
      r,
      $c1f1f150d511627a$export$e8bacd2802a88316(t),
      (this.#t = !!this.#t),
      this.#r,
    ];
  }
  static #y(e, t, r = !1) {
    let a = !1,
      s = '',
      i = !1;
    for (let n = 0; n < e.length; n++) {
      const d = e.charAt(n);
      if (a)
        (a = !1),
          (s += ($3b0b72abd2ede558$var$reSpecials.has(d) ? '\\' : '') + d);
      else if ('\\' !== d) {
        if ('[' === d) {
          const [r, a, d, p] = $7ab59614c1db5253$export$542081d93172af(e, n);
          if (d) {
            (s += r), (i = i || a), (n += d - 1), (t = t || p);
            continue;
          }
        }
        '*' !== d
          ? '?' !== d
            ? (s += $3b0b72abd2ede558$var$regExpEscape(d))
            : ((s += $3b0b72abd2ede558$var$qmark), (t = !0))
          : ((s +=
              r && '*' === e
                ? $3b0b72abd2ede558$var$starNoEmpty
                : $3b0b72abd2ede558$var$star),
            (t = !0));
      } else n === e.length - 1 ? (s += '\\\\') : (a = !0);
    }
    return [s, $c1f1f150d511627a$export$e8bacd2802a88316(e), !!t, i];
  }
}
const $2e5a9e6cfa92b559$export$4e7f196112fea3c5 = (
    e,
    { windowsPathsNoEscape: t = !1 } = {},
  ) =>
    t ? e.replace(/[?*()[\]]/g, '[$&]') : e.replace(/[?*()[\]\\]/g, '\\$&'),
  $d7caf7a69d0c032c$export$262af1bf5171b3a1 = (e, t, r = {}) => (
    $55691eba3b64ff49$export$fd15c38a89c33022(t),
    !(!r.nocomment && '#' === t.charAt(0)) &&
      new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(t, r).match(e)
  );
var $d7caf7a69d0c032c$export$2e2bcd8739ae039 =
  $d7caf7a69d0c032c$export$262af1bf5171b3a1;
const $d7caf7a69d0c032c$var$starDotExtRE = /^\*+([^+@!?\*\[\(]*)$/,
  $d7caf7a69d0c032c$var$starDotExtTest = (e) => (t) =>
    !t.startsWith('.') && t.endsWith(e),
  $d7caf7a69d0c032c$var$starDotExtTestDot = (e) => (t) => t.endsWith(e),
  $d7caf7a69d0c032c$var$starDotExtTestNocase = (e) => (
    (e = e.toLowerCase()),
    (t) => !t.startsWith('.') && t.toLowerCase().endsWith(e)
  ),
  $d7caf7a69d0c032c$var$starDotExtTestNocaseDot = (e) => (
    (e = e.toLowerCase()), (t) => t.toLowerCase().endsWith(e)
  ),
  $d7caf7a69d0c032c$var$starDotStarRE = /^\*+\.\*+$/,
  $d7caf7a69d0c032c$var$starDotStarTest = (e) =>
    !e.startsWith('.') && e.includes('.'),
  $d7caf7a69d0c032c$var$starDotStarTestDot = (e) =>
    '.' !== e && '..' !== e && e.includes('.'),
  $d7caf7a69d0c032c$var$dotStarRE = /^\.\*+$/,
  $d7caf7a69d0c032c$var$dotStarTest = (e) =>
    '.' !== e && '..' !== e && e.startsWith('.'),
  $d7caf7a69d0c032c$var$starRE = /^\*+$/,
  $d7caf7a69d0c032c$var$starTest = (e) => 0 !== e.length && !e.startsWith('.'),
  $d7caf7a69d0c032c$var$starTestDot = (e) =>
    0 !== e.length && '.' !== e && '..' !== e,
  $d7caf7a69d0c032c$var$qmarksRE = /^\?+([^+@!?\*\[\(]*)?$/,
  $d7caf7a69d0c032c$var$qmarksTestNocase = ([e, t = '']) => {
    const r = $d7caf7a69d0c032c$var$qmarksTestNoExt([e]);
    return t
      ? ((t = t.toLowerCase()), (e) => r(e) && e.toLowerCase().endsWith(t))
      : r;
  },
  $d7caf7a69d0c032c$var$qmarksTestNocaseDot = ([e, t = '']) => {
    const r = $d7caf7a69d0c032c$var$qmarksTestNoExtDot([e]);
    return t
      ? ((t = t.toLowerCase()), (e) => r(e) && e.toLowerCase().endsWith(t))
      : r;
  },
  $d7caf7a69d0c032c$var$qmarksTestDot = ([e, t = '']) => {
    const r = $d7caf7a69d0c032c$var$qmarksTestNoExtDot([e]);
    return t ? (e) => r(e) && e.endsWith(t) : r;
  },
  $d7caf7a69d0c032c$var$qmarksTest = ([e, t = '']) => {
    const r = $d7caf7a69d0c032c$var$qmarksTestNoExt([e]);
    return t ? (e) => r(e) && e.endsWith(t) : r;
  },
  $d7caf7a69d0c032c$var$qmarksTestNoExt = ([e]) => {
    const t = e.length;
    return (e) => e.length === t && !e.startsWith('.');
  },
  $d7caf7a69d0c032c$var$qmarksTestNoExtDot = ([e]) => {
    const t = e.length;
    return (e) => e.length === t && '.' !== e && '..' !== e;
  },
  $d7caf7a69d0c032c$var$defaultPlatform =
    'object' == typeof process && process
      ? ('object' == typeof process.env &&
          process.env &&
          process.env.__MINIMATCH_TESTING_PLATFORM__) ||
        process.platform
      : 'posix',
  $d7caf7a69d0c032c$var$path = { win32: { sep: '\\' }, posix: { sep: '/' } },
  $d7caf7a69d0c032c$export$5aee1a5bd9743d8f =
    'win32' === $d7caf7a69d0c032c$var$defaultPlatform
      ? $d7caf7a69d0c032c$var$path.win32.sep
      : $d7caf7a69d0c032c$var$path.posix.sep;
$d7caf7a69d0c032c$export$262af1bf5171b3a1.sep =
  $d7caf7a69d0c032c$export$5aee1a5bd9743d8f;
const $d7caf7a69d0c032c$export$6c01ffe652e570ac = Symbol('globstar **');
$d7caf7a69d0c032c$export$262af1bf5171b3a1.GLOBSTAR =
  $d7caf7a69d0c032c$export$6c01ffe652e570ac;
const $d7caf7a69d0c032c$var$qmark = '[^/]',
  $d7caf7a69d0c032c$var$star = $d7caf7a69d0c032c$var$qmark + '*?',
  $d7caf7a69d0c032c$var$twoStarDot = '(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?',
  $d7caf7a69d0c032c$var$twoStarNoDot = '(?:(?!(?:\\/|^)\\.).)*?',
  $d7caf7a69d0c032c$export$3dea766d36a8935f =
    (e, t = {}) =>
    (r) =>
      $d7caf7a69d0c032c$export$262af1bf5171b3a1(r, e, t);
$d7caf7a69d0c032c$export$262af1bf5171b3a1.filter =
  $d7caf7a69d0c032c$export$3dea766d36a8935f;
const $d7caf7a69d0c032c$var$ext = (e, t = {}) => Object.assign({}, e, t),
  $d7caf7a69d0c032c$export$ebe90cb607ad99e = (e) => {
    if (!e || 'object' != typeof e || !Object.keys(e).length)
      return $d7caf7a69d0c032c$export$262af1bf5171b3a1;
    const t = $d7caf7a69d0c032c$export$262af1bf5171b3a1;
    return Object.assign(
      (r, a, s = {}) => t(r, a, $d7caf7a69d0c032c$var$ext(e, s)),
      {
        Minimatch: class extends t.Minimatch {
          constructor(t, r = {}) {
            super(t, $d7caf7a69d0c032c$var$ext(e, r));
          }
          static defaults(r) {
            return t.defaults($d7caf7a69d0c032c$var$ext(e, r)).Minimatch;
          }
        },
        AST: class extends t.AST {
          constructor(t, r, a = {}) {
            super(t, r, $d7caf7a69d0c032c$var$ext(e, a));
          }
          static fromGlob(r, a = {}) {
            return t.AST.fromGlob(r, $d7caf7a69d0c032c$var$ext(e, a));
          }
        },
        unescape: (r, a = {}) => t.unescape(r, $d7caf7a69d0c032c$var$ext(e, a)),
        escape: (r, a = {}) => t.escape(r, $d7caf7a69d0c032c$var$ext(e, a)),
        filter: (r, a = {}) => t.filter(r, $d7caf7a69d0c032c$var$ext(e, a)),
        defaults: (r) => t.defaults($d7caf7a69d0c032c$var$ext(e, r)),
        makeRe: (r, a = {}) => t.makeRe(r, $d7caf7a69d0c032c$var$ext(e, a)),
        braceExpand: (r, a = {}) =>
          t.braceExpand(r, $d7caf7a69d0c032c$var$ext(e, a)),
        match: (r, a, s = {}) => t.match(r, a, $d7caf7a69d0c032c$var$ext(e, s)),
        sep: t.sep,
        GLOBSTAR: $d7caf7a69d0c032c$export$6c01ffe652e570ac,
      },
    );
  };
$d7caf7a69d0c032c$export$262af1bf5171b3a1.defaults =
  $d7caf7a69d0c032c$export$ebe90cb607ad99e;
const $d7caf7a69d0c032c$export$3dcea0790d30fa81 = (e, t = {}) => (
  $55691eba3b64ff49$export$fd15c38a89c33022(e),
  t.nobrace || !/\{(?:(?!\{).)*\}/.test(e)
    ? [e]
    : $parcel$interopDefault($9c302df6337b9c1b$exports)(e)
);
$d7caf7a69d0c032c$export$262af1bf5171b3a1.braceExpand =
  $d7caf7a69d0c032c$export$3dcea0790d30fa81;
const $d7caf7a69d0c032c$export$db5325c3ebfcff08 = (e, t = {}) =>
  new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(e, t).makeRe();
$d7caf7a69d0c032c$export$262af1bf5171b3a1.makeRe =
  $d7caf7a69d0c032c$export$db5325c3ebfcff08;
const $d7caf7a69d0c032c$export$4659b591c19bdf3d = (e, t, r = {}) => {
  const a = new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(t, r);
  return (
    (e = e.filter((e) => a.match(e))),
    a.options.nonull && !e.length && e.push(t),
    e
  );
};
$d7caf7a69d0c032c$export$262af1bf5171b3a1.match =
  $d7caf7a69d0c032c$export$4659b591c19bdf3d;
const $d7caf7a69d0c032c$var$globMagic = /[?*]|[+@!]\(.*?\)|\[|\]/,
  $d7caf7a69d0c032c$var$regExpEscape = (e) =>
    e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
class $d7caf7a69d0c032c$export$cdceb28afdae3ea9 {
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
  constructor(e, t = {}) {
    $55691eba3b64ff49$export$fd15c38a89c33022(e),
      (t = t || {}),
      (this.options = t),
      (this.pattern = e),
      (this.platform = t.platform || $d7caf7a69d0c032c$var$defaultPlatform),
      (this.isWindows = 'win32' === this.platform),
      (this.windowsPathsNoEscape =
        !!t.windowsPathsNoEscape || !1 === t.allowWindowsEscape),
      this.windowsPathsNoEscape &&
        (this.pattern = this.pattern.replace(/\\/g, '/')),
      (this.preserveMultipleSlashes = !!t.preserveMultipleSlashes),
      (this.regexp = null),
      (this.negate = !1),
      (this.nonegate = !!t.nonegate),
      (this.comment = !1),
      (this.empty = !1),
      (this.partial = !!t.partial),
      (this.nocase = !!this.options.nocase),
      (this.windowsNoMagicRoot =
        void 0 !== t.windowsNoMagicRoot
          ? t.windowsNoMagicRoot
          : !(!this.isWindows || !this.nocase)),
      (this.globSet = []),
      (this.globParts = []),
      (this.set = []),
      this.make();
  }
  hasMagic() {
    if (this.options.magicalBraces && this.set.length > 1) return !0;
    for (const e of this.set)
      for (const t of e) if ('string' != typeof t) return !0;
    return !1;
  }
  debug(...e) {}
  make() {
    const e = this.pattern,
      t = this.options;
    if (!t.nocomment && '#' === e.charAt(0)) return void (this.comment = !0);
    if (!e) return void (this.empty = !0);
    this.parseNegate(),
      (this.globSet = [...new Set(this.braceExpand())]),
      t.debug && (this.debug = (...e) => console.error(...e)),
      this.debug(this.pattern, this.globSet);
    const r = this.globSet.map((e) => this.slashSplit(e));
    (this.globParts = this.preprocess(r)),
      this.debug(this.pattern, this.globParts);
    let a = this.globParts.map((e, t, r) => {
      if (this.isWindows && this.windowsNoMagicRoot) {
        const t = !(
            '' !== e[0] ||
            '' !== e[1] ||
            ('?' !== e[2] && $d7caf7a69d0c032c$var$globMagic.test(e[2])) ||
            $d7caf7a69d0c032c$var$globMagic.test(e[3])
          ),
          r = /^[a-z]:/i.test(e[0]);
        if (t)
          return [...e.slice(0, 4), ...e.slice(4).map((e) => this.parse(e))];
        if (r) return [e[0], ...e.slice(1).map((e) => this.parse(e))];
      }
      return e.map((e) => this.parse(e));
    });
    if (
      (this.debug(this.pattern, a),
      (this.set = a.filter((e) => -1 === e.indexOf(!1))),
      this.isWindows)
    )
      for (let e = 0; e < this.set.length; e++) {
        const t = this.set[e];
        '' === t[0] &&
          '' === t[1] &&
          '?' === this.globParts[e][2] &&
          'string' == typeof t[3] &&
          /^[a-z]:$/i.test(t[3]) &&
          (t[2] = '?');
      }
    this.debug(this.pattern, this.set);
  }
  preprocess(e) {
    if (this.options.noglobstar)
      for (let t = 0; t < e.length; t++)
        for (let r = 0; r < e[t].length; r++)
          '**' === e[t][r] && (e[t][r] = '*');
    const { optimizationLevel: t = 1 } = this.options;
    return (
      t >= 2
        ? ((e = this.firstPhasePreProcess(e)),
          (e = this.secondPhasePreProcess(e)))
        : (e =
            t >= 1
              ? this.levelOneOptimize(e)
              : this.adjascentGlobstarOptimize(e)),
      e
    );
  }
  adjascentGlobstarOptimize(e) {
    return e.map((e) => {
      let t = -1;
      for (; -1 !== (t = e.indexOf('**', t + 1)); ) {
        let r = t;
        for (; '**' === e[r + 1]; ) r++;
        r !== t && e.splice(t, r - t);
      }
      return e;
    });
  }
  levelOneOptimize(e) {
    return e.map((e) =>
      0 ===
      (e = e.reduce((e, t) => {
        const r = e[e.length - 1];
        return '**' === t && '**' === r
          ? e
          : '..' === t && r && '..' !== r && '.' !== r && '**' !== r
          ? (e.pop(), e)
          : (e.push(t), e);
      }, [])).length
        ? ['']
        : e,
    );
  }
  levelTwoFileOptimize(e) {
    Array.isArray(e) || (e = this.slashSplit(e));
    let t = !1;
    do {
      if (((t = !1), !this.preserveMultipleSlashes)) {
        for (let r = 1; r < e.length - 1; r++) {
          const a = e[r];
          (1 === r && '' === a && '' === e[0]) ||
            ('.' !== a && '' !== a) ||
            ((t = !0), e.splice(r, 1), r--);
        }
        '.' !== e[0] ||
          2 !== e.length ||
          ('.' !== e[1] && '' !== e[1]) ||
          ((t = !0), e.pop());
      }
      let r = 0;
      for (; -1 !== (r = e.indexOf('..', r + 1)); ) {
        const a = e[r - 1];
        a &&
          '.' !== a &&
          '..' !== a &&
          '**' !== a &&
          ((t = !0), e.splice(r - 1, 2), (r -= 2));
      }
    } while (t);
    return 0 === e.length ? [''] : e;
  }
  firstPhasePreProcess(e) {
    let t = !1;
    do {
      t = !1;
      for (let r of e) {
        let a = -1;
        for (; -1 !== (a = r.indexOf('**', a + 1)); ) {
          let s = a;
          for (; '**' === r[s + 1]; ) s++;
          s > a && r.splice(a + 1, s - a);
          let i = r[a + 1];
          const n = r[a + 2],
            d = r[a + 3];
          if ('..' !== i) continue;
          if (!n || '.' === n || '..' === n || !d || '.' === d || '..' === d)
            continue;
          (t = !0), r.splice(a, 1);
          const p = r.slice(0);
          (p[a] = '**'), e.push(p), a--;
        }
        if (!this.preserveMultipleSlashes) {
          for (let e = 1; e < r.length - 1; e++) {
            const a = r[e];
            (1 === e && '' === a && '' === r[0]) ||
              ('.' !== a && '' !== a) ||
              ((t = !0), r.splice(e, 1), e--);
          }
          '.' !== r[0] ||
            2 !== r.length ||
            ('.' !== r[1] && '' !== r[1]) ||
            ((t = !0), r.pop());
        }
        let s = 0;
        for (; -1 !== (s = r.indexOf('..', s + 1)); ) {
          const e = r[s - 1];
          if (e && '.' !== e && '..' !== e && '**' !== e) {
            t = !0;
            const e = 1 === s && '**' === r[s + 1] ? ['.'] : [];
            r.splice(s - 1, 2, ...e), 0 === r.length && r.push(''), (s -= 2);
          }
        }
      }
    } while (t);
    return e;
  }
  secondPhasePreProcess(e) {
    for (let t = 0; t < e.length - 1; t++)
      for (let r = t + 1; r < e.length; r++) {
        const a = this.partsMatch(e[t], e[r], !this.preserveMultipleSlashes);
        a && ((e[t] = a), (e[r] = []));
      }
    return e.filter((e) => e.length);
  }
  partsMatch(e, t, r = !1) {
    let a = 0,
      s = 0,
      i = [],
      n = '';
    for (; a < e.length && s < t.length; )
      if (e[a] === t[s]) i.push('b' === n ? t[s] : e[a]), a++, s++;
      else if (r && '**' === e[a] && t[s] === e[a + 1]) i.push(e[a]), a++;
      else if (r && '**' === t[s] && e[a] === t[s + 1]) i.push(t[s]), s++;
      else if (
        '*' !== e[a] ||
        !t[s] ||
        (!this.options.dot && t[s].startsWith('.')) ||
        '**' === t[s]
      ) {
        if (
          '*' !== t[s] ||
          !e[a] ||
          (!this.options.dot && e[a].startsWith('.')) ||
          '**' === e[a]
        )
          return !1;
        if ('a' === n) return !1;
        (n = 'b'), i.push(t[s]), a++, s++;
      } else {
        if ('b' === n) return !1;
        (n = 'a'), i.push(e[a]), a++, s++;
      }
    return e.length === t.length && i;
  }
  parseNegate() {
    if (this.nonegate) return;
    const e = this.pattern;
    let t = !1,
      r = 0;
    for (let a = 0; a < e.length && '!' === e.charAt(a); a++) (t = !t), r++;
    r && (this.pattern = e.slice(r)), (this.negate = t);
  }
  matchOne(e, t, r = !1) {
    const a = this.options;
    if (this.isWindows) {
      const r =
          '' === e[0] &&
          '' === e[1] &&
          '?' === e[2] &&
          'string' == typeof e[3] &&
          /^[a-z]:$/i.test(e[3]),
        a =
          '' === t[0] &&
          '' === t[1] &&
          '?' === t[2] &&
          'string' == typeof t[3] &&
          /^[a-z]:$/i.test(t[3]);
      if (r && a) {
        const r = e[3],
          a = t[3];
        r.toLowerCase() === a.toLowerCase() && (e[3] = a);
      } else if (a && 'string' == typeof e[0]) {
        const r = t[3],
          a = e[0];
        r.toLowerCase() === a.toLowerCase() && ((t[3] = a), (t = t.slice(3)));
      } else if (r && 'string' == typeof t[0]) {
        const r = e[3];
        r.toLowerCase() === t[0].toLowerCase() &&
          ((t[0] = r), (e = e.slice(3)));
      }
    }
    const { optimizationLevel: s = 1 } = this.options;
    s >= 2 && (e = this.levelTwoFileOptimize(e)),
      this.debug('matchOne', this, { file: e, pattern: t }),
      this.debug('matchOne', e.length, t.length);
    for (
      var i = 0, n = 0, d = e.length, p = t.length;
      i < d && n < p;
      i++, n++
    ) {
      this.debug('matchOne loop');
      var l = t[n],
        u = e[i];
      if ((this.debug(t, l, u), !1 === l)) return !1;
      if (l === $d7caf7a69d0c032c$export$6c01ffe652e570ac) {
        this.debug('GLOBSTAR', [t, l, u]);
        var o = i,
          m = n + 1;
        if (m === p) {
          for (this.debug('** at the end'); i < d; i++)
            if (
              '.' === e[i] ||
              '..' === e[i] ||
              (!a.dot && '.' === e[i].charAt(0))
            )
              return !1;
          return !0;
        }
        for (; o < d; ) {
          var y = e[o];
          if (
            (this.debug('\nglobstar while', e, o, t, m, y),
            this.matchOne(e.slice(o), t.slice(m), r))
          )
            return this.debug('globstar found match!', o, d, y), !0;
          if ('.' === y || '..' === y || (!a.dot && '.' === y.charAt(0))) {
            this.debug('dot detected!', e, o, t, m);
            break;
          }
          this.debug('globstar swallow a segment, and continue'), o++;
        }
        return !(
          !r || (this.debug('\n>>> no match, partial?', e, o, t, m), o !== d)
        );
      }
      let s;
      if (
        ('string' == typeof l
          ? ((s = u === l), this.debug('string match', l, u, s))
          : ((s = l.test(u)), this.debug('pattern match', l, u, s)),
        !s)
      )
        return !1;
    }
    if (i === d && n === p) return !0;
    if (i === d) return r;
    if (n === p) return i === d - 1 && '' === e[i];
    throw new Error('wtf?');
  }
  braceExpand() {
    return $d7caf7a69d0c032c$export$3dcea0790d30fa81(
      this.pattern,
      this.options,
    );
  }
  parse(e) {
    $55691eba3b64ff49$export$fd15c38a89c33022(e);
    const t = this.options;
    if ('**' === e) return $d7caf7a69d0c032c$export$6c01ffe652e570ac;
    if ('' === e) return '';
    let r,
      a = null;
    (r = e.match($d7caf7a69d0c032c$var$starRE))
      ? (a = t.dot
          ? $d7caf7a69d0c032c$var$starTestDot
          : $d7caf7a69d0c032c$var$starTest)
      : (r = e.match($d7caf7a69d0c032c$var$starDotExtRE))
      ? (a = (
          t.nocase
            ? t.dot
              ? $d7caf7a69d0c032c$var$starDotExtTestNocaseDot
              : $d7caf7a69d0c032c$var$starDotExtTestNocase
            : t.dot
            ? $d7caf7a69d0c032c$var$starDotExtTestDot
            : $d7caf7a69d0c032c$var$starDotExtTest
        )(r[1]))
      : (r = e.match($d7caf7a69d0c032c$var$qmarksRE))
      ? (a = (
          t.nocase
            ? t.dot
              ? $d7caf7a69d0c032c$var$qmarksTestNocaseDot
              : $d7caf7a69d0c032c$var$qmarksTestNocase
            : t.dot
            ? $d7caf7a69d0c032c$var$qmarksTestDot
            : $d7caf7a69d0c032c$var$qmarksTest
        )(r))
      : (r = e.match($d7caf7a69d0c032c$var$starDotStarRE))
      ? (a = t.dot
          ? $d7caf7a69d0c032c$var$starDotStarTestDot
          : $d7caf7a69d0c032c$var$starDotStarTest)
      : (r = e.match($d7caf7a69d0c032c$var$dotStarRE)) &&
        (a = $d7caf7a69d0c032c$var$dotStarTest);
    const s = $3b0b72abd2ede558$export$f65a2bad84928952
      .fromGlob(e, this.options)
      .toMMPattern();
    return a ? Object.assign(s, { test: a }) : s;
  }
  makeRe() {
    if (this.regexp || !1 === this.regexp) return this.regexp;
    const e = this.set;
    if (!e.length) return (this.regexp = !1), this.regexp;
    const t = this.options,
      r = t.noglobstar
        ? $d7caf7a69d0c032c$var$star
        : t.dot
        ? $d7caf7a69d0c032c$var$twoStarDot
        : $d7caf7a69d0c032c$var$twoStarNoDot,
      a = new Set(t.nocase ? ['i'] : []);
    let s = e
      .map((e) => {
        const t = e.map((e) => {
          if (e instanceof RegExp) for (const t of e.flags.split('')) a.add(t);
          return 'string' == typeof e
            ? $d7caf7a69d0c032c$var$regExpEscape(e)
            : e === $d7caf7a69d0c032c$export$6c01ffe652e570ac
            ? $d7caf7a69d0c032c$export$6c01ffe652e570ac
            : e._src;
        });
        return (
          t.forEach((e, a) => {
            const s = t[a + 1],
              i = t[a - 1];
            e === $d7caf7a69d0c032c$export$6c01ffe652e570ac &&
              i !== $d7caf7a69d0c032c$export$6c01ffe652e570ac &&
              (void 0 === i
                ? void 0 !== s &&
                  s !== $d7caf7a69d0c032c$export$6c01ffe652e570ac
                  ? (t[a + 1] = '(?:\\/|' + r + '\\/)?' + s)
                  : (t[a] = r)
                : void 0 === s
                ? (t[a - 1] = i + '(?:\\/|' + r + ')?')
                : s !== $d7caf7a69d0c032c$export$6c01ffe652e570ac &&
                  ((t[a - 1] = i + '(?:\\/|\\/' + r + '\\/)' + s),
                  (t[a + 1] = $d7caf7a69d0c032c$export$6c01ffe652e570ac)));
          }),
          t
            .filter((e) => e !== $d7caf7a69d0c032c$export$6c01ffe652e570ac)
            .join('/')
        );
      })
      .join('|');
    const [i, n] = e.length > 1 ? ['(?:', ')'] : ['', ''];
    (s = '^' + i + s + n + '$'), this.negate && (s = '^(?!' + s + ').+$');
    try {
      this.regexp = new RegExp(s, [...a].join(''));
    } catch (e) {
      this.regexp = !1;
    }
    return this.regexp;
  }
  slashSplit(e) {
    return this.preserveMultipleSlashes
      ? e.split('/')
      : this.isWindows && /^\/\/[^\/]+/.test(e)
      ? ['', ...e.split(/\/+/)]
      : e.split(/\/+/);
  }
  match(e, t = this.partial) {
    if ((this.debug('match', e, this.pattern), this.comment)) return !1;
    if (this.empty) return '' === e;
    if ('/' === e && t) return !0;
    const r = this.options;
    this.isWindows && (e = e.split('\\').join('/'));
    const a = this.slashSplit(e);
    this.debug(this.pattern, 'split', a);
    const s = this.set;
    this.debug(this.pattern, 'set', s);
    let i = a[a.length - 1];
    if (!i) for (let e = a.length - 2; !i && e >= 0; e--) i = a[e];
    for (let e = 0; e < s.length; e++) {
      const n = s[e];
      let d = a;
      r.matchBase && 1 === n.length && (d = [i]);
      if (this.matchOne(d, n, t)) return !!r.flipNegate || !this.negate;
    }
    return !r.flipNegate && this.negate;
  }
  static defaults(e) {
    return $d7caf7a69d0c032c$export$262af1bf5171b3a1.defaults(e).Minimatch;
  }
}
($d7caf7a69d0c032c$export$262af1bf5171b3a1.AST =
  $3b0b72abd2ede558$export$f65a2bad84928952),
  ($d7caf7a69d0c032c$export$262af1bf5171b3a1.Minimatch =
    $d7caf7a69d0c032c$export$cdceb28afdae3ea9),
  ($d7caf7a69d0c032c$export$262af1bf5171b3a1.escape =
    $2e5a9e6cfa92b559$export$4e7f196112fea3c5),
  ($d7caf7a69d0c032c$export$262af1bf5171b3a1.unescape =
    $c1f1f150d511627a$export$e8bacd2802a88316);
const $49199a572bc720bc$var$perf =
    'object' == typeof performance &&
    performance &&
    'function' == typeof performance.now
      ? performance
      : Date,
  $49199a572bc720bc$var$warned = new Set(),
  $49199a572bc720bc$var$PROCESS =
    'object' == typeof process && process ? process : {},
  $49199a572bc720bc$var$emitWarning = (e, t, r, a) => {
    'function' == typeof $49199a572bc720bc$var$PROCESS.emitWarning
      ? $49199a572bc720bc$var$PROCESS.emitWarning(e, t, r, a)
      : console.error(`[${r}] ${t}: ${e}`);
  };
let $49199a572bc720bc$var$AC = globalThis.AbortController,
  $49199a572bc720bc$var$AS = globalThis.AbortSignal;
if (void 0 === $49199a572bc720bc$var$AC) {
  ($49199a572bc720bc$var$AS = class {
    onabort;
    _onabort = [];
    reason;
    aborted = !1;
    addEventListener(e, t) {
      this._onabort.push(t);
    }
  }),
    ($49199a572bc720bc$var$AC = class {
      constructor() {
        t();
      }
      signal = new $49199a572bc720bc$var$AS();
      abort(e) {
        if (!this.signal.aborted) {
          (this.signal.reason = e), (this.signal.aborted = !0);
          for (const t of this.signal._onabort) t(e);
          this.signal.onabort?.(e);
        }
      }
    });
  let e =
    '1' !== $49199a572bc720bc$var$PROCESS.env?.LRU_CACHE_IGNORE_AC_WARNING;
  const t = () => {
    e &&
      ((e = !1),
      $49199a572bc720bc$var$emitWarning(
        'AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.',
        'NO_ABORT_CONTROLLER',
        'ENOTSUP',
        t,
      ));
  };
}
const $49199a572bc720bc$var$shouldWarn = (e) =>
    !$49199a572bc720bc$var$warned.has(e),
  $49199a572bc720bc$var$TYPE = Symbol('type'),
  $49199a572bc720bc$var$isPosInt = (e) =>
    e && e === Math.floor(e) && e > 0 && isFinite(e),
  $49199a572bc720bc$var$getUintArray = (e) =>
    $49199a572bc720bc$var$isPosInt(e)
      ? e <= Math.pow(2, 8)
        ? Uint8Array
        : e <= Math.pow(2, 16)
        ? Uint16Array
        : e <= Math.pow(2, 32)
        ? Uint32Array
        : e <= Number.MAX_SAFE_INTEGER
        ? $49199a572bc720bc$var$ZeroArray
        : null
      : null;
class $49199a572bc720bc$var$ZeroArray extends Array {
  constructor(e) {
    super(e), this.fill(0);
  }
}
class $49199a572bc720bc$var$Stack {
  heap;
  length;
  static #f = !1;
  static create(e) {
    const t = $49199a572bc720bc$var$getUintArray(e);
    if (!t) return [];
    $49199a572bc720bc$var$Stack.#f = !0;
    const r = new $49199a572bc720bc$var$Stack(e, t);
    return ($49199a572bc720bc$var$Stack.#f = !1), r;
  }
  constructor(e, t) {
    if (!$49199a572bc720bc$var$Stack.#f)
      throw new TypeError('instantiate Stack using Stack.create(n)');
    (this.heap = new t(e)), (this.length = 0);
  }
  push(e) {
    this.heap[this.length++] = e;
  }
  pop() {
    return this.heap[--this.length];
  }
}
class $49199a572bc720bc$export$182500e6725aad9a {
  #c;
  #h;
  #$;
  #_;
  #b;
  ttl;
  ttlResolution;
  ttlAutopurge;
  updateAgeOnGet;
  updateAgeOnHas;
  allowStale;
  noDisposeOnSet;
  noUpdateTTL;
  maxEntrySize;
  sizeCalculation;
  noDeleteOnFetchRejection;
  noDeleteOnStaleGet;
  allowStaleOnFetchAbort;
  allowStaleOnFetchRejection;
  ignoreFetchAbort;
  #v;
  #g;
  #x;
  #E;
  #q;
  #w;
  #S;
  #N;
  #T;
  #D;
  #O;
  #R;
  #F;
  #I;
  #C;
  #k;
  #A;
  static unsafeExposeInternals(e) {
    return {
      starts: e.#F,
      ttls: e.#I,
      sizes: e.#R,
      keyMap: e.#x,
      keyList: e.#E,
      valList: e.#q,
      next: e.#w,
      prev: e.#S,
      get head() {
        return e.#N;
      },
      get tail() {
        return e.#T;
      },
      free: e.#D,
      isBackgroundFetch: (t) => e.#M(t),
      backgroundFetch: (t, r, a, s) => e.#L(t, r, a, s),
      moveToTail: (t) => e.#U(t),
      indexes: (t) => e.#P(t),
      rindexes: (t) => e.#B(t),
      isStale: (t) => e.#j(t),
    };
  }
  get max() {
    return this.#c;
  }
  get maxSize() {
    return this.#h;
  }
  get calculatedSize() {
    return this.#g;
  }
  get size() {
    return this.#v;
  }
  get fetchMethod() {
    return this.#b;
  }
  get dispose() {
    return this.#$;
  }
  get disposeAfter() {
    return this.#_;
  }
  constructor(e) {
    const {
      max: t = 0,
      ttl: r,
      ttlResolution: a = 1,
      ttlAutopurge: s,
      updateAgeOnGet: i,
      updateAgeOnHas: n,
      allowStale: d,
      dispose: p,
      disposeAfter: l,
      noDisposeOnSet: u,
      noUpdateTTL: o,
      maxSize: m = 0,
      maxEntrySize: y = 0,
      sizeCalculation: f,
      fetchMethod: c,
      noDeleteOnFetchRejection: h,
      noDeleteOnStaleGet: $,
      allowStaleOnFetchRejection: _,
      allowStaleOnFetchAbort: b,
      ignoreFetchAbort: v,
    } = e;
    if (0 !== t && !$49199a572bc720bc$var$isPosInt(t))
      throw new TypeError('max option must be a nonnegative integer');
    const g = t ? $49199a572bc720bc$var$getUintArray(t) : Array;
    if (!g) throw new Error('invalid max value: ' + t);
    if (
      ((this.#c = t),
      (this.#h = m),
      (this.maxEntrySize = y || this.#h),
      (this.sizeCalculation = f),
      this.sizeCalculation)
    ) {
      if (!this.#h && !this.maxEntrySize)
        throw new TypeError(
          'cannot set sizeCalculation without setting maxSize or maxEntrySize',
        );
      if ('function' != typeof this.sizeCalculation)
        throw new TypeError('sizeCalculation set to non-function');
    }
    if (void 0 !== c && 'function' != typeof c)
      throw new TypeError('fetchMethod must be a function if specified');
    if (
      ((this.#b = c),
      (this.#k = !!c),
      (this.#x = new Map()),
      (this.#E = new Array(t).fill(void 0)),
      (this.#q = new Array(t).fill(void 0)),
      (this.#w = new g(t)),
      (this.#S = new g(t)),
      (this.#N = 0),
      (this.#T = 0),
      (this.#D = $49199a572bc720bc$var$Stack.create(t)),
      (this.#v = 0),
      (this.#g = 0),
      'function' == typeof p && (this.#$ = p),
      'function' == typeof l
        ? ((this.#_ = l), (this.#O = []))
        : ((this.#_ = void 0), (this.#O = void 0)),
      (this.#C = !!this.#$),
      (this.#A = !!this.#_),
      (this.noDisposeOnSet = !!u),
      (this.noUpdateTTL = !!o),
      (this.noDeleteOnFetchRejection = !!h),
      (this.allowStaleOnFetchRejection = !!_),
      (this.allowStaleOnFetchAbort = !!b),
      (this.ignoreFetchAbort = !!v),
      0 !== this.maxEntrySize)
    ) {
      if (0 !== this.#h && !$49199a572bc720bc$var$isPosInt(this.#h))
        throw new TypeError('maxSize must be a positive integer if specified');
      if (!$49199a572bc720bc$var$isPosInt(this.maxEntrySize))
        throw new TypeError(
          'maxEntrySize must be a positive integer if specified',
        );
      this.#z();
    }
    if (
      ((this.allowStale = !!d),
      (this.noDeleteOnStaleGet = !!$),
      (this.updateAgeOnGet = !!i),
      (this.updateAgeOnHas = !!n),
      (this.ttlResolution =
        $49199a572bc720bc$var$isPosInt(a) || 0 === a ? a : 1),
      (this.ttlAutopurge = !!s),
      (this.ttl = r || 0),
      this.ttl)
    ) {
      if (!$49199a572bc720bc$var$isPosInt(this.ttl))
        throw new TypeError('ttl must be a positive integer if specified');
      this.#G();
    }
    if (0 === this.#c && 0 === this.ttl && 0 === this.#h)
      throw new TypeError('At least one of max, maxSize, or ttl is required');
    if (!this.ttlAutopurge && !this.#c && !this.#h) {
      const e = 'LRU_CACHE_UNBOUNDED';
      if ($49199a572bc720bc$var$shouldWarn(e)) {
        $49199a572bc720bc$var$warned.add(e);
        $49199a572bc720bc$var$emitWarning(
          'TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.',
          'UnboundedCacheWarning',
          e,
          $49199a572bc720bc$export$182500e6725aad9a,
        );
      }
    }
  }
  getRemainingTTL(e) {
    return this.#x.has(e) ? 1 / 0 : 0;
  }
  #G() {
    const e = new $49199a572bc720bc$var$ZeroArray(this.#c),
      t = new $49199a572bc720bc$var$ZeroArray(this.#c);
    (this.#I = e),
      (this.#F = t),
      (this.#W = (r, a, s = $49199a572bc720bc$var$perf.now()) => {
        if (
          ((t[r] = 0 !== a ? s : 0), (e[r] = a), 0 !== a && this.ttlAutopurge)
        ) {
          const e = setTimeout(() => {
            this.#j(r) && this.delete(this.#E[r]);
          }, a + 1);
          e.unref && e.unref();
        }
      }),
      (this.#Y = (r) => {
        t[r] = 0 !== e[r] ? $49199a572bc720bc$var$perf.now() : 0;
      }),
      (this.#H = (s, i) => {
        if (e[i]) {
          const n = e[i],
            d = t[i];
          (s.ttl = n),
            (s.start = d),
            (s.now = r || a()),
            (s.remainingTTL = s.now + n - d);
        }
      });
    let r = 0;
    const a = () => {
      const e = $49199a572bc720bc$var$perf.now();
      if (this.ttlResolution > 0) {
        r = e;
        const t = setTimeout(() => (r = 0), this.ttlResolution);
        t.unref && t.unref();
      }
      return e;
    };
    (this.getRemainingTTL = (s) => {
      const i = this.#x.get(s);
      return void 0 === i
        ? 0
        : 0 === e[i] || 0 === t[i]
        ? 1 / 0
        : t[i] + e[i] - (r || a());
    }),
      (this.#j = (s) => 0 !== e[s] && 0 !== t[s] && (r || a()) - t[s] > e[s]);
  }
  #Y = () => {};
  #H = () => {};
  #W = () => {};
  #j = () => !1;
  #z() {
    const e = new $49199a572bc720bc$var$ZeroArray(this.#c);
    (this.#g = 0),
      (this.#R = e),
      (this.#V = (t) => {
        (this.#g -= e[t]), (e[t] = 0);
      }),
      (this.#K = (e, t, r, a) => {
        if (this.#M(t)) return 0;
        if (!$49199a572bc720bc$var$isPosInt(r)) {
          if (!a)
            throw new TypeError(
              'invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.',
            );
          if ('function' != typeof a)
            throw new TypeError('sizeCalculation must be a function');
          if (((r = a(t, e)), !$49199a572bc720bc$var$isPosInt(r)))
            throw new TypeError(
              'sizeCalculation return invalid (expect positive integer)',
            );
        }
        return r;
      }),
      (this.#J = (t, r, a) => {
        if (((e[t] = r), this.#h)) {
          const r = this.#h - e[t];
          for (; this.#g > r; ) this.#Z(!0);
        }
        (this.#g += e[t]),
          a && ((a.entrySize = r), (a.totalCalculatedSize = this.#g));
      });
  }
  #V = (e) => {};
  #J = (e, t, r) => {};
  #K = (e, t, r, a) => {
    if (r || a)
      throw new TypeError(
        'cannot set size without setting maxSize or maxEntrySize on cache',
      );
    return 0;
  };
  *#P({ allowStale: e = this.allowStale } = {}) {
    if (this.#v)
      for (
        let t = this.#T;
        this.#Q(t) && ((!e && this.#j(t)) || (yield t), t !== this.#N);

      )
        t = this.#S[t];
  }
  *#B({ allowStale: e = this.allowStale } = {}) {
    if (this.#v)
      for (
        let t = this.#N;
        this.#Q(t) && ((!e && this.#j(t)) || (yield t), t !== this.#T);

      )
        t = this.#w[t];
  }
  #Q(e) {
    return void 0 !== e && this.#x.get(this.#E[e]) === e;
  }
  *entries() {
    for (const e of this.#P())
      void 0 === this.#q[e] ||
        void 0 === this.#E[e] ||
        this.#M(this.#q[e]) ||
        (yield [this.#E[e], this.#q[e]]);
  }
  *rentries() {
    for (const e of this.#B())
      void 0 === this.#q[e] ||
        void 0 === this.#E[e] ||
        this.#M(this.#q[e]) ||
        (yield [this.#E[e], this.#q[e]]);
  }
  *keys() {
    for (const e of this.#P()) {
      const t = this.#E[e];
      void 0 === t || this.#M(this.#q[e]) || (yield t);
    }
  }
  *rkeys() {
    for (const e of this.#B()) {
      const t = this.#E[e];
      void 0 === t || this.#M(this.#q[e]) || (yield t);
    }
  }
  *values() {
    for (const e of this.#P()) {
      void 0 === this.#q[e] || this.#M(this.#q[e]) || (yield this.#q[e]);
    }
  }
  *rvalues() {
    for (const e of this.#B()) {
      void 0 === this.#q[e] || this.#M(this.#q[e]) || (yield this.#q[e]);
    }
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  find(e, t = {}) {
    for (const r of this.#P()) {
      const a = this.#q[r],
        s = this.#M(a) ? a.__staleWhileFetching : a;
      if (void 0 !== s && e(s, this.#E[r], this))
        return this.get(this.#E[r], t);
    }
  }
  forEach(e, t = this) {
    for (const r of this.#P()) {
      const a = this.#q[r],
        s = this.#M(a) ? a.__staleWhileFetching : a;
      void 0 !== s && e.call(t, s, this.#E[r], this);
    }
  }
  rforEach(e, t = this) {
    for (const r of this.#B()) {
      const a = this.#q[r],
        s = this.#M(a) ? a.__staleWhileFetching : a;
      void 0 !== s && e.call(t, s, this.#E[r], this);
    }
  }
  purgeStale() {
    let e = !1;
    for (const t of this.#B({ allowStale: !0 }))
      this.#j(t) && (this.delete(this.#E[t]), (e = !0));
    return e;
  }
  dump() {
    const e = [];
    for (const t of this.#P({ allowStale: !0 })) {
      const r = this.#E[t],
        a = this.#q[t],
        s = this.#M(a) ? a.__staleWhileFetching : a;
      if (void 0 === s || void 0 === r) continue;
      const i = { value: s };
      if (this.#I && this.#F) {
        i.ttl = this.#I[t];
        const e = $49199a572bc720bc$var$perf.now() - this.#F[t];
        i.start = Math.floor(Date.now() - e);
      }
      this.#R && (i.size = this.#R[t]), e.unshift([r, i]);
    }
    return e;
  }
  load(e) {
    this.clear();
    for (const [t, r] of e) {
      if (r.start) {
        const e = Date.now() - r.start;
        r.start = $49199a572bc720bc$var$perf.now() - e;
      }
      this.set(t, r.value, r);
    }
  }
  set(e, t, r = {}) {
    if (void 0 === t) return this.delete(e), this;
    const {
      ttl: a = this.ttl,
      start: s,
      noDisposeOnSet: i = this.noDisposeOnSet,
      sizeCalculation: n = this.sizeCalculation,
      status: d,
    } = r;
    let { noUpdateTTL: p = this.noUpdateTTL } = r;
    const l = this.#K(e, t, r.size || 0, n);
    if (this.maxEntrySize && l > this.maxEntrySize)
      return (
        d && ((d.set = 'miss'), (d.maxEntrySizeExceeded = !0)),
        this.delete(e),
        this
      );
    let u = 0 === this.#v ? void 0 : this.#x.get(e);
    if (void 0 === u)
      (u =
        0 === this.#v
          ? this.#T
          : 0 !== this.#D.length
          ? this.#D.pop()
          : this.#v === this.#c
          ? this.#Z(!1)
          : this.#v),
        (this.#E[u] = e),
        (this.#q[u] = t),
        this.#x.set(e, u),
        (this.#w[this.#T] = u),
        (this.#S[u] = this.#T),
        (this.#T = u),
        this.#v++,
        this.#J(u, l, d),
        d && (d.set = 'add'),
        (p = !1);
    else {
      this.#U(u);
      const r = this.#q[u];
      if (t !== r) {
        if (
          (this.#k && this.#M(r)
            ? r.__abortController.abort(new Error('replaced'))
            : i ||
              (this.#C && this.#$?.(r, e, 'set'),
              this.#A && this.#O?.push([r, e, 'set'])),
          this.#V(u),
          this.#J(u, l, d),
          (this.#q[u] = t),
          d)
        ) {
          d.set = 'replace';
          const e = r && this.#M(r) ? r.__staleWhileFetching : r;
          void 0 !== e && (d.oldValue = e);
        }
      } else d && (d.set = 'update');
    }
    if (
      (0 === a || this.#I || this.#G(),
      this.#I && (p || this.#W(u, a, s), d && this.#H(d, u)),
      !i && this.#A && this.#O)
    ) {
      const e = this.#O;
      let t;
      for (; (t = e?.shift()); ) this.#_?.(...t);
    }
    return this;
  }
  pop() {
    try {
      for (; this.#v; ) {
        const e = this.#q[this.#N];
        if ((this.#Z(!0), this.#M(e))) {
          if (e.__staleWhileFetching) return e.__staleWhileFetching;
        } else if (void 0 !== e) return e;
      }
    } finally {
      if (this.#A && this.#O) {
        const e = this.#O;
        let t;
        for (; (t = e?.shift()); ) this.#_?.(...t);
      }
    }
  }
  #Z(e) {
    const t = this.#N,
      r = this.#E[t],
      a = this.#q[t];
    return (
      this.#k && this.#M(a)
        ? a.__abortController.abort(new Error('evicted'))
        : (this.#C || this.#A) &&
          (this.#C && this.#$?.(a, r, 'evict'),
          this.#A && this.#O?.push([a, r, 'evict'])),
      this.#V(t),
      e && ((this.#E[t] = void 0), (this.#q[t] = void 0), this.#D.push(t)),
      1 === this.#v
        ? ((this.#N = this.#T = 0), (this.#D.length = 0))
        : (this.#N = this.#w[t]),
      this.#x.delete(r),
      this.#v--,
      t
    );
  }
  has(e, t = {}) {
    const { updateAgeOnHas: r = this.updateAgeOnHas, status: a } = t,
      s = this.#x.get(e);
    if (void 0 !== s) {
      const e = this.#q[s];
      if (this.#M(e) && void 0 === e.__staleWhileFetching) return !1;
      if (!this.#j(s))
        return r && this.#Y(s), a && ((a.has = 'hit'), this.#H(a, s)), !0;
      a && ((a.has = 'stale'), this.#H(a, s));
    } else a && (a.has = 'miss');
    return !1;
  }
  peek(e, t = {}) {
    const { allowStale: r = this.allowStale } = t,
      a = this.#x.get(e);
    if (void 0 !== a && (r || !this.#j(a))) {
      const e = this.#q[a];
      return this.#M(e) ? e.__staleWhileFetching : e;
    }
  }
  #L(e, t, r, a) {
    const s = void 0 === t ? void 0 : this.#q[t];
    if (this.#M(s)) return s;
    const i = new $49199a572bc720bc$var$AC(),
      { signal: n } = r;
    n?.addEventListener('abort', () => i.abort(n.reason), { signal: i.signal });
    const d = { signal: i.signal, options: r, context: a },
      p = (a, s = !1) => {
        const { aborted: n } = i.signal,
          p = r.ignoreFetchAbort && void 0 !== a;
        if (
          (r.status &&
            (n && !s
              ? ((r.status.fetchAborted = !0),
                (r.status.fetchError = i.signal.reason),
                p && (r.status.fetchAbortIgnored = !0))
              : (r.status.fetchResolved = !0)),
          n && !p && !s)
        )
          return l(i.signal.reason);
        const o = u;
        return (
          this.#q[t] === u &&
            (void 0 === a
              ? o.__staleWhileFetching
                ? (this.#q[t] = o.__staleWhileFetching)
                : this.delete(e)
              : (r.status && (r.status.fetchUpdated = !0),
                this.set(e, a, d.options))),
          a
        );
      },
      l = (a) => {
        const { aborted: s } = i.signal,
          n = s && r.allowStaleOnFetchAbort,
          d = n || r.allowStaleOnFetchRejection,
          p = d || r.noDeleteOnFetchRejection,
          l = u;
        if (this.#q[t] === u) {
          !p || void 0 === l.__staleWhileFetching
            ? this.delete(e)
            : n || (this.#q[t] = l.__staleWhileFetching);
        }
        if (d)
          return (
            r.status &&
              void 0 !== l.__staleWhileFetching &&
              (r.status.returnedStale = !0),
            l.__staleWhileFetching
          );
        if (l.__returned === l) throw a;
      };
    r.status && (r.status.fetchDispatched = !0);
    const u = new Promise((t, a) => {
        const n = this.#b?.(e, s, d);
        n && n instanceof Promise && n.then((e) => t(e), a),
          i.signal.addEventListener('abort', () => {
            (r.ignoreFetchAbort && !r.allowStaleOnFetchAbort) ||
              (t(), r.allowStaleOnFetchAbort && (t = (e) => p(e, !0)));
          });
      }).then(
        p,
        (e) => (
          r.status &&
            ((r.status.fetchRejected = !0), (r.status.fetchError = e)),
          l(e)
        ),
      ),
      o = Object.assign(u, {
        __abortController: i,
        __staleWhileFetching: s,
        __returned: void 0,
      });
    return (
      void 0 === t
        ? (this.set(e, o, { ...d.options, status: void 0 }),
          (t = this.#x.get(e)))
        : (this.#q[t] = o),
      o
    );
  }
  #M(e) {
    if (!this.#k) return !1;
    const t = e;
    return (
      !!t &&
      t instanceof Promise &&
      t.hasOwnProperty('__staleWhileFetching') &&
      t.__abortController instanceof $49199a572bc720bc$var$AC
    );
  }
  async fetch(e, t = {}) {
    const {
      allowStale: r = this.allowStale,
      updateAgeOnGet: a = this.updateAgeOnGet,
      noDeleteOnStaleGet: s = this.noDeleteOnStaleGet,
      ttl: i = this.ttl,
      noDisposeOnSet: n = this.noDisposeOnSet,
      size: d = 0,
      sizeCalculation: p = this.sizeCalculation,
      noUpdateTTL: l = this.noUpdateTTL,
      noDeleteOnFetchRejection: u = this.noDeleteOnFetchRejection,
      allowStaleOnFetchRejection: o = this.allowStaleOnFetchRejection,
      ignoreFetchAbort: m = this.ignoreFetchAbort,
      allowStaleOnFetchAbort: y = this.allowStaleOnFetchAbort,
      context: f,
      forceRefresh: c = !1,
      status: h,
      signal: $,
    } = t;
    if (!this.#k)
      return (
        h && (h.fetch = 'get'),
        this.get(e, {
          allowStale: r,
          updateAgeOnGet: a,
          noDeleteOnStaleGet: s,
          status: h,
        })
      );
    const _ = {
      allowStale: r,
      updateAgeOnGet: a,
      noDeleteOnStaleGet: s,
      ttl: i,
      noDisposeOnSet: n,
      size: d,
      sizeCalculation: p,
      noUpdateTTL: l,
      noDeleteOnFetchRejection: u,
      allowStaleOnFetchRejection: o,
      allowStaleOnFetchAbort: y,
      ignoreFetchAbort: m,
      status: h,
      signal: $,
    };
    let b = this.#x.get(e);
    if (void 0 === b) {
      h && (h.fetch = 'miss');
      const t = this.#L(e, b, _, f);
      return (t.__returned = t);
    }
    {
      const t = this.#q[b];
      if (this.#M(t)) {
        const e = r && void 0 !== t.__staleWhileFetching;
        return (
          h && ((h.fetch = 'inflight'), e && (h.returnedStale = !0)),
          e ? t.__staleWhileFetching : (t.__returned = t)
        );
      }
      const s = this.#j(b);
      if (!c && !s)
        return (
          h && (h.fetch = 'hit'),
          this.#U(b),
          a && this.#Y(b),
          h && this.#H(h, b),
          t
        );
      const i = this.#L(e, b, _, f),
        n = void 0 !== i.__staleWhileFetching && r;
      return (
        h &&
          ((h.fetch = s ? 'stale' : 'refresh'),
          n && s && (h.returnedStale = !0)),
        n ? i.__staleWhileFetching : (i.__returned = i)
      );
    }
  }
  get(e, t = {}) {
    const {
        allowStale: r = this.allowStale,
        updateAgeOnGet: a = this.updateAgeOnGet,
        noDeleteOnStaleGet: s = this.noDeleteOnStaleGet,
        status: i,
      } = t,
      n = this.#x.get(e);
    if (void 0 !== n) {
      const t = this.#q[n],
        d = this.#M(t);
      return (
        i && this.#H(i, n),
        this.#j(n)
          ? (i && (i.get = 'stale'),
            d
              ? (i &&
                  r &&
                  void 0 !== t.__staleWhileFetching &&
                  (i.returnedStale = !0),
                r ? t.__staleWhileFetching : void 0)
              : (s || this.delete(e),
                i && r && (i.returnedStale = !0),
                r ? t : void 0))
          : (i && (i.get = 'hit'),
            d ? t.__staleWhileFetching : (this.#U(n), a && this.#Y(n), t))
      );
    }
    i && (i.get = 'miss');
  }
  #X(e, t) {
    (this.#S[t] = e), (this.#w[e] = t);
  }
  #U(e) {
    e !== this.#T &&
      (e === this.#N ? (this.#N = this.#w[e]) : this.#X(this.#S[e], this.#w[e]),
      this.#X(this.#T, e),
      (this.#T = e));
  }
  delete(e) {
    let t = !1;
    if (0 !== this.#v) {
      const r = this.#x.get(e);
      if (void 0 !== r)
        if (((t = !0), 1 === this.#v)) this.clear();
        else {
          this.#V(r);
          const t = this.#q[r];
          this.#M(t)
            ? t.__abortController.abort(new Error('deleted'))
            : (this.#C || this.#A) &&
              (this.#C && this.#$?.(t, e, 'delete'),
              this.#A && this.#O?.push([t, e, 'delete'])),
            this.#x.delete(e),
            (this.#E[r] = void 0),
            (this.#q[r] = void 0),
            r === this.#T
              ? (this.#T = this.#S[r])
              : r === this.#N
              ? (this.#N = this.#w[r])
              : ((this.#w[this.#S[r]] = this.#w[r]),
                (this.#S[this.#w[r]] = this.#S[r])),
            this.#v--,
            this.#D.push(r);
        }
    }
    if (this.#A && this.#O?.length) {
      const e = this.#O;
      let t;
      for (; (t = e?.shift()); ) this.#_?.(...t);
    }
    return t;
  }
  clear() {
    for (const e of this.#B({ allowStale: !0 })) {
      const t = this.#q[e];
      if (this.#M(t)) t.__abortController.abort(new Error('deleted'));
      else {
        const r = this.#E[e];
        this.#C && this.#$?.(t, r, 'delete'),
          this.#A && this.#O?.push([t, r, 'delete']);
      }
    }
    if (
      (this.#x.clear(),
      this.#q.fill(void 0),
      this.#E.fill(void 0),
      this.#I && this.#F && (this.#I.fill(0), this.#F.fill(0)),
      this.#R && this.#R.fill(0),
      (this.#N = 0),
      (this.#T = 0),
      (this.#D.length = 0),
      (this.#g = 0),
      (this.#v = 0),
      this.#A && this.#O)
    ) {
      const e = this.#O;
      let t;
      for (; (t = e?.shift()); ) this.#_?.(...t);
    }
  }
}
const $21daa9be784d3d01$var$proc =
    'object' == typeof process && process
      ? process
      : { stdout: null, stderr: null },
  $21daa9be784d3d01$var$SD = $parcel$interopDefault(
    $7bVUU$string_decoder,
  ).StringDecoder,
  $21daa9be784d3d01$var$EOF = Symbol('EOF'),
  $21daa9be784d3d01$var$MAYBE_EMIT_END = Symbol('maybeEmitEnd'),
  $21daa9be784d3d01$var$EMITTED_END = Symbol('emittedEnd'),
  $21daa9be784d3d01$var$EMITTING_END = Symbol('emittingEnd'),
  $21daa9be784d3d01$var$EMITTED_ERROR = Symbol('emittedError'),
  $21daa9be784d3d01$var$CLOSED = Symbol('closed'),
  $21daa9be784d3d01$var$READ = Symbol('read'),
  $21daa9be784d3d01$var$FLUSH = Symbol('flush'),
  $21daa9be784d3d01$var$FLUSHCHUNK = Symbol('flushChunk'),
  $21daa9be784d3d01$var$ENCODING = Symbol('encoding'),
  $21daa9be784d3d01$var$DECODER = Symbol('decoder'),
  $21daa9be784d3d01$var$FLOWING = Symbol('flowing'),
  $21daa9be784d3d01$var$PAUSED = Symbol('paused'),
  $21daa9be784d3d01$var$RESUME = Symbol('resume'),
  $21daa9be784d3d01$var$BUFFER = Symbol('buffer'),
  $21daa9be784d3d01$var$PIPES = Symbol('pipes'),
  $21daa9be784d3d01$var$BUFFERLENGTH = Symbol('bufferLength'),
  $21daa9be784d3d01$var$BUFFERPUSH = Symbol('bufferPush'),
  $21daa9be784d3d01$var$BUFFERSHIFT = Symbol('bufferShift'),
  $21daa9be784d3d01$var$OBJECTMODE = Symbol('objectMode'),
  $21daa9be784d3d01$var$DESTROYED = Symbol('destroyed'),
  $21daa9be784d3d01$var$ERROR = Symbol('error'),
  $21daa9be784d3d01$var$EMITDATA = Symbol('emitData'),
  $21daa9be784d3d01$var$EMITEND = Symbol('emitEnd'),
  $21daa9be784d3d01$var$EMITEND2 = Symbol('emitEnd2'),
  $21daa9be784d3d01$var$ASYNC = Symbol('async'),
  $21daa9be784d3d01$var$ABORT = Symbol('abort'),
  $21daa9be784d3d01$var$ABORTED = Symbol('aborted'),
  $21daa9be784d3d01$var$SIGNAL = Symbol('signal'),
  $21daa9be784d3d01$var$defer = (e) => Promise.resolve().then(e),
  $21daa9be784d3d01$var$doIter =
    '1' !== $parcel$global._MP_NO_ITERATOR_SYMBOLS_,
  $21daa9be784d3d01$var$ASYNCITERATOR =
    ($21daa9be784d3d01$var$doIter && Symbol.asyncIterator) ||
    Symbol('asyncIterator not implemented'),
  $21daa9be784d3d01$var$ITERATOR =
    ($21daa9be784d3d01$var$doIter && Symbol.iterator) ||
    Symbol('iterator not implemented'),
  $21daa9be784d3d01$var$isEndish = (e) =>
    'end' === e || 'finish' === e || 'prefinish' === e,
  $21daa9be784d3d01$var$isArrayBuffer = (e) =>
    e instanceof ArrayBuffer ||
    ('object' == typeof e &&
      e.constructor &&
      'ArrayBuffer' === e.constructor.name &&
      e.byteLength >= 0),
  $21daa9be784d3d01$var$isArrayBufferView = (e) =>
    !Buffer.isBuffer(e) && ArrayBuffer.isView(e);
class $21daa9be784d3d01$var$Pipe {
  constructor(e, t, r) {
    (this.src = e),
      (this.dest = t),
      (this.opts = r),
      (this.ondrain = () => e[$21daa9be784d3d01$var$RESUME]()),
      t.on('drain', this.ondrain);
  }
  unpipe() {
    this.dest.removeListener('drain', this.ondrain);
  }
  proxyErrors() {}
  end() {
    this.unpipe(), this.opts.end && this.dest.end();
  }
}
class $21daa9be784d3d01$var$PipeProxyErrors extends $21daa9be784d3d01$var$Pipe {
  unpipe() {
    this.src.removeListener('error', this.proxyErrors), super.unpipe();
  }
  constructor(e, t, r) {
    super(e, t, r),
      (this.proxyErrors = (e) => t.emit('error', e)),
      e.on('error', this.proxyErrors);
  }
}
class $21daa9be784d3d01$export$b58754842f4821b1 extends $parcel$interopDefault(
  $7bVUU$stream,
) {
  constructor(e) {
    super(),
      (this[$21daa9be784d3d01$var$FLOWING] = !1),
      (this[$21daa9be784d3d01$var$PAUSED] = !1),
      (this[$21daa9be784d3d01$var$PIPES] = []),
      (this[$21daa9be784d3d01$var$BUFFER] = []),
      (this[$21daa9be784d3d01$var$OBJECTMODE] = (e && e.objectMode) || !1),
      this[$21daa9be784d3d01$var$OBJECTMODE]
        ? (this[$21daa9be784d3d01$var$ENCODING] = null)
        : (this[$21daa9be784d3d01$var$ENCODING] = (e && e.encoding) || null),
      'buffer' === this[$21daa9be784d3d01$var$ENCODING] &&
        (this[$21daa9be784d3d01$var$ENCODING] = null),
      (this[$21daa9be784d3d01$var$ASYNC] = (e && !!e.async) || !1),
      (this[$21daa9be784d3d01$var$DECODER] = this[
        $21daa9be784d3d01$var$ENCODING
      ]
        ? new $21daa9be784d3d01$var$SD(this[$21daa9be784d3d01$var$ENCODING])
        : null),
      (this[$21daa9be784d3d01$var$EOF] = !1),
      (this[$21daa9be784d3d01$var$EMITTED_END] = !1),
      (this[$21daa9be784d3d01$var$EMITTING_END] = !1),
      (this[$21daa9be784d3d01$var$CLOSED] = !1),
      (this[$21daa9be784d3d01$var$EMITTED_ERROR] = null),
      (this.writable = !0),
      (this.readable = !0),
      (this[$21daa9be784d3d01$var$BUFFERLENGTH] = 0),
      (this[$21daa9be784d3d01$var$DESTROYED] = !1),
      e &&
        !0 === e.debugExposeBuffer &&
        Object.defineProperty(this, 'buffer', {
          get: () => this[$21daa9be784d3d01$var$BUFFER],
        }),
      e &&
        !0 === e.debugExposePipes &&
        Object.defineProperty(this, 'pipes', {
          get: () => this[$21daa9be784d3d01$var$PIPES],
        }),
      (this[$21daa9be784d3d01$var$SIGNAL] = e && e.signal),
      (this[$21daa9be784d3d01$var$ABORTED] = !1),
      this[$21daa9be784d3d01$var$SIGNAL] &&
        (this[$21daa9be784d3d01$var$SIGNAL].addEventListener('abort', () =>
          this[$21daa9be784d3d01$var$ABORT](),
        ),
        this[$21daa9be784d3d01$var$SIGNAL].aborted &&
          this[$21daa9be784d3d01$var$ABORT]());
  }
  get bufferLength() {
    return this[$21daa9be784d3d01$var$BUFFERLENGTH];
  }
  get encoding() {
    return this[$21daa9be784d3d01$var$ENCODING];
  }
  set encoding(e) {
    if (this[$21daa9be784d3d01$var$OBJECTMODE])
      throw new Error('cannot set encoding in objectMode');
    if (
      this[$21daa9be784d3d01$var$ENCODING] &&
      e !== this[$21daa9be784d3d01$var$ENCODING] &&
      ((this[$21daa9be784d3d01$var$DECODER] &&
        this[$21daa9be784d3d01$var$DECODER].lastNeed) ||
        this[$21daa9be784d3d01$var$BUFFERLENGTH])
    )
      throw new Error('cannot change encoding');
    this[$21daa9be784d3d01$var$ENCODING] !== e &&
      ((this[$21daa9be784d3d01$var$DECODER] = e
        ? new $21daa9be784d3d01$var$SD(e)
        : null),
      this[$21daa9be784d3d01$var$BUFFER].length &&
        (this[$21daa9be784d3d01$var$BUFFER] = this[
          $21daa9be784d3d01$var$BUFFER
        ].map((e) => this[$21daa9be784d3d01$var$DECODER].write(e)))),
      (this[$21daa9be784d3d01$var$ENCODING] = e);
  }
  setEncoding(e) {
    this.encoding = e;
  }
  get objectMode() {
    return this[$21daa9be784d3d01$var$OBJECTMODE];
  }
  set objectMode(e) {
    this[$21daa9be784d3d01$var$OBJECTMODE] =
      this[$21daa9be784d3d01$var$OBJECTMODE] || !!e;
  }
  get async() {
    return this[$21daa9be784d3d01$var$ASYNC];
  }
  set async(e) {
    this[$21daa9be784d3d01$var$ASYNC] =
      this[$21daa9be784d3d01$var$ASYNC] || !!e;
  }
  [$21daa9be784d3d01$var$ABORT]() {
    (this[$21daa9be784d3d01$var$ABORTED] = !0),
      this.emit('abort', this[$21daa9be784d3d01$var$SIGNAL].reason),
      this.destroy(this[$21daa9be784d3d01$var$SIGNAL].reason);
  }
  get aborted() {
    return this[$21daa9be784d3d01$var$ABORTED];
  }
  set aborted(e) {}
  write(e, t, r) {
    if (this[$21daa9be784d3d01$var$ABORTED]) return !1;
    if (this[$21daa9be784d3d01$var$EOF]) throw new Error('write after end');
    if (this[$21daa9be784d3d01$var$DESTROYED])
      return (
        this.emit(
          'error',
          Object.assign(
            new Error('Cannot call write after a stream was destroyed'),
            { code: 'ERR_STREAM_DESTROYED' },
          ),
        ),
        !0
      );
    'function' == typeof t && ((r = t), (t = 'utf8')), t || (t = 'utf8');
    const a = this[$21daa9be784d3d01$var$ASYNC]
      ? $21daa9be784d3d01$var$defer
      : (e) => e();
    return (
      this[$21daa9be784d3d01$var$OBJECTMODE] ||
        Buffer.isBuffer(e) ||
        ($21daa9be784d3d01$var$isArrayBufferView(e)
          ? (e = Buffer.from(e.buffer, e.byteOffset, e.byteLength))
          : $21daa9be784d3d01$var$isArrayBuffer(e)
          ? (e = Buffer.from(e))
          : 'string' != typeof e && (this.objectMode = !0)),
      this[$21daa9be784d3d01$var$OBJECTMODE]
        ? (this.flowing &&
            0 !== this[$21daa9be784d3d01$var$BUFFERLENGTH] &&
            this[$21daa9be784d3d01$var$FLUSH](!0),
          this.flowing
            ? this.emit('data', e)
            : this[$21daa9be784d3d01$var$BUFFERPUSH](e),
          0 !== this[$21daa9be784d3d01$var$BUFFERLENGTH] &&
            this.emit('readable'),
          r && a(r),
          this.flowing)
        : e.length
        ? ('string' != typeof e ||
            (t === this[$21daa9be784d3d01$var$ENCODING] &&
              !this[$21daa9be784d3d01$var$DECODER].lastNeed) ||
            (e = Buffer.from(e, t)),
          Buffer.isBuffer(e) &&
            this[$21daa9be784d3d01$var$ENCODING] &&
            (e = this[$21daa9be784d3d01$var$DECODER].write(e)),
          this.flowing &&
            0 !== this[$21daa9be784d3d01$var$BUFFERLENGTH] &&
            this[$21daa9be784d3d01$var$FLUSH](!0),
          this.flowing
            ? this.emit('data', e)
            : this[$21daa9be784d3d01$var$BUFFERPUSH](e),
          0 !== this[$21daa9be784d3d01$var$BUFFERLENGTH] &&
            this.emit('readable'),
          r && a(r),
          this.flowing)
        : (0 !== this[$21daa9be784d3d01$var$BUFFERLENGTH] &&
            this.emit('readable'),
          r && a(r),
          this.flowing)
    );
  }
  read(e) {
    if (this[$21daa9be784d3d01$var$DESTROYED]) return null;
    if (
      0 === this[$21daa9be784d3d01$var$BUFFERLENGTH] ||
      0 === e ||
      e > this[$21daa9be784d3d01$var$BUFFERLENGTH]
    )
      return this[$21daa9be784d3d01$var$MAYBE_EMIT_END](), null;
    this[$21daa9be784d3d01$var$OBJECTMODE] && (e = null),
      this[$21daa9be784d3d01$var$BUFFER].length > 1 &&
        !this[$21daa9be784d3d01$var$OBJECTMODE] &&
        (this.encoding
          ? (this[$21daa9be784d3d01$var$BUFFER] = [
              this[$21daa9be784d3d01$var$BUFFER].join(''),
            ])
          : (this[$21daa9be784d3d01$var$BUFFER] = [
              Buffer.concat(
                this[$21daa9be784d3d01$var$BUFFER],
                this[$21daa9be784d3d01$var$BUFFERLENGTH],
              ),
            ]));
    const t = this[$21daa9be784d3d01$var$READ](
      e || null,
      this[$21daa9be784d3d01$var$BUFFER][0],
    );
    return this[$21daa9be784d3d01$var$MAYBE_EMIT_END](), t;
  }
  [$21daa9be784d3d01$var$READ](e, t) {
    return (
      e === t.length || null === e
        ? this[$21daa9be784d3d01$var$BUFFERSHIFT]()
        : ((this[$21daa9be784d3d01$var$BUFFER][0] = t.slice(e)),
          (t = t.slice(0, e)),
          (this[$21daa9be784d3d01$var$BUFFERLENGTH] -= e)),
      this.emit('data', t),
      this[$21daa9be784d3d01$var$BUFFER].length ||
        this[$21daa9be784d3d01$var$EOF] ||
        this.emit('drain'),
      t
    );
  }
  end(e, t, r) {
    return (
      'function' == typeof e && ((r = e), (e = null)),
      'function' == typeof t && ((r = t), (t = 'utf8')),
      e && this.write(e, t),
      r && this.once('end', r),
      (this[$21daa9be784d3d01$var$EOF] = !0),
      (this.writable = !1),
      (!this.flowing && this[$21daa9be784d3d01$var$PAUSED]) ||
        this[$21daa9be784d3d01$var$MAYBE_EMIT_END](),
      this
    );
  }
  [$21daa9be784d3d01$var$RESUME]() {
    this[$21daa9be784d3d01$var$DESTROYED] ||
      ((this[$21daa9be784d3d01$var$PAUSED] = !1),
      (this[$21daa9be784d3d01$var$FLOWING] = !0),
      this.emit('resume'),
      this[$21daa9be784d3d01$var$BUFFER].length
        ? this[$21daa9be784d3d01$var$FLUSH]()
        : this[$21daa9be784d3d01$var$EOF]
        ? this[$21daa9be784d3d01$var$MAYBE_EMIT_END]()
        : this.emit('drain'));
  }
  resume() {
    return this[$21daa9be784d3d01$var$RESUME]();
  }
  pause() {
    (this[$21daa9be784d3d01$var$FLOWING] = !1),
      (this[$21daa9be784d3d01$var$PAUSED] = !0);
  }
  get destroyed() {
    return this[$21daa9be784d3d01$var$DESTROYED];
  }
  get flowing() {
    return this[$21daa9be784d3d01$var$FLOWING];
  }
  get paused() {
    return this[$21daa9be784d3d01$var$PAUSED];
  }
  [$21daa9be784d3d01$var$BUFFERPUSH](e) {
    this[$21daa9be784d3d01$var$OBJECTMODE]
      ? (this[$21daa9be784d3d01$var$BUFFERLENGTH] += 1)
      : (this[$21daa9be784d3d01$var$BUFFERLENGTH] += e.length),
      this[$21daa9be784d3d01$var$BUFFER].push(e);
  }
  [$21daa9be784d3d01$var$BUFFERSHIFT]() {
    return (
      this[$21daa9be784d3d01$var$OBJECTMODE]
        ? (this[$21daa9be784d3d01$var$BUFFERLENGTH] -= 1)
        : (this[$21daa9be784d3d01$var$BUFFERLENGTH] -=
            this[$21daa9be784d3d01$var$BUFFER][0].length),
      this[$21daa9be784d3d01$var$BUFFER].shift()
    );
  }
  [$21daa9be784d3d01$var$FLUSH](e) {
    do {} while (
      this[$21daa9be784d3d01$var$FLUSHCHUNK](
        this[$21daa9be784d3d01$var$BUFFERSHIFT](),
      ) &&
      this[$21daa9be784d3d01$var$BUFFER].length
    );
    e ||
      this[$21daa9be784d3d01$var$BUFFER].length ||
      this[$21daa9be784d3d01$var$EOF] ||
      this.emit('drain');
  }
  [$21daa9be784d3d01$var$FLUSHCHUNK](e) {
    return this.emit('data', e), this.flowing;
  }
  pipe(e, t) {
    if (this[$21daa9be784d3d01$var$DESTROYED]) return;
    const r = this[$21daa9be784d3d01$var$EMITTED_END];
    return (
      (t = t || {}),
      e === $21daa9be784d3d01$var$proc.stdout ||
      e === $21daa9be784d3d01$var$proc.stderr
        ? (t.end = !1)
        : (t.end = !1 !== t.end),
      (t.proxyErrors = !!t.proxyErrors),
      r
        ? t.end && e.end()
        : (this[$21daa9be784d3d01$var$PIPES].push(
            t.proxyErrors
              ? new $21daa9be784d3d01$var$PipeProxyErrors(this, e, t)
              : new $21daa9be784d3d01$var$Pipe(this, e, t),
          ),
          this[$21daa9be784d3d01$var$ASYNC]
            ? $21daa9be784d3d01$var$defer(() =>
                this[$21daa9be784d3d01$var$RESUME](),
              )
            : this[$21daa9be784d3d01$var$RESUME]()),
      e
    );
  }
  unpipe(e) {
    const t = this[$21daa9be784d3d01$var$PIPES].find((t) => t.dest === e);
    t &&
      (this[$21daa9be784d3d01$var$PIPES].splice(
        this[$21daa9be784d3d01$var$PIPES].indexOf(t),
        1,
      ),
      t.unpipe());
  }
  addListener(e, t) {
    return this.on(e, t);
  }
  on(e, t) {
    const r = super.on(e, t);
    return (
      'data' !== e || this[$21daa9be784d3d01$var$PIPES].length || this.flowing
        ? 'readable' === e && 0 !== this[$21daa9be784d3d01$var$BUFFERLENGTH]
          ? super.emit('readable')
          : $21daa9be784d3d01$var$isEndish(e) &&
            this[$21daa9be784d3d01$var$EMITTED_END]
          ? (super.emit(e), this.removeAllListeners(e))
          : 'error' === e &&
            this[$21daa9be784d3d01$var$EMITTED_ERROR] &&
            (this[$21daa9be784d3d01$var$ASYNC]
              ? $21daa9be784d3d01$var$defer(() =>
                  t.call(this, this[$21daa9be784d3d01$var$EMITTED_ERROR]),
                )
              : t.call(this, this[$21daa9be784d3d01$var$EMITTED_ERROR]))
        : this[$21daa9be784d3d01$var$RESUME](),
      r
    );
  }
  get emittedEnd() {
    return this[$21daa9be784d3d01$var$EMITTED_END];
  }
  [$21daa9be784d3d01$var$MAYBE_EMIT_END]() {
    this[$21daa9be784d3d01$var$EMITTING_END] ||
      this[$21daa9be784d3d01$var$EMITTED_END] ||
      this[$21daa9be784d3d01$var$DESTROYED] ||
      0 !== this[$21daa9be784d3d01$var$BUFFER].length ||
      !this[$21daa9be784d3d01$var$EOF] ||
      ((this[$21daa9be784d3d01$var$EMITTING_END] = !0),
      this.emit('end'),
      this.emit('prefinish'),
      this.emit('finish'),
      this[$21daa9be784d3d01$var$CLOSED] && this.emit('close'),
      (this[$21daa9be784d3d01$var$EMITTING_END] = !1));
  }
  emit(e, t, ...r) {
    if (
      'error' !== e &&
      'close' !== e &&
      e !== $21daa9be784d3d01$var$DESTROYED &&
      this[$21daa9be784d3d01$var$DESTROYED]
    )
      return;
    if ('data' === e)
      return (
        !(!this[$21daa9be784d3d01$var$OBJECTMODE] && !t) &&
        (this[$21daa9be784d3d01$var$ASYNC]
          ? $21daa9be784d3d01$var$defer(() =>
              this[$21daa9be784d3d01$var$EMITDATA](t),
            )
          : this[$21daa9be784d3d01$var$EMITDATA](t))
      );
    if ('end' === e) return this[$21daa9be784d3d01$var$EMITEND]();
    if ('close' === e) {
      if (
        ((this[$21daa9be784d3d01$var$CLOSED] = !0),
        !this[$21daa9be784d3d01$var$EMITTED_END] &&
          !this[$21daa9be784d3d01$var$DESTROYED])
      )
        return;
      const e = super.emit('close');
      return this.removeAllListeners('close'), e;
    }
    if ('error' === e) {
      (this[$21daa9be784d3d01$var$EMITTED_ERROR] = t),
        super.emit($21daa9be784d3d01$var$ERROR, t);
      const e =
        !(
          this[$21daa9be784d3d01$var$SIGNAL] && !this.listeners('error').length
        ) && super.emit('error', t);
      return this[$21daa9be784d3d01$var$MAYBE_EMIT_END](), e;
    }
    if ('resume' === e) {
      const e = super.emit('resume');
      return this[$21daa9be784d3d01$var$MAYBE_EMIT_END](), e;
    }
    if ('finish' === e || 'prefinish' === e) {
      const t = super.emit(e);
      return this.removeAllListeners(e), t;
    }
    const a = super.emit(e, t, ...r);
    return this[$21daa9be784d3d01$var$MAYBE_EMIT_END](), a;
  }
  [$21daa9be784d3d01$var$EMITDATA](e) {
    for (const t of this[$21daa9be784d3d01$var$PIPES])
      !1 === t.dest.write(e) && this.pause();
    const t = super.emit('data', e);
    return this[$21daa9be784d3d01$var$MAYBE_EMIT_END](), t;
  }
  [$21daa9be784d3d01$var$EMITEND]() {
    this[$21daa9be784d3d01$var$EMITTED_END] ||
      ((this[$21daa9be784d3d01$var$EMITTED_END] = !0),
      (this.readable = !1),
      this[$21daa9be784d3d01$var$ASYNC]
        ? $21daa9be784d3d01$var$defer(() =>
            this[$21daa9be784d3d01$var$EMITEND2](),
          )
        : this[$21daa9be784d3d01$var$EMITEND2]());
  }
  [$21daa9be784d3d01$var$EMITEND2]() {
    if (this[$21daa9be784d3d01$var$DECODER]) {
      const e = this[$21daa9be784d3d01$var$DECODER].end();
      if (e) {
        for (const t of this[$21daa9be784d3d01$var$PIPES]) t.dest.write(e);
        super.emit('data', e);
      }
    }
    for (const e of this[$21daa9be784d3d01$var$PIPES]) e.end();
    const e = super.emit('end');
    return this.removeAllListeners('end'), e;
  }
  collect() {
    const e = [];
    this[$21daa9be784d3d01$var$OBJECTMODE] || (e.dataLength = 0);
    const t = this.promise();
    return (
      this.on('data', (t) => {
        e.push(t),
          this[$21daa9be784d3d01$var$OBJECTMODE] || (e.dataLength += t.length);
      }),
      t.then(() => e)
    );
  }
  concat() {
    return this[$21daa9be784d3d01$var$OBJECTMODE]
      ? Promise.reject(new Error('cannot concat in objectMode'))
      : this.collect().then((e) =>
          this[$21daa9be784d3d01$var$OBJECTMODE]
            ? Promise.reject(new Error('cannot concat in objectMode'))
            : this[$21daa9be784d3d01$var$ENCODING]
            ? e.join('')
            : Buffer.concat(e, e.dataLength),
        );
  }
  promise() {
    return new Promise((e, t) => {
      this.on($21daa9be784d3d01$var$DESTROYED, () =>
        t(new Error('stream destroyed')),
      ),
        this.on('error', (e) => t(e)),
        this.on('end', () => e());
    });
  }
  [$21daa9be784d3d01$var$ASYNCITERATOR]() {
    let e = !1;
    const t = () => (this.pause(), (e = !0), Promise.resolve({ done: !0 }));
    return {
      next: () => {
        if (e) return t();
        const r = this.read();
        if (null !== r) return Promise.resolve({ done: !1, value: r });
        if (this[$21daa9be784d3d01$var$EOF]) return t();
        let a = null,
          s = null;
        const i = (e) => {
            this.removeListener('data', n),
              this.removeListener('end', d),
              this.removeListener($21daa9be784d3d01$var$DESTROYED, p),
              t(),
              s(e);
          },
          n = (e) => {
            this.removeListener('error', i),
              this.removeListener('end', d),
              this.removeListener($21daa9be784d3d01$var$DESTROYED, p),
              this.pause(),
              a({ value: e, done: !!this[$21daa9be784d3d01$var$EOF] });
          },
          d = () => {
            this.removeListener('error', i),
              this.removeListener('data', n),
              this.removeListener($21daa9be784d3d01$var$DESTROYED, p),
              t(),
              a({ done: !0 });
          },
          p = () => i(new Error('stream destroyed'));
        return new Promise((e, t) => {
          (s = t),
            (a = e),
            this.once($21daa9be784d3d01$var$DESTROYED, p),
            this.once('error', i),
            this.once('end', d),
            this.once('data', n);
        });
      },
      throw: t,
      return: t,
      [$21daa9be784d3d01$var$ASYNCITERATOR]() {
        return this;
      },
    };
  }
  [$21daa9be784d3d01$var$ITERATOR]() {
    let e = !1;
    const t = () => (
      this.pause(),
      this.removeListener($21daa9be784d3d01$var$ERROR, t),
      this.removeListener($21daa9be784d3d01$var$DESTROYED, t),
      this.removeListener('end', t),
      (e = !0),
      { done: !0 }
    );
    return (
      this.once('end', t),
      this.once($21daa9be784d3d01$var$ERROR, t),
      this.once($21daa9be784d3d01$var$DESTROYED, t),
      {
        next: () => {
          if (e) return t();
          const r = this.read();
          return null === r ? t() : { value: r };
        },
        throw: t,
        return: t,
        [$21daa9be784d3d01$var$ITERATOR]() {
          return this;
        },
      }
    );
  }
  destroy(e) {
    return this[$21daa9be784d3d01$var$DESTROYED]
      ? (e ? this.emit('error', e) : this.emit($21daa9be784d3d01$var$DESTROYED),
        this)
      : ((this[$21daa9be784d3d01$var$DESTROYED] = !0),
        (this[$21daa9be784d3d01$var$BUFFER].length = 0),
        (this[$21daa9be784d3d01$var$BUFFERLENGTH] = 0),
        'function' != typeof this.close ||
          this[$21daa9be784d3d01$var$CLOSED] ||
          this.close(),
        e ? this.emit('error', e) : this.emit($21daa9be784d3d01$var$DESTROYED),
        this);
  }
  static isStream(e) {
    return (
      !!e &&
      (e instanceof $21daa9be784d3d01$export$b58754842f4821b1 ||
        e instanceof $parcel$interopDefault($7bVUU$stream) ||
        (e instanceof $parcel$interopDefault($7bVUU$events) &&
          ('function' == typeof e.pipe ||
            ('function' == typeof e.write && 'function' == typeof e.end))))
    );
  }
}
const $78d92f95d7fda476$var$realpathSync = $7bVUU$fs.realpathSync.native,
  $78d92f95d7fda476$var$defaultFS = {
    lstatSync: $7bVUU$fs.lstatSync,
    readdir: $7bVUU$fs.readdir,
    readdirSync: $7bVUU$fs.readdirSync,
    readlinkSync: $7bVUU$fs.readlinkSync,
    realpathSync: $78d92f95d7fda476$var$realpathSync,
    promises: {
      lstat: $7bVUU$fspromises.lstat,
      readdir: $7bVUU$fspromises.readdir,
      readlink: $7bVUU$fspromises.readlink,
      realpath: $7bVUU$fspromises.realpath,
    },
  },
  $78d92f95d7fda476$var$fsFromOption = (e) =>
    e && e !== $78d92f95d7fda476$var$defaultFS && e !== $7bVUU$fs
      ? {
          ...$78d92f95d7fda476$var$defaultFS,
          ...e,
          promises: {
            ...$78d92f95d7fda476$var$defaultFS.promises,
            ...(e.promises || {}),
          },
        }
      : $78d92f95d7fda476$var$defaultFS,
  $78d92f95d7fda476$var$uncDriveRegexp = /^\\\\\?\\([a-z]:)\\?$/i,
  $78d92f95d7fda476$var$uncToDrive = (e) =>
    e
      .replace(/\//g, '\\')
      .replace($78d92f95d7fda476$var$uncDriveRegexp, '$1\\'),
  $78d92f95d7fda476$var$eitherSep = /[\\\/]/,
  $78d92f95d7fda476$var$UNKNOWN = 0,
  $78d92f95d7fda476$var$IFIFO = 1,
  $78d92f95d7fda476$var$IFCHR = 2,
  $78d92f95d7fda476$var$IFDIR = 4,
  $78d92f95d7fda476$var$IFBLK = 6,
  $78d92f95d7fda476$var$IFREG = 8,
  $78d92f95d7fda476$var$IFLNK = 10,
  $78d92f95d7fda476$var$IFSOCK = 12,
  $78d92f95d7fda476$var$IFMT = 15,
  $78d92f95d7fda476$var$IFMT_UNKNOWN = ~$78d92f95d7fda476$var$IFMT,
  $78d92f95d7fda476$var$READDIR_CALLED = 16,
  $78d92f95d7fda476$var$LSTAT_CALLED = 32,
  $78d92f95d7fda476$var$ENOTDIR = 64,
  $78d92f95d7fda476$var$ENOENT = 128,
  $78d92f95d7fda476$var$ENOREADLINK = 256,
  $78d92f95d7fda476$var$ENOREALPATH = 512,
  $78d92f95d7fda476$var$ENOCHILD =
    $78d92f95d7fda476$var$ENOTDIR |
    $78d92f95d7fda476$var$ENOENT |
    $78d92f95d7fda476$var$ENOREALPATH,
  $78d92f95d7fda476$var$TYPEMASK = 1023,
  $78d92f95d7fda476$var$entToType = (e) =>
    e.isFile()
      ? $78d92f95d7fda476$var$IFREG
      : e.isDirectory()
      ? $78d92f95d7fda476$var$IFDIR
      : e.isSymbolicLink()
      ? $78d92f95d7fda476$var$IFLNK
      : e.isCharacterDevice()
      ? $78d92f95d7fda476$var$IFCHR
      : e.isBlockDevice()
      ? $78d92f95d7fda476$var$IFBLK
      : e.isSocket()
      ? $78d92f95d7fda476$var$IFSOCK
      : e.isFIFO()
      ? $78d92f95d7fda476$var$IFIFO
      : $78d92f95d7fda476$var$UNKNOWN,
  $78d92f95d7fda476$var$normalizeCache = new Map(),
  $78d92f95d7fda476$var$normalize = (e) => {
    const t = $78d92f95d7fda476$var$normalizeCache.get(e);
    if (t) return t;
    const r = e.normalize('NFKD');
    return $78d92f95d7fda476$var$normalizeCache.set(e, r), r;
  },
  $78d92f95d7fda476$var$normalizeNocaseCache = new Map(),
  $78d92f95d7fda476$var$normalizeNocase = (e) => {
    const t = $78d92f95d7fda476$var$normalizeNocaseCache.get(e);
    if (t) return t;
    const r = $78d92f95d7fda476$var$normalize(e.toLowerCase());
    return $78d92f95d7fda476$var$normalizeNocaseCache.set(e, r), r;
  };
class $78d92f95d7fda476$export$f7b701b00235eba8 extends $49199a572bc720bc$export$182500e6725aad9a {
  constructor() {
    super({ max: 256 });
  }
}
class $78d92f95d7fda476$export$b3c20b4c0ffb92d extends $49199a572bc720bc$export$182500e6725aad9a {
  constructor(e = 16384) {
    super({ maxSize: e, sizeCalculation: (e) => e.length + 1 });
  }
}
class $78d92f95d7fda476$export$c621ee89e184566e {
  name;
  root;
  roots;
  parent;
  nocase;
  #ee;
  #te;
  get dev() {
    return this.#te;
  }
  #re;
  get mode() {
    return this.#re;
  }
  #ae;
  get nlink() {
    return this.#ae;
  }
  #se;
  get uid() {
    return this.#se;
  }
  #ie;
  get gid() {
    return this.#ie;
  }
  #ne;
  get rdev() {
    return this.#ne;
  }
  #de;
  get blksize() {
    return this.#de;
  }
  #pe;
  get ino() {
    return this.#pe;
  }
  #v;
  get size() {
    return this.#v;
  }
  #le;
  get blocks() {
    return this.#le;
  }
  #ue;
  get atimeMs() {
    return this.#ue;
  }
  #oe;
  get mtimeMs() {
    return this.#oe;
  }
  #me;
  get ctimeMs() {
    return this.#me;
  }
  #ye;
  get birthtimeMs() {
    return this.#ye;
  }
  #fe;
  get atime() {
    return this.#fe;
  }
  #ce;
  get mtime() {
    return this.#ce;
  }
  #he;
  get ctime() {
    return this.#he;
  }
  #$e;
  get birthtime() {
    return this.#$e;
  }
  #_e;
  #be;
  #ve;
  #ge;
  #xe;
  #Ee;
  #qe;
  #we;
  #Se;
  #Ne;
  constructor(e, t = $78d92f95d7fda476$var$UNKNOWN, r, a, s, i, n) {
    (this.name = e),
      (this.#_e = s
        ? $78d92f95d7fda476$var$normalizeNocase(e)
        : $78d92f95d7fda476$var$normalize(e)),
      (this.#qe = t & $78d92f95d7fda476$var$TYPEMASK),
      (this.nocase = s),
      (this.roots = a),
      (this.root = r || this),
      (this.#we = i),
      (this.#ve = n.fullpath),
      (this.#xe = n.relative),
      (this.#Ee = n.relativePosix),
      (this.parent = n.parent),
      this.parent
        ? (this.#ee = this.parent.#ee)
        : (this.#ee = $78d92f95d7fda476$var$fsFromOption(n.fs));
  }
  depth() {
    return void 0 !== this.#be
      ? this.#be
      : this.parent
      ? (this.#be = this.parent.depth() + 1)
      : (this.#be = 0);
  }
  childrenCache() {
    return this.#we;
  }
  resolve(e) {
    if (!e) return this;
    const t = this.getRootString(e),
      r = e.substring(t.length).split(this.splitSep);
    return t ? this.getRoot(t).#Te(r) : this.#Te(r);
  }
  #Te(e) {
    let t = this;
    for (const r of e) t = t.child(r);
    return t;
  }
  children() {
    const e = this.#we.get(this);
    if (e) return e;
    const t = Object.assign([], { provisional: 0 });
    return (
      this.#we.set(this, t),
      (this.#qe &= ~$78d92f95d7fda476$var$READDIR_CALLED),
      t
    );
  }
  child(e, t) {
    if ('' === e || '.' === e) return this;
    if ('..' === e) return this.parent || this;
    const r = this.children(),
      a = this.nocase
        ? $78d92f95d7fda476$var$normalizeNocase(e)
        : $78d92f95d7fda476$var$normalize(e);
    for (const e of r) if (e.#_e === a) return e;
    const s = this.parent ? this.sep : '',
      i = this.#ve ? this.#ve + s + e : void 0,
      n = this.newChild(e, $78d92f95d7fda476$var$UNKNOWN, {
        ...t,
        parent: this,
        fullpath: i,
      });
    return (
      this.canReaddir() || (n.#qe |= $78d92f95d7fda476$var$ENOENT), r.push(n), n
    );
  }
  relative() {
    if (void 0 !== this.#xe) return this.#xe;
    const e = this.name,
      t = this.parent;
    if (!t) return (this.#xe = this.name);
    const r = t.relative(),
      a = r + (r && t.parent ? this.sep : '') + e;
    return (this.#xe = a);
  }
  relativePosix() {
    if ('/' === this.sep) return this.relative();
    if (void 0 !== this.#Ee) return this.#Ee;
    const e = this.name,
      t = this.parent;
    if (!t) return (this.#Ee = this.fullpathPosix());
    const r = t.relativePosix(),
      a = r + (r && t.parent ? '/' : '') + e;
    return (this.#Ee = a);
  }
  fullpath() {
    if (void 0 !== this.#ve) return this.#ve;
    const e = this.name,
      t = this.parent;
    if (!t) return (this.#ve = this.name);
    const r = t.fullpath() + (t.parent ? this.sep : '') + e;
    return (this.#ve = r);
  }
  fullpathPosix() {
    if (void 0 !== this.#ge) return this.#ge;
    if ('/' === this.sep) return (this.#ge = this.fullpath());
    if (!this.parent) {
      const e = this.fullpath().replace(/\\/g, '/');
      return /^[a-z]:\//i.test(e) ? (this.#ge = `//?/${e}`) : (this.#ge = e);
    }
    const e = this.parent,
      t = e.fullpathPosix(),
      r = t + (t && e.parent ? '/' : '') + this.name;
    return (this.#ge = r);
  }
  isUnknown() {
    return (
      (this.#qe & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$UNKNOWN
    );
  }
  isFile() {
    return (
      (this.#qe & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFREG
    );
  }
  isDirectory() {
    return (
      (this.#qe & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFDIR
    );
  }
  isCharacterDevice() {
    return (
      (this.#qe & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFCHR
    );
  }
  isBlockDevice() {
    return (
      (this.#qe & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFBLK
    );
  }
  isFIFO() {
    return (
      (this.#qe & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFIFO
    );
  }
  isSocket() {
    return (
      (this.#qe & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFSOCK
    );
  }
  isSymbolicLink() {
    return (
      (this.#qe & $78d92f95d7fda476$var$IFLNK) === $78d92f95d7fda476$var$IFLNK
    );
  }
  lstatCached() {
    return this.#qe & $78d92f95d7fda476$var$LSTAT_CALLED ? this : void 0;
  }
  readlinkCached() {
    return this.#Se;
  }
  realpathCached() {
    return this.#Ne;
  }
  readdirCached() {
    const e = this.children();
    return e.slice(0, e.provisional);
  }
  canReadlink() {
    if (this.#Se) return !0;
    if (!this.parent) return !1;
    const e = this.#qe & $78d92f95d7fda476$var$IFMT;
    return !(
      (e !== $78d92f95d7fda476$var$UNKNOWN &&
        e !== $78d92f95d7fda476$var$IFLNK) ||
      this.#qe & $78d92f95d7fda476$var$ENOREADLINK ||
      this.#qe & $78d92f95d7fda476$var$ENOENT
    );
  }
  calledReaddir() {
    return !!(this.#qe & $78d92f95d7fda476$var$READDIR_CALLED);
  }
  isENOENT() {
    return !!(this.#qe & $78d92f95d7fda476$var$ENOENT);
  }
  isNamed(e) {
    return this.nocase
      ? this.#_e === $78d92f95d7fda476$var$normalizeNocase(e)
      : this.#_e === $78d92f95d7fda476$var$normalize(e);
  }
  async readlink() {
    const e = this.#Se;
    if (e) return e;
    if (this.canReadlink() && this.parent)
      try {
        const e = await this.#ee.promises.readlink(this.fullpath()),
          t = this.parent.resolve(e);
        if (t) return (this.#Se = t);
      } catch (e) {
        return void this.#De(e.code);
      }
  }
  readlinkSync() {
    const e = this.#Se;
    if (e) return e;
    if (this.canReadlink() && this.parent)
      try {
        const e = this.#ee.readlinkSync(this.fullpath()),
          t = this.parent.resolve(e);
        if (t) return (this.#Se = t);
      } catch (e) {
        return void this.#De(e.code);
      }
  }
  #Oe(e) {
    this.#qe |= $78d92f95d7fda476$var$READDIR_CALLED;
    for (let t = e.provisional; t < e.length; t++) e[t].#Re();
  }
  #Re() {
    this.#qe & $78d92f95d7fda476$var$ENOENT ||
      ((this.#qe =
        (this.#qe | $78d92f95d7fda476$var$ENOENT) &
        $78d92f95d7fda476$var$IFMT_UNKNOWN),
      this.#Fe());
  }
  #Fe() {
    const e = this.children();
    e.provisional = 0;
    for (const t of e) t.#Re();
  }
  #Ie() {
    (this.#qe |= $78d92f95d7fda476$var$ENOREALPATH), this.#Ce();
  }
  #Ce() {
    if (this.#qe & $78d92f95d7fda476$var$ENOTDIR) return;
    let e = this.#qe;
    (e & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFDIR &&
      (e &= $78d92f95d7fda476$var$IFMT_UNKNOWN),
      (this.#qe = e | $78d92f95d7fda476$var$ENOTDIR),
      this.#Fe();
  }
  #ke(e = '') {
    'ENOTDIR' === e || 'EPERM' === e
      ? this.#Ce()
      : 'ENOENT' === e
      ? this.#Re()
      : (this.children().provisional = 0);
  }
  #Ae(e = '') {
    if ('ENOTDIR' === e) {
      this.parent.#Ce();
    } else 'ENOENT' === e && this.#Re();
  }
  #De(e = '') {
    let t = this.#qe;
    (t |= $78d92f95d7fda476$var$ENOREADLINK),
      'ENOENT' === e && (t |= $78d92f95d7fda476$var$ENOENT),
      ('EINVAL' !== e && 'UNKNOWN' !== e) ||
        (t &= $78d92f95d7fda476$var$IFMT_UNKNOWN),
      (this.#qe = t),
      'ENOTDIR' === e && this.parent && this.parent.#Ce();
  }
  #Me(e, t) {
    return this.#Le(e, t) || this.#Ue(e, t);
  }
  #Ue(e, t) {
    const r = $78d92f95d7fda476$var$entToType(e),
      a = this.newChild(e.name, r, { parent: this }),
      s = a.#qe & $78d92f95d7fda476$var$IFMT;
    return (
      s !== $78d92f95d7fda476$var$IFDIR &&
        s !== $78d92f95d7fda476$var$IFLNK &&
        s !== $78d92f95d7fda476$var$UNKNOWN &&
        (a.#qe |= $78d92f95d7fda476$var$ENOTDIR),
      t.unshift(a),
      t.provisional++,
      a
    );
  }
  #Le(e, t) {
    for (let r = t.provisional; r < t.length; r++) {
      const a = t[r];
      if (
        (this.nocase
          ? $78d92f95d7fda476$var$normalizeNocase(e.name)
          : $78d92f95d7fda476$var$normalize(e.name)) === a.#_e
      )
        return this.#Pe(e, a, r, t);
    }
  }
  #Pe(e, t, r, a) {
    const s = t.name;
    return (
      (t.#qe =
        (t.#qe & $78d92f95d7fda476$var$IFMT_UNKNOWN) |
        $78d92f95d7fda476$var$entToType(e)),
      s !== e.name && (t.name = e.name),
      r !== a.provisional &&
        (r === a.length - 1 ? a.pop() : a.splice(r, 1), a.unshift(t)),
      a.provisional++,
      t
    );
  }
  async lstat() {
    if (0 == (this.#qe & $78d92f95d7fda476$var$ENOENT))
      try {
        return this.#Be(await this.#ee.promises.lstat(this.fullpath())), this;
      } catch (e) {
        this.#Ae(e.code);
      }
  }
  lstatSync() {
    if (0 == (this.#qe & $78d92f95d7fda476$var$ENOENT))
      try {
        return this.#Be(this.#ee.lstatSync(this.fullpath())), this;
      } catch (e) {
        this.#Ae(e.code);
      }
  }
  #Be(e) {
    const {
      atime: t,
      atimeMs: r,
      birthtime: a,
      birthtimeMs: s,
      blksize: i,
      blocks: n,
      ctime: d,
      ctimeMs: p,
      dev: l,
      gid: u,
      ino: o,
      mode: m,
      mtime: y,
      mtimeMs: f,
      nlink: c,
      rdev: h,
      size: $,
      uid: _,
    } = e;
    (this.#fe = t),
      (this.#ue = r),
      (this.#$e = a),
      (this.#ye = s),
      (this.#de = i),
      (this.#le = n),
      (this.#he = d),
      (this.#me = p),
      (this.#te = l),
      (this.#ie = u),
      (this.#pe = o),
      (this.#re = m),
      (this.#ce = y),
      (this.#oe = f),
      (this.#ae = c),
      (this.#ne = h),
      (this.#v = $),
      (this.#se = _);
    const b = $78d92f95d7fda476$var$entToType(e);
    (this.#qe =
      (this.#qe & $78d92f95d7fda476$var$IFMT_UNKNOWN) |
      b |
      $78d92f95d7fda476$var$LSTAT_CALLED),
      b !== $78d92f95d7fda476$var$UNKNOWN &&
        b !== $78d92f95d7fda476$var$IFDIR &&
        b !== $78d92f95d7fda476$var$IFLNK &&
        (this.#qe |= $78d92f95d7fda476$var$ENOTDIR);
  }
  #je = [];
  #ze = !1;
  #Ge(e) {
    this.#ze = !1;
    const t = this.#je.slice();
    (this.#je.length = 0), t.forEach((t) => t(null, e));
  }
  readdirCB(e, t = !1) {
    if (!this.canReaddir())
      return void (t ? e(null, []) : queueMicrotask(() => e(null, [])));
    const r = this.children();
    if (this.calledReaddir()) {
      const a = r.slice(0, r.provisional);
      return void (t ? e(null, a) : queueMicrotask(() => e(null, a)));
    }
    if ((this.#je.push(e), this.#ze)) return;
    this.#ze = !0;
    const a = this.fullpath();
    this.#ee.readdir(a, { withFileTypes: !0 }, (e, t) => {
      if (e) this.#ke(e.code), (r.provisional = 0);
      else {
        for (const e of t) this.#Me(e, r);
        this.#Oe(r);
      }
      this.#Ge(r.slice(0, r.provisional));
    });
  }
  #We;
  async readdir() {
    if (!this.canReaddir()) return [];
    const e = this.children();
    if (this.calledReaddir()) return e.slice(0, e.provisional);
    const t = this.fullpath();
    if (this.#We) await this.#We;
    else {
      let r = () => {};
      this.#We = new Promise((e) => (r = e));
      try {
        for (const r of await this.#ee.promises.readdir(t, {
          withFileTypes: !0,
        }))
          this.#Me(r, e);
        this.#Oe(e);
      } catch (t) {
        this.#ke(t.code), (e.provisional = 0);
      }
      (this.#We = void 0), r();
    }
    return e.slice(0, e.provisional);
  }
  readdirSync() {
    if (!this.canReaddir()) return [];
    const e = this.children();
    if (this.calledReaddir()) return e.slice(0, e.provisional);
    const t = this.fullpath();
    try {
      for (const r of this.#ee.readdirSync(t, { withFileTypes: !0 }))
        this.#Me(r, e);
      this.#Oe(e);
    } catch (t) {
      this.#ke(t.code), (e.provisional = 0);
    }
    return e.slice(0, e.provisional);
  }
  canReaddir() {
    if (this.#qe & $78d92f95d7fda476$var$ENOCHILD) return !1;
    const e = $78d92f95d7fda476$var$IFMT & this.#qe;
    return (
      e === $78d92f95d7fda476$var$UNKNOWN ||
      e === $78d92f95d7fda476$var$IFDIR ||
      e === $78d92f95d7fda476$var$IFLNK
    );
  }
  shouldWalk(e, t) {
    return (
      (this.#qe & $78d92f95d7fda476$var$IFDIR) ===
        $78d92f95d7fda476$var$IFDIR &&
      !(this.#qe & $78d92f95d7fda476$var$ENOCHILD) &&
      !e.has(this) &&
      (!t || t(this))
    );
  }
  async realpath() {
    if (this.#Ne) return this.#Ne;
    if (
      !(
        ($78d92f95d7fda476$var$ENOREALPATH |
          $78d92f95d7fda476$var$ENOREADLINK |
          $78d92f95d7fda476$var$ENOENT) &
        this.#qe
      )
    )
      try {
        const e = await this.#ee.promises.realpath(this.fullpath());
        return (this.#Ne = this.resolve(e));
      } catch (e) {
        this.#Ie();
      }
  }
  realpathSync() {
    if (this.#Ne) return this.#Ne;
    if (
      !(
        ($78d92f95d7fda476$var$ENOREALPATH |
          $78d92f95d7fda476$var$ENOREADLINK |
          $78d92f95d7fda476$var$ENOENT) &
        this.#qe
      )
    )
      try {
        const e = this.#ee.realpathSync(this.fullpath());
        return (this.#Ne = this.resolve(e));
      } catch (e) {
        this.#Ie();
      }
  }
}
class $78d92f95d7fda476$export$2c925c1f0fc8307d extends $78d92f95d7fda476$export$c621ee89e184566e {
  sep = '\\';
  splitSep = $78d92f95d7fda476$var$eitherSep;
  constructor(e, t = $78d92f95d7fda476$var$UNKNOWN, r, a, s, i, n) {
    super(e, t, r, a, s, i, n);
  }
  newChild(e, t = $78d92f95d7fda476$var$UNKNOWN, r = {}) {
    return new $78d92f95d7fda476$export$2c925c1f0fc8307d(
      e,
      t,
      this.root,
      this.roots,
      this.nocase,
      this.childrenCache(),
      r,
    );
  }
  getRootString(e) {
    return $7bVUU$path.win32.parse(e).root;
  }
  getRoot(e) {
    if (
      (e = $78d92f95d7fda476$var$uncToDrive(e.toUpperCase())) === this.root.name
    )
      return this.root;
    for (const [t, r] of Object.entries(this.roots))
      if (this.sameRoot(e, t)) return (this.roots[e] = r);
    return (this.roots[e] = new $78d92f95d7fda476$export$a0220c82ee548576(
      e,
      this,
    ).root);
  }
  sameRoot(e, t = this.root.name) {
    return (
      (e = e
        .toUpperCase()
        .replace(/\//g, '\\')
        .replace($78d92f95d7fda476$var$uncDriveRegexp, '$1\\')) === t
    );
  }
}
class $78d92f95d7fda476$export$bc4289a1f512bf0 extends $78d92f95d7fda476$export$c621ee89e184566e {
  splitSep = '/';
  sep = '/';
  constructor(e, t = $78d92f95d7fda476$var$UNKNOWN, r, a, s, i, n) {
    super(e, t, r, a, s, i, n);
  }
  getRootString(e) {
    return e.startsWith('/') ? '/' : '';
  }
  getRoot(e) {
    return this.root;
  }
  newChild(e, t = $78d92f95d7fda476$var$UNKNOWN, r = {}) {
    return new $78d92f95d7fda476$export$bc4289a1f512bf0(
      e,
      t,
      this.root,
      this.roots,
      this.nocase,
      this.childrenCache(),
      r,
    );
  }
}
class $78d92f95d7fda476$export$8fbe38ce532e888d {
  root;
  rootPath;
  roots;
  cwd;
  #Ye;
  #He;
  #we;
  nocase;
  #ee;
  constructor(
    e = process.cwd(),
    t,
    r,
    {
      nocase: a,
      childrenCacheSize: s = 16384,
      fs: i = $78d92f95d7fda476$var$defaultFS,
    } = {},
  ) {
    (this.#ee = $78d92f95d7fda476$var$fsFromOption(i)),
      (e instanceof URL || e.startsWith('file://')) &&
        (e = (0, $7bVUU$url.fileURLToPath)(e));
    const n = t.resolve(e);
    (this.roots = Object.create(null)),
      (this.rootPath = this.parseRootPath(n)),
      (this.#Ye = new $78d92f95d7fda476$export$f7b701b00235eba8()),
      (this.#He = new $78d92f95d7fda476$export$f7b701b00235eba8()),
      (this.#we = new $78d92f95d7fda476$export$b3c20b4c0ffb92d(s));
    const d = n.substring(this.rootPath.length).split(r);
    if ((1 !== d.length || d[0] || d.pop(), void 0 === a))
      throw new TypeError('must provide nocase setting to PathScurryBase ctor');
    (this.nocase = a),
      (this.root = this.newRoot(this.#ee)),
      (this.roots[this.rootPath] = this.root);
    let p = this.root,
      l = d.length - 1;
    const u = t.sep;
    let o = this.rootPath,
      m = !1;
    for (const e of d) {
      const t = l--;
      (p = p.child(e, {
        relative: new Array(t).fill('..').join(u),
        relativePosix: new Array(t).fill('..').join('/'),
        fullpath: (o += (m ? '' : u) + e),
      })),
        (m = !0);
    }
    this.cwd = p;
  }
  depth(e = this.cwd) {
    return 'string' == typeof e && (e = this.cwd.resolve(e)), e.depth();
  }
  childrenCache() {
    return this.#we;
  }
  resolve(...e) {
    let t = '';
    for (let r = e.length - 1; r >= 0; r--) {
      const a = e[r];
      if (a && '.' !== a && ((t = t ? `${a}/${t}` : a), this.isAbsolute(a)))
        break;
    }
    const r = this.#Ye.get(t);
    if (void 0 !== r) return r;
    const a = this.cwd.resolve(t).fullpath();
    return this.#Ye.set(t, a), a;
  }
  resolvePosix(...e) {
    let t = '';
    for (let r = e.length - 1; r >= 0; r--) {
      const a = e[r];
      if (a && '.' !== a && ((t = t ? `${a}/${t}` : a), this.isAbsolute(a)))
        break;
    }
    const r = this.#He.get(t);
    if (void 0 !== r) return r;
    const a = this.cwd.resolve(t).fullpathPosix();
    return this.#He.set(t, a), a;
  }
  relative(e = this.cwd) {
    return 'string' == typeof e && (e = this.cwd.resolve(e)), e.relative();
  }
  relativePosix(e = this.cwd) {
    return 'string' == typeof e && (e = this.cwd.resolve(e)), e.relativePosix();
  }
  basename(e = this.cwd) {
    return 'string' == typeof e && (e = this.cwd.resolve(e)), e.name;
  }
  dirname(e = this.cwd) {
    return (
      'string' == typeof e && (e = this.cwd.resolve(e)),
      (e.parent || e).fullpath()
    );
  }
  async readdir(e = this.cwd, t = { withFileTypes: !0 }) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const { withFileTypes: r } = t;
    if (e.canReaddir()) {
      const t = await e.readdir();
      return r ? t : t.map((e) => e.name);
    }
    return [];
  }
  readdirSync(e = this.cwd, t = { withFileTypes: !0 }) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const { withFileTypes: r = !0 } = t;
    return e.canReaddir()
      ? r
        ? e.readdirSync()
        : e.readdirSync().map((e) => e.name)
      : [];
  }
  async lstat(e = this.cwd) {
    return 'string' == typeof e && (e = this.cwd.resolve(e)), e.lstat();
  }
  lstatSync(e = this.cwd) {
    return 'string' == typeof e && (e = this.cwd.resolve(e)), e.lstatSync();
  }
  async readlink(e = this.cwd, { withFileTypes: t } = { withFileTypes: !1 }) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e.withFileTypes), (e = this.cwd));
    const r = await e.readlink();
    return t ? r : r?.fullpath();
  }
  readlinkSync(e = this.cwd, { withFileTypes: t } = { withFileTypes: !1 }) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e.withFileTypes), (e = this.cwd));
    const r = e.readlinkSync();
    return t ? r : r?.fullpath();
  }
  async realpath(e = this.cwd, { withFileTypes: t } = { withFileTypes: !1 }) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e.withFileTypes), (e = this.cwd));
    const r = await e.realpath();
    return t ? r : r?.fullpath();
  }
  realpathSync(e = this.cwd, { withFileTypes: t } = { withFileTypes: !1 }) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e.withFileTypes), (e = this.cwd));
    const r = e.realpathSync();
    return t ? r : r?.fullpath();
  }
  async walk(e = this.cwd, t = {}) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const {
        withFileTypes: r = !0,
        follow: a = !1,
        filter: s,
        walkFilter: i,
      } = t,
      n = [];
    (s && !s(e)) || n.push(r ? e : e.fullpath());
    const d = new Set(),
      p = (e, t) => {
        d.add(e),
          e.readdirCB((e, l) => {
            if (e) return t(e);
            let u = l.length;
            if (!u) return t();
            const o = () => {
              0 == --u && t();
            };
            for (const e of l)
              (s && !s(e)) || n.push(r ? e : e.fullpath()),
                a && e.isSymbolicLink()
                  ? e
                      .realpath()
                      .then((e) => (e?.isUnknown() ? e.lstat() : e))
                      .then((e) => (e?.shouldWalk(d, i) ? p(e, o) : o()))
                  : e.shouldWalk(d, i)
                  ? p(e, o)
                  : o();
          }, !0);
      },
      l = e;
    return new Promise((e, t) => {
      p(l, (r) => {
        if (r) return t(r);
        e(n);
      });
    });
  }
  walkSync(e = this.cwd, t = {}) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const {
        withFileTypes: r = !0,
        follow: a = !1,
        filter: s,
        walkFilter: i,
      } = t,
      n = [];
    (s && !s(e)) || n.push(r ? e : e.fullpath());
    const d = new Set([e]);
    for (const e of d) {
      const t = e.readdirSync();
      for (const e of t) {
        (s && !s(e)) || n.push(r ? e : e.fullpath());
        let t = e;
        if (e.isSymbolicLink()) {
          if (!a || !(t = e.realpathSync())) continue;
          t.isUnknown() && t.lstatSync();
        }
        t.shouldWalk(d, i) && d.add(t);
      }
    }
    return n;
  }
  [Symbol.asyncIterator]() {
    return this.iterate();
  }
  iterate(e = this.cwd, t = {}) {
    return (
      'string' == typeof e
        ? (e = this.cwd.resolve(e))
        : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
          ((t = e), (e = this.cwd)),
      this.stream(e, t)[Symbol.asyncIterator]()
    );
  }
  [Symbol.iterator]() {
    return this.iterateSync();
  }
  *iterateSync(e = this.cwd, t = {}) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const {
      withFileTypes: r = !0,
      follow: a = !1,
      filter: s,
      walkFilter: i,
    } = t;
    (s && !s(e)) || (yield r ? e : e.fullpath());
    const n = new Set([e]);
    for (const e of n) {
      const t = e.readdirSync();
      for (const e of t) {
        (s && !s(e)) || (yield r ? e : e.fullpath());
        let t = e;
        if (e.isSymbolicLink()) {
          if (!a || !(t = e.realpathSync())) continue;
          t.isUnknown() && t.lstatSync();
        }
        t.shouldWalk(n, i) && n.add(t);
      }
    }
  }
  stream(e = this.cwd, t = {}) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const {
        withFileTypes: r = !0,
        follow: a = !1,
        filter: s,
        walkFilter: i,
      } = t,
      n = new $21daa9be784d3d01$export$b58754842f4821b1({ objectMode: !0 });
    (s && !s(e)) || n.write(r ? e : e.fullpath());
    const d = new Set(),
      p = [e];
    let l = 0;
    const u = () => {
      let e = !1;
      for (; !e; ) {
        const t = p.shift();
        if (!t) return void (0 === l && n.end());
        l++, d.add(t);
        const o = (t, y, f = !1) => {
          if (t) return n.emit('error', t);
          if (a && !f) {
            const e = [];
            for (const t of y)
              t.isSymbolicLink() &&
                e.push(
                  t.realpath().then((e) => (e?.isUnknown() ? e.lstat() : e)),
                );
            if (e.length) return void Promise.all(e).then(() => o(null, y, !0));
          }
          for (const t of y)
            !t || (s && !s(t)) || n.write(r ? t : t.fullpath()) || (e = !0);
          l--;
          for (const e of y) {
            const t = e.realpathCached() || e;
            t.shouldWalk(d, i) && p.push(t);
          }
          e && !n.flowing ? n.once('drain', u) : m || u();
        };
        let m = !0;
        t.readdirCB(o, !0), (m = !1);
      }
    };
    return u(), n;
  }
  streamSync(e = this.cwd, t = {}) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const {
        withFileTypes: r = !0,
        follow: a = !1,
        filter: s,
        walkFilter: i,
      } = t,
      n = new $21daa9be784d3d01$export$b58754842f4821b1({ objectMode: !0 }),
      d = new Set();
    (s && !s(e)) || n.write(r ? e : e.fullpath());
    const p = [e];
    let l = 0;
    const u = () => {
      let e = !1;
      for (; !e; ) {
        const t = p.shift();
        if (!t) return void (0 === l && n.end());
        l++, d.add(t);
        const u = t.readdirSync();
        for (const t of u)
          (s && !s(t)) || n.write(r ? t : t.fullpath()) || (e = !0);
        l--;
        for (const e of u) {
          let t = e;
          if (e.isSymbolicLink()) {
            if (!a || !(t = e.realpathSync())) continue;
            t.isUnknown() && t.lstatSync();
          }
          t.shouldWalk(d, i) && p.push(t);
        }
      }
      e && !n.flowing && n.once('drain', u);
    };
    return u(), n;
  }
}
class $78d92f95d7fda476$export$a0220c82ee548576 extends $78d92f95d7fda476$export$8fbe38ce532e888d {
  sep = '\\';
  constructor(e = process.cwd(), t = {}) {
    const { nocase: r = !0 } = t;
    super(e, $7bVUU$path.win32, '\\', { ...t, nocase: r }), (this.nocase = r);
    for (let e = this.cwd; e; e = e.parent) e.nocase = this.nocase;
  }
  parseRootPath(e) {
    return $7bVUU$path.win32.parse(e).root.toUpperCase();
  }
  newRoot(e) {
    return new $78d92f95d7fda476$export$2c925c1f0fc8307d(
      this.rootPath,
      $78d92f95d7fda476$var$IFDIR,
      void 0,
      this.roots,
      this.nocase,
      this.childrenCache(),
      { fs: e },
    );
  }
  isAbsolute(e) {
    return e.startsWith('/') || e.startsWith('\\') || /^[a-z]:(\/|\\)/i.test(e);
  }
}
class $78d92f95d7fda476$export$89019861ba1f0ca0 extends $78d92f95d7fda476$export$8fbe38ce532e888d {
  sep = '/';
  constructor(e = process.cwd(), t = {}) {
    const { nocase: r = !1 } = t;
    super(e, $7bVUU$path.posix, '/', { ...t, nocase: r }), (this.nocase = r);
  }
  parseRootPath(e) {
    return '/';
  }
  newRoot(e) {
    return new $78d92f95d7fda476$export$bc4289a1f512bf0(
      this.rootPath,
      $78d92f95d7fda476$var$IFDIR,
      void 0,
      this.roots,
      this.nocase,
      this.childrenCache(),
      { fs: e },
    );
  }
  isAbsolute(e) {
    return e.startsWith('/');
  }
}
class $78d92f95d7fda476$export$533a18f6e39f5257 extends $78d92f95d7fda476$export$89019861ba1f0ca0 {
  constructor(e = process.cwd(), t = {}) {
    const { nocase: r = !0 } = t;
    super(e, { ...t, nocase: r });
  }
}
const $78d92f95d7fda476$export$4b2950bdac9b6ee9 =
    'win32' === process.platform
      ? $78d92f95d7fda476$export$2c925c1f0fc8307d
      : $78d92f95d7fda476$export$bc4289a1f512bf0,
  $78d92f95d7fda476$export$da03c98b1969becc =
    'win32' === process.platform
      ? $78d92f95d7fda476$export$a0220c82ee548576
      : 'darwin' === process.platform
      ? $78d92f95d7fda476$export$533a18f6e39f5257
      : $78d92f95d7fda476$export$89019861ba1f0ca0,
  $9ae2cd984590e75c$var$isPatternList = (e) => e.length >= 1,
  $9ae2cd984590e75c$var$isGlobList = (e) => e.length >= 1;
class $9ae2cd984590e75c$export$47606a6ae3eaed8e {
  #Ve;
  #Ke;
  #Je;
  length;
  #Ze;
  #Qe;
  #Xe;
  #et;
  #tt;
  #rt;
  #at = !0;
  constructor(e, t, r, a) {
    if (!$9ae2cd984590e75c$var$isPatternList(e))
      throw new TypeError('empty pattern list');
    if (!$9ae2cd984590e75c$var$isGlobList(t))
      throw new TypeError('empty glob list');
    if (t.length !== e.length)
      throw new TypeError('mismatched pattern list and glob list lengths');
    if (((this.length = e.length), r < 0 || r >= this.length))
      throw new TypeError('index out of range');
    if (
      ((this.#Ve = e),
      (this.#Ke = t),
      (this.#Je = r),
      (this.#Ze = a),
      0 === this.#Je)
    )
      if (this.isUNC()) {
        const [e, t, r, a, ...s] = this.#Ve,
          [i, n, d, p, ...l] = this.#Ke;
        '' === s[0] && (s.shift(), l.shift());
        const u = [e, t, r, a, ''].join('/'),
          o = [i, n, d, p, ''].join('/');
        (this.#Ve = [u, ...s]),
          (this.#Ke = [o, ...l]),
          (this.length = this.#Ve.length);
      } else if (this.isDrive() || this.isAbsolute()) {
        const [e, ...t] = this.#Ve,
          [r, ...a] = this.#Ke;
        '' === t[0] && (t.shift(), a.shift());
        const s = e + '/',
          i = r + '/';
        (this.#Ve = [s, ...t]),
          (this.#Ke = [i, ...a]),
          (this.length = this.#Ve.length);
      }
  }
  pattern() {
    return this.#Ve[this.#Je];
  }
  isString() {
    return 'string' == typeof this.#Ve[this.#Je];
  }
  isGlobstar() {
    return this.#Ve[this.#Je] === $d7caf7a69d0c032c$export$6c01ffe652e570ac;
  }
  isRegExp() {
    return this.#Ve[this.#Je] instanceof RegExp;
  }
  globString() {
    return (this.#Xe =
      this.#Xe ||
      (0 === this.#Je
        ? this.isAbsolute()
          ? this.#Ke[0] + this.#Ke.slice(1).join('/')
          : this.#Ke.join('/')
        : this.#Ke.slice(this.#Je).join('/')));
  }
  hasMore() {
    return this.length > this.#Je + 1;
  }
  rest() {
    return void 0 !== this.#Qe
      ? this.#Qe
      : this.hasMore()
      ? ((this.#Qe = new $9ae2cd984590e75c$export$47606a6ae3eaed8e(
          this.#Ve,
          this.#Ke,
          this.#Je + 1,
          this.#Ze,
        )),
        (this.#Qe.#rt = this.#rt),
        (this.#Qe.#tt = this.#tt),
        (this.#Qe.#et = this.#et),
        this.#Qe)
      : (this.#Qe = null);
  }
  isUNC() {
    const e = this.#Ve;
    return void 0 !== this.#tt
      ? this.#tt
      : (this.#tt =
          'win32' === this.#Ze &&
          0 === this.#Je &&
          '' === e[0] &&
          '' === e[1] &&
          'string' == typeof e[2] &&
          !!e[2] &&
          'string' == typeof e[3] &&
          !!e[3]);
  }
  isDrive() {
    const e = this.#Ve;
    return void 0 !== this.#et
      ? this.#et
      : (this.#et =
          'win32' === this.#Ze &&
          0 === this.#Je &&
          this.length > 1 &&
          'string' == typeof e[0] &&
          /^[a-z]:$/i.test(e[0]));
  }
  isAbsolute() {
    const e = this.#Ve;
    return void 0 !== this.#rt
      ? this.#rt
      : (this.#rt =
          ('' === e[0] && e.length > 1) || this.isDrive() || this.isUNC());
  }
  root() {
    const e = this.#Ve[0];
    return 'string' == typeof e && this.isAbsolute() && 0 === this.#Je ? e : '';
  }
  checkFollowGlobstar() {
    return !(0 === this.#Je || !this.isGlobstar() || !this.#at);
  }
  markFollowGlobstar() {
    return (
      !(0 === this.#Je || !this.isGlobstar() || !this.#at) &&
      ((this.#at = !1), !0)
    );
  }
}
const $a70644e3005e962d$var$proc =
    'object' == typeof process && process
      ? process
      : { stdout: null, stderr: null },
  $a70644e3005e962d$var$SD = $parcel$interopDefault(
    $7bVUU$string_decoder,
  ).StringDecoder,
  $a70644e3005e962d$var$EOF = Symbol('EOF'),
  $a70644e3005e962d$var$MAYBE_EMIT_END = Symbol('maybeEmitEnd'),
  $a70644e3005e962d$var$EMITTED_END = Symbol('emittedEnd'),
  $a70644e3005e962d$var$EMITTING_END = Symbol('emittingEnd'),
  $a70644e3005e962d$var$EMITTED_ERROR = Symbol('emittedError'),
  $a70644e3005e962d$var$CLOSED = Symbol('closed'),
  $a70644e3005e962d$var$READ = Symbol('read'),
  $a70644e3005e962d$var$FLUSH = Symbol('flush'),
  $a70644e3005e962d$var$FLUSHCHUNK = Symbol('flushChunk'),
  $a70644e3005e962d$var$ENCODING = Symbol('encoding'),
  $a70644e3005e962d$var$DECODER = Symbol('decoder'),
  $a70644e3005e962d$var$FLOWING = Symbol('flowing'),
  $a70644e3005e962d$var$PAUSED = Symbol('paused'),
  $a70644e3005e962d$var$RESUME = Symbol('resume'),
  $a70644e3005e962d$var$BUFFER = Symbol('buffer'),
  $a70644e3005e962d$var$PIPES = Symbol('pipes'),
  $a70644e3005e962d$var$BUFFERLENGTH = Symbol('bufferLength'),
  $a70644e3005e962d$var$BUFFERPUSH = Symbol('bufferPush'),
  $a70644e3005e962d$var$BUFFERSHIFT = Symbol('bufferShift'),
  $a70644e3005e962d$var$OBJECTMODE = Symbol('objectMode'),
  $a70644e3005e962d$var$DESTROYED = Symbol('destroyed'),
  $a70644e3005e962d$var$ERROR = Symbol('error'),
  $a70644e3005e962d$var$EMITDATA = Symbol('emitData'),
  $a70644e3005e962d$var$EMITEND = Symbol('emitEnd'),
  $a70644e3005e962d$var$EMITEND2 = Symbol('emitEnd2'),
  $a70644e3005e962d$var$ASYNC = Symbol('async'),
  $a70644e3005e962d$var$ABORT = Symbol('abort'),
  $a70644e3005e962d$var$ABORTED = Symbol('aborted'),
  $a70644e3005e962d$var$SIGNAL = Symbol('signal'),
  $a70644e3005e962d$var$defer = (e) => Promise.resolve().then(e),
  $a70644e3005e962d$var$doIter =
    '1' !== $parcel$global._MP_NO_ITERATOR_SYMBOLS_,
  $a70644e3005e962d$var$ASYNCITERATOR =
    ($a70644e3005e962d$var$doIter && Symbol.asyncIterator) ||
    Symbol('asyncIterator not implemented'),
  $a70644e3005e962d$var$ITERATOR =
    ($a70644e3005e962d$var$doIter && Symbol.iterator) ||
    Symbol('iterator not implemented'),
  $a70644e3005e962d$var$isEndish = (e) =>
    'end' === e || 'finish' === e || 'prefinish' === e,
  $a70644e3005e962d$var$isArrayBuffer = (e) =>
    e instanceof ArrayBuffer ||
    ('object' == typeof e &&
      e.constructor &&
      'ArrayBuffer' === e.constructor.name &&
      e.byteLength >= 0),
  $a70644e3005e962d$var$isArrayBufferView = (e) =>
    !Buffer.isBuffer(e) && ArrayBuffer.isView(e);
class $a70644e3005e962d$var$Pipe {
  constructor(e, t, r) {
    (this.src = e),
      (this.dest = t),
      (this.opts = r),
      (this.ondrain = () => e[$a70644e3005e962d$var$RESUME]()),
      t.on('drain', this.ondrain);
  }
  unpipe() {
    this.dest.removeListener('drain', this.ondrain);
  }
  proxyErrors() {}
  end() {
    this.unpipe(), this.opts.end && this.dest.end();
  }
}
class $a70644e3005e962d$var$PipeProxyErrors extends $a70644e3005e962d$var$Pipe {
  unpipe() {
    this.src.removeListener('error', this.proxyErrors), super.unpipe();
  }
  constructor(e, t, r) {
    super(e, t, r),
      (this.proxyErrors = (e) => t.emit('error', e)),
      e.on('error', this.proxyErrors);
  }
}
class $a70644e3005e962d$var$Minipass extends $parcel$interopDefault(
  $7bVUU$stream,
) {
  constructor(e) {
    super(),
      (this[$a70644e3005e962d$var$FLOWING] = !1),
      (this[$a70644e3005e962d$var$PAUSED] = !1),
      (this[$a70644e3005e962d$var$PIPES] = []),
      (this[$a70644e3005e962d$var$BUFFER] = []),
      (this[$a70644e3005e962d$var$OBJECTMODE] = (e && e.objectMode) || !1),
      this[$a70644e3005e962d$var$OBJECTMODE]
        ? (this[$a70644e3005e962d$var$ENCODING] = null)
        : (this[$a70644e3005e962d$var$ENCODING] = (e && e.encoding) || null),
      'buffer' === this[$a70644e3005e962d$var$ENCODING] &&
        (this[$a70644e3005e962d$var$ENCODING] = null),
      (this[$a70644e3005e962d$var$ASYNC] = (e && !!e.async) || !1),
      (this[$a70644e3005e962d$var$DECODER] = this[
        $a70644e3005e962d$var$ENCODING
      ]
        ? new $a70644e3005e962d$var$SD(this[$a70644e3005e962d$var$ENCODING])
        : null),
      (this[$a70644e3005e962d$var$EOF] = !1),
      (this[$a70644e3005e962d$var$EMITTED_END] = !1),
      (this[$a70644e3005e962d$var$EMITTING_END] = !1),
      (this[$a70644e3005e962d$var$CLOSED] = !1),
      (this[$a70644e3005e962d$var$EMITTED_ERROR] = null),
      (this.writable = !0),
      (this.readable = !0),
      (this[$a70644e3005e962d$var$BUFFERLENGTH] = 0),
      (this[$a70644e3005e962d$var$DESTROYED] = !1),
      e &&
        !0 === e.debugExposeBuffer &&
        Object.defineProperty(this, 'buffer', {
          get: () => this[$a70644e3005e962d$var$BUFFER],
        }),
      e &&
        !0 === e.debugExposePipes &&
        Object.defineProperty(this, 'pipes', {
          get: () => this[$a70644e3005e962d$var$PIPES],
        }),
      (this[$a70644e3005e962d$var$SIGNAL] = e && e.signal),
      (this[$a70644e3005e962d$var$ABORTED] = !1),
      this[$a70644e3005e962d$var$SIGNAL] &&
        (this[$a70644e3005e962d$var$SIGNAL].addEventListener('abort', () =>
          this[$a70644e3005e962d$var$ABORT](),
        ),
        this[$a70644e3005e962d$var$SIGNAL].aborted &&
          this[$a70644e3005e962d$var$ABORT]());
  }
  get bufferLength() {
    return this[$a70644e3005e962d$var$BUFFERLENGTH];
  }
  get encoding() {
    return this[$a70644e3005e962d$var$ENCODING];
  }
  set encoding(e) {
    if (this[$a70644e3005e962d$var$OBJECTMODE])
      throw new Error('cannot set encoding in objectMode');
    if (
      this[$a70644e3005e962d$var$ENCODING] &&
      e !== this[$a70644e3005e962d$var$ENCODING] &&
      ((this[$a70644e3005e962d$var$DECODER] &&
        this[$a70644e3005e962d$var$DECODER].lastNeed) ||
        this[$a70644e3005e962d$var$BUFFERLENGTH])
    )
      throw new Error('cannot change encoding');
    this[$a70644e3005e962d$var$ENCODING] !== e &&
      ((this[$a70644e3005e962d$var$DECODER] = e
        ? new $a70644e3005e962d$var$SD(e)
        : null),
      this[$a70644e3005e962d$var$BUFFER].length &&
        (this[$a70644e3005e962d$var$BUFFER] = this[
          $a70644e3005e962d$var$BUFFER
        ].map((e) => this[$a70644e3005e962d$var$DECODER].write(e)))),
      (this[$a70644e3005e962d$var$ENCODING] = e);
  }
  setEncoding(e) {
    this.encoding = e;
  }
  get objectMode() {
    return this[$a70644e3005e962d$var$OBJECTMODE];
  }
  set objectMode(e) {
    this[$a70644e3005e962d$var$OBJECTMODE] =
      this[$a70644e3005e962d$var$OBJECTMODE] || !!e;
  }
  get async() {
    return this[$a70644e3005e962d$var$ASYNC];
  }
  set async(e) {
    this[$a70644e3005e962d$var$ASYNC] =
      this[$a70644e3005e962d$var$ASYNC] || !!e;
  }
  [$a70644e3005e962d$var$ABORT]() {
    (this[$a70644e3005e962d$var$ABORTED] = !0),
      this.emit('abort', this[$a70644e3005e962d$var$SIGNAL].reason),
      this.destroy(this[$a70644e3005e962d$var$SIGNAL].reason);
  }
  get aborted() {
    return this[$a70644e3005e962d$var$ABORTED];
  }
  set aborted(e) {}
  write(e, t, r) {
    if (this[$a70644e3005e962d$var$ABORTED]) return !1;
    if (this[$a70644e3005e962d$var$EOF]) throw new Error('write after end');
    if (this[$a70644e3005e962d$var$DESTROYED])
      return (
        this.emit(
          'error',
          Object.assign(
            new Error('Cannot call write after a stream was destroyed'),
            { code: 'ERR_STREAM_DESTROYED' },
          ),
        ),
        !0
      );
    'function' == typeof t && ((r = t), (t = 'utf8')), t || (t = 'utf8');
    const a = this[$a70644e3005e962d$var$ASYNC]
      ? $a70644e3005e962d$var$defer
      : (e) => e();
    return (
      this[$a70644e3005e962d$var$OBJECTMODE] ||
        Buffer.isBuffer(e) ||
        ($a70644e3005e962d$var$isArrayBufferView(e)
          ? (e = Buffer.from(e.buffer, e.byteOffset, e.byteLength))
          : $a70644e3005e962d$var$isArrayBuffer(e)
          ? (e = Buffer.from(e))
          : 'string' != typeof e && (this.objectMode = !0)),
      this[$a70644e3005e962d$var$OBJECTMODE]
        ? (this.flowing &&
            0 !== this[$a70644e3005e962d$var$BUFFERLENGTH] &&
            this[$a70644e3005e962d$var$FLUSH](!0),
          this.flowing
            ? this.emit('data', e)
            : this[$a70644e3005e962d$var$BUFFERPUSH](e),
          0 !== this[$a70644e3005e962d$var$BUFFERLENGTH] &&
            this.emit('readable'),
          r && a(r),
          this.flowing)
        : e.length
        ? ('string' != typeof e ||
            (t === this[$a70644e3005e962d$var$ENCODING] &&
              !this[$a70644e3005e962d$var$DECODER].lastNeed) ||
            (e = Buffer.from(e, t)),
          Buffer.isBuffer(e) &&
            this[$a70644e3005e962d$var$ENCODING] &&
            (e = this[$a70644e3005e962d$var$DECODER].write(e)),
          this.flowing &&
            0 !== this[$a70644e3005e962d$var$BUFFERLENGTH] &&
            this[$a70644e3005e962d$var$FLUSH](!0),
          this.flowing
            ? this.emit('data', e)
            : this[$a70644e3005e962d$var$BUFFERPUSH](e),
          0 !== this[$a70644e3005e962d$var$BUFFERLENGTH] &&
            this.emit('readable'),
          r && a(r),
          this.flowing)
        : (0 !== this[$a70644e3005e962d$var$BUFFERLENGTH] &&
            this.emit('readable'),
          r && a(r),
          this.flowing)
    );
  }
  read(e) {
    if (this[$a70644e3005e962d$var$DESTROYED]) return null;
    if (
      0 === this[$a70644e3005e962d$var$BUFFERLENGTH] ||
      0 === e ||
      e > this[$a70644e3005e962d$var$BUFFERLENGTH]
    )
      return this[$a70644e3005e962d$var$MAYBE_EMIT_END](), null;
    this[$a70644e3005e962d$var$OBJECTMODE] && (e = null),
      this[$a70644e3005e962d$var$BUFFER].length > 1 &&
        !this[$a70644e3005e962d$var$OBJECTMODE] &&
        (this.encoding
          ? (this[$a70644e3005e962d$var$BUFFER] = [
              this[$a70644e3005e962d$var$BUFFER].join(''),
            ])
          : (this[$a70644e3005e962d$var$BUFFER] = [
              Buffer.concat(
                this[$a70644e3005e962d$var$BUFFER],
                this[$a70644e3005e962d$var$BUFFERLENGTH],
              ),
            ]));
    const t = this[$a70644e3005e962d$var$READ](
      e || null,
      this[$a70644e3005e962d$var$BUFFER][0],
    );
    return this[$a70644e3005e962d$var$MAYBE_EMIT_END](), t;
  }
  [$a70644e3005e962d$var$READ](e, t) {
    return (
      e === t.length || null === e
        ? this[$a70644e3005e962d$var$BUFFERSHIFT]()
        : ((this[$a70644e3005e962d$var$BUFFER][0] = t.slice(e)),
          (t = t.slice(0, e)),
          (this[$a70644e3005e962d$var$BUFFERLENGTH] -= e)),
      this.emit('data', t),
      this[$a70644e3005e962d$var$BUFFER].length ||
        this[$a70644e3005e962d$var$EOF] ||
        this.emit('drain'),
      t
    );
  }
  end(e, t, r) {
    return (
      'function' == typeof e && ((r = e), (e = null)),
      'function' == typeof t && ((r = t), (t = 'utf8')),
      e && this.write(e, t),
      r && this.once('end', r),
      (this[$a70644e3005e962d$var$EOF] = !0),
      (this.writable = !1),
      (!this.flowing && this[$a70644e3005e962d$var$PAUSED]) ||
        this[$a70644e3005e962d$var$MAYBE_EMIT_END](),
      this
    );
  }
  [$a70644e3005e962d$var$RESUME]() {
    this[$a70644e3005e962d$var$DESTROYED] ||
      ((this[$a70644e3005e962d$var$PAUSED] = !1),
      (this[$a70644e3005e962d$var$FLOWING] = !0),
      this.emit('resume'),
      this[$a70644e3005e962d$var$BUFFER].length
        ? this[$a70644e3005e962d$var$FLUSH]()
        : this[$a70644e3005e962d$var$EOF]
        ? this[$a70644e3005e962d$var$MAYBE_EMIT_END]()
        : this.emit('drain'));
  }
  resume() {
    return this[$a70644e3005e962d$var$RESUME]();
  }
  pause() {
    (this[$a70644e3005e962d$var$FLOWING] = !1),
      (this[$a70644e3005e962d$var$PAUSED] = !0);
  }
  get destroyed() {
    return this[$a70644e3005e962d$var$DESTROYED];
  }
  get flowing() {
    return this[$a70644e3005e962d$var$FLOWING];
  }
  get paused() {
    return this[$a70644e3005e962d$var$PAUSED];
  }
  [$a70644e3005e962d$var$BUFFERPUSH](e) {
    this[$a70644e3005e962d$var$OBJECTMODE]
      ? (this[$a70644e3005e962d$var$BUFFERLENGTH] += 1)
      : (this[$a70644e3005e962d$var$BUFFERLENGTH] += e.length),
      this[$a70644e3005e962d$var$BUFFER].push(e);
  }
  [$a70644e3005e962d$var$BUFFERSHIFT]() {
    return (
      this[$a70644e3005e962d$var$OBJECTMODE]
        ? (this[$a70644e3005e962d$var$BUFFERLENGTH] -= 1)
        : (this[$a70644e3005e962d$var$BUFFERLENGTH] -=
            this[$a70644e3005e962d$var$BUFFER][0].length),
      this[$a70644e3005e962d$var$BUFFER].shift()
    );
  }
  [$a70644e3005e962d$var$FLUSH](e) {
    do {} while (
      this[$a70644e3005e962d$var$FLUSHCHUNK](
        this[$a70644e3005e962d$var$BUFFERSHIFT](),
      ) &&
      this[$a70644e3005e962d$var$BUFFER].length
    );
    e ||
      this[$a70644e3005e962d$var$BUFFER].length ||
      this[$a70644e3005e962d$var$EOF] ||
      this.emit('drain');
  }
  [$a70644e3005e962d$var$FLUSHCHUNK](e) {
    return this.emit('data', e), this.flowing;
  }
  pipe(e, t) {
    if (this[$a70644e3005e962d$var$DESTROYED]) return;
    const r = this[$a70644e3005e962d$var$EMITTED_END];
    return (
      (t = t || {}),
      e === $a70644e3005e962d$var$proc.stdout ||
      e === $a70644e3005e962d$var$proc.stderr
        ? (t.end = !1)
        : (t.end = !1 !== t.end),
      (t.proxyErrors = !!t.proxyErrors),
      r
        ? t.end && e.end()
        : (this[$a70644e3005e962d$var$PIPES].push(
            t.proxyErrors
              ? new $a70644e3005e962d$var$PipeProxyErrors(this, e, t)
              : new $a70644e3005e962d$var$Pipe(this, e, t),
          ),
          this[$a70644e3005e962d$var$ASYNC]
            ? $a70644e3005e962d$var$defer(() =>
                this[$a70644e3005e962d$var$RESUME](),
              )
            : this[$a70644e3005e962d$var$RESUME]()),
      e
    );
  }
  unpipe(e) {
    const t = this[$a70644e3005e962d$var$PIPES].find((t) => t.dest === e);
    t &&
      (this[$a70644e3005e962d$var$PIPES].splice(
        this[$a70644e3005e962d$var$PIPES].indexOf(t),
        1,
      ),
      t.unpipe());
  }
  addListener(e, t) {
    return this.on(e, t);
  }
  on(e, t) {
    const r = super.on(e, t);
    return (
      'data' !== e || this[$a70644e3005e962d$var$PIPES].length || this.flowing
        ? 'readable' === e && 0 !== this[$a70644e3005e962d$var$BUFFERLENGTH]
          ? super.emit('readable')
          : $a70644e3005e962d$var$isEndish(e) &&
            this[$a70644e3005e962d$var$EMITTED_END]
          ? (super.emit(e), this.removeAllListeners(e))
          : 'error' === e &&
            this[$a70644e3005e962d$var$EMITTED_ERROR] &&
            (this[$a70644e3005e962d$var$ASYNC]
              ? $a70644e3005e962d$var$defer(() =>
                  t.call(this, this[$a70644e3005e962d$var$EMITTED_ERROR]),
                )
              : t.call(this, this[$a70644e3005e962d$var$EMITTED_ERROR]))
        : this[$a70644e3005e962d$var$RESUME](),
      r
    );
  }
  get emittedEnd() {
    return this[$a70644e3005e962d$var$EMITTED_END];
  }
  [$a70644e3005e962d$var$MAYBE_EMIT_END]() {
    this[$a70644e3005e962d$var$EMITTING_END] ||
      this[$a70644e3005e962d$var$EMITTED_END] ||
      this[$a70644e3005e962d$var$DESTROYED] ||
      0 !== this[$a70644e3005e962d$var$BUFFER].length ||
      !this[$a70644e3005e962d$var$EOF] ||
      ((this[$a70644e3005e962d$var$EMITTING_END] = !0),
      this.emit('end'),
      this.emit('prefinish'),
      this.emit('finish'),
      this[$a70644e3005e962d$var$CLOSED] && this.emit('close'),
      (this[$a70644e3005e962d$var$EMITTING_END] = !1));
  }
  emit(e, t, ...r) {
    if (
      'error' !== e &&
      'close' !== e &&
      e !== $a70644e3005e962d$var$DESTROYED &&
      this[$a70644e3005e962d$var$DESTROYED]
    )
      return;
    if ('data' === e)
      return (
        !(!this[$a70644e3005e962d$var$OBJECTMODE] && !t) &&
        (this[$a70644e3005e962d$var$ASYNC]
          ? $a70644e3005e962d$var$defer(() =>
              this[$a70644e3005e962d$var$EMITDATA](t),
            )
          : this[$a70644e3005e962d$var$EMITDATA](t))
      );
    if ('end' === e) return this[$a70644e3005e962d$var$EMITEND]();
    if ('close' === e) {
      if (
        ((this[$a70644e3005e962d$var$CLOSED] = !0),
        !this[$a70644e3005e962d$var$EMITTED_END] &&
          !this[$a70644e3005e962d$var$DESTROYED])
      )
        return;
      const e = super.emit('close');
      return this.removeAllListeners('close'), e;
    }
    if ('error' === e) {
      (this[$a70644e3005e962d$var$EMITTED_ERROR] = t),
        super.emit($a70644e3005e962d$var$ERROR, t);
      const e =
        !(
          this[$a70644e3005e962d$var$SIGNAL] && !this.listeners('error').length
        ) && super.emit('error', t);
      return this[$a70644e3005e962d$var$MAYBE_EMIT_END](), e;
    }
    if ('resume' === e) {
      const e = super.emit('resume');
      return this[$a70644e3005e962d$var$MAYBE_EMIT_END](), e;
    }
    if ('finish' === e || 'prefinish' === e) {
      const t = super.emit(e);
      return this.removeAllListeners(e), t;
    }
    const a = super.emit(e, t, ...r);
    return this[$a70644e3005e962d$var$MAYBE_EMIT_END](), a;
  }
  [$a70644e3005e962d$var$EMITDATA](e) {
    for (const t of this[$a70644e3005e962d$var$PIPES])
      !1 === t.dest.write(e) && this.pause();
    const t = super.emit('data', e);
    return this[$a70644e3005e962d$var$MAYBE_EMIT_END](), t;
  }
  [$a70644e3005e962d$var$EMITEND]() {
    this[$a70644e3005e962d$var$EMITTED_END] ||
      ((this[$a70644e3005e962d$var$EMITTED_END] = !0),
      (this.readable = !1),
      this[$a70644e3005e962d$var$ASYNC]
        ? $a70644e3005e962d$var$defer(() =>
            this[$a70644e3005e962d$var$EMITEND2](),
          )
        : this[$a70644e3005e962d$var$EMITEND2]());
  }
  [$a70644e3005e962d$var$EMITEND2]() {
    if (this[$a70644e3005e962d$var$DECODER]) {
      const e = this[$a70644e3005e962d$var$DECODER].end();
      if (e) {
        for (const t of this[$a70644e3005e962d$var$PIPES]) t.dest.write(e);
        super.emit('data', e);
      }
    }
    for (const e of this[$a70644e3005e962d$var$PIPES]) e.end();
    const e = super.emit('end');
    return this.removeAllListeners('end'), e;
  }
  collect() {
    const e = [];
    this[$a70644e3005e962d$var$OBJECTMODE] || (e.dataLength = 0);
    const t = this.promise();
    return (
      this.on('data', (t) => {
        e.push(t),
          this[$a70644e3005e962d$var$OBJECTMODE] || (e.dataLength += t.length);
      }),
      t.then(() => e)
    );
  }
  concat() {
    return this[$a70644e3005e962d$var$OBJECTMODE]
      ? Promise.reject(new Error('cannot concat in objectMode'))
      : this.collect().then((e) =>
          this[$a70644e3005e962d$var$OBJECTMODE]
            ? Promise.reject(new Error('cannot concat in objectMode'))
            : this[$a70644e3005e962d$var$ENCODING]
            ? e.join('')
            : Buffer.concat(e, e.dataLength),
        );
  }
  promise() {
    return new Promise((e, t) => {
      this.on($a70644e3005e962d$var$DESTROYED, () =>
        t(new Error('stream destroyed')),
      ),
        this.on('error', (e) => t(e)),
        this.on('end', () => e());
    });
  }
  [$a70644e3005e962d$var$ASYNCITERATOR]() {
    let e = !1;
    const t = () => (this.pause(), (e = !0), Promise.resolve({ done: !0 }));
    return {
      next: () => {
        if (e) return t();
        const r = this.read();
        if (null !== r) return Promise.resolve({ done: !1, value: r });
        if (this[$a70644e3005e962d$var$EOF]) return t();
        let a = null,
          s = null;
        const i = (e) => {
            this.removeListener('data', n),
              this.removeListener('end', d),
              this.removeListener($a70644e3005e962d$var$DESTROYED, p),
              t(),
              s(e);
          },
          n = (e) => {
            this.removeListener('error', i),
              this.removeListener('end', d),
              this.removeListener($a70644e3005e962d$var$DESTROYED, p),
              this.pause(),
              a({ value: e, done: !!this[$a70644e3005e962d$var$EOF] });
          },
          d = () => {
            this.removeListener('error', i),
              this.removeListener('data', n),
              this.removeListener($a70644e3005e962d$var$DESTROYED, p),
              t(),
              a({ done: !0 });
          },
          p = () => i(new Error('stream destroyed'));
        return new Promise((e, t) => {
          (s = t),
            (a = e),
            this.once($a70644e3005e962d$var$DESTROYED, p),
            this.once('error', i),
            this.once('end', d),
            this.once('data', n);
        });
      },
      throw: t,
      return: t,
      [$a70644e3005e962d$var$ASYNCITERATOR]() {
        return this;
      },
    };
  }
  [$a70644e3005e962d$var$ITERATOR]() {
    let e = !1;
    const t = () => (
      this.pause(),
      this.removeListener($a70644e3005e962d$var$ERROR, t),
      this.removeListener($a70644e3005e962d$var$DESTROYED, t),
      this.removeListener('end', t),
      (e = !0),
      { done: !0 }
    );
    return (
      this.once('end', t),
      this.once($a70644e3005e962d$var$ERROR, t),
      this.once($a70644e3005e962d$var$DESTROYED, t),
      {
        next: () => {
          if (e) return t();
          const r = this.read();
          return null === r ? t() : { value: r };
        },
        throw: t,
        return: t,
        [$a70644e3005e962d$var$ITERATOR]() {
          return this;
        },
      }
    );
  }
  destroy(e) {
    return this[$a70644e3005e962d$var$DESTROYED]
      ? (e ? this.emit('error', e) : this.emit($a70644e3005e962d$var$DESTROYED),
        this)
      : ((this[$a70644e3005e962d$var$DESTROYED] = !0),
        (this[$a70644e3005e962d$var$BUFFER].length = 0),
        (this[$a70644e3005e962d$var$BUFFERLENGTH] = 0),
        'function' != typeof this.close ||
          this[$a70644e3005e962d$var$CLOSED] ||
          this.close(),
        e ? this.emit('error', e) : this.emit($a70644e3005e962d$var$DESTROYED),
        this);
  }
  static isStream(e) {
    return (
      !!e &&
      (e instanceof $a70644e3005e962d$var$Minipass ||
        e instanceof $parcel$interopDefault($7bVUU$stream) ||
        (e instanceof $parcel$interopDefault($7bVUU$events) &&
          ('function' == typeof e.pipe ||
            ('function' == typeof e.write && 'function' == typeof e.end))))
    );
  }
}
var $a70644e3005e962d$export$2e2bcd8739ae039 = $a70644e3005e962d$var$Minipass;
const $a0e7f17e28f712ff$var$defaultPlatform =
  'object' == typeof process && process && 'string' == typeof process.platform
    ? process.platform
    : 'linux';
class $a0e7f17e28f712ff$export$e92c65af050aed9a {
  relative;
  relativeChildren;
  absolute;
  absoluteChildren;
  constructor(
    e,
    {
      nobrace: t,
      nocase: r,
      noext: a,
      noglobstar: s,
      platform: i = $a0e7f17e28f712ff$var$defaultPlatform,
    },
  ) {
    (this.relative = []),
      (this.absolute = []),
      (this.relativeChildren = []),
      (this.absoluteChildren = []);
    const n = {
      dot: !0,
      nobrace: t,
      nocase: r,
      noext: a,
      noglobstar: s,
      optimizationLevel: 2,
      platform: i,
      nocomment: !0,
      nonegate: !0,
    };
    for (const t of e) {
      const e = new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(t, n);
      for (let t = 0; t < e.set.length; t++) {
        const r = e.set[t],
          a = e.globParts[t],
          s = new $9ae2cd984590e75c$export$47606a6ae3eaed8e(r, a, 0, i),
          d = new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(s.globString(), n),
          p = '**' === a[a.length - 1],
          l = s.isAbsolute();
        l ? this.absolute.push(d) : this.relative.push(d),
          p &&
            (l ? this.absoluteChildren.push(d) : this.relativeChildren.push(d));
      }
    }
  }
  ignored(e) {
    const t = e.fullpath(),
      r = `${t}/`,
      a = e.relative() || '.',
      s = `${a}/`;
    for (const e of this.relative) if (e.match(a) || e.match(s)) return !0;
    for (const e of this.absolute) if (e.match(t) || e.match(r)) return !0;
    return !1;
  }
  childrenIgnored(e) {
    const t = e.fullpath() + '/',
      r = (e.relative() || '.') + '/';
    for (const e of this.relativeChildren) if (e.match(r)) return !0;
    for (const e of this.absoluteChildren) e.match(t);
    return !1;
  }
}
class $6316b0e490483f12$export$af10a44c2e3b6171 {
  store;
  constructor(e = new Map()) {
    this.store = e;
  }
  copy() {
    return new $6316b0e490483f12$export$af10a44c2e3b6171(new Map(this.store));
  }
  hasWalked(e, t) {
    return this.store.get(e.fullpath())?.has(t.globString());
  }
  storeWalked(e, t) {
    const r = e.fullpath(),
      a = this.store.get(r);
    a ? a.add(t.globString()) : this.store.set(r, new Set([t.globString()]));
  }
}
class $6316b0e490483f12$export$2d29a491d0f5def0 {
  store = new Map();
  add(e, t, r) {
    const a = (t ? 2 : 0) | (r ? 1 : 0),
      s = this.store.get(e);
    this.store.set(e, void 0 === s ? a : a & s);
  }
  entries() {
    return [...this.store.entries()].map(([e, t]) => [e, !!(2 & t), !!(1 & t)]);
  }
}
class $6316b0e490483f12$export$c32232ab2dd0a665 {
  store = new Map();
  add(e, t) {
    if (!e.canReaddir()) return;
    const r = this.store.get(e);
    r
      ? r.find((e) => e.globString() === t.globString()) || r.push(t)
      : this.store.set(e, [t]);
  }
  get(e) {
    const t = this.store.get(e);
    if (!t) throw new Error('attempting to walk unknown path');
    return t;
  }
  entries() {
    return this.keys().map((e) => [e, this.store.get(e)]);
  }
  keys() {
    return [...this.store.keys()].filter((e) => e.canReaddir());
  }
}
class $6316b0e490483f12$export$c30cd198d731db19 {
  hasWalkedCache;
  matches = new $6316b0e490483f12$export$2d29a491d0f5def0();
  subwalks = new $6316b0e490483f12$export$c32232ab2dd0a665();
  patterns;
  follow;
  dot;
  opts;
  constructor(e, t) {
    (this.opts = e),
      (this.follow = !!e.follow),
      (this.dot = !!e.dot),
      (this.hasWalkedCache = t
        ? t.copy()
        : new $6316b0e490483f12$export$af10a44c2e3b6171());
  }
  processPatterns(e, t) {
    this.patterns = t;
    const r = t.map((t) => [e, t]);
    for (let [e, t] of r) {
      this.hasWalkedCache.storeWalked(e, t);
      const r = t.root(),
        a = t.isAbsolute() && !1 !== this.opts.absolute;
      if (r) {
        e = e.resolve(
          '/' === r && void 0 !== this.opts.root ? this.opts.root : r,
        );
        const a = t.rest();
        if (!a) {
          this.matches.add(e, !0, !1);
          continue;
        }
        t = a;
      }
      if (e.isENOENT()) continue;
      let s,
        i,
        n = !1;
      for (; 'string' == typeof (s = t.pattern()) && (i = t.rest()); ) {
        const r = e.resolve(s);
        if (r.isUnknown() && '..' !== s) break;
        (e = r), (t = i), (n = !0);
      }
      if (((s = t.pattern()), (i = t.rest()), n)) {
        if (this.hasWalkedCache.hasWalked(e, t)) continue;
        this.hasWalkedCache.storeWalked(e, t);
      }
      if ('string' != typeof s)
        if (s === $d7caf7a69d0c032c$export$6c01ffe652e570ac) {
          (!e.isSymbolicLink() || this.follow || t.checkFollowGlobstar()) &&
            this.subwalks.add(e, t);
          const r = i?.pattern(),
            s = i?.rest();
          if (i && (('' !== r && '.' !== r) || s)) {
            if ('..' === r) {
              const t = e.parent || e;
              s
                ? this.hasWalkedCache.hasWalked(t, s) || this.subwalks.add(t, s)
                : this.matches.add(t, a, !0);
            }
          } else this.matches.add(e, a, '' === r || '.' === r);
        } else s instanceof RegExp && this.subwalks.add(e, t);
      else if (i) this.subwalks.add(e, t);
      else {
        const t = '..' === s || '' === s || '.' === s;
        this.matches.add(e.resolve(s), a, t);
      }
    }
    return this;
  }
  subwalkTargets() {
    return this.subwalks.keys();
  }
  child() {
    return new $6316b0e490483f12$export$c30cd198d731db19(
      this.opts,
      this.hasWalkedCache,
    );
  }
  filterEntries(e, t) {
    const r = this.subwalks.get(e),
      a = this.child();
    for (const e of t)
      for (const t of r) {
        const r = t.isAbsolute(),
          s = t.pattern(),
          i = t.rest();
        s === $d7caf7a69d0c032c$export$6c01ffe652e570ac
          ? a.testGlobstar(e, t, i, r)
          : s instanceof RegExp
          ? a.testRegExp(e, s, i, r)
          : a.testString(e, s, i, r);
      }
    return a;
  }
  testGlobstar(e, t, r, a) {
    if (
      ((!this.dot && e.name.startsWith('.')) ||
        (t.hasMore() || this.matches.add(e, a, !1),
        e.canReaddir() &&
          (this.follow || !e.isSymbolicLink()
            ? this.subwalks.add(e, t)
            : e.isSymbolicLink() &&
              (r && t.checkFollowGlobstar()
                ? this.subwalks.add(e, r)
                : t.markFollowGlobstar() && this.subwalks.add(e, t)))),
      r)
    ) {
      const t = r.pattern();
      if ('string' == typeof t && '..' !== t && '' !== t && '.' !== t)
        this.testString(e, t, r.rest(), a);
      else if ('..' === t) {
        const t = e.parent || e;
        this.subwalks.add(t, r);
      } else t instanceof RegExp && this.testRegExp(e, t, r.rest(), a);
    }
  }
  testRegExp(e, t, r, a) {
    t.test(e.name) &&
      (r ? this.subwalks.add(e, r) : this.matches.add(e, a, !1));
  }
  testString(e, t, r, a) {
    e.isNamed(t) && (r ? this.subwalks.add(e, r) : this.matches.add(e, a, !1));
  }
}
const $20c4e7a46a8275af$var$makeIgnore = (e, t) =>
  'string' == typeof e
    ? new $a0e7f17e28f712ff$export$e92c65af050aed9a([e], t)
    : Array.isArray(e)
    ? new $a0e7f17e28f712ff$export$e92c65af050aed9a(e, t)
    : e;
class $20c4e7a46a8275af$export$3165cefe45946982 {
  path;
  patterns;
  opts;
  seen = new Set();
  paused = !1;
  aborted = !1;
  #st = [];
  #it;
  #nt;
  signal;
  maxDepth;
  constructor(e, t, r) {
    (this.patterns = e),
      (this.path = t),
      (this.opts = r),
      (this.#nt = 'win32' === r.platform ? '\\' : '/'),
      r.ignore && (this.#it = $20c4e7a46a8275af$var$makeIgnore(r.ignore, r)),
      (this.maxDepth = r.maxDepth || 1 / 0),
      r.signal &&
        ((this.signal = r.signal),
        this.signal.addEventListener('abort', () => {
          this.#st.length = 0;
        }));
  }
  #dt(e) {
    return this.seen.has(e) || !!this.#it?.ignored?.(e);
  }
  #pt(e) {
    return !!this.#it?.childrenIgnored?.(e);
  }
  pause() {
    this.paused = !0;
  }
  resume() {
    if (this.signal?.aborted) return;
    let e;
    for (this.paused = !1; !this.paused && (e = this.#st.shift()); ) e();
  }
  onResume(e) {
    this.signal?.aborted || (this.paused ? this.#st.push(e) : e());
  }
  async matchCheck(e, t) {
    if (t && this.opts.nodir) return;
    let r;
    if (this.opts.realpath) {
      if (((r = e.realpathCached() || (await e.realpath())), !r)) return;
      e = r;
    }
    const a = e.isUnknown() || this.opts.stat;
    return this.matchCheckTest(a ? await e.lstat() : e, t);
  }
  matchCheckTest(e, t) {
    return !e ||
      !(this.maxDepth === 1 / 0 || e.depth() <= this.maxDepth) ||
      (t && !e.canReaddir()) ||
      (this.opts.nodir && e.isDirectory()) ||
      this.#dt(e)
      ? void 0
      : e;
  }
  matchCheckSync(e, t) {
    if (t && this.opts.nodir) return;
    let r;
    if (this.opts.realpath) {
      if (((r = e.realpathCached() || e.realpathSync()), !r)) return;
      e = r;
    }
    const a = e.isUnknown() || this.opts.stat;
    return this.matchCheckTest(a ? e.lstatSync() : e, t);
  }
  matchFinish(e, t) {
    if (this.#dt(e)) return;
    const r = void 0 === this.opts.absolute ? t : this.opts.absolute;
    this.seen.add(e);
    const a = this.opts.mark && e.isDirectory() ? this.#nt : '';
    if (this.opts.withFileTypes) this.matchEmit(e);
    else if (r) this.matchEmit(e.fullpath() + a);
    else {
      const t = e.relative(),
        r =
          this.opts.dotRelative && !t.startsWith('..' + this.#nt)
            ? '.' + this.#nt
            : '';
      this.matchEmit(!t && a ? '.' + a : r + t + a);
    }
  }
  async match(e, t, r) {
    const a = await this.matchCheck(e, r);
    a && this.matchFinish(a, t);
  }
  matchSync(e, t, r) {
    const a = this.matchCheckSync(e, r);
    a && this.matchFinish(a, t);
  }
  walkCB(e, t, r) {
    this.signal?.aborted && r(),
      this.walkCB2(
        e,
        t,
        new $6316b0e490483f12$export$c30cd198d731db19(this.opts),
        r,
      );
  }
  walkCB2(e, t, r, a) {
    if (this.#pt(e)) return a();
    if ((this.signal?.aborted && a(), this.paused))
      return void this.onResume(() => this.walkCB2(e, t, r, a));
    r.processPatterns(e, t);
    let s = 1;
    const i = () => {
      0 == --s && a();
    };
    for (const [e, t, a] of r.matches.entries())
      this.#dt(e) || (s++, this.match(e, t, a).then(() => i()));
    for (const e of r.subwalkTargets()) {
      if (this.maxDepth !== 1 / 0 && e.depth() >= this.maxDepth) continue;
      s++;
      const t = e.readdirCached();
      e.calledReaddir()
        ? this.walkCB3(e, t, r, i)
        : e.readdirCB((t, a) => this.walkCB3(e, a, r, i), !0);
    }
    i();
  }
  walkCB3(e, t, r, a) {
    r = r.filterEntries(e, t);
    let s = 1;
    const i = () => {
      0 == --s && a();
    };
    for (const [e, t, a] of r.matches.entries())
      this.#dt(e) || (s++, this.match(e, t, a).then(() => i()));
    for (const [e, t] of r.subwalks.entries())
      s++, this.walkCB2(e, t, r.child(), i);
    i();
  }
  walkCBSync(e, t, r) {
    this.signal?.aborted && r(),
      this.walkCB2Sync(
        e,
        t,
        new $6316b0e490483f12$export$c30cd198d731db19(this.opts),
        r,
      );
  }
  walkCB2Sync(e, t, r, a) {
    if (this.#pt(e)) return a();
    if ((this.signal?.aborted && a(), this.paused))
      return void this.onResume(() => this.walkCB2Sync(e, t, r, a));
    r.processPatterns(e, t);
    let s = 1;
    const i = () => {
      0 == --s && a();
    };
    for (const [e, t, a] of r.matches.entries())
      this.#dt(e) || this.matchSync(e, t, a);
    for (const e of r.subwalkTargets()) {
      if (this.maxDepth !== 1 / 0 && e.depth() >= this.maxDepth) continue;
      s++;
      const t = e.readdirSync();
      this.walkCB3Sync(e, t, r, i);
    }
    i();
  }
  walkCB3Sync(e, t, r, a) {
    r = r.filterEntries(e, t);
    let s = 1;
    const i = () => {
      0 == --s && a();
    };
    for (const [e, t, a] of r.matches.entries())
      this.#dt(e) || this.matchSync(e, t, a);
    for (const [e, t] of r.subwalks.entries())
      s++, this.walkCB2Sync(e, t, r.child(), i);
    i();
  }
}
class $20c4e7a46a8275af$export$d7e1bc779906c157 extends $20c4e7a46a8275af$export$3165cefe45946982 {
  matches;
  constructor(e, t, r) {
    super(e, t, r), (this.matches = new Set());
  }
  matchEmit(e) {
    this.matches.add(e);
  }
  async walk() {
    if (this.signal?.aborted) throw this.signal.reason;
    return (
      this.path.isUnknown() && (await this.path.lstat()),
      await new Promise((e, t) => {
        this.walkCB(this.path, this.patterns, () => {
          this.signal?.aborted ? t(this.signal.reason) : e(this.matches);
        });
      }),
      this.matches
    );
  }
  walkSync() {
    if (this.signal?.aborted) throw this.signal.reason;
    return (
      this.path.isUnknown() && this.path.lstatSync(),
      this.walkCBSync(this.path, this.patterns, () => {
        if (this.signal?.aborted) throw this.signal.reason;
      }),
      this.matches
    );
  }
}
class $20c4e7a46a8275af$export$1a663810fc090d93 extends $20c4e7a46a8275af$export$3165cefe45946982 {
  results;
  constructor(e, t, r) {
    super(e, t, r),
      (this.results = new $a70644e3005e962d$export$2e2bcd8739ae039({
        signal: this.signal,
        objectMode: !0,
      })),
      this.results.on('drain', () => this.resume()),
      this.results.on('resume', () => this.resume());
  }
  matchEmit(e) {
    this.results.write(e), this.results.flowing || this.pause();
  }
  stream() {
    const e = this.path;
    return (
      e.isUnknown()
        ? e.lstat().then(() => {
            this.walkCB(e, this.patterns, () => this.results.end());
          })
        : this.walkCB(e, this.patterns, () => this.results.end()),
      this.results
    );
  }
  streamSync() {
    return (
      this.path.isUnknown() && this.path.lstatSync(),
      this.walkCBSync(this.path, this.patterns, () => this.results.end()),
      this.results
    );
  }
}
const $abd4e84ae94d3b67$var$defaultPlatform =
  'object' == typeof process && process && 'string' == typeof process.platform
    ? process.platform
    : 'linux';
class $abd4e84ae94d3b67$export$e1c4d8357a9b5598 {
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
  opts;
  patterns;
  constructor(e, t) {
    if (
      ((this.withFileTypes = !!t.withFileTypes),
      (this.signal = t.signal),
      (this.follow = !!t.follow),
      (this.dot = !!t.dot),
      (this.dotRelative = !!t.dotRelative),
      (this.nodir = !!t.nodir),
      (this.mark = !!t.mark),
      t.cwd
        ? (t.cwd instanceof URL || t.cwd.startsWith('file://')) &&
          (t.cwd = (0, $7bVUU$url.fileURLToPath)(t.cwd))
        : (this.cwd = ''),
      (this.cwd = t.cwd || ''),
      (this.root = t.root),
      (this.magicalBraces = !!t.magicalBraces),
      (this.nobrace = !!t.nobrace),
      (this.noext = !!t.noext),
      (this.realpath = !!t.realpath),
      (this.absolute = t.absolute),
      (this.noglobstar = !!t.noglobstar),
      (this.matchBase = !!t.matchBase),
      (this.maxDepth = 'number' == typeof t.maxDepth ? t.maxDepth : 1 / 0),
      (this.stat = !!t.stat),
      (this.ignore = t.ignore),
      this.withFileTypes && void 0 !== this.absolute)
    )
      throw new Error('cannot set absolute and withFileTypes:true');
    if (
      ('string' == typeof e && (e = [e]),
      (this.windowsPathsNoEscape =
        !!t.windowsPathsNoEscape || !1 === t.allowWindowsEscape),
      this.windowsPathsNoEscape && (e = e.map((e) => e.replace(/\\/g, '/'))),
      this.matchBase)
    ) {
      if (t.noglobstar) throw new TypeError('base matching requires globstar');
      e = e.map((e) => (e.includes('/') ? e : `./**/${e}`));
    }
    if (
      ((this.pattern = e),
      (this.platform = t.platform || $abd4e84ae94d3b67$var$defaultPlatform),
      (this.opts = { ...t, platform: this.platform }),
      t.scurry)
    ) {
      if (
        ((this.scurry = t.scurry),
        void 0 !== t.nocase && t.nocase !== t.scurry.nocase)
      )
        throw new Error('nocase option contradicts provided scurry option');
    } else {
      const e =
        'win32' === t.platform
          ? $78d92f95d7fda476$export$a0220c82ee548576
          : 'darwin' === t.platform
          ? $78d92f95d7fda476$export$533a18f6e39f5257
          : t.platform
          ? $78d92f95d7fda476$export$89019861ba1f0ca0
          : $78d92f95d7fda476$export$da03c98b1969becc;
      this.scurry = new e(this.cwd, { nocase: t.nocase, fs: t.fs });
    }
    this.nocase = this.scurry.nocase;
    const r = {
        ...t,
        dot: this.dot,
        matchBase: this.matchBase,
        nobrace: this.nobrace,
        nocase: this.nocase,
        nocaseMagicOnly: !0,
        nocomment: !0,
        noext: this.noext,
        nonegate: !0,
        optimizationLevel: 2,
        platform: this.platform,
        windowsPathsNoEscape: this.windowsPathsNoEscape,
      },
      a = this.pattern.map(
        (e) => new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(e, r),
      ),
      [s, i] = a.reduce(
        (e, t) => (e[0].push(...t.set), e[1].push(...t.globParts), e),
        [[], []],
      );
    this.patterns = s.map(
      (e, t) =>
        new $9ae2cd984590e75c$export$47606a6ae3eaed8e(
          e,
          i[t],
          0,
          this.platform,
        ),
    );
  }
  async walk() {
    return [
      ...(await new $20c4e7a46a8275af$export$d7e1bc779906c157(
        this.patterns,
        this.scurry.cwd,
        {
          ...this.opts,
          maxDepth:
            this.maxDepth !== 1 / 0
              ? this.maxDepth + this.scurry.cwd.depth()
              : 1 / 0,
          platform: this.platform,
          nocase: this.nocase,
        },
      ).walk()),
    ];
  }
  walkSync() {
    return [
      ...new $20c4e7a46a8275af$export$d7e1bc779906c157(
        this.patterns,
        this.scurry.cwd,
        {
          ...this.opts,
          maxDepth:
            this.maxDepth !== 1 / 0
              ? this.maxDepth + this.scurry.cwd.depth()
              : 1 / 0,
          platform: this.platform,
          nocase: this.nocase,
        },
      ).walkSync(),
    ];
  }
  stream() {
    return new $20c4e7a46a8275af$export$1a663810fc090d93(
      this.patterns,
      this.scurry.cwd,
      {
        ...this.opts,
        maxDepth:
          this.maxDepth !== 1 / 0
            ? this.maxDepth + this.scurry.cwd.depth()
            : 1 / 0,
        platform: this.platform,
        nocase: this.nocase,
      },
    ).stream();
  }
  streamSync() {
    return new $20c4e7a46a8275af$export$1a663810fc090d93(
      this.patterns,
      this.scurry.cwd,
      {
        ...this.opts,
        maxDepth:
          this.maxDepth !== 1 / 0
            ? this.maxDepth + this.scurry.cwd.depth()
            : 1 / 0,
        platform: this.platform,
        nocase: this.nocase,
      },
    ).streamSync();
  }
  iterateSync() {
    return this.streamSync()[Symbol.iterator]();
  }
  [Symbol.iterator]() {
    return this.iterateSync();
  }
  iterate() {
    return this.stream()[Symbol.asyncIterator]();
  }
  [Symbol.asyncIterator]() {
    return this.iterate();
  }
}
const $620b1f6f1cfdd4da$export$5827b259f9bc75ad = (e, t = {}) => {
  Array.isArray(e) || (e = [e]);
  for (const r of e)
    if (new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(r, t).hasMagic())
      return !0;
  return !1;
};
function $1f66299ae5e21dba$export$1cd6fcc327dcced6(e, t = {}) {
  return new $abd4e84ae94d3b67$export$e1c4d8357a9b5598(e, t).streamSync();
}
function $1f66299ae5e21dba$export$35a98d5687b39067(e, t = {}) {
  return new $abd4e84ae94d3b67$export$e1c4d8357a9b5598(e, t).stream();
}
function $1f66299ae5e21dba$export$42275ba87174c828(e, t = {}) {
  return new $abd4e84ae94d3b67$export$e1c4d8357a9b5598(e, t).walkSync();
}
async function $1f66299ae5e21dba$export$442f1a04865e4790(e, t = {}) {
  return new $abd4e84ae94d3b67$export$e1c4d8357a9b5598(e, t).walk();
}
function $1f66299ae5e21dba$export$8a4b1ec4aab5a609(e, t = {}) {
  return new $abd4e84ae94d3b67$export$e1c4d8357a9b5598(e, t).iterateSync();
}
function $1f66299ae5e21dba$export$92a34a48fc0f2337(e, t = {}) {
  return new $abd4e84ae94d3b67$export$e1c4d8357a9b5598(e, t).iterate();
}
const $1f66299ae5e21dba$export$13dba9b86051d7d8 =
    $1f66299ae5e21dba$export$1cd6fcc327dcced6,
  $1f66299ae5e21dba$export$4938110305e6185f = Object.assign(
    $1f66299ae5e21dba$export$35a98d5687b39067,
    { sync: $1f66299ae5e21dba$export$1cd6fcc327dcced6 },
  ),
  $1f66299ae5e21dba$export$65bf8fd3304d501a =
    $1f66299ae5e21dba$export$8a4b1ec4aab5a609,
  $1f66299ae5e21dba$export$c1a059043cc9c119 = Object.assign(
    $1f66299ae5e21dba$export$92a34a48fc0f2337,
    { sync: $1f66299ae5e21dba$export$8a4b1ec4aab5a609 },
  ),
  $1f66299ae5e21dba$export$92d6409d68f0739a = Object.assign(
    $1f66299ae5e21dba$export$42275ba87174c828,
    {
      stream: $1f66299ae5e21dba$export$1cd6fcc327dcced6,
      iterate: $1f66299ae5e21dba$export$8a4b1ec4aab5a609,
    },
  );
var $1f66299ae5e21dba$export$2e2bcd8739ae039 = Object.assign(
  $1f66299ae5e21dba$export$442f1a04865e4790,
  {
    glob: $1f66299ae5e21dba$export$442f1a04865e4790,
    globSync: $1f66299ae5e21dba$export$42275ba87174c828,
    sync: $1f66299ae5e21dba$export$92d6409d68f0739a,
    globStream: $1f66299ae5e21dba$export$35a98d5687b39067,
    stream: $1f66299ae5e21dba$export$4938110305e6185f,
    globStreamSync: $1f66299ae5e21dba$export$1cd6fcc327dcced6,
    streamSync: $1f66299ae5e21dba$export$13dba9b86051d7d8,
    globIterate: $1f66299ae5e21dba$export$92a34a48fc0f2337,
    iterate: $1f66299ae5e21dba$export$c1a059043cc9c119,
    globIterateSync: $1f66299ae5e21dba$export$8a4b1ec4aab5a609,
    iterateSync: $1f66299ae5e21dba$export$65bf8fd3304d501a,
    Glob: $abd4e84ae94d3b67$export$e1c4d8357a9b5598,
    hasMagic: $620b1f6f1cfdd4da$export$5827b259f9bc75ad,
    escape: $2e5a9e6cfa92b559$export$4e7f196112fea3c5,
    unescape: $c1f1f150d511627a$export$e8bacd2802a88316,
  },
);
const $bdbee4c86e8098a8$var$sourceGlob =
    process.env.FILE_GLOB || '**/test/*!(*.test).+(js|ts)',
  $bdbee4c86e8098a8$export$f6d34475a0e8221d = async () => {
    const e = await $1f66299ae5e21dba$export$2e2bcd8739ae039(
      $bdbee4c86e8098a8$var$sourceGlob,
      { ignore: 'node_modules/**' },
    );
    return console.log('sourceFiles', e), e;
  },
  $bdbee4c86e8098a8$export$5f54b0fc788e33ee = (e) =>
    $parcel$interopDefault($7bVUU$nodefs).readFileSync(e, 'utf8'),
  $9ed1a9793ead15f8$var$parser = new ($parcel$interopDefault($j5ndy))();
$9ed1a9793ead15f8$var$parser.setLanguage(
  $parcel$interopDefault($97b24d026326cc02$exports),
);
const $9ed1a9793ead15f8$var$parsersForFileExtension = {
    js: $parcel$interopDefault($97b24d026326cc02$exports),
    ts: $parcel$interopDefault($b8859f0703d79476$exports).typescript,
  },
  $9ed1a9793ead15f8$var$getParserForFile = (e) => {
    const t = e.split('.')[e.split('.').length - 1];
    console.log('getting parser for', e, t);
    const r = $9ed1a9793ead15f8$var$parsersForFileExtension[t];
    if (!r) throw new Error(`No parser available for .${t} file`);
    return r;
  },
  $9ed1a9793ead15f8$var$TEST_COMMAND =
    process.env.TEST_COMMAND || 'pnpm test:mutation',
  $9ed1a9793ead15f8$export$94d46e3680b411b6 = (e, t) => {
    console.log('mutating', e),
      $9ed1a9793ead15f8$var$parser.setLanguage(
        $9ed1a9793ead15f8$var$getParserForFile(e.fileName),
      );
    const r = $9ed1a9793ead15f8$var$parser.parse(t),
      a = r.rootNode.walk();
    a.reset(r.rootNode), a.gotoFirstChildForIndex(e.index);
    const s = $9ed1a9793ead15f8$var$mutationTypes[e.type],
      i = a.nodeText,
      n = a.nodeText.replace(s.stringToReplace, s.replacement),
      d = t.replace(i, n);
    return (
      console.log('mutated source code', n),
      { mutatedStatement: n, mutatedSourceCode: d, originalStatement: i }
    );
  },
  $9ed1a9793ead15f8$export$3de0d8a7e2a67195 = (e, t) => {
    console.log('identifyng mutations in', t),
      $9ed1a9793ead15f8$var$parser.setLanguage(
        $9ed1a9793ead15f8$var$getParserForFile(t),
      );
    const r = $9ed1a9793ead15f8$var$parser.parse(e),
      a = [],
      s = r.walk();
    s.gotoFirstChild();
    let i = 0;
    do {
      const e = Object.entries($9ed1a9793ead15f8$var$mutationTypes).find(
        ([e, { nodeType: t, stringToReplace: r }]) =>
          s.currentNode.type === t && s.nodeText.includes(r),
      );
      if (e) {
        const t = {
            type: e[0],
            text: s.nodeText,
            index: s.currentNode.startIndex,
          },
          r = $9ed1a9793ead15f8$var$getMutationHash(t);
        a.push({ id: r, ...t }), console.log('identified mutation', t);
      }
      if (!s.gotoFirstChild() && !s.gotoNextSibling()) {
        do {
          s.gotoParent();
        } while (!s.currentNode.nextSibling && s.currentNode !== r.rootNode);
        s.gotoNextSibling(), i++;
      }
    } while (s.currentNode !== r.rootNode);
    return console.debug('loop took', i, 'iterations found mutations', a), a;
  },
  $9ed1a9793ead15f8$var$getMutationHash = (e) =>
    $parcel$interopDefault($7bVUU$nodecrypto)
      .createHash('md5')
      .update(`${e.index}-${e.fileName}-${e.type}-${e.text}`)
      .digest('hex'),
  $9ed1a9793ead15f8$export$662128ae2b41f8c4 = async (e) => {
    console.log('running mutation', e);
    const { fileName: t } = e,
      r = $parcel$interopDefault($7bVUU$nodefs).readFileSync(t, 'utf8'),
      { mutatedStatement: a, mutatedSourceCode: s } =
        $9ed1a9793ead15f8$export$94d46e3680b411b6(e, r);
    if (!s) return e;
    $parcel$interopDefault($7bVUU$nodefs).writeFileSync(t, s),
      console.log('running tests for mutation', e);
    const i = await $394c362111c05ced$export$9087f1a05b437404(
      $9ed1a9793ead15f8$var$TEST_COMMAND,
    );
    return (
      (e.mutationTested = !0),
      (e.mutatedStatement = a),
      $parcel$interopDefault($7bVUU$nodefs).writeFileSync(t, r),
      i
        ? (console.log('test succeeded, added surviving mutation'),
          { ...e, mutationSurvived: !0 })
        : (console.log('some test failed, mutation was killed'),
          { ...e, mutationSurvived: !1 })
    );
  },
  $9ed1a9793ead15f8$var$mutationTypes = {
    'binary_===': {
      nodeType: 'binary_expression',
      stringToReplace: '===',
      replacement: '!==',
    },
  },
  $9ed1a9793ead15f8$export$1283ae2e4f9683cc = (e) =>
    e.reduce((e, t) => {
      const r = $bdbee4c86e8098a8$export$5f54b0fc788e33ee(t),
        a = $9ed1a9793ead15f8$export$3de0d8a7e2a67195(r, t).map((e) => ({
          ...e,
          fileName: t,
          mutationTested: !1,
        }));
      return { ...e, ...Object.fromEntries(a.map((e) => [e.id, e])) };
    }, {}),
  $46d527f233cbc10b$export$f441c743ab9c3137 = (e) => {
    $parcel$interopDefault($7bVUU$nodefs).writeFileSync(
      './mutations.json',
      JSON.stringify(e, null, 2),
    );
  },
  $46d527f233cbc10b$export$9c1a4d5435a29982 = () => {
    const e = $parcel$interopDefault($7bVUU$nodepath).resolve(
      process.cwd(),
      'mutations.json',
    );
    return (
      console.log('mutationsPath', e),
      $parcel$interopDefault($7bVUU$nodefs).existsSync(e)
        ? JSON.parse(
            $parcel$interopDefault($7bVUU$nodefs).readFileSync(e, 'utf8'),
          )
        : {}
    );
  },
  $f897722ffed11529$var$MAX_ISSUES = 1,
  $f897722ffed11529$var$runEntireProcess = async () => {
    console.log('starting mutation process');
    const e = await $bdbee4c86e8098a8$export$f6d34475a0e8221d();
    if (0 === e.length) return void console.log('no files to mutate');
    const t = $9ed1a9793ead15f8$export$1283ae2e4f9683cc(e);
    console.log('merging old and new mutations');
    const r = $46d527f233cbc10b$export$9c1a4d5435a29982(),
      a = { ...t, ...r };
    console.log('mutations after merge', a);
    const s = Object.keys(r).filter((e) => !Object.keys(t).includes(e));
    console.log('old mutations', s);
    for (const e of s) delete a[e];
    if (
      ($46d527f233cbc10b$export$f441c743ab9c3137(a),
      console.log('mutations found', a),
      !Object.values(a))
    )
      return void console.log('no mutations, exiting');
    const i = Object.values(a).filter(({ issueCreated: e }) => Boolean(e));
    for (const e of i) {
      const t = await $9ed1a9793ead15f8$export$662128ae2b41f8c4(e);
      a[`${t.id}`] = t;
    }
    if (
      ($46d527f233cbc10b$export$f441c743ab9c3137(a),
      i.length < $f897722ffed11529$var$MAX_ISSUES)
    )
      for (const e of Object.values(a).filter(({ mutationTested: e }) => !e)) {
        const t = await $9ed1a9793ead15f8$export$662128ae2b41f8c4(e);
        if (((a[`${t.id}`] = t), t.mutationSurvived)) {
          console.log('found a surviving mutation, exiting');
          break;
        }
      }
    $46d527f233cbc10b$export$f441c743ab9c3137(a);
    const n = await $f01ac2257014783f$export$771976587873f9a3(a);
    $46d527f233cbc10b$export$f441c743ab9c3137(n);
  };
(async () => {
  await $f897722ffed11529$var$runEntireProcess();
})();
//# sourceMappingURL=index.js.map
