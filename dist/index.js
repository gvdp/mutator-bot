#!/usr/bin/env node
var $7bVUU$util = require('util'),
  $7bVUU$nodefs = require('node:fs'),
  $7bVUU$nodecrypto = require('node:crypto'),
  $7bVUU$nodechild_process = require('node:child_process'),
  $7bVUU$nodepath = require('node:path'),
  $7bVUU$url = require('url'),
  $7bVUU$path = require('path'),
  $7bVUU$fs = require('fs'),
  $7bVUU$fspromises = require('fs/promises'),
  $7bVUU$events = require('events'),
  $7bVUU$stream = require('stream'),
  $7bVUU$string_decoder = require('string_decoder');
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
      var a = { id: e, exports: {} };
      return (
        ($parcel$modules[e] = a), t.call(a.exports, a, a.exports), a.exports
      );
    }
    var r = new Error("Cannot find module '" + e + "'");
    throw ((r.code = 'MODULE_NOT_FOUND'), r);
  }),
  (parcelRequire.register = function (e, t) {
    $parcel$inits[e] = t;
  }),
  ($parcel$global.parcelRequire33ce = parcelRequire)),
  parcelRequire.register('cT3hc', function (module, exports) {
    let binding;
    try {
      binding = $961d29b5401815fa$import$4f0fdacf875e27d2;
    } catch (e) {
      try {
        binding = $961d29b5401815fa$import$1f8abaf1fa6a0767;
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
      descendantsOfType(e, t, a) {
        return (
          marshalNode(this),
          'string' == typeof e && (e = [e]),
          unmarshalNodes(
            NodeMethods.descendantsOfType(this.tree, e, t, a),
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
    const {
        parse: parse,
        parseTextBuffer: parseTextBuffer,
        parseTextBufferSync: parseTextBufferSync,
        setLanguage: setLanguage,
      } = Parser.prototype,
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
        { bufferSize: a, includedRanges: r } = {},
      ) {
        let s,
          i = e;
        if ('string' == typeof e) {
          const t = e;
          (e = (e, a) => t.slice(e)), (s = getTextFromString);
        } else s = getTextFromFunction;
        const d = parse.call(this, e, t, a, r);
        return (
          d &&
            ((d.input = i), (d.getText = s), (d.language = this.getLanguage())),
          d
        );
      }),
      (Parser.prototype.parseTextBuffer = function (
        e,
        t,
        { syncTimeoutMicros: a, includedRanges: r } = {},
      ) {
        let s, i;
        const d = new Promise((e) => {
            i = e;
          }),
          n = e.getSnapshot();
        return (
          parseTextBuffer.call(
            this,
            (t) => {
              (s = t),
                n.destroy(),
                s &&
                  ((s.input = e),
                  (s.getText = getTextFromTextBuffer),
                  (s.language = this.getLanguage())),
                i(s);
            },
            n,
            t,
            r,
            a,
          ),
          s || d
        );
      }),
      (Parser.prototype.parseTextBufferSync = function (
        e,
        t,
        { includedRanges: a } = {},
      ) {
        const r = e.getSnapshot(),
          s = parseTextBufferSync.call(this, r, t, a);
        return (
          s &&
            ((s.input = e),
            (s.getText = getTextFromTextBuffer),
            (s.language = this.getLanguage())),
          r.destroy(),
          s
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
      const { input: a } = this;
      let r = '';
      const s = t - e;
      for (; r.length < s; ) {
        r += a(e + r.length);
      }
      return r.substr(0, s);
    }
    function getTextFromTextBuffer({ startPosition: e, endPosition: t }) {
      return this.input.getTextInRange({ start: e, end: t });
    }
    (Query.prototype._init = function () {
      const e = this._getPredicates(),
        t = e.length,
        a = new Array(t),
        r = new Array(t),
        s = new Array(t),
        i = new Array(t);
      for (let t = 0; t < e.length; t++) {
        i[t] = [];
        for (let d = 0; d < e[t].length; d++) {
          const n = e[t][d],
            o = n.length / 2;
          if (n[0] !== PREDICATE_STEP_TYPE.STRING)
            throw new Error('Predicates must begin with a literal value');
          const $ = n[1];
          let l = !0;
          switch ($) {
            case 'not-eq?':
              l = !1;
            case 'eq?':
              if (3 !== o)
                throw new Error(
                  'Wrong number of arguments to `#eq?` predicate. Expected 2, got ' +
                    (o - 1),
                );
              if (n[2] !== PREDICATE_STEP_TYPE.CAPTURE)
                throw new Error(
                  `First argument of \`#eq?\` predicate must be a capture. Got "${n[3]}"`,
                );
              if (n[4] === PREDICATE_STEP_TYPE.CAPTURE) {
                const e = n[3],
                  a = n[5];
                i[t].push(function (t) {
                  let r, s;
                  for (const i of t)
                    i.name === e && (r = i.node), i.name === a && (s = i.node);
                  return (
                    void 0 === r || void 0 === s || (r.text === s.text) === l
                  );
                });
              } else {
                const e = n[3],
                  a = n[5];
                i[t].push(function (t) {
                  for (const r of t)
                    if (r.name === e) return (r.node.text === a) === l;
                  return !0;
                });
              }
              break;
            case 'match?':
              if (3 !== o)
                throw new Error(
                  `Wrong number of arguments to \`#match?\` predicate. Expected 2, got ${
                    o - 1
                  }.`,
                );
              if (n[2] !== PREDICATE_STEP_TYPE.CAPTURE)
                throw new Error(
                  `First argument of \`#match?\` predicate must be a capture. Got "${n[3]}".`,
                );
              if (n[4] !== PREDICATE_STEP_TYPE.STRING)
                throw new Error(
                  `Second argument of \`#match?\` predicate must be a string. Got @${n[5]}.`,
                );
              const e = n[3],
                d = new RegExp(n[5]);
              i[t].push(function (t) {
                for (const a of t) if (a.name === e) return d.test(a.node.text);
                return !0;
              });
              break;
            case 'set!':
              if (o < 2 || o > 3)
                throw new Error(
                  `Wrong number of arguments to \`#set!\` predicate. Expected 1 or 2. Got ${
                    o - 1
                  }.`,
                );
              if (
                n.some((e, t) => t % 2 != 1 && e !== PREDICATE_STEP_TYPE.STRING)
              )
                throw new Error(
                  'Arguments to `#set!` predicate must be a strings.".',
                );
              a[t] || (a[t] = {}), (a[t][n[3]] = n[4] ? n[5] : null);
              break;
            case 'is?':
            case 'is-not?':
              if (o < 2 || o > 3)
                throw new Error(
                  `Wrong number of arguments to \`#${$}\` predicate. Expected 1 or 2. Got ${
                    o - 1
                  }.`,
                );
              if (
                n.some((e, t) => t % 2 != 1 && e !== PREDICATE_STEP_TYPE.STRING)
              )
                throw new Error(
                  `Arguments to \`#${$}\` predicate must be a strings.".`,
                );
              const h = 'is?' === $ ? r : s;
              h[t] || (h[t] = {}), (h[t][n[3]] = n[4] ? n[5] : null);
              break;
            default:
              throw new Error(`Unknown query predicate \`#${n[1]}\``);
          }
        }
      }
      (this.predicates = Object.freeze(i)),
        (this.setProperties = Object.freeze(a)),
        (this.assertedProperties = Object.freeze(r)),
        (this.refutedProperties = Object.freeze(s));
    }),
      (Query.prototype.matches = function (e, t = ZERO_POINT, a = ZERO_POINT) {
        marshalNode(e);
        const [r, s] = _matches.call(
            this,
            e.tree,
            t.row,
            t.column,
            a.row,
            a.column,
          ),
          i = unmarshalNodes(s, e.tree),
          d = [];
        let n = 0,
          o = 0;
        for (; n < r.length; ) {
          const e = r[n++],
            t = [];
          for (; n < r.length && 'string' == typeof r[n]; ) {
            const e = r[n++];
            t.push({ name: e, node: i[o++] });
          }
          if (this.predicates[e].every((e) => e(t))) {
            const a = { pattern: e, captures: t },
              r = this.setProperties[e],
              s = this.assertedProperties[e],
              i = this.refutedProperties[e];
            r && (a.setProperties = r),
              s && (a.assertedProperties = s),
              i && (a.refutedProperties = i),
              d.push(a);
          }
        }
        return d;
      }),
      (Query.prototype.captures = function (e, t = ZERO_POINT, a = ZERO_POINT) {
        marshalNode(e);
        const [r, s] = _captures.call(
            this,
            e.tree,
            t.row,
            t.column,
            a.row,
            a.column,
          ),
          i = unmarshalNodes(s, e.tree),
          d = [];
        let n = 0,
          o = 0;
        for (; n < r.length; ) {
          const e = r[n++],
            t = r[n++],
            a = [];
          for (; n < r.length && 'string' == typeof r[n]; ) {
            const e = r[n++];
            a.push({ name: e, node: i[o++] });
          }
          if (this.predicates[e].every((e) => e(a))) {
            const r = a[t],
              s = this.setProperties[e],
              i = this.assertedProperties[e],
              n = this.refutedProperties[e];
            s && (r.setProperties = s),
              i && (r.assertedProperties = i),
              n && (r.refutedProperties = n),
              d.push(r);
          }
        }
        return d;
      });
    const { pointTransferArray: pointTransferArray } = binding,
      NODE_FIELD_COUNT = 6,
      ERROR_TYPE_ID = 65535;
    function getID(e, t) {
      const a = BigInt(e[t]);
      return (BigInt(e[t + 1]) << 32n) + a;
    }
    function unmarshalNode(e, t, a = 0, r = null) {
      if ('object' == typeof e) {
        return e;
      }
      const s = e,
        i = s === ERROR_TYPE_ID ? SyntaxNode : t.language.nodeSubclasses[s],
        { nodeTransferArray: d } = binding,
        n = getID(d, a);
      if (0n === n) return null;
      let o;
      if (r && (o = r.get(n))) return o;
      const $ = new i(t);
      for (let e = 0; e < NODE_FIELD_COUNT; e++) $[e] = d[a + e];
      return r ? r.set(n, $) : t._cacheNode($), $;
    }
    function unmarshalNodes(e, t) {
      const a = new Map();
      let r = 0;
      for (let s = 0, { length: i } = e; s < i; s++) {
        const i = unmarshalNode(e[s], t, r, a);
        i !== e[s] && ((e[s] = i), (r += NODE_FIELD_COUNT));
      }
      return t._cacheNodes(Array.from(a.values())), e;
    }
    function marshalNode(e) {
      const { nodeTransferArray: t } = binding;
      for (let a = 0; a < NODE_FIELD_COUNT; a++) t[a] = e[a];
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
                const a = camelCase(e) + 'Nodes';
                fieldNames.push(a),
                  (classBody +=
                    `\n            get ${a}() {\n              marshalNode(this);\n              return unmarshalNodes(NodeMethods.childNodesForFieldId(this.tree, ${t}), this.tree);\n            }\n          `.replace(
                      /\s+/g,
                      ' ',
                    ) + '\n');
              } else {
                const a = camelCase(e, !1) + 'Node';
                fieldNames.push(a),
                  (classBody +=
                    `\n            get ${a}() {\n              marshalNode(this);\n              return unmarshalNode(NodeMethods.childNodeForFieldId(this.tree, ${t}), this.tree);\n            }\n          `.replace(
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
  parcelRequire.register('9Mj8t', function (e, t) {
    e.exports = JSON.parse(
      '[{"type":"declaration","named":true,"subtypes":[{"type":"class_declaration","named":true},{"type":"function_declaration","named":true},{"type":"generator_function_declaration","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]},{"type":"expression","named":true,"subtypes":[{"type":"assignment_expression","named":true},{"type":"augmented_assignment_expression","named":true},{"type":"await_expression","named":true},{"type":"binary_expression","named":true},{"type":"jsx_element","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"new_expression","named":true},{"type":"primary_expression","named":true},{"type":"ternary_expression","named":true},{"type":"unary_expression","named":true},{"type":"update_expression","named":true},{"type":"yield_expression","named":true}]},{"type":"pattern","named":true,"subtypes":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true},{"type":"rest_pattern","named":true}]},{"type":"primary_expression","named":true,"subtypes":[{"type":"array","named":true},{"type":"arrow_function","named":true},{"type":"call_expression","named":true},{"type":"class","named":true},{"type":"false","named":true},{"type":"function","named":true},{"type":"generator_function","named":true},{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"meta_property","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"object","named":true},{"type":"parenthesized_expression","named":true},{"type":"regex","named":true},{"type":"string","named":true},{"type":"subscript_expression","named":true},{"type":"super","named":true},{"type":"template_string","named":true},{"type":"this","named":true},{"type":"true","named":true},{"type":"undefined","named":true}]},{"type":"statement","named":true,"subtypes":[{"type":"break_statement","named":true},{"type":"continue_statement","named":true},{"type":"debugger_statement","named":true},{"type":"declaration","named":true},{"type":"do_statement","named":true},{"type":"empty_statement","named":true},{"type":"export_statement","named":true},{"type":"expression_statement","named":true},{"type":"for_in_statement","named":true},{"type":"for_statement","named":true},{"type":"if_statement","named":true},{"type":"import_statement","named":true},{"type":"labeled_statement","named":true},{"type":"return_statement","named":true},{"type":"statement_block","named":true},{"type":"switch_statement","named":true},{"type":"throw_statement","named":true},{"type":"try_statement","named":true},{"type":"while_statement","named":true},{"type":"with_statement","named":true}]},{"type":"arguments","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"arrow_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":false,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"augmented_assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"await_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"binary_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!=","named":false},{"type":"!==","named":false},{"type":"%","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"/","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>>","named":false},{"type":"??","named":false},{"type":"^","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"|","named":false},{"type":"||","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"break_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"call_expression","named":true,"fields":{"arguments":{"multiple":false,"required":true,"types":[{"type":"arguments","named":true},{"type":"template_string","named":true}]},"function":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"catch_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]}}},{"type":"class","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_body","named":true,"fields":{"member":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"public_field_definition","named":true}]}}},{"type":"class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_heritage","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"computed_property_name","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"continue_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"debugger_statement","named":true,"fields":{}},{"type":"decorator","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true}]}},{"type":"do_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"else_clause","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"empty_statement","named":true,"fields":{}},{"type":"export_clause","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"export_specifier","named":true}]}},{"type":"export_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}}},{"type":"export_statement","named":true,"fields":{"declaration":{"multiple":false,"required":false,"types":[{"type":"declaration","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"export_clause","named":true}]}},{"type":"expression_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"finally_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"for_in_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"for_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true}]},"increment":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"initializer":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]}}},{"type":"formal_parameters","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"generator_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"generator_function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"if_statement","named":true,"fields":{"alternative":{"multiple":false,"required":false,"types":[{"type":"else_clause","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}}},{"type":"import","named":true,"fields":{}},{"type":"import_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"named_imports","named":true},{"type":"namespace_import","named":true}]}},{"type":"import_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}}},{"type":"import_statement","named":true,"fields":{"source":{"multiple":false,"required":true,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"import_clause","named":true}]}},{"type":"jsx_attribute","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_namespace_name","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},{"type":"jsx_closing_element","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"nested_identifier","named":true}]}}},{"type":"jsx_element","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_closing_element","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_opening_element","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true},{"type":"spread_element","named":true}]}},{"type":"jsx_fragment","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_namespace_name","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"jsx_opening_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"nested_identifier","named":true}]}}},{"type":"jsx_self_closing_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"nested_identifier","named":true}]}}},{"type":"labeled_statement","named":true,"fields":{"label":{"multiple":false,"required":true,"types":[{"type":"statement_identifier","named":true}]}},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"lexical_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"member_expression","named":true,"fields":{"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"property":{"multiple":false,"required":true,"types":[{"type":"property_identifier","named":true}]}}},{"type":"meta_property","named":true,"fields":{}},{"type":"method_definition","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"named_imports","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"import_specifier","named":true}]}},{"type":"namespace_import","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"nested_identifier","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true}]}},{"type":"new_expression","named":true,"fields":{"arguments":{"multiple":false,"required":false,"types":[{"type":"arguments","named":true}]},"constructor":{"multiple":false,"required":true,"types":[{"type":"primary_expression","named":true}]}}},{"type":"object","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"pair","named":true},{"type":"shorthand_property_identifier","named":true},{"type":"spread_element","named":true}]}},{"type":"object_assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"object_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"object_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"object_assignment_pattern","named":true},{"type":"pair_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]}},{"type":"pair","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"pair_pattern","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]}}},{"type":"parenthesized_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"program","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"hash_bang_line","named":true},{"type":"statement","named":true}]}},{"type":"public_field_definition","named":true,"fields":{"property":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"regex","named":true,"fields":{"flags":{"multiple":false,"required":false,"types":[{"type":"regex_flags","named":true}]},"pattern":{"multiple":false,"required":true,"types":[{"type":"regex_pattern","named":true}]}}},{"type":"rest_pattern","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]}},{"type":"return_statement","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"sequence_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"spread_element","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"statement_block","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true}]}},{"type":"subscript_expression","named":true,"fields":{"index":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"switch_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"switch_case","named":true},{"type":"switch_default","named":true}]}},{"type":"switch_case","named":true,"fields":{"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"switch_default","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"switch_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"switch_body","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"template_string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"template_substitution","named":true}]}},{"type":"template_substitution","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"ternary_expression","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"throw_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"try_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"finalizer":{"multiple":false,"required":false,"types":[{"type":"finally_clause","named":true}]},"handler":{"multiple":false,"required":false,"types":[{"type":"catch_clause","named":true}]}}},{"type":"unary_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"delete","named":false},{"type":"typeof","named":false},{"type":"void","named":false},{"type":"~","named":false}]}}},{"type":"update_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"++","named":false},{"type":"--","named":false}]}}},{"type":"variable_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"variable_declarator","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"while_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"with_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"yield_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"!","named":false},{"type":"!=","named":false},{"type":"!==","named":false},{"type":"\\"","named":false},{"type":"${","named":false},{"type":"%","named":false},{"type":"%=","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"\'","named":false},{"type":"(","named":false},{"type":")","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+","named":false},{"type":"++","named":false},{"type":"+=","named":false},{"type":",","named":false},{"type":"-","named":false},{"type":"--","named":false},{"type":"-=","named":false},{"type":".","named":false},{"type":"...","named":false},{"type":"/","named":false},{"type":"/=","named":false},{"type":":","named":false},{"type":";","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<<=","named":false},{"type":"<=","named":false},{"type":"=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":"=>","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>=","named":false},{"type":">>>","named":false},{"type":">>>=","named":false},{"type":"?","named":false},{"type":"?.","named":false},{"type":"??","named":false},{"type":"??=","named":false},{"type":"@","named":false},{"type":"[","named":false},{"type":"]","named":false},{"type":"^","named":false},{"type":"^=","named":false},{"type":"`","named":false},{"type":"as","named":false},{"type":"async","named":false},{"type":"await","named":false},{"type":"break","named":false},{"type":"case","named":false},{"type":"catch","named":false},{"type":"class","named":false},{"type":"comment","named":true},{"type":"const","named":false},{"type":"continue","named":false},{"type":"debugger","named":false},{"type":"default","named":false},{"type":"delete","named":false},{"type":"do","named":false},{"type":"else","named":false},{"type":"escape_sequence","named":true},{"type":"export","named":false},{"type":"extends","named":false},{"type":"false","named":true},{"type":"finally","named":false},{"type":"for","named":false},{"type":"from","named":false},{"type":"function","named":false},{"type":"get","named":false},{"type":"hash_bang_line","named":true},{"type":"identifier","named":true},{"type":"if","named":false},{"type":"import","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"jsx_text","named":true},{"type":"let","named":false},{"type":"new","named":false},{"type":"null","named":true},{"type":"number","named":true},{"type":"of","named":false},{"type":"property_identifier","named":true},{"type":"regex_flags","named":true},{"type":"regex_pattern","named":true},{"type":"return","named":false},{"type":"set","named":false},{"type":"shorthand_property_identifier","named":true},{"type":"shorthand_property_identifier_pattern","named":true},{"type":"statement_identifier","named":true},{"type":"static","named":false},{"type":"super","named":true},{"type":"switch","named":false},{"type":"target","named":false},{"type":"this","named":true},{"type":"throw","named":false},{"type":"true","named":true},{"type":"try","named":false},{"type":"typeof","named":false},{"type":"undefined","named":true},{"type":"var","named":false},{"type":"void","named":false},{"type":"while","named":false},{"type":"with","named":false},{"type":"yield","named":false},{"type":"{","named":false},{"type":"|","named":false},{"type":"|=","named":false},{"type":"||","named":false},{"type":"||=","named":false},{"type":"}","named":false},{"type":"~","named":false}]',
    );
  });
var $cT3hc = parcelRequire('cT3hc'),
  $0d55d9cfb7ed619d$exports = {};
try {
  $0d55d9cfb7ed619d$exports = $0d55d9cfb7ed619d$import$5d9471d1aad5e0ff;
} catch (e) {
  if ('MODULE_NOT_FOUND' !== e.code) throw e;
  try {
    $0d55d9cfb7ed619d$exports = $0d55d9cfb7ed619d$import$af8b7da1c9112b10;
  } catch (t) {
    if ('MODULE_NOT_FOUND' !== t.code) throw t;
    throw e;
  }
}
try {
  $0d55d9cfb7ed619d$exports.nodeTypeInfo = parcelRequire('9Mj8t');
} catch (e) {}
const $394c362111c05ced$export$9087f1a05b437404 = async (e) =>
    new Promise((t) => {
      (0, $7bVUU$nodechild_process.exec)(e, (e, a, r) => {
        if (e) return console.log(`error: ${e.message}`, r), void t(!1);
        console.debug(`stdout: ${a}`),
          console.log('script executed succesfully'),
          t(a);
      });
    }),
  $9ed1a9793ead15f8$var$parser = new ($parcel$interopDefault($cT3hc))();
$9ed1a9793ead15f8$var$parser.setLanguage(
  $parcel$interopDefault($0d55d9cfb7ed619d$exports),
);
const $9ed1a9793ead15f8$var$MAX_ITERATIONS = 500,
  $9ed1a9793ead15f8$var$TEST_COMMAND =
    process.env.TEST_COMMAND || 'pnpm test:mutation',
  $9ed1a9793ead15f8$export$94d46e3680b411b6 = (e, t) => {
    console.log('mutating', e);
    const a = $9ed1a9793ead15f8$var$parser.parse(t),
      r = a.rootNode.walk();
    if (
      (r.reset(a.rootNode),
      r.gotoFirstChildForIndex(e.index),
      'binary_expression' === e.type)
    ) {
      const e = r.nodeText,
        a = r.nodeText.replace('===', '!=='),
        s = t.replace(e, a);
      return (
        console.log('mutated source code', a),
        { mutatedStatement: a, mutatedSourceCode: s, originalStatement: e }
      );
    }
    return console.log('no possible mutation for ', e, 'should be skipped'), {};
  },
  $9ed1a9793ead15f8$export$3de0d8a7e2a67195 = (e) => {
    console.log('identifyng mutations in', e);
    const t = $9ed1a9793ead15f8$var$parser.parse(e),
      a = [],
      r = t.walk();
    r.gotoFirstChild();
    let s = 0;
    do {
      if ('binary_expression' === r.currentNode.type) {
        const e = {
            type: r.currentNode.type,
            text: r.nodeText,
            index: r.currentNode.startIndex,
          },
          t = $9ed1a9793ead15f8$var$getMutationHash(e);
        a.push({ id: t, ...e }), console.log('identified mutation', e);
      }
      if (!r.gotoFirstChild() && !r.gotoNextSibling()) {
        do {
          r.gotoParent(),
            r.currentNode.nextSibling &&
              console.debug(
                'has siblings ?',
                Boolean(r.currentNode.nextSibling),
              );
        } while (
          s++ < $9ed1a9793ead15f8$var$MAX_ITERATIONS &&
          !r.currentNode.nextSibling &&
          r.currentNode !== t.rootNode
        );
        r.gotoNextSibling();
      }
    } while (
      s++ < $9ed1a9793ead15f8$var$MAX_ITERATIONS &&
      r.currentNode !== t.rootNode
    );
    return console.debug('loop took', s, 'iterations found mutations', a), a;
  },
  $9ed1a9793ead15f8$var$getMutationHash = (e) =>
    $parcel$interopDefault($7bVUU$nodecrypto)
      .createHash('md5')
      .update(`${e.index}-${e.fileName}-${e.type}-${e.text}`)
      .digest('hex'),
  $9ed1a9793ead15f8$export$662128ae2b41f8c4 = async (e) => {
    console.log('running mutation', e);
    const { fileName: t } = e,
      a = $parcel$interopDefault($7bVUU$nodefs).readFileSync(t, 'utf8'),
      { mutatedStatement: r, mutatedSourceCode: s } =
        $9ed1a9793ead15f8$export$94d46e3680b411b6(e, a);
    if (!s) return e;
    $parcel$interopDefault($7bVUU$nodefs).writeFileSync(t, s),
      console.log('running tests for mutation', e);
    const i = await $394c362111c05ced$export$9087f1a05b437404(
      $9ed1a9793ead15f8$var$TEST_COMMAND,
    );
    return (
      (e.mutationTested = !0),
      (e.mutatedStatement = r),
      $parcel$interopDefault($7bVUU$nodefs).writeFileSync(t, a),
      i
        ? (console.log('test succeeded, added surviving mutation'),
          { ...e, mutationSurvived: !0 })
        : (console.log('some test failed, mutation was killed'),
          { ...e, mutationSurvived: !1 })
    );
  },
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
  $6be7fdedcc278f38$export$b443de428723626 = (e) =>
    `Mutation location: ${e.fileName} - ${e.index}\n\nOriginal statement: "${e.text}"\n\nMutated code:\n\n  ${e.mutatedStatement}\n\n`.replaceAll(
      '"',
      "'",
    ),
  $f01ac2257014783f$var$CREATE_ISSUES = 'true' === process.env.CREATE_ISSUES,
  $f01ac2257014783f$export$9092d3cc2535bc46 = async (e) => {
    const t = await $394c362111c05ced$export$9087f1a05b437404(
      'gh issue list --state open',
    );
    console.log('existingIssues', t.split('\n'));
    for (const a of t.split('\n')) {
      const t = Object.keys(e).some((e) => a.includes(e));
      if ((console.log(a, t), a))
        if (t) {
          const t = Object.keys(e).find((e) => a.includes(e)),
            r = a.split('\t')[0];
          console.log(`issue ${r} exists for mutation`, e[t]),
            console.log(
              'updating issue with latest form of body',
              $6be7fdedcc278f38$export$b443de428723626(e[t]),
            ),
            await $394c362111c05ced$export$9087f1a05b437404(
              `gh issue edit ${r} --body "${$6be7fdedcc278f38$export$b443de428723626(
                e[t],
              )}"`,
            );
        } else {
          console.log(
            'issue has key which does not exist as mutation, deleting',
          );
          const e = a.split('\t')[0];
          await $394c362111c05ced$export$9087f1a05b437404(
            `gh issue close ${e}`,
          );
        }
    }
  },
  $f01ac2257014783f$export$f79202d882741b4a = async (e) => {
    console.log('processing mutation results', e);
    for (const t of Object.values(e).filter(({ mutationSurvived: e }) => e)) {
      if (t.issueCreated) {
        console.log('issue', t.issueCreated, 'already exists');
        continue;
      }
      console.log(
        'creating issue for',
        t,
        $6be7fdedcc278f38$export$b443de428723626(t),
      );
      const a = $f01ac2257014783f$var$CREATE_ISSUES
        ? await $394c362111c05ced$export$9087f1a05b437404(
            `gh issue create --title "Mutation survived in ${t.fileName} (${
              t.id
            })" --body "${$6be7fdedcc278f38$export$b443de428723626(
              t,
            )}" --assignee gvdp`,
          )
        : `Dummy issue ${t.id}`;
      if (((e[t.id] = { ...t, issueCreated: a }), a)) {
        console.log('created issue', a);
        break;
      }
      throw new Error('Creating github issue failed');
    }
    return e;
  };
var $9c302df6337b9c1b$exports = {},
  $1cc36badb7e9491b$exports = {};
function $1cc36badb7e9491b$var$balanced(e, t, a) {
  e instanceof RegExp && (e = $1cc36badb7e9491b$var$maybeMatch(e, a)),
    t instanceof RegExp && (t = $1cc36badb7e9491b$var$maybeMatch(t, a));
  var r = $1cc36badb7e9491b$var$range(e, t, a);
  return (
    r && {
      start: r[0],
      end: r[1],
      pre: a.slice(0, r[0]),
      body: a.slice(r[0] + e.length, r[1]),
      post: a.slice(r[1] + t.length),
    }
  );
}
function $1cc36badb7e9491b$var$maybeMatch(e, t) {
  var a = t.match(e);
  return a ? a[0] : null;
}
function $1cc36badb7e9491b$var$range(e, t, a) {
  var r,
    s,
    i,
    d,
    n,
    o = a.indexOf(e),
    $ = a.indexOf(t, o + 1),
    l = o;
  if (o >= 0 && $ > 0) {
    if (e === t) return [o, $];
    for (r = [], i = a.length; l >= 0 && !n; )
      l == o
        ? (r.push(l), (o = a.indexOf(e, l + 1)))
        : 1 == r.length
        ? (n = [r.pop(), $])
        : ((s = r.pop()) < i && ((i = s), (d = $)), ($ = a.indexOf(t, l + 1))),
        (l = o < $ && o >= 0 ? o : $);
    r.length && (n = [i, d]);
  }
  return n;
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
    a = $1cc36badb7e9491b$exports('{', '}', e);
  if (!a) return e.split(',');
  var r = a.pre,
    s = a.body,
    i = a.post,
    d = r.split(',');
  d[d.length - 1] += '{' + s + '}';
  var n = $9c302df6337b9c1b$var$parseCommaParts(i);
  return (
    i.length && ((d[d.length - 1] += n.shift()), d.push.apply(d, n)),
    t.push.apply(t, d),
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
  var a = [],
    r = $1cc36badb7e9491b$exports('{', '}', e);
  if (!r) return [e];
  var s = r.pre,
    i = r.post.length ? $9c302df6337b9c1b$var$expand(r.post, !1) : [''];
  if (/\$$/.test(r.pre))
    for (var d = 0; d < i.length; d++) {
      var n = s + '{' + r.body + '}' + i[d];
      a.push(n);
    }
  else {
    var o,
      $,
      l = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(r.body),
      h = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(r.body),
      c = l || h,
      p = r.body.indexOf(',') >= 0;
    if (!c && !p)
      return r.post.match(/,.*\}/)
        ? $9c302df6337b9c1b$var$expand(
            (e =
              r.pre + '{' + r.body + $9c302df6337b9c1b$var$escClose + r.post),
          )
        : [e];
    if (c) o = r.body.split(/\.\./);
    else if (
      1 === (o = $9c302df6337b9c1b$var$parseCommaParts(r.body)).length &&
      1 ===
        (o = $9c302df6337b9c1b$var$expand(o[0], !1).map(
          $9c302df6337b9c1b$var$embrace,
        )).length
    )
      return i.map(function (e) {
        return r.pre + o[0] + e;
      });
    if (c) {
      var f = $9c302df6337b9c1b$var$numeric(o[0]),
        u = $9c302df6337b9c1b$var$numeric(o[1]),
        m = Math.max(o[0].length, o[1].length),
        b = 3 == o.length ? Math.abs($9c302df6337b9c1b$var$numeric(o[2])) : 1,
        y = $9c302df6337b9c1b$var$lte;
      u < f && ((b *= -1), (y = $9c302df6337b9c1b$var$gte));
      var v = o.some($9c302df6337b9c1b$var$isPadded);
      $ = [];
      for (var g = f; y(g, u); g += b) {
        var E;
        if (h) '\\' === (E = String.fromCharCode(g)) && (E = '');
        else if (((E = String(g)), v)) {
          var x = m - E.length;
          if (x > 0) {
            var S = new Array(x + 1).join('0');
            E = g < 0 ? '-' + S + E.slice(1) : S + E;
          }
        }
        $.push(E);
      }
    } else {
      $ = [];
      for (var w = 0; w < o.length; w++)
        $.push.apply($, $9c302df6337b9c1b$var$expand(o[w], !1));
    }
    for (w = 0; w < $.length; w++)
      for (d = 0; d < i.length; d++) {
        n = s + $[w] + i[d];
        (!t || c || n) && a.push(n);
      }
  }
  return a;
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
    const a = t;
    if ('[' !== e.charAt(a)) throw new Error('not in a brace expression');
    const r = [],
      s = [];
    let i = a + 1,
      d = !1,
      n = !1,
      o = !1,
      $ = !1,
      l = a,
      h = '';
    e: for (; i < e.length; ) {
      const t = e.charAt(i);
      if (('!' !== t && '^' !== t) || i !== a + 1) {
        if (']' === t && d && !o) {
          l = i + 1;
          break;
        }
        if (((d = !0), '\\' !== t || o)) {
          if ('[' === t && !o)
            for (const [t, [d, o, $]] of Object.entries(
              $7ab59614c1db5253$var$posixClasses,
            ))
              if (e.startsWith(t, i)) {
                if (h) return ['$.', !1, e.length - a, !0];
                (i += t.length), $ ? s.push(d) : r.push(d), (n = n || o);
                continue e;
              }
          (o = !1),
            h
              ? (t > h
                  ? r.push(
                      $7ab59614c1db5253$var$braceEscape(h) +
                        '-' +
                        $7ab59614c1db5253$var$braceEscape(t),
                    )
                  : t === h && r.push($7ab59614c1db5253$var$braceEscape(t)),
                (h = ''),
                i++)
              : e.startsWith('-]', i + 1)
              ? (r.push($7ab59614c1db5253$var$braceEscape(t + '-')), (i += 2))
              : e.startsWith('-', i + 1)
              ? ((h = t), (i += 2))
              : (r.push($7ab59614c1db5253$var$braceEscape(t)), i++);
        } else (o = !0), i++;
      } else ($ = !0), i++;
    }
    if (l < i) return ['', !1, 0, !1];
    if (!r.length && !s.length) return ['$.', !1, e.length - a, !0];
    if (0 === s.length && 1 === r.length && /^\\?.$/.test(r[0]) && !$) {
      const e = 2 === r[0].length ? r[0].slice(-1) : r[0];
      return [$7ab59614c1db5253$var$regexpEscape(e), !1, l - a, !1];
    }
    const c =
        '[' + ($ ? '^' : '') + $7ab59614c1db5253$var$rangesToString(r) + ']',
      p = '[' + ($ ? '' : '^') + $7ab59614c1db5253$var$rangesToString(s) + ']';
    return [
      r.length && s.length ? '(' + c + '|' + p + ')' : r.length ? c : p,
      n,
      l - a,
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
  #a = !1;
  #r = [];
  #s;
  #i;
  #d;
  #n = !1;
  #o;
  #$;
  #l = !1;
  constructor(e, t, a = {}) {
    (this.type = e),
      e && (this.#t = !0),
      (this.#s = t),
      (this.#e = this.#s ? this.#s.#e : this),
      (this.#o = this.#e === this ? a : this.#e.#o),
      (this.#d = this.#e === this ? [] : this.#e.#d),
      '!' !== e || this.#e.#n || this.#d.push(this),
      (this.#i = this.#s ? this.#s.#r.length : 0);
  }
  get hasMagic() {
    if (void 0 !== this.#t) return this.#t;
    for (const e of this.#r)
      if ('string' != typeof e && (e.type || e.hasMagic)) return (this.#t = !0);
    return this.#t;
  }
  toString() {
    return void 0 !== this.#$
      ? this.#$
      : this.type
      ? (this.#$ =
          this.type + '(' + this.#r.map((e) => String(e)).join('|') + ')')
      : (this.#$ = this.#r.map((e) => String(e)).join(''));
  }
  #h() {
    if (this !== this.#e) throw new Error('should only call on root');
    if (this.#n) return this;
    let e;
    for (this.toString(), this.#n = !0; (e = this.#d.pop()); ) {
      if ('!' !== e.type) continue;
      let t = e,
        a = t.#s;
      for (; a; ) {
        for (let r = t.#i + 1; !a.type && r < a.#r.length; r++)
          for (const t of e.#r) {
            if ('string' == typeof t)
              throw new Error('string part in extglob AST??');
            t.copyIn(a.#r[r]);
          }
        (t = a), (a = t.#s);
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
        this.#r.push(t);
      }
  }
  toJSON() {
    const e =
      null === this.type
        ? this.#r.slice().map((e) => ('string' == typeof e ? e : e.toJSON()))
        : [this.type, ...this.#r.map((e) => e.toJSON())];
    return (
      this.isStart() && !this.type && e.unshift([]),
      this.isEnd() &&
        (this === this.#e || (this.#e.#n && '!' === this.#s?.type)) &&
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
      const a = e.#r[t];
      if (
        !(
          a instanceof $3b0b72abd2ede558$export$f65a2bad84928952 &&
          '!' === a.type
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
    const e = this.#s ? this.#s.#r.length : 0;
    return this.#i === e - 1;
  }
  copyIn(e) {
    'string' == typeof e ? this.push(e) : this.push(e.clone(this));
  }
  clone(e) {
    const t = new $3b0b72abd2ede558$export$f65a2bad84928952(this.type, e);
    for (const e of this.#r) t.copyIn(e);
    return t;
  }
  static #c(e, t, a, r) {
    let s = !1,
      i = !1,
      d = -1,
      n = !1;
    if (null === t.type) {
      let o = a,
        $ = '';
      for (; o < e.length; ) {
        const a = e.charAt(o++);
        if (s || '\\' === a) (s = !s), ($ += a);
        else if (i)
          o === d + 1
            ? ('^' !== a && '!' !== a) || (n = !0)
            : ']' !== a || (o === d + 2 && n) || (i = !1),
            ($ += a);
        else if ('[' !== a)
          if (
            r.noext ||
            !$3b0b72abd2ede558$var$isExtglobType(a) ||
            '(' !== e.charAt(o)
          )
            $ += a;
          else {
            t.push($), ($ = '');
            const s = new $3b0b72abd2ede558$export$f65a2bad84928952(a, t);
            (o = $3b0b72abd2ede558$export$f65a2bad84928952.#c(e, s, o, r)),
              t.push(s);
          }
        else (i = !0), (d = o), (n = !1), ($ += a);
      }
      return t.push($), o;
    }
    let o = a + 1,
      $ = new $3b0b72abd2ede558$export$f65a2bad84928952(null, t);
    const l = [];
    let h = '';
    for (; o < e.length; ) {
      const a = e.charAt(o++);
      if (s || '\\' === a) (s = !s), (h += a);
      else if (i)
        o === d + 1
          ? ('^' !== a && '!' !== a) || (n = !0)
          : ']' !== a || (o === d + 2 && n) || (i = !1),
          (h += a);
      else if ('[' !== a)
        if ($3b0b72abd2ede558$var$isExtglobType(a) && '(' === e.charAt(o)) {
          $.push(h), (h = '');
          const t = new $3b0b72abd2ede558$export$f65a2bad84928952(a, $);
          $.push(t),
            (o = $3b0b72abd2ede558$export$f65a2bad84928952.#c(e, t, o, r));
        } else if ('|' !== a) {
          if (')' === a)
            return (
              '' === h && 0 === t.#r.length && (t.#l = !0),
              $.push(h),
              (h = ''),
              t.push(...l, $),
              o
            );
          h += a;
        } else
          $.push(h),
            (h = ''),
            l.push($),
            ($ = new $3b0b72abd2ede558$export$f65a2bad84928952(null, t));
      else (i = !0), (d = o), (n = !1), (h += a);
    }
    return (t.type = null), (t.#t = void 0), (t.#r = [e.substring(a - 1)]), o;
  }
  static fromGlob(e, t = {}) {
    const a = new $3b0b72abd2ede558$export$f65a2bad84928952(null, void 0, t);
    return $3b0b72abd2ede558$export$f65a2bad84928952.#c(e, a, 0, t), a;
  }
  toMMPattern() {
    if (this !== this.#e) return this.#e.toMMPattern();
    const e = this.toString(),
      [t, a, r, s] = this.toRegExpSource();
    if (
      !(
        r ||
        this.#t ||
        (this.#o.nocase &&
          !this.#o.nocaseMagicOnly &&
          e.toUpperCase() !== e.toLowerCase())
      )
    )
      return a;
    const i = (this.#o.nocase ? 'i' : '') + (s ? 'u' : '');
    return Object.assign(new RegExp(`^${t}$`, i), { _src: t, _glob: e });
  }
  toRegExpSource() {
    if ((this.#e === this && this.#h(), !this.type)) {
      const e = this.isStart() && this.isEnd(),
        t = this.#r
          .map((t) => {
            const [a, r, s, i] =
              'string' == typeof t
                ? $3b0b72abd2ede558$export$f65a2bad84928952.#p(t, this.#t, e)
                : t.toRegExpSource();
            return (this.#t = this.#t || s), (this.#a = this.#a || i), a;
          })
          .join('');
      let a = '';
      if (this.isStart() && 'string' == typeof this.#r[0]) {
        if (
          !(
            1 === this.#r.length &&
            $3b0b72abd2ede558$var$justDots.has(this.#r[0])
          )
        ) {
          const e = $3b0b72abd2ede558$var$addPatternStart,
            r =
              (this.#o.dot && e.has(t.charAt(0))) ||
              (t.startsWith('\\.') && e.has(t.charAt(2))) ||
              (t.startsWith('\\.\\.') && e.has(t.charAt(4))),
            s = !this.#o.dot && e.has(t.charAt(0));
          a = r
            ? $3b0b72abd2ede558$var$startNoTraversal
            : s
            ? $3b0b72abd2ede558$var$startNoDot
            : '';
        }
      }
      let r = '';
      this.isEnd() && this.#e.#n && '!' === this.#s?.type && (r = '(?:$|\\/)');
      return [
        a + t + r,
        $c1f1f150d511627a$export$e8bacd2802a88316(t),
        (this.#t = !!this.#t),
        this.#a,
      ];
    }
    const e = '!' === this.type ? '(?:(?!(?:' : '(?:',
      t = this.#r
        .map((e) => {
          if ('string' == typeof e)
            throw new Error('string type in extglob ast??');
          const [t, a, r, s] = e.toRegExpSource();
          return (this.#a = this.#a || s), t;
        })
        .filter((e) => !(this.isStart() && this.isEnd() && !e))
        .join('|');
    if (this.isStart() && this.isEnd() && !t && '!' !== this.type) {
      const e = this.toString();
      return (
        (this.#r = [e]),
        (this.type = null),
        (this.#t = void 0),
        [e, $c1f1f150d511627a$export$e8bacd2802a88316(this.toString()), !1, !1]
      );
    }
    let a = '';
    if ('!' === this.type && this.#l)
      a =
        (this.isStart() && !this.#o.dot
          ? $3b0b72abd2ede558$var$startNoDot
          : '') + $3b0b72abd2ede558$var$starNoEmpty;
    else {
      a =
        e +
        t +
        ('!' === this.type
          ? '))' +
            (this.isStart() && !this.#o.dot
              ? $3b0b72abd2ede558$var$startNoDot
              : '') +
            $3b0b72abd2ede558$var$star +
            ')'
          : '@' === this.type
          ? ')'
          : `)${this.type}`);
    }
    return [
      a,
      $c1f1f150d511627a$export$e8bacd2802a88316(t),
      (this.#t = !!this.#t),
      this.#a,
    ];
  }
  static #p(e, t, a = !1) {
    let r = !1,
      s = '',
      i = !1;
    for (let d = 0; d < e.length; d++) {
      const n = e.charAt(d);
      if (r)
        (r = !1),
          (s += ($3b0b72abd2ede558$var$reSpecials.has(n) ? '\\' : '') + n);
      else if ('\\' !== n) {
        if ('[' === n) {
          const [a, r, n, o] = $7ab59614c1db5253$export$542081d93172af(e, d);
          if (n) {
            (s += a), (i = i || r), (d += n - 1), (t = t || o);
            continue;
          }
        }
        '*' !== n
          ? '?' !== n
            ? (s += $3b0b72abd2ede558$var$regExpEscape(n))
            : ((s += $3b0b72abd2ede558$var$qmark), (t = !0))
          : ((s +=
              a && '*' === e
                ? $3b0b72abd2ede558$var$starNoEmpty
                : $3b0b72abd2ede558$var$star),
            (t = !0));
      } else d === e.length - 1 ? (s += '\\\\') : (r = !0);
    }
    return [s, $c1f1f150d511627a$export$e8bacd2802a88316(e), !!t, i];
  }
}
const $2e5a9e6cfa92b559$export$4e7f196112fea3c5 = (
    e,
    { windowsPathsNoEscape: t = !1 } = {},
  ) =>
    t ? e.replace(/[?*()[\]]/g, '[$&]') : e.replace(/[?*()[\]\\]/g, '\\$&'),
  $d7caf7a69d0c032c$export$262af1bf5171b3a1 = (e, t, a = {}) => (
    $55691eba3b64ff49$export$fd15c38a89c33022(t),
    !(!a.nocomment && '#' === t.charAt(0)) &&
      new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(t, a).match(e)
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
    const a = $d7caf7a69d0c032c$var$qmarksTestNoExt([e]);
    return t
      ? ((t = t.toLowerCase()), (e) => a(e) && e.toLowerCase().endsWith(t))
      : a;
  },
  $d7caf7a69d0c032c$var$qmarksTestNocaseDot = ([e, t = '']) => {
    const a = $d7caf7a69d0c032c$var$qmarksTestNoExtDot([e]);
    return t
      ? ((t = t.toLowerCase()), (e) => a(e) && e.toLowerCase().endsWith(t))
      : a;
  },
  $d7caf7a69d0c032c$var$qmarksTestDot = ([e, t = '']) => {
    const a = $d7caf7a69d0c032c$var$qmarksTestNoExtDot([e]);
    return t ? (e) => a(e) && e.endsWith(t) : a;
  },
  $d7caf7a69d0c032c$var$qmarksTest = ([e, t = '']) => {
    const a = $d7caf7a69d0c032c$var$qmarksTestNoExt([e]);
    return t ? (e) => a(e) && e.endsWith(t) : a;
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
    (a) =>
      $d7caf7a69d0c032c$export$262af1bf5171b3a1(a, e, t);
$d7caf7a69d0c032c$export$262af1bf5171b3a1.filter =
  $d7caf7a69d0c032c$export$3dea766d36a8935f;
const $d7caf7a69d0c032c$var$ext = (e, t = {}) => Object.assign({}, e, t),
  $d7caf7a69d0c032c$export$ebe90cb607ad99e = (e) => {
    if (!e || 'object' != typeof e || !Object.keys(e).length)
      return $d7caf7a69d0c032c$export$262af1bf5171b3a1;
    const t = $d7caf7a69d0c032c$export$262af1bf5171b3a1;
    return Object.assign(
      (a, r, s = {}) => t(a, r, $d7caf7a69d0c032c$var$ext(e, s)),
      {
        Minimatch: class extends t.Minimatch {
          constructor(t, a = {}) {
            super(t, $d7caf7a69d0c032c$var$ext(e, a));
          }
          static defaults(a) {
            return t.defaults($d7caf7a69d0c032c$var$ext(e, a)).Minimatch;
          }
        },
        AST: class extends t.AST {
          constructor(t, a, r = {}) {
            super(t, a, $d7caf7a69d0c032c$var$ext(e, r));
          }
          static fromGlob(a, r = {}) {
            return t.AST.fromGlob(a, $d7caf7a69d0c032c$var$ext(e, r));
          }
        },
        unescape: (a, r = {}) => t.unescape(a, $d7caf7a69d0c032c$var$ext(e, r)),
        escape: (a, r = {}) => t.escape(a, $d7caf7a69d0c032c$var$ext(e, r)),
        filter: (a, r = {}) => t.filter(a, $d7caf7a69d0c032c$var$ext(e, r)),
        defaults: (a) => t.defaults($d7caf7a69d0c032c$var$ext(e, a)),
        makeRe: (a, r = {}) => t.makeRe(a, $d7caf7a69d0c032c$var$ext(e, r)),
        braceExpand: (a, r = {}) =>
          t.braceExpand(a, $d7caf7a69d0c032c$var$ext(e, r)),
        match: (a, r, s = {}) => t.match(a, r, $d7caf7a69d0c032c$var$ext(e, s)),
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
const $d7caf7a69d0c032c$export$4659b591c19bdf3d = (e, t, a = {}) => {
  const r = new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(t, a);
  return (
    (e = e.filter((e) => r.match(e))),
    r.options.nonull && !e.length && e.push(t),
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
    const a = this.globSet.map((e) => this.slashSplit(e));
    (this.globParts = this.preprocess(a)),
      this.debug(this.pattern, this.globParts);
    let r = this.globParts.map((e, t, a) => {
      if (this.isWindows && this.windowsNoMagicRoot) {
        const t = !(
            '' !== e[0] ||
            '' !== e[1] ||
            ('?' !== e[2] && $d7caf7a69d0c032c$var$globMagic.test(e[2])) ||
            $d7caf7a69d0c032c$var$globMagic.test(e[3])
          ),
          a = /^[a-z]:/i.test(e[0]);
        if (t)
          return [...e.slice(0, 4), ...e.slice(4).map((e) => this.parse(e))];
        if (a) return [e[0], ...e.slice(1).map((e) => this.parse(e))];
      }
      return e.map((e) => this.parse(e));
    });
    if (
      (this.debug(this.pattern, r),
      (this.set = r.filter((e) => -1 === e.indexOf(!1))),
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
        for (let a = 0; a < e[t].length; a++)
          '**' === e[t][a] && (e[t][a] = '*');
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
        let a = t;
        for (; '**' === e[a + 1]; ) a++;
        a !== t && e.splice(t, a - t);
      }
      return e;
    });
  }
  levelOneOptimize(e) {
    return e.map((e) =>
      0 ===
      (e = e.reduce((e, t) => {
        const a = e[e.length - 1];
        return '**' === t && '**' === a
          ? e
          : '..' === t && a && '..' !== a && '.' !== a && '**' !== a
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
        for (let a = 1; a < e.length - 1; a++) {
          const r = e[a];
          (1 === a && '' === r && '' === e[0]) ||
            ('.' !== r && '' !== r) ||
            ((t = !0), e.splice(a, 1), a--);
        }
        '.' !== e[0] ||
          2 !== e.length ||
          ('.' !== e[1] && '' !== e[1]) ||
          ((t = !0), e.pop());
      }
      let a = 0;
      for (; -1 !== (a = e.indexOf('..', a + 1)); ) {
        const r = e[a - 1];
        r &&
          '.' !== r &&
          '..' !== r &&
          '**' !== r &&
          ((t = !0), e.splice(a - 1, 2), (a -= 2));
      }
    } while (t);
    return 0 === e.length ? [''] : e;
  }
  firstPhasePreProcess(e) {
    let t = !1;
    do {
      t = !1;
      for (let a of e) {
        let r = -1;
        for (; -1 !== (r = a.indexOf('**', r + 1)); ) {
          let s = r;
          for (; '**' === a[s + 1]; ) s++;
          s > r && a.splice(r + 1, s - r);
          let i = a[r + 1];
          const d = a[r + 2],
            n = a[r + 3];
          if ('..' !== i) continue;
          if (!d || '.' === d || '..' === d || !n || '.' === n || '..' === n)
            continue;
          (t = !0), a.splice(r, 1);
          const o = a.slice(0);
          (o[r] = '**'), e.push(o), r--;
        }
        if (!this.preserveMultipleSlashes) {
          for (let e = 1; e < a.length - 1; e++) {
            const r = a[e];
            (1 === e && '' === r && '' === a[0]) ||
              ('.' !== r && '' !== r) ||
              ((t = !0), a.splice(e, 1), e--);
          }
          '.' !== a[0] ||
            2 !== a.length ||
            ('.' !== a[1] && '' !== a[1]) ||
            ((t = !0), a.pop());
        }
        let s = 0;
        for (; -1 !== (s = a.indexOf('..', s + 1)); ) {
          const e = a[s - 1];
          if (e && '.' !== e && '..' !== e && '**' !== e) {
            t = !0;
            const e = 1 === s && '**' === a[s + 1] ? ['.'] : [];
            a.splice(s - 1, 2, ...e), 0 === a.length && a.push(''), (s -= 2);
          }
        }
      }
    } while (t);
    return e;
  }
  secondPhasePreProcess(e) {
    for (let t = 0; t < e.length - 1; t++)
      for (let a = t + 1; a < e.length; a++) {
        const r = this.partsMatch(e[t], e[a], !this.preserveMultipleSlashes);
        r && ((e[t] = r), (e[a] = []));
      }
    return e.filter((e) => e.length);
  }
  partsMatch(e, t, a = !1) {
    let r = 0,
      s = 0,
      i = [],
      d = '';
    for (; r < e.length && s < t.length; )
      if (e[r] === t[s]) i.push('b' === d ? t[s] : e[r]), r++, s++;
      else if (a && '**' === e[r] && t[s] === e[r + 1]) i.push(e[r]), r++;
      else if (a && '**' === t[s] && e[r] === t[s + 1]) i.push(t[s]), s++;
      else if (
        '*' !== e[r] ||
        !t[s] ||
        (!this.options.dot && t[s].startsWith('.')) ||
        '**' === t[s]
      ) {
        if (
          '*' !== t[s] ||
          !e[r] ||
          (!this.options.dot && e[r].startsWith('.')) ||
          '**' === e[r]
        )
          return !1;
        if ('a' === d) return !1;
        (d = 'b'), i.push(t[s]), r++, s++;
      } else {
        if ('b' === d) return !1;
        (d = 'a'), i.push(e[r]), r++, s++;
      }
    return e.length === t.length && i;
  }
  parseNegate() {
    if (this.nonegate) return;
    const e = this.pattern;
    let t = !1,
      a = 0;
    for (let r = 0; r < e.length && '!' === e.charAt(r); r++) (t = !t), a++;
    a && (this.pattern = e.slice(a)), (this.negate = t);
  }
  matchOne(e, t, a = !1) {
    const r = this.options;
    if (this.isWindows) {
      const a =
          '' === e[0] &&
          '' === e[1] &&
          '?' === e[2] &&
          'string' == typeof e[3] &&
          /^[a-z]:$/i.test(e[3]),
        r =
          '' === t[0] &&
          '' === t[1] &&
          '?' === t[2] &&
          'string' == typeof t[3] &&
          /^[a-z]:$/i.test(t[3]);
      if (a && r) {
        const a = e[3],
          r = t[3];
        a.toLowerCase() === r.toLowerCase() && (e[3] = r);
      } else if (r && 'string' == typeof e[0]) {
        const a = t[3],
          r = e[0];
        a.toLowerCase() === r.toLowerCase() && ((t[3] = r), (t = t.slice(3)));
      } else if (a && 'string' == typeof t[0]) {
        const a = e[3];
        a.toLowerCase() === t[0].toLowerCase() &&
          ((t[0] = a), (e = e.slice(3)));
      }
    }
    const { optimizationLevel: s = 1 } = this.options;
    s >= 2 && (e = this.levelTwoFileOptimize(e)),
      this.debug('matchOne', this, { file: e, pattern: t }),
      this.debug('matchOne', e.length, t.length);
    for (
      var i = 0, d = 0, n = e.length, o = t.length;
      i < n && d < o;
      i++, d++
    ) {
      this.debug('matchOne loop');
      var $ = t[d],
        l = e[i];
      if ((this.debug(t, $, l), !1 === $)) return !1;
      if ($ === $d7caf7a69d0c032c$export$6c01ffe652e570ac) {
        this.debug('GLOBSTAR', [t, $, l]);
        var h = i,
          c = d + 1;
        if (c === o) {
          for (this.debug('** at the end'); i < n; i++)
            if (
              '.' === e[i] ||
              '..' === e[i] ||
              (!r.dot && '.' === e[i].charAt(0))
            )
              return !1;
          return !0;
        }
        for (; h < n; ) {
          var p = e[h];
          if (
            (this.debug('\nglobstar while', e, h, t, c, p),
            this.matchOne(e.slice(h), t.slice(c), a))
          )
            return this.debug('globstar found match!', h, n, p), !0;
          if ('.' === p || '..' === p || (!r.dot && '.' === p.charAt(0))) {
            this.debug('dot detected!', e, h, t, c);
            break;
          }
          this.debug('globstar swallow a segment, and continue'), h++;
        }
        return !(
          !a || (this.debug('\n>>> no match, partial?', e, h, t, c), h !== n)
        );
      }
      let s;
      if (
        ('string' == typeof $
          ? ((s = l === $), this.debug('string match', $, l, s))
          : ((s = $.test(l)), this.debug('pattern match', $, l, s)),
        !s)
      )
        return !1;
    }
    if (i === n && d === o) return !0;
    if (i === n) return a;
    if (d === o) return i === n - 1 && '' === e[i];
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
    let a,
      r = null;
    (a = e.match($d7caf7a69d0c032c$var$starRE))
      ? (r = t.dot
          ? $d7caf7a69d0c032c$var$starTestDot
          : $d7caf7a69d0c032c$var$starTest)
      : (a = e.match($d7caf7a69d0c032c$var$starDotExtRE))
      ? (r = (
          t.nocase
            ? t.dot
              ? $d7caf7a69d0c032c$var$starDotExtTestNocaseDot
              : $d7caf7a69d0c032c$var$starDotExtTestNocase
            : t.dot
            ? $d7caf7a69d0c032c$var$starDotExtTestDot
            : $d7caf7a69d0c032c$var$starDotExtTest
        )(a[1]))
      : (a = e.match($d7caf7a69d0c032c$var$qmarksRE))
      ? (r = (
          t.nocase
            ? t.dot
              ? $d7caf7a69d0c032c$var$qmarksTestNocaseDot
              : $d7caf7a69d0c032c$var$qmarksTestNocase
            : t.dot
            ? $d7caf7a69d0c032c$var$qmarksTestDot
            : $d7caf7a69d0c032c$var$qmarksTest
        )(a))
      : (a = e.match($d7caf7a69d0c032c$var$starDotStarRE))
      ? (r = t.dot
          ? $d7caf7a69d0c032c$var$starDotStarTestDot
          : $d7caf7a69d0c032c$var$starDotStarTest)
      : (a = e.match($d7caf7a69d0c032c$var$dotStarRE)) &&
        (r = $d7caf7a69d0c032c$var$dotStarTest);
    const s = $3b0b72abd2ede558$export$f65a2bad84928952
      .fromGlob(e, this.options)
      .toMMPattern();
    return r ? Object.assign(s, { test: r }) : s;
  }
  makeRe() {
    if (this.regexp || !1 === this.regexp) return this.regexp;
    const e = this.set;
    if (!e.length) return (this.regexp = !1), this.regexp;
    const t = this.options,
      a = t.noglobstar
        ? $d7caf7a69d0c032c$var$star
        : t.dot
        ? $d7caf7a69d0c032c$var$twoStarDot
        : $d7caf7a69d0c032c$var$twoStarNoDot,
      r = new Set(t.nocase ? ['i'] : []);
    let s = e
      .map((e) => {
        const t = e.map((e) => {
          if (e instanceof RegExp) for (const t of e.flags.split('')) r.add(t);
          return 'string' == typeof e
            ? $d7caf7a69d0c032c$var$regExpEscape(e)
            : e === $d7caf7a69d0c032c$export$6c01ffe652e570ac
            ? $d7caf7a69d0c032c$export$6c01ffe652e570ac
            : e._src;
        });
        return (
          t.forEach((e, r) => {
            const s = t[r + 1],
              i = t[r - 1];
            e === $d7caf7a69d0c032c$export$6c01ffe652e570ac &&
              i !== $d7caf7a69d0c032c$export$6c01ffe652e570ac &&
              (void 0 === i
                ? void 0 !== s &&
                  s !== $d7caf7a69d0c032c$export$6c01ffe652e570ac
                  ? (t[r + 1] = '(?:\\/|' + a + '\\/)?' + s)
                  : (t[r] = a)
                : void 0 === s
                ? (t[r - 1] = i + '(?:\\/|' + a + ')?')
                : s !== $d7caf7a69d0c032c$export$6c01ffe652e570ac &&
                  ((t[r - 1] = i + '(?:\\/|\\/' + a + '\\/)' + s),
                  (t[r + 1] = $d7caf7a69d0c032c$export$6c01ffe652e570ac)));
          }),
          t
            .filter((e) => e !== $d7caf7a69d0c032c$export$6c01ffe652e570ac)
            .join('/')
        );
      })
      .join('|');
    const [i, d] = e.length > 1 ? ['(?:', ')'] : ['', ''];
    (s = '^' + i + s + d + '$'), this.negate && (s = '^(?!' + s + ').+$');
    try {
      this.regexp = new RegExp(s, [...r].join(''));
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
    const a = this.options;
    this.isWindows && (e = e.split('\\').join('/'));
    const r = this.slashSplit(e);
    this.debug(this.pattern, 'split', r);
    const s = this.set;
    this.debug(this.pattern, 'set', s);
    let i = r[r.length - 1];
    if (!i) for (let e = r.length - 2; !i && e >= 0; e--) i = r[e];
    for (let e = 0; e < s.length; e++) {
      const d = s[e];
      let n = r;
      a.matchBase && 1 === d.length && (n = [i]);
      if (this.matchOne(n, d, t)) return !!a.flipNegate || !this.negate;
    }
    return !a.flipNegate && this.negate;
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
  $49199a572bc720bc$var$emitWarning = (e, t, a, r) => {
    'function' == typeof $49199a572bc720bc$var$PROCESS.emitWarning
      ? $49199a572bc720bc$var$PROCESS.emitWarning(e, t, a, r)
      : console.error(`[${a}] ${t}: ${e}`);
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
    const a = new $49199a572bc720bc$var$Stack(e, t);
    return ($49199a572bc720bc$var$Stack.#f = !1), a;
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
  #u;
  #m;
  #b;
  #y;
  #v;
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
  #g;
  #E;
  #x;
  #S;
  #w;
  #T;
  #N;
  #_;
  #D;
  #O;
  #R;
  #F;
  #I;
  #C;
  #A;
  #M;
  #L;
  static unsafeExposeInternals(e) {
    return {
      starts: e.#I,
      ttls: e.#C,
      sizes: e.#F,
      keyMap: e.#x,
      keyList: e.#S,
      valList: e.#w,
      next: e.#T,
      prev: e.#N,
      get head() {
        return e.#_;
      },
      get tail() {
        return e.#D;
      },
      free: e.#O,
      isBackgroundFetch: (t) => e.#P(t),
      backgroundFetch: (t, a, r, s) => e.#k(t, a, r, s),
      moveToTail: (t) => e.#U(t),
      indexes: (t) => e.#B(t),
      rindexes: (t) => e.#q(t),
      isStale: (t) => e.#z(t),
    };
  }
  get max() {
    return this.#u;
  }
  get maxSize() {
    return this.#m;
  }
  get calculatedSize() {
    return this.#E;
  }
  get size() {
    return this.#g;
  }
  get fetchMethod() {
    return this.#v;
  }
  get dispose() {
    return this.#b;
  }
  get disposeAfter() {
    return this.#y;
  }
  constructor(e) {
    const {
      max: t = 0,
      ttl: a,
      ttlResolution: r = 1,
      ttlAutopurge: s,
      updateAgeOnGet: i,
      updateAgeOnHas: d,
      allowStale: n,
      dispose: o,
      disposeAfter: $,
      noDisposeOnSet: l,
      noUpdateTTL: h,
      maxSize: c = 0,
      maxEntrySize: p = 0,
      sizeCalculation: f,
      fetchMethod: u,
      noDeleteOnFetchRejection: m,
      noDeleteOnStaleGet: b,
      allowStaleOnFetchRejection: y,
      allowStaleOnFetchAbort: v,
      ignoreFetchAbort: g,
    } = e;
    if (0 !== t && !$49199a572bc720bc$var$isPosInt(t))
      throw new TypeError('max option must be a nonnegative integer');
    const E = t ? $49199a572bc720bc$var$getUintArray(t) : Array;
    if (!E) throw new Error('invalid max value: ' + t);
    if (
      ((this.#u = t),
      (this.#m = c),
      (this.maxEntrySize = p || this.#m),
      (this.sizeCalculation = f),
      this.sizeCalculation)
    ) {
      if (!this.#m && !this.maxEntrySize)
        throw new TypeError(
          'cannot set sizeCalculation without setting maxSize or maxEntrySize',
        );
      if ('function' != typeof this.sizeCalculation)
        throw new TypeError('sizeCalculation set to non-function');
    }
    if (void 0 !== u && 'function' != typeof u)
      throw new TypeError('fetchMethod must be a function if specified');
    if (
      ((this.#v = u),
      (this.#M = !!u),
      (this.#x = new Map()),
      (this.#S = new Array(t).fill(void 0)),
      (this.#w = new Array(t).fill(void 0)),
      (this.#T = new E(t)),
      (this.#N = new E(t)),
      (this.#_ = 0),
      (this.#D = 0),
      (this.#O = $49199a572bc720bc$var$Stack.create(t)),
      (this.#g = 0),
      (this.#E = 0),
      'function' == typeof o && (this.#b = o),
      'function' == typeof $
        ? ((this.#y = $), (this.#R = []))
        : ((this.#y = void 0), (this.#R = void 0)),
      (this.#A = !!this.#b),
      (this.#L = !!this.#y),
      (this.noDisposeOnSet = !!l),
      (this.noUpdateTTL = !!h),
      (this.noDeleteOnFetchRejection = !!m),
      (this.allowStaleOnFetchRejection = !!y),
      (this.allowStaleOnFetchAbort = !!v),
      (this.ignoreFetchAbort = !!g),
      0 !== this.maxEntrySize)
    ) {
      if (0 !== this.#m && !$49199a572bc720bc$var$isPosInt(this.#m))
        throw new TypeError('maxSize must be a positive integer if specified');
      if (!$49199a572bc720bc$var$isPosInt(this.maxEntrySize))
        throw new TypeError(
          'maxEntrySize must be a positive integer if specified',
        );
      this.#j();
    }
    if (
      ((this.allowStale = !!n),
      (this.noDeleteOnStaleGet = !!b),
      (this.updateAgeOnGet = !!i),
      (this.updateAgeOnHas = !!d),
      (this.ttlResolution =
        $49199a572bc720bc$var$isPosInt(r) || 0 === r ? r : 1),
      (this.ttlAutopurge = !!s),
      (this.ttl = a || 0),
      this.ttl)
    ) {
      if (!$49199a572bc720bc$var$isPosInt(this.ttl))
        throw new TypeError('ttl must be a positive integer if specified');
      this.#G();
    }
    if (0 === this.#u && 0 === this.ttl && 0 === this.#m)
      throw new TypeError('At least one of max, maxSize, or ttl is required');
    if (!this.ttlAutopurge && !this.#u && !this.#m) {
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
    const e = new $49199a572bc720bc$var$ZeroArray(this.#u),
      t = new $49199a572bc720bc$var$ZeroArray(this.#u);
    (this.#C = e),
      (this.#I = t),
      (this.#W = (a, r, s = $49199a572bc720bc$var$perf.now()) => {
        if (
          ((t[a] = 0 !== r ? s : 0), (e[a] = r), 0 !== r && this.ttlAutopurge)
        ) {
          const e = setTimeout(() => {
            this.#z(a) && this.delete(this.#S[a]);
          }, r + 1);
          e.unref && e.unref();
        }
      }),
      (this.#Y = (a) => {
        t[a] = 0 !== e[a] ? $49199a572bc720bc$var$perf.now() : 0;
      }),
      (this.#H = (s, i) => {
        if (e[i]) {
          const d = e[i],
            n = t[i];
          (s.ttl = d),
            (s.start = n),
            (s.now = a || r()),
            (s.remainingTTL = s.now + d - n);
        }
      });
    let a = 0;
    const r = () => {
      const e = $49199a572bc720bc$var$perf.now();
      if (this.ttlResolution > 0) {
        a = e;
        const t = setTimeout(() => (a = 0), this.ttlResolution);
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
        : t[i] + e[i] - (a || r());
    }),
      (this.#z = (s) => 0 !== e[s] && 0 !== t[s] && (a || r()) - t[s] > e[s]);
  }
  #Y = () => {};
  #H = () => {};
  #W = () => {};
  #z = () => !1;
  #j() {
    const e = new $49199a572bc720bc$var$ZeroArray(this.#u);
    (this.#E = 0),
      (this.#F = e),
      (this.#V = (t) => {
        (this.#E -= e[t]), (e[t] = 0);
      }),
      (this.#K = (e, t, a, r) => {
        if (this.#P(t)) return 0;
        if (!$49199a572bc720bc$var$isPosInt(a)) {
          if (!r)
            throw new TypeError(
              'invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.',
            );
          if ('function' != typeof r)
            throw new TypeError('sizeCalculation must be a function');
          if (((a = r(t, e)), !$49199a572bc720bc$var$isPosInt(a)))
            throw new TypeError(
              'sizeCalculation return invalid (expect positive integer)',
            );
        }
        return a;
      }),
      (this.#J = (t, a, r) => {
        if (((e[t] = a), this.#m)) {
          const a = this.#m - e[t];
          for (; this.#E > a; ) this.#Z(!0);
        }
        (this.#E += e[t]),
          r && ((r.entrySize = a), (r.totalCalculatedSize = this.#E));
      });
  }
  #V = (e) => {};
  #J = (e, t, a) => {};
  #K = (e, t, a, r) => {
    if (a || r)
      throw new TypeError(
        'cannot set size without setting maxSize or maxEntrySize on cache',
      );
    return 0;
  };
  *#B({ allowStale: e = this.allowStale } = {}) {
    if (this.#g)
      for (
        let t = this.#D;
        this.#Q(t) && ((!e && this.#z(t)) || (yield t), t !== this.#_);

      )
        t = this.#N[t];
  }
  *#q({ allowStale: e = this.allowStale } = {}) {
    if (this.#g)
      for (
        let t = this.#_;
        this.#Q(t) && ((!e && this.#z(t)) || (yield t), t !== this.#D);

      )
        t = this.#T[t];
  }
  #Q(e) {
    return void 0 !== e && this.#x.get(this.#S[e]) === e;
  }
  *entries() {
    for (const e of this.#B())
      void 0 === this.#w[e] ||
        void 0 === this.#S[e] ||
        this.#P(this.#w[e]) ||
        (yield [this.#S[e], this.#w[e]]);
  }
  *rentries() {
    for (const e of this.#q())
      void 0 === this.#w[e] ||
        void 0 === this.#S[e] ||
        this.#P(this.#w[e]) ||
        (yield [this.#S[e], this.#w[e]]);
  }
  *keys() {
    for (const e of this.#B()) {
      const t = this.#S[e];
      void 0 === t || this.#P(this.#w[e]) || (yield t);
    }
  }
  *rkeys() {
    for (const e of this.#q()) {
      const t = this.#S[e];
      void 0 === t || this.#P(this.#w[e]) || (yield t);
    }
  }
  *values() {
    for (const e of this.#B()) {
      void 0 === this.#w[e] || this.#P(this.#w[e]) || (yield this.#w[e]);
    }
  }
  *rvalues() {
    for (const e of this.#q()) {
      void 0 === this.#w[e] || this.#P(this.#w[e]) || (yield this.#w[e]);
    }
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  find(e, t = {}) {
    for (const a of this.#B()) {
      const r = this.#w[a],
        s = this.#P(r) ? r.__staleWhileFetching : r;
      if (void 0 !== s && e(s, this.#S[a], this))
        return this.get(this.#S[a], t);
    }
  }
  forEach(e, t = this) {
    for (const a of this.#B()) {
      const r = this.#w[a],
        s = this.#P(r) ? r.__staleWhileFetching : r;
      void 0 !== s && e.call(t, s, this.#S[a], this);
    }
  }
  rforEach(e, t = this) {
    for (const a of this.#q()) {
      const r = this.#w[a],
        s = this.#P(r) ? r.__staleWhileFetching : r;
      void 0 !== s && e.call(t, s, this.#S[a], this);
    }
  }
  purgeStale() {
    let e = !1;
    for (const t of this.#q({ allowStale: !0 }))
      this.#z(t) && (this.delete(this.#S[t]), (e = !0));
    return e;
  }
  dump() {
    const e = [];
    for (const t of this.#B({ allowStale: !0 })) {
      const a = this.#S[t],
        r = this.#w[t],
        s = this.#P(r) ? r.__staleWhileFetching : r;
      if (void 0 === s || void 0 === a) continue;
      const i = { value: s };
      if (this.#C && this.#I) {
        i.ttl = this.#C[t];
        const e = $49199a572bc720bc$var$perf.now() - this.#I[t];
        i.start = Math.floor(Date.now() - e);
      }
      this.#F && (i.size = this.#F[t]), e.unshift([a, i]);
    }
    return e;
  }
  load(e) {
    this.clear();
    for (const [t, a] of e) {
      if (a.start) {
        const e = Date.now() - a.start;
        a.start = $49199a572bc720bc$var$perf.now() - e;
      }
      this.set(t, a.value, a);
    }
  }
  set(e, t, a = {}) {
    if (void 0 === t) return this.delete(e), this;
    const {
      ttl: r = this.ttl,
      start: s,
      noDisposeOnSet: i = this.noDisposeOnSet,
      sizeCalculation: d = this.sizeCalculation,
      status: n,
    } = a;
    let { noUpdateTTL: o = this.noUpdateTTL } = a;
    const $ = this.#K(e, t, a.size || 0, d);
    if (this.maxEntrySize && $ > this.maxEntrySize)
      return (
        n && ((n.set = 'miss'), (n.maxEntrySizeExceeded = !0)),
        this.delete(e),
        this
      );
    let l = 0 === this.#g ? void 0 : this.#x.get(e);
    if (void 0 === l)
      (l =
        0 === this.#g
          ? this.#D
          : 0 !== this.#O.length
          ? this.#O.pop()
          : this.#g === this.#u
          ? this.#Z(!1)
          : this.#g),
        (this.#S[l] = e),
        (this.#w[l] = t),
        this.#x.set(e, l),
        (this.#T[this.#D] = l),
        (this.#N[l] = this.#D),
        (this.#D = l),
        this.#g++,
        this.#J(l, $, n),
        n && (n.set = 'add'),
        (o = !1);
    else {
      this.#U(l);
      const a = this.#w[l];
      if (t !== a) {
        if (
          (this.#M && this.#P(a)
            ? a.__abortController.abort(new Error('replaced'))
            : i ||
              (this.#A && this.#b?.(a, e, 'set'),
              this.#L && this.#R?.push([a, e, 'set'])),
          this.#V(l),
          this.#J(l, $, n),
          (this.#w[l] = t),
          n)
        ) {
          n.set = 'replace';
          const e = a && this.#P(a) ? a.__staleWhileFetching : a;
          void 0 !== e && (n.oldValue = e);
        }
      } else n && (n.set = 'update');
    }
    if (
      (0 === r || this.#C || this.#G(),
      this.#C && (o || this.#W(l, r, s), n && this.#H(n, l)),
      !i && this.#L && this.#R)
    ) {
      const e = this.#R;
      let t;
      for (; (t = e?.shift()); ) this.#y?.(...t);
    }
    return this;
  }
  pop() {
    try {
      for (; this.#g; ) {
        const e = this.#w[this.#_];
        if ((this.#Z(!0), this.#P(e))) {
          if (e.__staleWhileFetching) return e.__staleWhileFetching;
        } else if (void 0 !== e) return e;
      }
    } finally {
      if (this.#L && this.#R) {
        const e = this.#R;
        let t;
        for (; (t = e?.shift()); ) this.#y?.(...t);
      }
    }
  }
  #Z(e) {
    const t = this.#_,
      a = this.#S[t],
      r = this.#w[t];
    return (
      this.#M && this.#P(r)
        ? r.__abortController.abort(new Error('evicted'))
        : (this.#A || this.#L) &&
          (this.#A && this.#b?.(r, a, 'evict'),
          this.#L && this.#R?.push([r, a, 'evict'])),
      this.#V(t),
      e && ((this.#S[t] = void 0), (this.#w[t] = void 0), this.#O.push(t)),
      1 === this.#g
        ? ((this.#_ = this.#D = 0), (this.#O.length = 0))
        : (this.#_ = this.#T[t]),
      this.#x.delete(a),
      this.#g--,
      t
    );
  }
  has(e, t = {}) {
    const { updateAgeOnHas: a = this.updateAgeOnHas, status: r } = t,
      s = this.#x.get(e);
    if (void 0 !== s) {
      const e = this.#w[s];
      if (this.#P(e) && void 0 === e.__staleWhileFetching) return !1;
      if (!this.#z(s))
        return a && this.#Y(s), r && ((r.has = 'hit'), this.#H(r, s)), !0;
      r && ((r.has = 'stale'), this.#H(r, s));
    } else r && (r.has = 'miss');
    return !1;
  }
  peek(e, t = {}) {
    const { allowStale: a = this.allowStale } = t,
      r = this.#x.get(e);
    if (void 0 !== r && (a || !this.#z(r))) {
      const e = this.#w[r];
      return this.#P(e) ? e.__staleWhileFetching : e;
    }
  }
  #k(e, t, a, r) {
    const s = void 0 === t ? void 0 : this.#w[t];
    if (this.#P(s)) return s;
    const i = new $49199a572bc720bc$var$AC(),
      { signal: d } = a;
    d?.addEventListener('abort', () => i.abort(d.reason), { signal: i.signal });
    const n = { signal: i.signal, options: a, context: r },
      o = (r, s = !1) => {
        const { aborted: d } = i.signal,
          o = a.ignoreFetchAbort && void 0 !== r;
        if (
          (a.status &&
            (d && !s
              ? ((a.status.fetchAborted = !0),
                (a.status.fetchError = i.signal.reason),
                o && (a.status.fetchAbortIgnored = !0))
              : (a.status.fetchResolved = !0)),
          d && !o && !s)
        )
          return $(i.signal.reason);
        const h = l;
        return (
          this.#w[t] === l &&
            (void 0 === r
              ? h.__staleWhileFetching
                ? (this.#w[t] = h.__staleWhileFetching)
                : this.delete(e)
              : (a.status && (a.status.fetchUpdated = !0),
                this.set(e, r, n.options))),
          r
        );
      },
      $ = (r) => {
        const { aborted: s } = i.signal,
          d = s && a.allowStaleOnFetchAbort,
          n = d || a.allowStaleOnFetchRejection,
          o = n || a.noDeleteOnFetchRejection,
          $ = l;
        if (this.#w[t] === l) {
          !o || void 0 === $.__staleWhileFetching
            ? this.delete(e)
            : d || (this.#w[t] = $.__staleWhileFetching);
        }
        if (n)
          return (
            a.status &&
              void 0 !== $.__staleWhileFetching &&
              (a.status.returnedStale = !0),
            $.__staleWhileFetching
          );
        if ($.__returned === $) throw r;
      };
    a.status && (a.status.fetchDispatched = !0);
    const l = new Promise((t, r) => {
        const d = this.#v?.(e, s, n);
        d && d instanceof Promise && d.then((e) => t(e), r),
          i.signal.addEventListener('abort', () => {
            (a.ignoreFetchAbort && !a.allowStaleOnFetchAbort) ||
              (t(), a.allowStaleOnFetchAbort && (t = (e) => o(e, !0)));
          });
      }).then(
        o,
        (e) => (
          a.status &&
            ((a.status.fetchRejected = !0), (a.status.fetchError = e)),
          $(e)
        ),
      ),
      h = Object.assign(l, {
        __abortController: i,
        __staleWhileFetching: s,
        __returned: void 0,
      });
    return (
      void 0 === t
        ? (this.set(e, h, { ...n.options, status: void 0 }),
          (t = this.#x.get(e)))
        : (this.#w[t] = h),
      h
    );
  }
  #P(e) {
    if (!this.#M) return !1;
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
      allowStale: a = this.allowStale,
      updateAgeOnGet: r = this.updateAgeOnGet,
      noDeleteOnStaleGet: s = this.noDeleteOnStaleGet,
      ttl: i = this.ttl,
      noDisposeOnSet: d = this.noDisposeOnSet,
      size: n = 0,
      sizeCalculation: o = this.sizeCalculation,
      noUpdateTTL: $ = this.noUpdateTTL,
      noDeleteOnFetchRejection: l = this.noDeleteOnFetchRejection,
      allowStaleOnFetchRejection: h = this.allowStaleOnFetchRejection,
      ignoreFetchAbort: c = this.ignoreFetchAbort,
      allowStaleOnFetchAbort: p = this.allowStaleOnFetchAbort,
      context: f,
      forceRefresh: u = !1,
      status: m,
      signal: b,
    } = t;
    if (!this.#M)
      return (
        m && (m.fetch = 'get'),
        this.get(e, {
          allowStale: a,
          updateAgeOnGet: r,
          noDeleteOnStaleGet: s,
          status: m,
        })
      );
    const y = {
      allowStale: a,
      updateAgeOnGet: r,
      noDeleteOnStaleGet: s,
      ttl: i,
      noDisposeOnSet: d,
      size: n,
      sizeCalculation: o,
      noUpdateTTL: $,
      noDeleteOnFetchRejection: l,
      allowStaleOnFetchRejection: h,
      allowStaleOnFetchAbort: p,
      ignoreFetchAbort: c,
      status: m,
      signal: b,
    };
    let v = this.#x.get(e);
    if (void 0 === v) {
      m && (m.fetch = 'miss');
      const t = this.#k(e, v, y, f);
      return (t.__returned = t);
    }
    {
      const t = this.#w[v];
      if (this.#P(t)) {
        const e = a && void 0 !== t.__staleWhileFetching;
        return (
          m && ((m.fetch = 'inflight'), e && (m.returnedStale = !0)),
          e ? t.__staleWhileFetching : (t.__returned = t)
        );
      }
      const s = this.#z(v);
      if (!u && !s)
        return (
          m && (m.fetch = 'hit'),
          this.#U(v),
          r && this.#Y(v),
          m && this.#H(m, v),
          t
        );
      const i = this.#k(e, v, y, f),
        d = void 0 !== i.__staleWhileFetching && a;
      return (
        m &&
          ((m.fetch = s ? 'stale' : 'refresh'),
          d && s && (m.returnedStale = !0)),
        d ? i.__staleWhileFetching : (i.__returned = i)
      );
    }
  }
  get(e, t = {}) {
    const {
        allowStale: a = this.allowStale,
        updateAgeOnGet: r = this.updateAgeOnGet,
        noDeleteOnStaleGet: s = this.noDeleteOnStaleGet,
        status: i,
      } = t,
      d = this.#x.get(e);
    if (void 0 !== d) {
      const t = this.#w[d],
        n = this.#P(t);
      return (
        i && this.#H(i, d),
        this.#z(d)
          ? (i && (i.get = 'stale'),
            n
              ? (i &&
                  a &&
                  void 0 !== t.__staleWhileFetching &&
                  (i.returnedStale = !0),
                a ? t.__staleWhileFetching : void 0)
              : (s || this.delete(e),
                i && a && (i.returnedStale = !0),
                a ? t : void 0))
          : (i && (i.get = 'hit'),
            n ? t.__staleWhileFetching : (this.#U(d), r && this.#Y(d), t))
      );
    }
    i && (i.get = 'miss');
  }
  #X(e, t) {
    (this.#N[t] = e), (this.#T[e] = t);
  }
  #U(e) {
    e !== this.#D &&
      (e === this.#_ ? (this.#_ = this.#T[e]) : this.#X(this.#N[e], this.#T[e]),
      this.#X(this.#D, e),
      (this.#D = e));
  }
  delete(e) {
    let t = !1;
    if (0 !== this.#g) {
      const a = this.#x.get(e);
      if (void 0 !== a)
        if (((t = !0), 1 === this.#g)) this.clear();
        else {
          this.#V(a);
          const t = this.#w[a];
          this.#P(t)
            ? t.__abortController.abort(new Error('deleted'))
            : (this.#A || this.#L) &&
              (this.#A && this.#b?.(t, e, 'delete'),
              this.#L && this.#R?.push([t, e, 'delete'])),
            this.#x.delete(e),
            (this.#S[a] = void 0),
            (this.#w[a] = void 0),
            a === this.#D
              ? (this.#D = this.#N[a])
              : a === this.#_
              ? (this.#_ = this.#T[a])
              : ((this.#T[this.#N[a]] = this.#T[a]),
                (this.#N[this.#T[a]] = this.#N[a])),
            this.#g--,
            this.#O.push(a);
        }
    }
    if (this.#L && this.#R?.length) {
      const e = this.#R;
      let t;
      for (; (t = e?.shift()); ) this.#y?.(...t);
    }
    return t;
  }
  clear() {
    for (const e of this.#q({ allowStale: !0 })) {
      const t = this.#w[e];
      if (this.#P(t)) t.__abortController.abort(new Error('deleted'));
      else {
        const a = this.#S[e];
        this.#A && this.#b?.(t, a, 'delete'),
          this.#L && this.#R?.push([t, a, 'delete']);
      }
    }
    if (
      (this.#x.clear(),
      this.#w.fill(void 0),
      this.#S.fill(void 0),
      this.#C && this.#I && (this.#C.fill(0), this.#I.fill(0)),
      this.#F && this.#F.fill(0),
      (this.#_ = 0),
      (this.#D = 0),
      (this.#O.length = 0),
      (this.#E = 0),
      (this.#g = 0),
      this.#L && this.#R)
    ) {
      const e = this.#R;
      let t;
      for (; (t = e?.shift()); ) this.#y?.(...t);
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
  constructor(e, t, a) {
    (this.src = e),
      (this.dest = t),
      (this.opts = a),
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
  constructor(e, t, a) {
    super(e, t, a),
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
  write(e, t, a) {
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
    'function' == typeof t && ((a = t), (t = 'utf8')), t || (t = 'utf8');
    const r = this[$21daa9be784d3d01$var$ASYNC]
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
          a && r(a),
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
          a && r(a),
          this.flowing)
        : (0 !== this[$21daa9be784d3d01$var$BUFFERLENGTH] &&
            this.emit('readable'),
          a && r(a),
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
  end(e, t, a) {
    return (
      'function' == typeof e && ((a = e), (e = null)),
      'function' == typeof t && ((a = t), (t = 'utf8')),
      e && this.write(e, t),
      a && this.once('end', a),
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
    const a = this[$21daa9be784d3d01$var$EMITTED_END];
    return (
      (t = t || {}),
      e === $21daa9be784d3d01$var$proc.stdout ||
      e === $21daa9be784d3d01$var$proc.stderr
        ? (t.end = !1)
        : (t.end = !1 !== t.end),
      (t.proxyErrors = !!t.proxyErrors),
      a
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
    const a = super.on(e, t);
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
      a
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
  emit(e, t, ...a) {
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
    const r = super.emit(e, t, ...a);
    return this[$21daa9be784d3d01$var$MAYBE_EMIT_END](), r;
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
        const a = this.read();
        if (null !== a) return Promise.resolve({ done: !1, value: a });
        if (this[$21daa9be784d3d01$var$EOF]) return t();
        let r = null,
          s = null;
        const i = (e) => {
            this.removeListener('data', d),
              this.removeListener('end', n),
              this.removeListener($21daa9be784d3d01$var$DESTROYED, o),
              t(),
              s(e);
          },
          d = (e) => {
            this.removeListener('error', i),
              this.removeListener('end', n),
              this.removeListener($21daa9be784d3d01$var$DESTROYED, o),
              this.pause(),
              r({ value: e, done: !!this[$21daa9be784d3d01$var$EOF] });
          },
          n = () => {
            this.removeListener('error', i),
              this.removeListener('data', d),
              this.removeListener($21daa9be784d3d01$var$DESTROYED, o),
              t(),
              r({ done: !0 });
          },
          o = () => i(new Error('stream destroyed'));
        return new Promise((e, t) => {
          (s = t),
            (r = e),
            this.once($21daa9be784d3d01$var$DESTROYED, o),
            this.once('error', i),
            this.once('end', n),
            this.once('data', d);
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
          const a = this.read();
          return null === a ? t() : { value: a };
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
    const a = e.normalize('NFKD');
    return $78d92f95d7fda476$var$normalizeCache.set(e, a), a;
  },
  $78d92f95d7fda476$var$normalizeNocaseCache = new Map(),
  $78d92f95d7fda476$var$normalizeNocase = (e) => {
    const t = $78d92f95d7fda476$var$normalizeNocaseCache.get(e);
    if (t) return t;
    const a = $78d92f95d7fda476$var$normalize(e.toLowerCase());
    return $78d92f95d7fda476$var$normalizeNocaseCache.set(e, a), a;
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
  #ae;
  get mode() {
    return this.#ae;
  }
  #re;
  get nlink() {
    return this.#re;
  }
  #se;
  get uid() {
    return this.#se;
  }
  #ie;
  get gid() {
    return this.#ie;
  }
  #de;
  get rdev() {
    return this.#de;
  }
  #ne;
  get blksize() {
    return this.#ne;
  }
  #oe;
  get ino() {
    return this.#oe;
  }
  #g;
  get size() {
    return this.#g;
  }
  #$e;
  get blocks() {
    return this.#$e;
  }
  #le;
  get atimeMs() {
    return this.#le;
  }
  #he;
  get mtimeMs() {
    return this.#he;
  }
  #ce;
  get ctimeMs() {
    return this.#ce;
  }
  #pe;
  get birthtimeMs() {
    return this.#pe;
  }
  #fe;
  get atime() {
    return this.#fe;
  }
  #ue;
  get mtime() {
    return this.#ue;
  }
  #me;
  get ctime() {
    return this.#me;
  }
  #be;
  get birthtime() {
    return this.#be;
  }
  #ye;
  #ve;
  #ge;
  #Ee;
  #xe;
  #Se;
  #we;
  #Te;
  #Ne;
  #_e;
  constructor(e, t = $78d92f95d7fda476$var$UNKNOWN, a, r, s, i, d) {
    (this.name = e),
      (this.#ye = s
        ? $78d92f95d7fda476$var$normalizeNocase(e)
        : $78d92f95d7fda476$var$normalize(e)),
      (this.#we = t & $78d92f95d7fda476$var$TYPEMASK),
      (this.nocase = s),
      (this.roots = r),
      (this.root = a || this),
      (this.#Te = i),
      (this.#ge = d.fullpath),
      (this.#xe = d.relative),
      (this.#Se = d.relativePosix),
      (this.parent = d.parent),
      this.parent
        ? (this.#ee = this.parent.#ee)
        : (this.#ee = $78d92f95d7fda476$var$fsFromOption(d.fs));
  }
  depth() {
    return void 0 !== this.#ve
      ? this.#ve
      : this.parent
      ? (this.#ve = this.parent.depth() + 1)
      : (this.#ve = 0);
  }
  childrenCache() {
    return this.#Te;
  }
  resolve(e) {
    if (!e) return this;
    const t = this.getRootString(e),
      a = e.substring(t.length).split(this.splitSep);
    return t ? this.getRoot(t).#De(a) : this.#De(a);
  }
  #De(e) {
    let t = this;
    for (const a of e) t = t.child(a);
    return t;
  }
  children() {
    const e = this.#Te.get(this);
    if (e) return e;
    const t = Object.assign([], { provisional: 0 });
    return (
      this.#Te.set(this, t),
      (this.#we &= ~$78d92f95d7fda476$var$READDIR_CALLED),
      t
    );
  }
  child(e, t) {
    if ('' === e || '.' === e) return this;
    if ('..' === e) return this.parent || this;
    const a = this.children(),
      r = this.nocase
        ? $78d92f95d7fda476$var$normalizeNocase(e)
        : $78d92f95d7fda476$var$normalize(e);
    for (const e of a) if (e.#ye === r) return e;
    const s = this.parent ? this.sep : '',
      i = this.#ge ? this.#ge + s + e : void 0,
      d = this.newChild(e, $78d92f95d7fda476$var$UNKNOWN, {
        ...t,
        parent: this,
        fullpath: i,
      });
    return (
      this.canReaddir() || (d.#we |= $78d92f95d7fda476$var$ENOENT), a.push(d), d
    );
  }
  relative() {
    if (void 0 !== this.#xe) return this.#xe;
    const e = this.name,
      t = this.parent;
    if (!t) return (this.#xe = this.name);
    const a = t.relative(),
      r = a + (a && t.parent ? this.sep : '') + e;
    return (this.#xe = r);
  }
  relativePosix() {
    if ('/' === this.sep) return this.relative();
    if (void 0 !== this.#Se) return this.#Se;
    const e = this.name,
      t = this.parent;
    if (!t) return (this.#Se = this.fullpathPosix());
    const a = t.relativePosix(),
      r = a + (a && t.parent ? '/' : '') + e;
    return (this.#Se = r);
  }
  fullpath() {
    if (void 0 !== this.#ge) return this.#ge;
    const e = this.name,
      t = this.parent;
    if (!t) return (this.#ge = this.name);
    const a = t.fullpath() + (t.parent ? this.sep : '') + e;
    return (this.#ge = a);
  }
  fullpathPosix() {
    if (void 0 !== this.#Ee) return this.#Ee;
    if ('/' === this.sep) return (this.#Ee = this.fullpath());
    if (!this.parent) {
      const e = this.fullpath().replace(/\\/g, '/');
      return /^[a-z]:\//i.test(e) ? (this.#Ee = `//?/${e}`) : (this.#Ee = e);
    }
    const e = this.parent,
      t = e.fullpathPosix(),
      a = t + (t && e.parent ? '/' : '') + this.name;
    return (this.#Ee = a);
  }
  isUnknown() {
    return (
      (this.#we & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$UNKNOWN
    );
  }
  isFile() {
    return (
      (this.#we & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFREG
    );
  }
  isDirectory() {
    return (
      (this.#we & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFDIR
    );
  }
  isCharacterDevice() {
    return (
      (this.#we & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFCHR
    );
  }
  isBlockDevice() {
    return (
      (this.#we & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFBLK
    );
  }
  isFIFO() {
    return (
      (this.#we & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFIFO
    );
  }
  isSocket() {
    return (
      (this.#we & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFSOCK
    );
  }
  isSymbolicLink() {
    return (
      (this.#we & $78d92f95d7fda476$var$IFLNK) === $78d92f95d7fda476$var$IFLNK
    );
  }
  lstatCached() {
    return this.#we & $78d92f95d7fda476$var$LSTAT_CALLED ? this : void 0;
  }
  readlinkCached() {
    return this.#Ne;
  }
  realpathCached() {
    return this.#_e;
  }
  readdirCached() {
    const e = this.children();
    return e.slice(0, e.provisional);
  }
  canReadlink() {
    if (this.#Ne) return !0;
    if (!this.parent) return !1;
    const e = this.#we & $78d92f95d7fda476$var$IFMT;
    return !(
      (e !== $78d92f95d7fda476$var$UNKNOWN &&
        e !== $78d92f95d7fda476$var$IFLNK) ||
      this.#we & $78d92f95d7fda476$var$ENOREADLINK ||
      this.#we & $78d92f95d7fda476$var$ENOENT
    );
  }
  calledReaddir() {
    return !!(this.#we & $78d92f95d7fda476$var$READDIR_CALLED);
  }
  isENOENT() {
    return !!(this.#we & $78d92f95d7fda476$var$ENOENT);
  }
  isNamed(e) {
    return this.nocase
      ? this.#ye === $78d92f95d7fda476$var$normalizeNocase(e)
      : this.#ye === $78d92f95d7fda476$var$normalize(e);
  }
  async readlink() {
    const e = this.#Ne;
    if (e) return e;
    if (this.canReadlink() && this.parent)
      try {
        const e = await this.#ee.promises.readlink(this.fullpath()),
          t = this.parent.resolve(e);
        if (t) return (this.#Ne = t);
      } catch (e) {
        return void this.#Oe(e.code);
      }
  }
  readlinkSync() {
    const e = this.#Ne;
    if (e) return e;
    if (this.canReadlink() && this.parent)
      try {
        const e = this.#ee.readlinkSync(this.fullpath()),
          t = this.parent.resolve(e);
        if (t) return (this.#Ne = t);
      } catch (e) {
        return void this.#Oe(e.code);
      }
  }
  #Re(e) {
    this.#we |= $78d92f95d7fda476$var$READDIR_CALLED;
    for (let t = e.provisional; t < e.length; t++) e[t].#Fe();
  }
  #Fe() {
    this.#we & $78d92f95d7fda476$var$ENOENT ||
      ((this.#we =
        (this.#we | $78d92f95d7fda476$var$ENOENT) &
        $78d92f95d7fda476$var$IFMT_UNKNOWN),
      this.#Ie());
  }
  #Ie() {
    const e = this.children();
    e.provisional = 0;
    for (const t of e) t.#Fe();
  }
  #Ce() {
    (this.#we |= $78d92f95d7fda476$var$ENOREALPATH), this.#Ae();
  }
  #Ae() {
    if (this.#we & $78d92f95d7fda476$var$ENOTDIR) return;
    let e = this.#we;
    (e & $78d92f95d7fda476$var$IFMT) === $78d92f95d7fda476$var$IFDIR &&
      (e &= $78d92f95d7fda476$var$IFMT_UNKNOWN),
      (this.#we = e | $78d92f95d7fda476$var$ENOTDIR),
      this.#Ie();
  }
  #Me(e = '') {
    'ENOTDIR' === e || 'EPERM' === e
      ? this.#Ae()
      : 'ENOENT' === e
      ? this.#Fe()
      : (this.children().provisional = 0);
  }
  #Le(e = '') {
    if ('ENOTDIR' === e) {
      this.parent.#Ae();
    } else 'ENOENT' === e && this.#Fe();
  }
  #Oe(e = '') {
    let t = this.#we;
    (t |= $78d92f95d7fda476$var$ENOREADLINK),
      'ENOENT' === e && (t |= $78d92f95d7fda476$var$ENOENT),
      ('EINVAL' !== e && 'UNKNOWN' !== e) ||
        (t &= $78d92f95d7fda476$var$IFMT_UNKNOWN),
      (this.#we = t),
      'ENOTDIR' === e && this.parent && this.parent.#Ae();
  }
  #Pe(e, t) {
    return this.#ke(e, t) || this.#Ue(e, t);
  }
  #Ue(e, t) {
    const a = $78d92f95d7fda476$var$entToType(e),
      r = this.newChild(e.name, a, { parent: this }),
      s = r.#we & $78d92f95d7fda476$var$IFMT;
    return (
      s !== $78d92f95d7fda476$var$IFDIR &&
        s !== $78d92f95d7fda476$var$IFLNK &&
        s !== $78d92f95d7fda476$var$UNKNOWN &&
        (r.#we |= $78d92f95d7fda476$var$ENOTDIR),
      t.unshift(r),
      t.provisional++,
      r
    );
  }
  #ke(e, t) {
    for (let a = t.provisional; a < t.length; a++) {
      const r = t[a];
      if (
        (this.nocase
          ? $78d92f95d7fda476$var$normalizeNocase(e.name)
          : $78d92f95d7fda476$var$normalize(e.name)) === r.#ye
      )
        return this.#Be(e, r, a, t);
    }
  }
  #Be(e, t, a, r) {
    const s = t.name;
    return (
      (t.#we =
        (t.#we & $78d92f95d7fda476$var$IFMT_UNKNOWN) |
        $78d92f95d7fda476$var$entToType(e)),
      s !== e.name && (t.name = e.name),
      a !== r.provisional &&
        (a === r.length - 1 ? r.pop() : r.splice(a, 1), r.unshift(t)),
      r.provisional++,
      t
    );
  }
  async lstat() {
    if (0 == (this.#we & $78d92f95d7fda476$var$ENOENT))
      try {
        return this.#qe(await this.#ee.promises.lstat(this.fullpath())), this;
      } catch (e) {
        this.#Le(e.code);
      }
  }
  lstatSync() {
    if (0 == (this.#we & $78d92f95d7fda476$var$ENOENT))
      try {
        return this.#qe(this.#ee.lstatSync(this.fullpath())), this;
      } catch (e) {
        this.#Le(e.code);
      }
  }
  #qe(e) {
    const {
      atime: t,
      atimeMs: a,
      birthtime: r,
      birthtimeMs: s,
      blksize: i,
      blocks: d,
      ctime: n,
      ctimeMs: o,
      dev: $,
      gid: l,
      ino: h,
      mode: c,
      mtime: p,
      mtimeMs: f,
      nlink: u,
      rdev: m,
      size: b,
      uid: y,
    } = e;
    (this.#fe = t),
      (this.#le = a),
      (this.#be = r),
      (this.#pe = s),
      (this.#ne = i),
      (this.#$e = d),
      (this.#me = n),
      (this.#ce = o),
      (this.#te = $),
      (this.#ie = l),
      (this.#oe = h),
      (this.#ae = c),
      (this.#ue = p),
      (this.#he = f),
      (this.#re = u),
      (this.#de = m),
      (this.#g = b),
      (this.#se = y);
    const v = $78d92f95d7fda476$var$entToType(e);
    (this.#we =
      (this.#we & $78d92f95d7fda476$var$IFMT_UNKNOWN) |
      v |
      $78d92f95d7fda476$var$LSTAT_CALLED),
      v !== $78d92f95d7fda476$var$UNKNOWN &&
        v !== $78d92f95d7fda476$var$IFDIR &&
        v !== $78d92f95d7fda476$var$IFLNK &&
        (this.#we |= $78d92f95d7fda476$var$ENOTDIR);
  }
  #ze = [];
  #je = !1;
  #Ge(e) {
    this.#je = !1;
    const t = this.#ze.slice();
    (this.#ze.length = 0), t.forEach((t) => t(null, e));
  }
  readdirCB(e, t = !1) {
    if (!this.canReaddir())
      return void (t ? e(null, []) : queueMicrotask(() => e(null, [])));
    const a = this.children();
    if (this.calledReaddir()) {
      const r = a.slice(0, a.provisional);
      return void (t ? e(null, r) : queueMicrotask(() => e(null, r)));
    }
    if ((this.#ze.push(e), this.#je)) return;
    this.#je = !0;
    const r = this.fullpath();
    this.#ee.readdir(r, { withFileTypes: !0 }, (e, t) => {
      if (e) this.#Me(e.code), (a.provisional = 0);
      else {
        for (const e of t) this.#Pe(e, a);
        this.#Re(a);
      }
      this.#Ge(a.slice(0, a.provisional));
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
      let a = () => {};
      this.#We = new Promise((e) => (a = e));
      try {
        for (const a of await this.#ee.promises.readdir(t, {
          withFileTypes: !0,
        }))
          this.#Pe(a, e);
        this.#Re(e);
      } catch (t) {
        this.#Me(t.code), (e.provisional = 0);
      }
      (this.#We = void 0), a();
    }
    return e.slice(0, e.provisional);
  }
  readdirSync() {
    if (!this.canReaddir()) return [];
    const e = this.children();
    if (this.calledReaddir()) return e.slice(0, e.provisional);
    const t = this.fullpath();
    try {
      for (const a of this.#ee.readdirSync(t, { withFileTypes: !0 }))
        this.#Pe(a, e);
      this.#Re(e);
    } catch (t) {
      this.#Me(t.code), (e.provisional = 0);
    }
    return e.slice(0, e.provisional);
  }
  canReaddir() {
    if (this.#we & $78d92f95d7fda476$var$ENOCHILD) return !1;
    const e = $78d92f95d7fda476$var$IFMT & this.#we;
    return (
      e === $78d92f95d7fda476$var$UNKNOWN ||
      e === $78d92f95d7fda476$var$IFDIR ||
      e === $78d92f95d7fda476$var$IFLNK
    );
  }
  shouldWalk(e, t) {
    return (
      (this.#we & $78d92f95d7fda476$var$IFDIR) ===
        $78d92f95d7fda476$var$IFDIR &&
      !(this.#we & $78d92f95d7fda476$var$ENOCHILD) &&
      !e.has(this) &&
      (!t || t(this))
    );
  }
  async realpath() {
    if (this.#_e) return this.#_e;
    if (
      !(
        ($78d92f95d7fda476$var$ENOREALPATH |
          $78d92f95d7fda476$var$ENOREADLINK |
          $78d92f95d7fda476$var$ENOENT) &
        this.#we
      )
    )
      try {
        const e = await this.#ee.promises.realpath(this.fullpath());
        return (this.#_e = this.resolve(e));
      } catch (e) {
        this.#Ce();
      }
  }
  realpathSync() {
    if (this.#_e) return this.#_e;
    if (
      !(
        ($78d92f95d7fda476$var$ENOREALPATH |
          $78d92f95d7fda476$var$ENOREADLINK |
          $78d92f95d7fda476$var$ENOENT) &
        this.#we
      )
    )
      try {
        const e = this.#ee.realpathSync(this.fullpath());
        return (this.#_e = this.resolve(e));
      } catch (e) {
        this.#Ce();
      }
  }
}
class $78d92f95d7fda476$export$2c925c1f0fc8307d extends $78d92f95d7fda476$export$c621ee89e184566e {
  sep = '\\';
  splitSep = $78d92f95d7fda476$var$eitherSep;
  constructor(e, t = $78d92f95d7fda476$var$UNKNOWN, a, r, s, i, d) {
    super(e, t, a, r, s, i, d);
  }
  newChild(e, t = $78d92f95d7fda476$var$UNKNOWN, a = {}) {
    return new $78d92f95d7fda476$export$2c925c1f0fc8307d(
      e,
      t,
      this.root,
      this.roots,
      this.nocase,
      this.childrenCache(),
      a,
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
    for (const [t, a] of Object.entries(this.roots))
      if (this.sameRoot(e, t)) return (this.roots[e] = a);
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
  constructor(e, t = $78d92f95d7fda476$var$UNKNOWN, a, r, s, i, d) {
    super(e, t, a, r, s, i, d);
  }
  getRootString(e) {
    return e.startsWith('/') ? '/' : '';
  }
  getRoot(e) {
    return this.root;
  }
  newChild(e, t = $78d92f95d7fda476$var$UNKNOWN, a = {}) {
    return new $78d92f95d7fda476$export$bc4289a1f512bf0(
      e,
      t,
      this.root,
      this.roots,
      this.nocase,
      this.childrenCache(),
      a,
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
  #Te;
  nocase;
  #ee;
  constructor(
    e = process.cwd(),
    t,
    a,
    {
      nocase: r,
      childrenCacheSize: s = 16384,
      fs: i = $78d92f95d7fda476$var$defaultFS,
    } = {},
  ) {
    (this.#ee = $78d92f95d7fda476$var$fsFromOption(i)),
      (e instanceof URL || e.startsWith('file://')) &&
        (e = (0, $7bVUU$url.fileURLToPath)(e));
    const d = t.resolve(e);
    (this.roots = Object.create(null)),
      (this.rootPath = this.parseRootPath(d)),
      (this.#Ye = new $78d92f95d7fda476$export$f7b701b00235eba8()),
      (this.#He = new $78d92f95d7fda476$export$f7b701b00235eba8()),
      (this.#Te = new $78d92f95d7fda476$export$b3c20b4c0ffb92d(s));
    const n = d.substring(this.rootPath.length).split(a);
    if ((1 !== n.length || n[0] || n.pop(), void 0 === r))
      throw new TypeError('must provide nocase setting to PathScurryBase ctor');
    (this.nocase = r),
      (this.root = this.newRoot(this.#ee)),
      (this.roots[this.rootPath] = this.root);
    let o = this.root,
      $ = n.length - 1;
    const l = t.sep;
    let h = this.rootPath,
      c = !1;
    for (const e of n) {
      const t = $--;
      (o = o.child(e, {
        relative: new Array(t).fill('..').join(l),
        relativePosix: new Array(t).fill('..').join('/'),
        fullpath: (h += (c ? '' : l) + e),
      })),
        (c = !0);
    }
    this.cwd = o;
  }
  depth(e = this.cwd) {
    return 'string' == typeof e && (e = this.cwd.resolve(e)), e.depth();
  }
  childrenCache() {
    return this.#Te;
  }
  resolve(...e) {
    let t = '';
    for (let a = e.length - 1; a >= 0; a--) {
      const r = e[a];
      if (r && '.' !== r && ((t = t ? `${r}/${t}` : r), this.isAbsolute(r)))
        break;
    }
    const a = this.#Ye.get(t);
    if (void 0 !== a) return a;
    const r = this.cwd.resolve(t).fullpath();
    return this.#Ye.set(t, r), r;
  }
  resolvePosix(...e) {
    let t = '';
    for (let a = e.length - 1; a >= 0; a--) {
      const r = e[a];
      if (r && '.' !== r && ((t = t ? `${r}/${t}` : r), this.isAbsolute(r)))
        break;
    }
    const a = this.#He.get(t);
    if (void 0 !== a) return a;
    const r = this.cwd.resolve(t).fullpathPosix();
    return this.#He.set(t, r), r;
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
    const { withFileTypes: a } = t;
    if (e.canReaddir()) {
      const t = await e.readdir();
      return a ? t : t.map((e) => e.name);
    }
    return [];
  }
  readdirSync(e = this.cwd, t = { withFileTypes: !0 }) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const { withFileTypes: a = !0 } = t;
    return e.canReaddir()
      ? a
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
    const a = await e.readlink();
    return t ? a : a?.fullpath();
  }
  readlinkSync(e = this.cwd, { withFileTypes: t } = { withFileTypes: !1 }) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e.withFileTypes), (e = this.cwd));
    const a = e.readlinkSync();
    return t ? a : a?.fullpath();
  }
  async realpath(e = this.cwd, { withFileTypes: t } = { withFileTypes: !1 }) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e.withFileTypes), (e = this.cwd));
    const a = await e.realpath();
    return t ? a : a?.fullpath();
  }
  realpathSync(e = this.cwd, { withFileTypes: t } = { withFileTypes: !1 }) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e.withFileTypes), (e = this.cwd));
    const a = e.realpathSync();
    return t ? a : a?.fullpath();
  }
  async walk(e = this.cwd, t = {}) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const {
        withFileTypes: a = !0,
        follow: r = !1,
        filter: s,
        walkFilter: i,
      } = t,
      d = [];
    (s && !s(e)) || d.push(a ? e : e.fullpath());
    const n = new Set(),
      o = (e, t) => {
        n.add(e),
          e.readdirCB((e, $) => {
            if (e) return t(e);
            let l = $.length;
            if (!l) return t();
            const h = () => {
              0 == --l && t();
            };
            for (const e of $)
              (s && !s(e)) || d.push(a ? e : e.fullpath()),
                r && e.isSymbolicLink()
                  ? e
                      .realpath()
                      .then((e) => (e?.isUnknown() ? e.lstat() : e))
                      .then((e) => (e?.shouldWalk(n, i) ? o(e, h) : h()))
                  : e.shouldWalk(n, i)
                  ? o(e, h)
                  : h();
          }, !0);
      },
      $ = e;
    return new Promise((e, t) => {
      o($, (a) => {
        if (a) return t(a);
        e(d);
      });
    });
  }
  walkSync(e = this.cwd, t = {}) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const {
        withFileTypes: a = !0,
        follow: r = !1,
        filter: s,
        walkFilter: i,
      } = t,
      d = [];
    (s && !s(e)) || d.push(a ? e : e.fullpath());
    const n = new Set([e]);
    for (const e of n) {
      const t = e.readdirSync();
      for (const e of t) {
        (s && !s(e)) || d.push(a ? e : e.fullpath());
        let t = e;
        if (e.isSymbolicLink()) {
          if (!r || !(t = e.realpathSync())) continue;
          t.isUnknown() && t.lstatSync();
        }
        t.shouldWalk(n, i) && n.add(t);
      }
    }
    return d;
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
      withFileTypes: a = !0,
      follow: r = !1,
      filter: s,
      walkFilter: i,
    } = t;
    (s && !s(e)) || (yield a ? e : e.fullpath());
    const d = new Set([e]);
    for (const e of d) {
      const t = e.readdirSync();
      for (const e of t) {
        (s && !s(e)) || (yield a ? e : e.fullpath());
        let t = e;
        if (e.isSymbolicLink()) {
          if (!r || !(t = e.realpathSync())) continue;
          t.isUnknown() && t.lstatSync();
        }
        t.shouldWalk(d, i) && d.add(t);
      }
    }
  }
  stream(e = this.cwd, t = {}) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const {
        withFileTypes: a = !0,
        follow: r = !1,
        filter: s,
        walkFilter: i,
      } = t,
      d = new $21daa9be784d3d01$export$b58754842f4821b1({ objectMode: !0 });
    (s && !s(e)) || d.write(a ? e : e.fullpath());
    const n = new Set(),
      o = [e];
    let $ = 0;
    const l = () => {
      let e = !1;
      for (; !e; ) {
        const t = o.shift();
        if (!t) return void (0 === $ && d.end());
        $++, n.add(t);
        const h = (t, p, f = !1) => {
          if (t) return d.emit('error', t);
          if (r && !f) {
            const e = [];
            for (const t of p)
              t.isSymbolicLink() &&
                e.push(
                  t.realpath().then((e) => (e?.isUnknown() ? e.lstat() : e)),
                );
            if (e.length) return void Promise.all(e).then(() => h(null, p, !0));
          }
          for (const t of p)
            !t || (s && !s(t)) || d.write(a ? t : t.fullpath()) || (e = !0);
          $--;
          for (const e of p) {
            const t = e.realpathCached() || e;
            t.shouldWalk(n, i) && o.push(t);
          }
          e && !d.flowing ? d.once('drain', l) : c || l();
        };
        let c = !0;
        t.readdirCB(h, !0), (c = !1);
      }
    };
    return l(), d;
  }
  streamSync(e = this.cwd, t = {}) {
    'string' == typeof e
      ? (e = this.cwd.resolve(e))
      : e instanceof $78d92f95d7fda476$export$c621ee89e184566e ||
        ((t = e), (e = this.cwd));
    const {
        withFileTypes: a = !0,
        follow: r = !1,
        filter: s,
        walkFilter: i,
      } = t,
      d = new $21daa9be784d3d01$export$b58754842f4821b1({ objectMode: !0 }),
      n = new Set();
    (s && !s(e)) || d.write(a ? e : e.fullpath());
    const o = [e];
    let $ = 0;
    const l = () => {
      let e = !1;
      for (; !e; ) {
        const t = o.shift();
        if (!t) return void (0 === $ && d.end());
        $++, n.add(t);
        const l = t.readdirSync();
        for (const t of l)
          (s && !s(t)) || d.write(a ? t : t.fullpath()) || (e = !0);
        $--;
        for (const e of l) {
          let t = e;
          if (e.isSymbolicLink()) {
            if (!r || !(t = e.realpathSync())) continue;
            t.isUnknown() && t.lstatSync();
          }
          t.shouldWalk(n, i) && o.push(t);
        }
      }
      e && !d.flowing && d.once('drain', l);
    };
    return l(), d;
  }
}
class $78d92f95d7fda476$export$a0220c82ee548576 extends $78d92f95d7fda476$export$8fbe38ce532e888d {
  sep = '\\';
  constructor(e = process.cwd(), t = {}) {
    const { nocase: a = !0 } = t;
    super(e, $7bVUU$path.win32, '\\', { ...t, nocase: a }), (this.nocase = a);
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
    const { nocase: a = !1 } = t;
    super(e, $7bVUU$path.posix, '/', { ...t, nocase: a }), (this.nocase = a);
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
    const { nocase: a = !0 } = t;
    super(e, { ...t, nocase: a });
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
  #at;
  #rt = !0;
  constructor(e, t, a, r) {
    if (!$9ae2cd984590e75c$var$isPatternList(e))
      throw new TypeError('empty pattern list');
    if (!$9ae2cd984590e75c$var$isGlobList(t))
      throw new TypeError('empty glob list');
    if (t.length !== e.length)
      throw new TypeError('mismatched pattern list and glob list lengths');
    if (((this.length = e.length), a < 0 || a >= this.length))
      throw new TypeError('index out of range');
    if (
      ((this.#Ve = e),
      (this.#Ke = t),
      (this.#Je = a),
      (this.#Ze = r),
      0 === this.#Je)
    )
      if (this.isUNC()) {
        const [e, t, a, r, ...s] = this.#Ve,
          [i, d, n, o, ...$] = this.#Ke;
        '' === s[0] && (s.shift(), $.shift());
        const l = [e, t, a, r, ''].join('/'),
          h = [i, d, n, o, ''].join('/');
        (this.#Ve = [l, ...s]),
          (this.#Ke = [h, ...$]),
          (this.length = this.#Ve.length);
      } else if (this.isDrive() || this.isAbsolute()) {
        const [e, ...t] = this.#Ve,
          [a, ...r] = this.#Ke;
        '' === t[0] && (t.shift(), r.shift());
        const s = e + '/',
          i = a + '/';
        (this.#Ve = [s, ...t]),
          (this.#Ke = [i, ...r]),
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
        (this.#Qe.#at = this.#at),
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
    return void 0 !== this.#at
      ? this.#at
      : (this.#at =
          ('' === e[0] && e.length > 1) || this.isDrive() || this.isUNC());
  }
  root() {
    const e = this.#Ve[0];
    return 'string' == typeof e && this.isAbsolute() && 0 === this.#Je ? e : '';
  }
  checkFollowGlobstar() {
    return !(0 === this.#Je || !this.isGlobstar() || !this.#rt);
  }
  markFollowGlobstar() {
    return (
      !(0 === this.#Je || !this.isGlobstar() || !this.#rt) &&
      ((this.#rt = !1), !0)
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
  constructor(e, t, a) {
    (this.src = e),
      (this.dest = t),
      (this.opts = a),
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
  constructor(e, t, a) {
    super(e, t, a),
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
  write(e, t, a) {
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
    'function' == typeof t && ((a = t), (t = 'utf8')), t || (t = 'utf8');
    const r = this[$a70644e3005e962d$var$ASYNC]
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
          a && r(a),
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
          a && r(a),
          this.flowing)
        : (0 !== this[$a70644e3005e962d$var$BUFFERLENGTH] &&
            this.emit('readable'),
          a && r(a),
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
  end(e, t, a) {
    return (
      'function' == typeof e && ((a = e), (e = null)),
      'function' == typeof t && ((a = t), (t = 'utf8')),
      e && this.write(e, t),
      a && this.once('end', a),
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
    const a = this[$a70644e3005e962d$var$EMITTED_END];
    return (
      (t = t || {}),
      e === $a70644e3005e962d$var$proc.stdout ||
      e === $a70644e3005e962d$var$proc.stderr
        ? (t.end = !1)
        : (t.end = !1 !== t.end),
      (t.proxyErrors = !!t.proxyErrors),
      a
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
    const a = super.on(e, t);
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
      a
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
  emit(e, t, ...a) {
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
    const r = super.emit(e, t, ...a);
    return this[$a70644e3005e962d$var$MAYBE_EMIT_END](), r;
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
        const a = this.read();
        if (null !== a) return Promise.resolve({ done: !1, value: a });
        if (this[$a70644e3005e962d$var$EOF]) return t();
        let r = null,
          s = null;
        const i = (e) => {
            this.removeListener('data', d),
              this.removeListener('end', n),
              this.removeListener($a70644e3005e962d$var$DESTROYED, o),
              t(),
              s(e);
          },
          d = (e) => {
            this.removeListener('error', i),
              this.removeListener('end', n),
              this.removeListener($a70644e3005e962d$var$DESTROYED, o),
              this.pause(),
              r({ value: e, done: !!this[$a70644e3005e962d$var$EOF] });
          },
          n = () => {
            this.removeListener('error', i),
              this.removeListener('data', d),
              this.removeListener($a70644e3005e962d$var$DESTROYED, o),
              t(),
              r({ done: !0 });
          },
          o = () => i(new Error('stream destroyed'));
        return new Promise((e, t) => {
          (s = t),
            (r = e),
            this.once($a70644e3005e962d$var$DESTROYED, o),
            this.once('error', i),
            this.once('end', n),
            this.once('data', d);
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
          const a = this.read();
          return null === a ? t() : { value: a };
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
      nocase: a,
      noext: r,
      noglobstar: s,
      platform: i = $a0e7f17e28f712ff$var$defaultPlatform,
    },
  ) {
    (this.relative = []),
      (this.absolute = []),
      (this.relativeChildren = []),
      (this.absoluteChildren = []);
    const d = {
      dot: !0,
      nobrace: t,
      nocase: a,
      noext: r,
      noglobstar: s,
      optimizationLevel: 2,
      platform: i,
      nocomment: !0,
      nonegate: !0,
    };
    for (const t of e) {
      const e = new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(t, d);
      for (let t = 0; t < e.set.length; t++) {
        const a = e.set[t],
          r = e.globParts[t],
          s = new $9ae2cd984590e75c$export$47606a6ae3eaed8e(a, r, 0, i),
          n = new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(s.globString(), d),
          o = '**' === r[r.length - 1],
          $ = s.isAbsolute();
        $ ? this.absolute.push(n) : this.relative.push(n),
          o &&
            ($ ? this.absoluteChildren.push(n) : this.relativeChildren.push(n));
      }
    }
  }
  ignored(e) {
    const t = e.fullpath(),
      a = `${t}/`,
      r = e.relative() || '.',
      s = `${r}/`;
    for (const e of this.relative) if (e.match(r) || e.match(s)) return !0;
    for (const e of this.absolute) if (e.match(t) || e.match(a)) return !0;
    return !1;
  }
  childrenIgnored(e) {
    const t = e.fullpath() + '/',
      a = (e.relative() || '.') + '/';
    for (const e of this.relativeChildren) if (e.match(a)) return !0;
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
    const a = e.fullpath(),
      r = this.store.get(a);
    r ? r.add(t.globString()) : this.store.set(a, new Set([t.globString()]));
  }
}
class $6316b0e490483f12$export$2d29a491d0f5def0 {
  store = new Map();
  add(e, t, a) {
    const r = (t ? 2 : 0) | (a ? 1 : 0),
      s = this.store.get(e);
    this.store.set(e, void 0 === s ? r : r & s);
  }
  entries() {
    return [...this.store.entries()].map(([e, t]) => [e, !!(2 & t), !!(1 & t)]);
  }
}
class $6316b0e490483f12$export$c32232ab2dd0a665 {
  store = new Map();
  add(e, t) {
    if (!e.canReaddir()) return;
    const a = this.store.get(e);
    a
      ? a.find((e) => e.globString() === t.globString()) || a.push(t)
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
    const a = t.map((t) => [e, t]);
    for (let [e, t] of a) {
      this.hasWalkedCache.storeWalked(e, t);
      const a = t.root(),
        r = t.isAbsolute() && !1 !== this.opts.absolute;
      if (a) {
        e = e.resolve(
          '/' === a && void 0 !== this.opts.root ? this.opts.root : a,
        );
        const r = t.rest();
        if (!r) {
          this.matches.add(e, !0, !1);
          continue;
        }
        t = r;
      }
      if (e.isENOENT()) continue;
      let s,
        i,
        d = !1;
      for (; 'string' == typeof (s = t.pattern()) && (i = t.rest()); ) {
        const a = e.resolve(s);
        if (a.isUnknown() && '..' !== s) break;
        (e = a), (t = i), (d = !0);
      }
      if (((s = t.pattern()), (i = t.rest()), d)) {
        if (this.hasWalkedCache.hasWalked(e, t)) continue;
        this.hasWalkedCache.storeWalked(e, t);
      }
      if ('string' != typeof s)
        if (s === $d7caf7a69d0c032c$export$6c01ffe652e570ac) {
          (!e.isSymbolicLink() || this.follow || t.checkFollowGlobstar()) &&
            this.subwalks.add(e, t);
          const a = i?.pattern(),
            s = i?.rest();
          if (i && (('' !== a && '.' !== a) || s)) {
            if ('..' === a) {
              const t = e.parent || e;
              s
                ? this.hasWalkedCache.hasWalked(t, s) || this.subwalks.add(t, s)
                : this.matches.add(t, r, !0);
            }
          } else this.matches.add(e, r, '' === a || '.' === a);
        } else s instanceof RegExp && this.subwalks.add(e, t);
      else if (i) this.subwalks.add(e, t);
      else {
        const t = '..' === s || '' === s || '.' === s;
        this.matches.add(e.resolve(s), r, t);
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
    const a = this.subwalks.get(e),
      r = this.child();
    for (const e of t)
      for (const t of a) {
        const a = t.isAbsolute(),
          s = t.pattern(),
          i = t.rest();
        s === $d7caf7a69d0c032c$export$6c01ffe652e570ac
          ? r.testGlobstar(e, t, i, a)
          : s instanceof RegExp
          ? r.testRegExp(e, s, i, a)
          : r.testString(e, s, i, a);
      }
    return r;
  }
  testGlobstar(e, t, a, r) {
    if (
      ((!this.dot && e.name.startsWith('.')) ||
        (t.hasMore() || this.matches.add(e, r, !1),
        e.canReaddir() &&
          (this.follow || !e.isSymbolicLink()
            ? this.subwalks.add(e, t)
            : e.isSymbolicLink() &&
              (a && t.checkFollowGlobstar()
                ? this.subwalks.add(e, a)
                : t.markFollowGlobstar() && this.subwalks.add(e, t)))),
      a)
    ) {
      const t = a.pattern();
      if ('string' == typeof t && '..' !== t && '' !== t && '.' !== t)
        this.testString(e, t, a.rest(), r);
      else if ('..' === t) {
        const t = e.parent || e;
        this.subwalks.add(t, a);
      } else t instanceof RegExp && this.testRegExp(e, t, a.rest(), r);
    }
  }
  testRegExp(e, t, a, r) {
    t.test(e.name) &&
      (a ? this.subwalks.add(e, a) : this.matches.add(e, r, !1));
  }
  testString(e, t, a, r) {
    e.isNamed(t) && (a ? this.subwalks.add(e, a) : this.matches.add(e, r, !1));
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
  #dt;
  signal;
  maxDepth;
  constructor(e, t, a) {
    (this.patterns = e),
      (this.path = t),
      (this.opts = a),
      (this.#dt = 'win32' === a.platform ? '\\' : '/'),
      a.ignore && (this.#it = $20c4e7a46a8275af$var$makeIgnore(a.ignore, a)),
      (this.maxDepth = a.maxDepth || 1 / 0),
      a.signal &&
        ((this.signal = a.signal),
        this.signal.addEventListener('abort', () => {
          this.#st.length = 0;
        }));
  }
  #nt(e) {
    return this.seen.has(e) || !!this.#it?.ignored?.(e);
  }
  #ot(e) {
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
    let a;
    if (this.opts.realpath) {
      if (((a = e.realpathCached() || (await e.realpath())), !a)) return;
      e = a;
    }
    const r = e.isUnknown() || this.opts.stat;
    return this.matchCheckTest(r ? await e.lstat() : e, t);
  }
  matchCheckTest(e, t) {
    return !e ||
      !(this.maxDepth === 1 / 0 || e.depth() <= this.maxDepth) ||
      (t && !e.canReaddir()) ||
      (this.opts.nodir && e.isDirectory()) ||
      this.#nt(e)
      ? void 0
      : e;
  }
  matchCheckSync(e, t) {
    if (t && this.opts.nodir) return;
    let a;
    if (this.opts.realpath) {
      if (((a = e.realpathCached() || e.realpathSync()), !a)) return;
      e = a;
    }
    const r = e.isUnknown() || this.opts.stat;
    return this.matchCheckTest(r ? e.lstatSync() : e, t);
  }
  matchFinish(e, t) {
    if (this.#nt(e)) return;
    const a = void 0 === this.opts.absolute ? t : this.opts.absolute;
    this.seen.add(e);
    const r = this.opts.mark && e.isDirectory() ? this.#dt : '';
    if (this.opts.withFileTypes) this.matchEmit(e);
    else if (a) this.matchEmit(e.fullpath() + r);
    else {
      const t = e.relative(),
        a =
          this.opts.dotRelative && !t.startsWith('..' + this.#dt)
            ? '.' + this.#dt
            : '';
      this.matchEmit(!t && r ? '.' + r : a + t + r);
    }
  }
  async match(e, t, a) {
    const r = await this.matchCheck(e, a);
    r && this.matchFinish(r, t);
  }
  matchSync(e, t, a) {
    const r = this.matchCheckSync(e, a);
    r && this.matchFinish(r, t);
  }
  walkCB(e, t, a) {
    this.signal?.aborted && a(),
      this.walkCB2(
        e,
        t,
        new $6316b0e490483f12$export$c30cd198d731db19(this.opts),
        a,
      );
  }
  walkCB2(e, t, a, r) {
    if (this.#ot(e)) return r();
    if ((this.signal?.aborted && r(), this.paused))
      return void this.onResume(() => this.walkCB2(e, t, a, r));
    a.processPatterns(e, t);
    let s = 1;
    const i = () => {
      0 == --s && r();
    };
    for (const [e, t, r] of a.matches.entries())
      this.#nt(e) || (s++, this.match(e, t, r).then(() => i()));
    for (const e of a.subwalkTargets()) {
      if (this.maxDepth !== 1 / 0 && e.depth() >= this.maxDepth) continue;
      s++;
      const t = e.readdirCached();
      e.calledReaddir()
        ? this.walkCB3(e, t, a, i)
        : e.readdirCB((t, r) => this.walkCB3(e, r, a, i), !0);
    }
    i();
  }
  walkCB3(e, t, a, r) {
    a = a.filterEntries(e, t);
    let s = 1;
    const i = () => {
      0 == --s && r();
    };
    for (const [e, t, r] of a.matches.entries())
      this.#nt(e) || (s++, this.match(e, t, r).then(() => i()));
    for (const [e, t] of a.subwalks.entries())
      s++, this.walkCB2(e, t, a.child(), i);
    i();
  }
  walkCBSync(e, t, a) {
    this.signal?.aborted && a(),
      this.walkCB2Sync(
        e,
        t,
        new $6316b0e490483f12$export$c30cd198d731db19(this.opts),
        a,
      );
  }
  walkCB2Sync(e, t, a, r) {
    if (this.#ot(e)) return r();
    if ((this.signal?.aborted && r(), this.paused))
      return void this.onResume(() => this.walkCB2Sync(e, t, a, r));
    a.processPatterns(e, t);
    let s = 1;
    const i = () => {
      0 == --s && r();
    };
    for (const [e, t, r] of a.matches.entries())
      this.#nt(e) || this.matchSync(e, t, r);
    for (const e of a.subwalkTargets()) {
      if (this.maxDepth !== 1 / 0 && e.depth() >= this.maxDepth) continue;
      s++;
      const t = e.readdirSync();
      this.walkCB3Sync(e, t, a, i);
    }
    i();
  }
  walkCB3Sync(e, t, a, r) {
    a = a.filterEntries(e, t);
    let s = 1;
    const i = () => {
      0 == --s && r();
    };
    for (const [e, t, r] of a.matches.entries())
      this.#nt(e) || this.matchSync(e, t, r);
    for (const [e, t] of a.subwalks.entries())
      s++, this.walkCB2Sync(e, t, a.child(), i);
    i();
  }
}
class $20c4e7a46a8275af$export$d7e1bc779906c157 extends $20c4e7a46a8275af$export$3165cefe45946982 {
  matches;
  constructor(e, t, a) {
    super(e, t, a), (this.matches = new Set());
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
  constructor(e, t, a) {
    super(e, t, a),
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
    const a = {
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
      r = this.pattern.map(
        (e) => new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(e, a),
      ),
      [s, i] = r.reduce(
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
  for (const a of e)
    if (new $d7caf7a69d0c032c$export$cdceb28afdae3ea9(a, t).hasMagic())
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
    process.env.FILE_GLOB || '**/test/!(*.test).js',
  $bdbee4c86e8098a8$export$f6d34475a0e8221d = async () => {
    const e = await $1f66299ae5e21dba$export$2e2bcd8739ae039(
      $bdbee4c86e8098a8$var$sourceGlob,
      { ignore: 'node_modules/**' },
    );
    return console.log('sourceFiles', e), e;
  },
  $bdbee4c86e8098a8$export$5f54b0fc788e33ee = (e) =>
    $parcel$interopDefault($7bVUU$nodefs).readFileSync(e, 'utf8'),
  $f897722ffed11529$var$mergeMutations = (e, t) => ({ ...t, ...e }),
  $f897722ffed11529$var$runEntireProcess = async () => {
    console.log('starting mutation process');
    const e = await $bdbee4c86e8098a8$export$f6d34475a0e8221d();
    if (0 === e.length) return void console.log('no files to mutate');
    const t = $46d527f233cbc10b$export$9c1a4d5435a29982();
    let a = {};
    for (const t of e) {
      const e = $bdbee4c86e8098a8$export$5f54b0fc788e33ee(t),
        r = $9ed1a9793ead15f8$export$3de0d8a7e2a67195(e).map((e) => ({
          ...e,
          fileName: t,
          mutationTested: !1,
        })),
        s = Object.fromEntries(r.map((e) => [e.id, e]));
      a = { ...a, ...s };
    }
    console.log('merging old and new mutations');
    const r = $f897722ffed11529$var$mergeMutations(t, a);
    console.log('mutations after merge', r);
    const s = Object.keys(t).filter((e) => !Object.keys(a).includes(e));
    console.log('old mutations', s);
    for (const e of s) delete r[e];
    if (
      ($46d527f233cbc10b$export$f441c743ab9c3137(r),
      console.log('mutations found', r),
      !Object.values(r))
    )
      return void console.log('no mutations, exiting');
    for (const e of Object.values(r)) {
      if (
        !1 === e.mutationTested ||
        (!0 === e.mutationTested && !0 === e.mutationSurvived)
      ) {
        const t = await $9ed1a9793ead15f8$export$662128ae2b41f8c4(e);
        r[`${t.id}`] = t;
      }
      if (
        ($46d527f233cbc10b$export$f441c743ab9c3137(r),
        Object.values(r).some(({ mutationSurvived: e }) => Boolean(e)))
      ) {
        console.log('found a survived mutation');
        break;
      }
    }
    const i = await $f01ac2257014783f$export$f79202d882741b4a(r);
    await $f01ac2257014783f$export$9092d3cc2535bc46(i),
      $46d527f233cbc10b$export$f441c743ab9c3137(i);
  };
(async () => {
  await $f897722ffed11529$var$runEntireProcess();
})();
//# sourceMappingURL=index.js.map
