#!/usr/bin/env node
var $7bVUU$util = require('util'),
  $7bVUU$url = require('url'),
  $7bVUU$path = require('path'),
  $7bVUU$fs = require('fs'),
  $7bVUU$fspromises = require('fs/promises'),
  $7bVUU$events = require('events'),
  $7bVUU$stream = require('stream'),
  $7bVUU$string_decoder = require('string_decoder'),
  $7bVUU$nodefs = require('node:fs'),
  $7bVUU$nodepath = require('node:path'),
  $7bVUU$crypto = require('crypto'),
  $7bVUU$nodechild_process = require('node:child_process');
function $parcel$defineInteropFlag(e) {
  Object.defineProperty(e, '__esModule', { value: !0, configurable: !0 });
}
function $parcel$export(e, t, s, i) {
  Object.defineProperty(e, t, {
    get: s,
    set: i,
    enumerable: !0,
    configurable: !0,
  });
}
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
      var s = { id: e, exports: {} };
      return (
        ($parcel$modules[e] = s), t.call(s.exports, s, s.exports), s.exports
      );
    }
    var i = new Error("Cannot find module '" + e + "'");
    throw ((i.code = 'MODULE_NOT_FOUND'), i);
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
          e.newEndIndex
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
            this.tree
          )
        );
      }
      namedDescendantForIndex(e, t) {
        return (
          marshalNode(this),
          null == t && (t = e),
          unmarshalNode(
            NodeMethods.namedDescendantForIndex(this.tree, e, t),
            this.tree
          )
        );
      }
      descendantForIndex(e, t) {
        return (
          marshalNode(this),
          null == t && (t = e),
          unmarshalNode(
            NodeMethods.descendantForIndex(this.tree, e, t),
            this.tree
          )
        );
      }
      descendantsOfType(e, t, s) {
        return (
          marshalNode(this),
          'string' == typeof e && (e = [e]),
          unmarshalNodes(
            NodeMethods.descendantsOfType(this.tree, e, t, s),
            this.tree
          )
        );
      }
      namedDescendantForPosition(e, t) {
        return (
          marshalNode(this),
          null == t && (t = e),
          unmarshalNode(
            NodeMethods.namedDescendantForPosition(this.tree, e, t),
            this.tree
          )
        );
      }
      descendantForPosition(e, t) {
        return (
          marshalNode(this),
          null == t && (t = e),
          unmarshalNode(
            NodeMethods.descendantForPosition(this.tree, e, t),
            this.tree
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
        { bufferSize: s, includedRanges: i } = {}
      ) {
        let r,
          n = e;
        if ('string' == typeof e) {
          const t = e;
          (e = (e, s) => t.slice(e)), (r = getTextFromString);
        } else r = getTextFromFunction;
        const a = parse.call(this, e, t, s, i);
        return (
          a &&
            ((a.input = n), (a.getText = r), (a.language = this.getLanguage())),
          a
        );
      }),
      (Parser.prototype.parseTextBuffer = function (
        e,
        t,
        { syncTimeoutMicros: s, includedRanges: i } = {}
      ) {
        let r, n;
        const a = new Promise((e) => {
            n = e;
          }),
          o = e.getSnapshot();
        return (
          parseTextBuffer.call(
            this,
            (t) => {
              (r = t),
                o.destroy(),
                r &&
                  ((r.input = e),
                  (r.getText = getTextFromTextBuffer),
                  (r.language = this.getLanguage())),
                n(r);
            },
            o,
            t,
            i,
            s
          ),
          r || a
        );
      }),
      (Parser.prototype.parseTextBufferSync = function (
        e,
        t,
        { includedRanges: s } = {}
      ) {
        const i = e.getSnapshot(),
          r = parseTextBufferSync.call(this, i, t, s);
        return (
          r &&
            ((r.input = e),
            (r.getText = getTextFromTextBuffer),
            (r.language = this.getLanguage())),
          i.destroy(),
          r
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
      const { input: s } = this;
      let i = '';
      const r = t - e;
      for (; i.length < r; ) {
        i += s(e + i.length);
      }
      return i.substr(0, r);
    }
    function getTextFromTextBuffer({ startPosition: e, endPosition: t }) {
      return this.input.getTextInRange({ start: e, end: t });
    }
    (Query.prototype._init = function () {
      const e = this._getPredicates(),
        t = e.length,
        s = new Array(t),
        i = new Array(t),
        r = new Array(t),
        n = new Array(t);
      for (let t = 0; t < e.length; t++) {
        n[t] = [];
        for (let a = 0; a < e[t].length; a++) {
          const o = e[t][a],
            l = o.length / 2;
          if (o[0] !== PREDICATE_STEP_TYPE.STRING)
            throw new Error('Predicates must begin with a literal value');
          const h = o[1];
          let d = !0;
          switch (h) {
            case 'not-eq?':
              d = !1;
            case 'eq?':
              if (3 !== l)
                throw new Error(
                  'Wrong number of arguments to `#eq?` predicate. Expected 2, got ' +
                    (l - 1)
                );
              if (o[2] !== PREDICATE_STEP_TYPE.CAPTURE)
                throw new Error(
                  `First argument of \`#eq?\` predicate must be a capture. Got "${o[3]}"`
                );
              if (o[4] === PREDICATE_STEP_TYPE.CAPTURE) {
                const e = o[3],
                  s = o[5];
                n[t].push(function (t) {
                  let i, r;
                  for (const n of t)
                    n.name === e && (i = n.node), n.name === s && (r = n.node);
                  return (
                    void 0 === i || void 0 === r || (i.text === r.text) === d
                  );
                });
              } else {
                const e = o[3],
                  s = o[5];
                n[t].push(function (t) {
                  for (const i of t)
                    if (i.name === e) return (i.node.text === s) === d;
                  return !0;
                });
              }
              break;
            case 'match?':
              if (3 !== l)
                throw new Error(
                  `Wrong number of arguments to \`#match?\` predicate. Expected 2, got ${
                    l - 1
                  }.`
                );
              if (o[2] !== PREDICATE_STEP_TYPE.CAPTURE)
                throw new Error(
                  `First argument of \`#match?\` predicate must be a capture. Got "${o[3]}".`
                );
              if (o[4] !== PREDICATE_STEP_TYPE.STRING)
                throw new Error(
                  `Second argument of \`#match?\` predicate must be a string. Got @${o[5]}.`
                );
              const e = o[3],
                a = new RegExp(o[5]);
              n[t].push(function (t) {
                for (const s of t) if (s.name === e) return a.test(s.node.text);
                return !0;
              });
              break;
            case 'set!':
              if (l < 2 || l > 3)
                throw new Error(
                  `Wrong number of arguments to \`#set!\` predicate. Expected 1 or 2. Got ${
                    l - 1
                  }.`
                );
              if (
                o.some((e, t) => t % 2 != 1 && e !== PREDICATE_STEP_TYPE.STRING)
              )
                throw new Error(
                  'Arguments to `#set!` predicate must be a strings.".'
                );
              s[t] || (s[t] = {}), (s[t][o[3]] = o[4] ? o[5] : null);
              break;
            case 'is?':
            case 'is-not?':
              if (l < 2 || l > 3)
                throw new Error(
                  `Wrong number of arguments to \`#${h}\` predicate. Expected 1 or 2. Got ${
                    l - 1
                  }.`
                );
              if (
                o.some((e, t) => t % 2 != 1 && e !== PREDICATE_STEP_TYPE.STRING)
              )
                throw new Error(
                  `Arguments to \`#${h}\` predicate must be a strings.".`
                );
              const p = 'is?' === h ? i : r;
              p[t] || (p[t] = {}), (p[t][o[3]] = o[4] ? o[5] : null);
              break;
            default:
              throw new Error(`Unknown query predicate \`#${o[1]}\``);
          }
        }
      }
      (this.predicates = Object.freeze(n)),
        (this.setProperties = Object.freeze(s)),
        (this.assertedProperties = Object.freeze(i)),
        (this.refutedProperties = Object.freeze(r));
    }),
      (Query.prototype.matches = function (e, t = ZERO_POINT, s = ZERO_POINT) {
        marshalNode(e);
        const [i, r] = _matches.call(
            this,
            e.tree,
            t.row,
            t.column,
            s.row,
            s.column
          ),
          n = unmarshalNodes(r, e.tree),
          a = [];
        let o = 0,
          l = 0;
        for (; o < i.length; ) {
          const e = i[o++],
            t = [];
          for (; o < i.length && 'string' == typeof i[o]; ) {
            const e = i[o++];
            t.push({ name: e, node: n[l++] });
          }
          if (this.predicates[e].every((e) => e(t))) {
            const s = { pattern: e, captures: t },
              i = this.setProperties[e],
              r = this.assertedProperties[e],
              n = this.refutedProperties[e];
            i && (s.setProperties = i),
              r && (s.assertedProperties = r),
              n && (s.refutedProperties = n),
              a.push(s);
          }
        }
        return a;
      }),
      (Query.prototype.captures = function (e, t = ZERO_POINT, s = ZERO_POINT) {
        marshalNode(e);
        const [i, r] = _captures.call(
            this,
            e.tree,
            t.row,
            t.column,
            s.row,
            s.column
          ),
          n = unmarshalNodes(r, e.tree),
          a = [];
        let o = 0,
          l = 0;
        for (; o < i.length; ) {
          const e = i[o++],
            t = i[o++],
            s = [];
          for (; o < i.length && 'string' == typeof i[o]; ) {
            const e = i[o++];
            s.push({ name: e, node: n[l++] });
          }
          if (this.predicates[e].every((e) => e(s))) {
            const i = s[t],
              r = this.setProperties[e],
              n = this.assertedProperties[e],
              o = this.refutedProperties[e];
            r && (i.setProperties = r),
              n && (i.assertedProperties = n),
              o && (i.refutedProperties = o),
              a.push(i);
          }
        }
        return a;
      });
    const { pointTransferArray: pointTransferArray } = binding,
      NODE_FIELD_COUNT = 6,
      ERROR_TYPE_ID = 65535;
    function getID(e, t) {
      const s = BigInt(e[t]);
      return (BigInt(e[t + 1]) << 32n) + s;
    }
    function unmarshalNode(e, t, s = 0, i = null) {
      if ('object' == typeof e) {
        return e;
      }
      const r = e,
        n = r === ERROR_TYPE_ID ? SyntaxNode : t.language.nodeSubclasses[r],
        { nodeTransferArray: a } = binding,
        o = getID(a, s);
      if (0n === o) return null;
      let l;
      if (i && (l = i.get(o))) return l;
      const h = new n(t);
      for (let e = 0; e < NODE_FIELD_COUNT; e++) h[e] = a[s + e];
      return i ? i.set(o, h) : t._cacheNode(h), h;
    }
    function unmarshalNodes(e, t) {
      const s = new Map();
      let i = 0;
      for (let r = 0, { length: n } = e; r < n; r++) {
        const n = unmarshalNode(e[r], t, i, s);
        n !== e[r] && ((e[r] = n), (i += NODE_FIELD_COUNT));
      }
      return t._cacheNodes(Array.from(s.values())), e;
    }
    function marshalNode(e) {
      const { nodeTransferArray: t } = binding;
      for (let s = 0; s < NODE_FIELD_COUNT; s++) t[s] = e[s];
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
          (e) => e.named && e.type === typeName
        );
        if (!typeInfo) continue;
        const fieldNames = [];
        let classBody = '\n';
        if (typeInfo.fields)
          for (const e in typeInfo.fields) {
            const t = nodeFieldNamesById.indexOf(e);
            if (-1 !== t)
              if (typeInfo.fields[e].multiple) {
                const s = camelCase(e) + 'Nodes';
                fieldNames.push(s),
                  (classBody +=
                    `\n            get ${s}() {\n              marshalNode(this);\n              return unmarshalNodes(NodeMethods.childNodesForFieldId(this.tree, ${t}), this.tree);\n            }\n          `.replace(
                      /\s+/g,
                      ' '
                    ) + '\n');
              } else {
                const s = camelCase(e, !1) + 'Node';
                fieldNames.push(s),
                  (classBody +=
                    `\n            get ${s}() {\n              marshalNode(this);\n              return unmarshalNode(NodeMethods.childNodeForFieldId(this.tree, ${t}), this.tree);\n            }\n          `.replace(
                      /\s+/g,
                      ' '
                    ) + '\n');
              }
          }
        const className = camelCase(typeName, !0) + 'Node',
          nodeSubclass = eval(
            `class ${className} extends SyntaxNode {${classBody}}; ${className}`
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
  parcelRequire.register('18YZE', function (e, t) {
    try {
      e.exports = $0d55d9cfb7ed619d$import$5d9471d1aad5e0ff;
    } catch (t) {
      if ('MODULE_NOT_FOUND' !== t.code) throw t;
      try {
        e.exports = $0d55d9cfb7ed619d$import$af8b7da1c9112b10;
      } catch (e) {
        if ('MODULE_NOT_FOUND' !== e.code) throw e;
        throw t;
      }
    }
    try {
      e.exports.nodeTypeInfo = parcelRequire('9Mj8t');
    } catch (e) {}
  }),
  parcelRequire.register('9Mj8t', function (e, t) {
    e.exports = JSON.parse(
      '[{"type":"declaration","named":true,"subtypes":[{"type":"class_declaration","named":true},{"type":"function_declaration","named":true},{"type":"generator_function_declaration","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]},{"type":"expression","named":true,"subtypes":[{"type":"assignment_expression","named":true},{"type":"augmented_assignment_expression","named":true},{"type":"await_expression","named":true},{"type":"binary_expression","named":true},{"type":"jsx_element","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"new_expression","named":true},{"type":"primary_expression","named":true},{"type":"ternary_expression","named":true},{"type":"unary_expression","named":true},{"type":"update_expression","named":true},{"type":"yield_expression","named":true}]},{"type":"pattern","named":true,"subtypes":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true},{"type":"rest_pattern","named":true}]},{"type":"primary_expression","named":true,"subtypes":[{"type":"array","named":true},{"type":"arrow_function","named":true},{"type":"call_expression","named":true},{"type":"class","named":true},{"type":"false","named":true},{"type":"function","named":true},{"type":"generator_function","named":true},{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"meta_property","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"object","named":true},{"type":"parenthesized_expression","named":true},{"type":"regex","named":true},{"type":"string","named":true},{"type":"subscript_expression","named":true},{"type":"super","named":true},{"type":"template_string","named":true},{"type":"this","named":true},{"type":"true","named":true},{"type":"undefined","named":true}]},{"type":"statement","named":true,"subtypes":[{"type":"break_statement","named":true},{"type":"continue_statement","named":true},{"type":"debugger_statement","named":true},{"type":"declaration","named":true},{"type":"do_statement","named":true},{"type":"empty_statement","named":true},{"type":"export_statement","named":true},{"type":"expression_statement","named":true},{"type":"for_in_statement","named":true},{"type":"for_statement","named":true},{"type":"if_statement","named":true},{"type":"import_statement","named":true},{"type":"labeled_statement","named":true},{"type":"return_statement","named":true},{"type":"statement_block","named":true},{"type":"switch_statement","named":true},{"type":"throw_statement","named":true},{"type":"try_statement","named":true},{"type":"while_statement","named":true},{"type":"with_statement","named":true}]},{"type":"arguments","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"arrow_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":false,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"augmented_assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"await_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"binary_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!=","named":false},{"type":"!==","named":false},{"type":"%","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"/","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>>","named":false},{"type":"??","named":false},{"type":"^","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"|","named":false},{"type":"||","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"break_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"call_expression","named":true,"fields":{"arguments":{"multiple":false,"required":true,"types":[{"type":"arguments","named":true},{"type":"template_string","named":true}]},"function":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"catch_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]}}},{"type":"class","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_body","named":true,"fields":{"member":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"public_field_definition","named":true}]}}},{"type":"class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_heritage","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"computed_property_name","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"continue_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"debugger_statement","named":true,"fields":{}},{"type":"decorator","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true}]}},{"type":"do_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"else_clause","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"empty_statement","named":true,"fields":{}},{"type":"export_clause","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"export_specifier","named":true}]}},{"type":"export_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}}},{"type":"export_statement","named":true,"fields":{"declaration":{"multiple":false,"required":false,"types":[{"type":"declaration","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"export_clause","named":true}]}},{"type":"expression_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"finally_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"for_in_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"for_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true}]},"increment":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"initializer":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]}}},{"type":"formal_parameters","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"generator_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"generator_function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"if_statement","named":true,"fields":{"alternative":{"multiple":false,"required":false,"types":[{"type":"else_clause","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}}},{"type":"import","named":true,"fields":{}},{"type":"import_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"named_imports","named":true},{"type":"namespace_import","named":true}]}},{"type":"import_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}}},{"type":"import_statement","named":true,"fields":{"source":{"multiple":false,"required":true,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"import_clause","named":true}]}},{"type":"jsx_attribute","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_namespace_name","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},{"type":"jsx_closing_element","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"nested_identifier","named":true}]}}},{"type":"jsx_element","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_closing_element","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_opening_element","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true},{"type":"spread_element","named":true}]}},{"type":"jsx_fragment","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_fragment","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_namespace_name","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"jsx_opening_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"nested_identifier","named":true}]}}},{"type":"jsx_self_closing_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"nested_identifier","named":true}]}}},{"type":"labeled_statement","named":true,"fields":{"label":{"multiple":false,"required":true,"types":[{"type":"statement_identifier","named":true}]}},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"lexical_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"member_expression","named":true,"fields":{"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"property":{"multiple":false,"required":true,"types":[{"type":"property_identifier","named":true}]}}},{"type":"meta_property","named":true,"fields":{}},{"type":"method_definition","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"named_imports","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"import_specifier","named":true}]}},{"type":"namespace_import","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"nested_identifier","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true}]}},{"type":"new_expression","named":true,"fields":{"arguments":{"multiple":false,"required":false,"types":[{"type":"arguments","named":true}]},"constructor":{"multiple":false,"required":true,"types":[{"type":"primary_expression","named":true}]}}},{"type":"object","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"pair","named":true},{"type":"shorthand_property_identifier","named":true},{"type":"spread_element","named":true}]}},{"type":"object_assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"object_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"object_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"object_assignment_pattern","named":true},{"type":"pair_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]}},{"type":"pair","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"pair_pattern","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]}}},{"type":"parenthesized_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"program","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"hash_bang_line","named":true},{"type":"statement","named":true}]}},{"type":"public_field_definition","named":true,"fields":{"property":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"regex","named":true,"fields":{"flags":{"multiple":false,"required":false,"types":[{"type":"regex_flags","named":true}]},"pattern":{"multiple":false,"required":true,"types":[{"type":"regex_pattern","named":true}]}}},{"type":"rest_pattern","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]}},{"type":"return_statement","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"sequence_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"spread_element","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"statement_block","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true}]}},{"type":"subscript_expression","named":true,"fields":{"index":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"switch_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"switch_case","named":true},{"type":"switch_default","named":true}]}},{"type":"switch_case","named":true,"fields":{"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"switch_default","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"switch_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"switch_body","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"template_string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"template_substitution","named":true}]}},{"type":"template_substitution","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"ternary_expression","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"throw_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"try_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"finalizer":{"multiple":false,"required":false,"types":[{"type":"finally_clause","named":true}]},"handler":{"multiple":false,"required":false,"types":[{"type":"catch_clause","named":true}]}}},{"type":"unary_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"delete","named":false},{"type":"typeof","named":false},{"type":"void","named":false},{"type":"~","named":false}]}}},{"type":"update_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"++","named":false},{"type":"--","named":false}]}}},{"type":"variable_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"variable_declarator","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"while_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"with_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"yield_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"!","named":false},{"type":"!=","named":false},{"type":"!==","named":false},{"type":"\\"","named":false},{"type":"${","named":false},{"type":"%","named":false},{"type":"%=","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"\'","named":false},{"type":"(","named":false},{"type":")","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+","named":false},{"type":"++","named":false},{"type":"+=","named":false},{"type":",","named":false},{"type":"-","named":false},{"type":"--","named":false},{"type":"-=","named":false},{"type":".","named":false},{"type":"...","named":false},{"type":"/","named":false},{"type":"/=","named":false},{"type":":","named":false},{"type":";","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<<=","named":false},{"type":"<=","named":false},{"type":"=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":"=>","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>=","named":false},{"type":">>>","named":false},{"type":">>>=","named":false},{"type":"?","named":false},{"type":"?.","named":false},{"type":"??","named":false},{"type":"??=","named":false},{"type":"@","named":false},{"type":"[","named":false},{"type":"]","named":false},{"type":"^","named":false},{"type":"^=","named":false},{"type":"`","named":false},{"type":"as","named":false},{"type":"async","named":false},{"type":"await","named":false},{"type":"break","named":false},{"type":"case","named":false},{"type":"catch","named":false},{"type":"class","named":false},{"type":"comment","named":true},{"type":"const","named":false},{"type":"continue","named":false},{"type":"debugger","named":false},{"type":"default","named":false},{"type":"delete","named":false},{"type":"do","named":false},{"type":"else","named":false},{"type":"escape_sequence","named":true},{"type":"export","named":false},{"type":"extends","named":false},{"type":"false","named":true},{"type":"finally","named":false},{"type":"for","named":false},{"type":"from","named":false},{"type":"function","named":false},{"type":"get","named":false},{"type":"hash_bang_line","named":true},{"type":"identifier","named":true},{"type":"if","named":false},{"type":"import","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"jsx_text","named":true},{"type":"let","named":false},{"type":"new","named":false},{"type":"null","named":true},{"type":"number","named":true},{"type":"of","named":false},{"type":"property_identifier","named":true},{"type":"regex_flags","named":true},{"type":"regex_pattern","named":true},{"type":"return","named":false},{"type":"set","named":false},{"type":"shorthand_property_identifier","named":true},{"type":"shorthand_property_identifier_pattern","named":true},{"type":"statement_identifier","named":true},{"type":"static","named":false},{"type":"super","named":true},{"type":"switch","named":false},{"type":"target","named":false},{"type":"this","named":true},{"type":"throw","named":false},{"type":"true","named":true},{"type":"try","named":false},{"type":"typeof","named":false},{"type":"undefined","named":true},{"type":"var","named":false},{"type":"void","named":false},{"type":"while","named":false},{"type":"with","named":false},{"type":"yield","named":false},{"type":"{","named":false},{"type":"|","named":false},{"type":"|=","named":false},{"type":"||","named":false},{"type":"||=","named":false},{"type":"}","named":false},{"type":"~","named":false}]'
    );
  }),
  parcelRequire.register('ZEtZr', function (e, t) {
    $parcel$defineInteropFlag(e.exports),
      $parcel$export(e.exports, 'globStreamSync', () => a),
      $parcel$export(e.exports, 'globStream', () => o),
      $parcel$export(e.exports, 'globSync', () => l),
      $parcel$export(e.exports, 'glob', () => h),
      $parcel$export(e.exports, 'globIterateSync', () => d),
      $parcel$export(e.exports, 'globIterate', () => p),
      $parcel$export(e.exports, 'streamSync', () => u),
      $parcel$export(e.exports, 'stream', () => c),
      $parcel$export(e.exports, 'iterateSync', () => f),
      $parcel$export(e.exports, 'iterate', () => m),
      $parcel$export(e.exports, 'sync', () => y),
      $parcel$export(e.exports, 'default', () => g),
      $parcel$export(e.exports, 'escape', () => parcelRequire('3YJWY').escape),
      $parcel$export(
        e.exports,
        'unescape',
        () => parcelRequire('gEmDE').unescape
      ),
      $parcel$export(e.exports, 'Glob', () => parcelRequire('93vBo').Glob),
      $parcel$export(
        e.exports,
        'hasMagic',
        () => parcelRequire('Umi74').hasMagic
      ),
      parcelRequire('iwEVV');
    var s = parcelRequire('3YJWY'),
      i = parcelRequire('gEmDE'),
      r = parcelRequire('93vBo'),
      n = parcelRequire('Umi74');
    parcelRequire('iwEVV');
    (s = parcelRequire('3YJWY')),
      (i = parcelRequire('gEmDE')),
      (r = parcelRequire('93vBo')),
      (n = parcelRequire('Umi74'));
    function a(e, t = {}) {
      return new (0, r.Glob)(e, t).streamSync();
    }
    function o(e, t = {}) {
      return new (0, r.Glob)(e, t).stream();
    }
    function l(e, t = {}) {
      return new (0, r.Glob)(e, t).walkSync();
    }
    async function h(e, t = {}) {
      return new (0, r.Glob)(e, t).walk();
    }
    function d(e, t = {}) {
      return new (0, r.Glob)(e, t).iterateSync();
    }
    function p(e, t = {}) {
      return new (0, r.Glob)(e, t).iterate();
    }
    const u = a,
      c = Object.assign(o, { sync: a }),
      f = d,
      m = Object.assign(p, { sync: d }),
      y = Object.assign(l, { stream: a, iterate: d });
    var g = Object.assign(h, {
      glob: h,
      globSync: l,
      sync: y,
      globStream: o,
      stream: c,
      globStreamSync: a,
      streamSync: u,
      globIterate: p,
      iterate: m,
      globIterateSync: d,
      iterateSync: f,
      Glob: r.Glob,
      hasMagic: n.hasMagic,
      escape: s.escape,
      unescape: i.unescape,
    });
  }),
  parcelRequire.register('iwEVV', function (e, t) {
    $parcel$export(e.exports, 'Minimatch', () => P),
      $parcel$export(e.exports, 'GLOBSTAR', () => R),
      $parcel$export(e.exports, 'escape', () => parcelRequire('3YJWY').escape),
      $parcel$export(
        e.exports,
        'unescape',
        () => parcelRequire('gEmDE').unescape
      );
    var s = parcelRequire('dpnWh'),
      i = parcelRequire('7kDBm'),
      r = parcelRequire('54icN'),
      n = parcelRequire('3YJWY'),
      a = parcelRequire('gEmDE');
    (r = parcelRequire('54icN')),
      (n = parcelRequire('3YJWY')),
      (a = parcelRequire('gEmDE'));
    const o = (e, t, s = {}) => (
      (0, i.assertValidPattern)(t),
      !(!s.nocomment && '#' === t.charAt(0)) && new P(t, s).match(e)
    );
    const l = /^\*+([^+@!?\*\[\(]*)$/,
      h = (e) => (t) => !t.startsWith('.') && t.endsWith(e),
      d = (e) => (t) => t.endsWith(e),
      p = (e) => (
        (e = e.toLowerCase()),
        (t) => !t.startsWith('.') && t.toLowerCase().endsWith(e)
      ),
      u = (e) => ((e = e.toLowerCase()), (t) => t.toLowerCase().endsWith(e)),
      c = /^\*+\.\*+$/,
      f = (e) => !e.startsWith('.') && e.includes('.'),
      m = (e) => '.' !== e && '..' !== e && e.includes('.'),
      y = /^\.\*+$/,
      g = (e) => '.' !== e && '..' !== e && e.startsWith('.'),
      b = /^\*+$/,
      w = (e) => 0 !== e.length && !e.startsWith('.'),
      x = (e) => 0 !== e.length && '.' !== e && '..' !== e,
      $ = /^\?+([^+@!?\*\[\(]*)?$/,
      v = ([e, t = '']) => {
        const s = N([e]);
        return t
          ? ((t = t.toLowerCase()), (e) => s(e) && e.toLowerCase().endsWith(t))
          : s;
      },
      S = ([e, t = '']) => {
        const s = k([e]);
        return t
          ? ((t = t.toLowerCase()), (e) => s(e) && e.toLowerCase().endsWith(t))
          : s;
      },
      _ = ([e, t = '']) => {
        const s = k([e]);
        return t ? (e) => s(e) && e.endsWith(t) : s;
      },
      E = ([e, t = '']) => {
        const s = N([e]);
        return t ? (e) => s(e) && e.endsWith(t) : s;
      },
      N = ([e]) => {
        const t = e.length;
        return (e) => e.length === t && !e.startsWith('.');
      },
      k = ([e]) => {
        const t = e.length;
        return (e) => e.length === t && '.' !== e && '..' !== e;
      },
      T =
        'object' == typeof process && process
          ? ('object' == typeof process.env &&
              process.env &&
              process.env.__MINIMATCH_TESTING_PLATFORM__) ||
            process.platform
          : 'posix';
    o.sep = 'win32' === T ? { sep: '\\' }.sep : { sep: '/' }.sep;
    const R = Symbol('globstar **');
    o.GLOBSTAR = R;
    o.filter =
      (e, t = {}) =>
      (s) =>
        o(s, e, t);
    const q = (e, t = {}) => Object.assign({}, e, t);
    o.defaults = (e) => {
      if (!e || 'object' != typeof e || !Object.keys(e).length) return o;
      const t = o;
      return Object.assign((s, i, r = {}) => t(s, i, q(e, r)), {
        Minimatch: class extends t.Minimatch {
          constructor(t, s = {}) {
            super(t, q(e, s));
          }
          static defaults(s) {
            return t.defaults(q(e, s)).Minimatch;
          }
        },
        AST: class extends t.AST {
          constructor(t, s, i = {}) {
            super(t, s, q(e, i));
          }
          static fromGlob(s, i = {}) {
            return t.AST.fromGlob(s, q(e, i));
          }
        },
        unescape: (s, i = {}) => t.unescape(s, q(e, i)),
        escape: (s, i = {}) => t.escape(s, q(e, i)),
        filter: (s, i = {}) => t.filter(s, q(e, i)),
        defaults: (s) => t.defaults(q(e, s)),
        makeRe: (s, i = {}) => t.makeRe(s, q(e, i)),
        braceExpand: (s, i = {}) => t.braceExpand(s, q(e, i)),
        match: (s, i, r = {}) => t.match(s, i, q(e, r)),
        sep: t.sep,
        GLOBSTAR: R,
      });
    };
    const L = (e, t = {}) => (
      (0, i.assertValidPattern)(e),
      t.nobrace || !/\{(?:(?!\{).)*\}/.test(e)
        ? [e]
        : $parcel$interopDefault(s)(e)
    );
    o.braceExpand = L;
    o.makeRe = (e, t = {}) => new P(e, t).makeRe();
    o.match = (e, t, s = {}) => {
      const i = new P(t, s);
      return (
        (e = e.filter((e) => i.match(e))),
        i.options.nonull && !e.length && e.push(t),
        e
      );
    };
    const C = /[?*]|[+@!]\(.*?\)|\[|\]/;
    class P {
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
        (0, i.assertValidPattern)(e),
          (t = t || {}),
          (this.options = t),
          (this.pattern = e),
          (this.platform = t.platform || T),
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
        if (!t.nocomment && '#' === e.charAt(0))
          return void (this.comment = !0);
        if (!e) return void (this.empty = !0);
        this.parseNegate(),
          (this.globSet = [...new Set(this.braceExpand())]),
          t.debug && (this.debug = (...e) => console.error(...e)),
          this.debug(this.pattern, this.globSet);
        const s = this.globSet.map((e) => this.slashSplit(e));
        (this.globParts = this.preprocess(s)),
          this.debug(this.pattern, this.globParts);
        let i = this.globParts.map((e, t, s) => {
          if (this.isWindows && this.windowsNoMagicRoot) {
            const t = !(
                '' !== e[0] ||
                '' !== e[1] ||
                ('?' !== e[2] && C.test(e[2])) ||
                C.test(e[3])
              ),
              s = /^[a-z]:/i.test(e[0]);
            if (t)
              return [
                ...e.slice(0, 4),
                ...e.slice(4).map((e) => this.parse(e)),
              ];
            if (s) return [e[0], ...e.slice(1).map((e) => this.parse(e))];
          }
          return e.map((e) => this.parse(e));
        });
        if (
          (this.debug(this.pattern, i),
          (this.set = i.filter((e) => -1 === e.indexOf(!1))),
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
            for (let s = 0; s < e[t].length; s++)
              '**' === e[t][s] && (e[t][s] = '*');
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
            let s = t;
            for (; '**' === e[s + 1]; ) s++;
            s !== t && e.splice(t, s - t);
          }
          return e;
        });
      }
      levelOneOptimize(e) {
        return e.map((e) =>
          0 ===
          (e = e.reduce((e, t) => {
            const s = e[e.length - 1];
            return '**' === t && '**' === s
              ? e
              : '..' === t && s && '..' !== s && '.' !== s && '**' !== s
              ? (e.pop(), e)
              : (e.push(t), e);
          }, [])).length
            ? ['']
            : e
        );
      }
      levelTwoFileOptimize(e) {
        Array.isArray(e) || (e = this.slashSplit(e));
        let t = !1;
        do {
          if (((t = !1), !this.preserveMultipleSlashes)) {
            for (let s = 1; s < e.length - 1; s++) {
              const i = e[s];
              (1 === s && '' === i && '' === e[0]) ||
                ('.' !== i && '' !== i) ||
                ((t = !0), e.splice(s, 1), s--);
            }
            '.' !== e[0] ||
              2 !== e.length ||
              ('.' !== e[1] && '' !== e[1]) ||
              ((t = !0), e.pop());
          }
          let s = 0;
          for (; -1 !== (s = e.indexOf('..', s + 1)); ) {
            const i = e[s - 1];
            i &&
              '.' !== i &&
              '..' !== i &&
              '**' !== i &&
              ((t = !0), e.splice(s - 1, 2), (s -= 2));
          }
        } while (t);
        return 0 === e.length ? [''] : e;
      }
      firstPhasePreProcess(e) {
        let t = !1;
        do {
          t = !1;
          for (let s of e) {
            let i = -1;
            for (; -1 !== (i = s.indexOf('**', i + 1)); ) {
              let r = i;
              for (; '**' === s[r + 1]; ) r++;
              r > i && s.splice(i + 1, r - i);
              let n = s[i + 1];
              const a = s[i + 2],
                o = s[i + 3];
              if ('..' !== n) continue;
              if (
                !a ||
                '.' === a ||
                '..' === a ||
                !o ||
                '.' === o ||
                '..' === o
              )
                continue;
              (t = !0), s.splice(i, 1);
              const l = s.slice(0);
              (l[i] = '**'), e.push(l), i--;
            }
            if (!this.preserveMultipleSlashes) {
              for (let e = 1; e < s.length - 1; e++) {
                const i = s[e];
                (1 === e && '' === i && '' === s[0]) ||
                  ('.' !== i && '' !== i) ||
                  ((t = !0), s.splice(e, 1), e--);
              }
              '.' !== s[0] ||
                2 !== s.length ||
                ('.' !== s[1] && '' !== s[1]) ||
                ((t = !0), s.pop());
            }
            let r = 0;
            for (; -1 !== (r = s.indexOf('..', r + 1)); ) {
              const e = s[r - 1];
              if (e && '.' !== e && '..' !== e && '**' !== e) {
                t = !0;
                const e = 1 === r && '**' === s[r + 1] ? ['.'] : [];
                s.splice(r - 1, 2, ...e),
                  0 === s.length && s.push(''),
                  (r -= 2);
              }
            }
          }
        } while (t);
        return e;
      }
      secondPhasePreProcess(e) {
        for (let t = 0; t < e.length - 1; t++)
          for (let s = t + 1; s < e.length; s++) {
            const i = this.partsMatch(
              e[t],
              e[s],
              !this.preserveMultipleSlashes
            );
            i && ((e[t] = i), (e[s] = []));
          }
        return e.filter((e) => e.length);
      }
      partsMatch(e, t, s = !1) {
        let i = 0,
          r = 0,
          n = [],
          a = '';
        for (; i < e.length && r < t.length; )
          if (e[i] === t[r]) n.push('b' === a ? t[r] : e[i]), i++, r++;
          else if (s && '**' === e[i] && t[r] === e[i + 1]) n.push(e[i]), i++;
          else if (s && '**' === t[r] && e[i] === t[r + 1]) n.push(t[r]), r++;
          else if (
            '*' !== e[i] ||
            !t[r] ||
            (!this.options.dot && t[r].startsWith('.')) ||
            '**' === t[r]
          ) {
            if (
              '*' !== t[r] ||
              !e[i] ||
              (!this.options.dot && e[i].startsWith('.')) ||
              '**' === e[i]
            )
              return !1;
            if ('a' === a) return !1;
            (a = 'b'), n.push(t[r]), i++, r++;
          } else {
            if ('b' === a) return !1;
            (a = 'a'), n.push(e[i]), i++, r++;
          }
        return e.length === t.length && n;
      }
      parseNegate() {
        if (this.nonegate) return;
        const e = this.pattern;
        let t = !1,
          s = 0;
        for (let i = 0; i < e.length && '!' === e.charAt(i); i++) (t = !t), s++;
        s && (this.pattern = e.slice(s)), (this.negate = t);
      }
      matchOne(e, t, s = !1) {
        const i = this.options;
        if (this.isWindows) {
          const s =
              '' === e[0] &&
              '' === e[1] &&
              '?' === e[2] &&
              'string' == typeof e[3] &&
              /^[a-z]:$/i.test(e[3]),
            i =
              '' === t[0] &&
              '' === t[1] &&
              '?' === t[2] &&
              'string' == typeof t[3] &&
              /^[a-z]:$/i.test(t[3]);
          if (s && i) {
            const s = e[3],
              i = t[3];
            s.toLowerCase() === i.toLowerCase() && (e[3] = i);
          } else if (i && 'string' == typeof e[0]) {
            const s = t[3],
              i = e[0];
            s.toLowerCase() === i.toLowerCase() &&
              ((t[3] = i), (t = t.slice(3)));
          } else if (s && 'string' == typeof t[0]) {
            const s = e[3];
            s.toLowerCase() === t[0].toLowerCase() &&
              ((t[0] = s), (e = e.slice(3)));
          }
        }
        const { optimizationLevel: r = 1 } = this.options;
        r >= 2 && (e = this.levelTwoFileOptimize(e)),
          this.debug('matchOne', this, { file: e, pattern: t }),
          this.debug('matchOne', e.length, t.length);
        for (
          var n = 0, a = 0, o = e.length, l = t.length;
          n < o && a < l;
          n++, a++
        ) {
          this.debug('matchOne loop');
          var h = t[a],
            d = e[n];
          if ((this.debug(t, h, d), !1 === h)) return !1;
          if (h === R) {
            this.debug('GLOBSTAR', [t, h, d]);
            var p = n,
              u = a + 1;
            if (u === l) {
              for (this.debug('** at the end'); n < o; n++)
                if (
                  '.' === e[n] ||
                  '..' === e[n] ||
                  (!i.dot && '.' === e[n].charAt(0))
                )
                  return !1;
              return !0;
            }
            for (; p < o; ) {
              var c = e[p];
              if (
                (this.debug('\nglobstar while', e, p, t, u, c),
                this.matchOne(e.slice(p), t.slice(u), s))
              )
                return this.debug('globstar found match!', p, o, c), !0;
              if ('.' === c || '..' === c || (!i.dot && '.' === c.charAt(0))) {
                this.debug('dot detected!', e, p, t, u);
                break;
              }
              this.debug('globstar swallow a segment, and continue'), p++;
            }
            return !(
              !s ||
              (this.debug('\n>>> no match, partial?', e, p, t, u), p !== o)
            );
          }
          let r;
          if (
            ('string' == typeof h
              ? ((r = d === h), this.debug('string match', h, d, r))
              : ((r = h.test(d)), this.debug('pattern match', h, d, r)),
            !r)
          )
            return !1;
        }
        if (n === o && a === l) return !0;
        if (n === o) return s;
        if (a === l) return n === o - 1 && '' === e[n];
        throw new Error('wtf?');
      }
      braceExpand() {
        return L(this.pattern, this.options);
      }
      parse(e) {
        (0, i.assertValidPattern)(e);
        const t = this.options;
        if ('**' === e) return R;
        if ('' === e) return '';
        let s,
          n = null;
        (s = e.match(b))
          ? (n = t.dot ? x : w)
          : (s = e.match(l))
          ? (n = (t.nocase ? (t.dot ? u : p) : t.dot ? d : h)(s[1]))
          : (s = e.match($))
          ? (n = (t.nocase ? (t.dot ? S : v) : t.dot ? _ : E)(s))
          : (s = e.match(c))
          ? (n = t.dot ? m : f)
          : (s = e.match(y)) && (n = g);
        const a = r.AST.fromGlob(e, this.options).toMMPattern();
        return n ? Object.assign(a, { test: n }) : a;
      }
      makeRe() {
        if (this.regexp || !1 === this.regexp) return this.regexp;
        const e = this.set;
        if (!e.length) return (this.regexp = !1), this.regexp;
        const t = this.options,
          s = t.noglobstar
            ? '[^/]*?'
            : t.dot
            ? '(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?'
            : '(?:(?!(?:\\/|^)\\.).)*?',
          i = new Set(t.nocase ? ['i'] : []);
        let r = e
          .map((e) => {
            const t = e.map((e) => {
              if (e instanceof RegExp)
                for (const t of e.flags.split('')) i.add(t);
              return 'string' == typeof e
                ? e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')
                : e === R
                ? R
                : e._src;
            });
            return (
              t.forEach((e, i) => {
                const r = t[i + 1],
                  n = t[i - 1];
                e === R &&
                  n !== R &&
                  (void 0 === n
                    ? void 0 !== r && r !== R
                      ? (t[i + 1] = '(?:\\/|' + s + '\\/)?' + r)
                      : (t[i] = s)
                    : void 0 === r
                    ? (t[i - 1] = n + '(?:\\/|' + s + ')?')
                    : r !== R &&
                      ((t[i - 1] = n + '(?:\\/|\\/' + s + '\\/)' + r),
                      (t[i + 1] = R)));
              }),
              t.filter((e) => e !== R).join('/')
            );
          })
          .join('|');
        const [n, a] = e.length > 1 ? ['(?:', ')'] : ['', ''];
        (r = '^' + n + r + a + '$'), this.negate && (r = '^(?!' + r + ').+$');
        try {
          this.regexp = new RegExp(r, [...i].join(''));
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
        const s = this.options;
        this.isWindows && (e = e.split('\\').join('/'));
        const i = this.slashSplit(e);
        this.debug(this.pattern, 'split', i);
        const r = this.set;
        this.debug(this.pattern, 'set', r);
        let n = i[i.length - 1];
        if (!n) for (let e = i.length - 2; !n && e >= 0; e--) n = i[e];
        for (let e = 0; e < r.length; e++) {
          const a = r[e];
          let o = i;
          s.matchBase && 1 === a.length && (o = [n]);
          if (this.matchOne(o, a, t)) return !!s.flipNegate || !this.negate;
        }
        return !s.flipNegate && this.negate;
      }
      static defaults(e) {
        return o.defaults(e).Minimatch;
      }
    }
    (o.AST = r.AST),
      (o.Minimatch = P),
      (o.escape = n.escape),
      (o.unescape = a.unescape);
  }),
  parcelRequire.register('dpnWh', function (e, t) {
    var s = parcelRequire('2t6C9');
    e.exports = function (e) {
      if (!e) return [];
      '{}' === e.substr(0, 2) && (e = '\\{\\}' + e.substr(2));
      return m(
        (function (e) {
          return e
            .split('\\\\')
            .join(i)
            .split('\\{')
            .join(r)
            .split('\\}')
            .join(n)
            .split('\\,')
            .join(a)
            .split('\\.')
            .join(o);
        })(e),
        !0
      ).map(h);
    };
    var i = '\0SLASH' + Math.random() + '\0',
      r = '\0OPEN' + Math.random() + '\0',
      n = '\0CLOSE' + Math.random() + '\0',
      a = '\0COMMA' + Math.random() + '\0',
      o = '\0PERIOD' + Math.random() + '\0';
    function l(e) {
      return parseInt(e, 10) == e ? parseInt(e, 10) : e.charCodeAt(0);
    }
    function h(e) {
      return e
        .split(i)
        .join('\\')
        .split(r)
        .join('{')
        .split(n)
        .join('}')
        .split(a)
        .join(',')
        .split(o)
        .join('.');
    }
    function d(e) {
      if (!e) return [''];
      var t = [],
        i = s('{', '}', e);
      if (!i) return e.split(',');
      var r = i.pre,
        n = i.body,
        a = i.post,
        o = r.split(',');
      o[o.length - 1] += '{' + n + '}';
      var l = d(a);
      return (
        a.length && ((o[o.length - 1] += l.shift()), o.push.apply(o, l)),
        t.push.apply(t, o),
        t
      );
    }
    function p(e) {
      return '{' + e + '}';
    }
    function u(e) {
      return /^-?0\d/.test(e);
    }
    function c(e, t) {
      return e <= t;
    }
    function f(e, t) {
      return e >= t;
    }
    function m(e, t) {
      var i = [],
        r = s('{', '}', e);
      if (!r) return [e];
      var a = r.pre,
        o = r.post.length ? m(r.post, !1) : [''];
      if (/\$$/.test(r.pre))
        for (var h = 0; h < o.length; h++) {
          var y = a + '{' + r.body + '}' + o[h];
          i.push(y);
        }
      else {
        var g,
          b,
          w = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(r.body),
          x = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(r.body),
          $ = w || x,
          v = r.body.indexOf(',') >= 0;
        if (!$ && !v)
          return r.post.match(/,.*\}/)
            ? m((e = r.pre + '{' + r.body + n + r.post))
            : [e];
        if ($) g = r.body.split(/\.\./);
        else if (
          1 === (g = d(r.body)).length &&
          1 === (g = m(g[0], !1).map(p)).length
        )
          return o.map(function (e) {
            return r.pre + g[0] + e;
          });
        if ($) {
          var S = l(g[0]),
            _ = l(g[1]),
            E = Math.max(g[0].length, g[1].length),
            N = 3 == g.length ? Math.abs(l(g[2])) : 1,
            k = c;
          _ < S && ((N *= -1), (k = f));
          var T = g.some(u);
          b = [];
          for (var R = S; k(R, _); R += N) {
            var q;
            if (x) '\\' === (q = String.fromCharCode(R)) && (q = '');
            else if (((q = String(R)), T)) {
              var L = E - q.length;
              if (L > 0) {
                var C = new Array(L + 1).join('0');
                q = R < 0 ? '-' + C + q.slice(1) : C + q;
              }
            }
            b.push(q);
          }
        } else {
          b = [];
          for (var P = 0; P < g.length; P++) b.push.apply(b, m(g[P], !1));
        }
        for (P = 0; P < b.length; P++)
          for (h = 0; h < o.length; h++) {
            y = a + b[P] + o[h];
            (!t || $ || y) && i.push(y);
          }
      }
      return i;
    }
  }),
  parcelRequire.register('2t6C9', function (e, t) {
    'use strict';
    function s(e, t, s) {
      e instanceof RegExp && (e = i(e, s)),
        t instanceof RegExp && (t = i(t, s));
      var n = r(e, t, s);
      return (
        n && {
          start: n[0],
          end: n[1],
          pre: s.slice(0, n[0]),
          body: s.slice(n[0] + e.length, n[1]),
          post: s.slice(n[1] + t.length),
        }
      );
    }
    function i(e, t) {
      var s = t.match(e);
      return s ? s[0] : null;
    }
    function r(e, t, s) {
      var i,
        r,
        n,
        a,
        o,
        l = s.indexOf(e),
        h = s.indexOf(t, l + 1),
        d = l;
      if (l >= 0 && h > 0) {
        if (e === t) return [l, h];
        for (i = [], n = s.length; d >= 0 && !o; )
          d == l
            ? (i.push(d), (l = s.indexOf(e, d + 1)))
            : 1 == i.length
            ? (o = [i.pop(), h])
            : ((r = i.pop()) < n && ((n = r), (a = h)),
              (h = s.indexOf(t, d + 1))),
            (d = l < h && l >= 0 ? l : h);
        i.length && (o = [n, a]);
      }
      return o;
    }
    (e.exports = s), (s.range = r);
  }),
  parcelRequire.register('7kDBm', function (e, t) {
    $parcel$export(e.exports, 'assertValidPattern', () => s);
    const s = (e) => {
      if ('string' != typeof e) throw new TypeError('invalid pattern');
      if (e.length > 65536) throw new TypeError('pattern is too long');
    };
  }),
  parcelRequire.register('54icN', function (e, t) {
    $parcel$export(e.exports, 'AST', () => c);
    var s = parcelRequire('axb5s'),
      i = parcelRequire('gEmDE');
    const r = new Set(['!', '?', '+', '*', '@']),
      n = (e) => r.has(e),
      a = '(?!\\.)',
      o = new Set(['[', '.']),
      l = new Set(['..', '.']),
      h = new Set('().*{}+?[]^$\\!'),
      d = '[^/]',
      p = d + '*?',
      u = d + '+?';
    class c {
      type;
      #e;
      #t;
      #s = !1;
      #i = [];
      #r;
      #n;
      #a;
      #o = !1;
      #l;
      #h;
      #d = !1;
      constructor(e, t, s = {}) {
        (this.type = e),
          e && (this.#t = !0),
          (this.#r = t),
          (this.#e = this.#r ? this.#r.#e : this),
          (this.#l = this.#e === this ? s : this.#e.#l),
          (this.#a = this.#e === this ? [] : this.#e.#a),
          '!' !== e || this.#e.#o || this.#a.push(this),
          (this.#n = this.#r ? this.#r.#i.length : 0);
      }
      get hasMagic() {
        if (void 0 !== this.#t) return this.#t;
        for (const e of this.#i)
          if ('string' != typeof e && (e.type || e.hasMagic))
            return (this.#t = !0);
        return this.#t;
      }
      toString() {
        return void 0 !== this.#h
          ? this.#h
          : this.type
          ? (this.#h =
              this.type + '(' + this.#i.map((e) => String(e)).join('|') + ')')
          : (this.#h = this.#i.map((e) => String(e)).join(''));
      }
      #p() {
        if (this !== this.#e) throw new Error('should only call on root');
        if (this.#o) return this;
        let e;
        for (this.toString(), this.#o = !0; (e = this.#a.pop()); ) {
          if ('!' !== e.type) continue;
          let t = e,
            s = t.#r;
          for (; s; ) {
            for (let i = t.#n + 1; !s.type && i < s.#i.length; i++)
              for (const t of e.#i) {
                if ('string' == typeof t)
                  throw new Error('string part in extglob AST??');
                t.copyIn(s.#i[i]);
              }
            (t = s), (s = t.#r);
          }
        }
        return this;
      }
      push(...e) {
        for (const t of e)
          if ('' !== t) {
            if ('string' != typeof t && !(t instanceof c && t.#r === this))
              throw new Error('invalid part: ' + t);
            this.#i.push(t);
          }
      }
      toJSON() {
        const e =
          null === this.type
            ? this.#i
                .slice()
                .map((e) => ('string' == typeof e ? e : e.toJSON()))
            : [this.type, ...this.#i.map((e) => e.toJSON())];
        return (
          this.isStart() && !this.type && e.unshift([]),
          this.isEnd() &&
            (this === this.#e || (this.#e.#o && '!' === this.#r?.type)) &&
            e.push({}),
          e
        );
      }
      isStart() {
        if (this.#e === this) return !0;
        if (!this.#r?.isStart()) return !1;
        if (0 === this.#n) return !0;
        const e = this.#r;
        for (let t = 0; t < this.#n; t++) {
          const s = e.#i[t];
          if (!(s instanceof c && '!' === s.type)) return !1;
        }
        return !0;
      }
      isEnd() {
        if (this.#e === this) return !0;
        if ('!' === this.#r?.type) return !0;
        if (!this.#r?.isEnd()) return !1;
        if (!this.type) return this.#r?.isEnd();
        const e = this.#r ? this.#r.#i.length : 0;
        return this.#n === e - 1;
      }
      copyIn(e) {
        'string' == typeof e ? this.push(e) : this.push(e.clone(this));
      }
      clone(e) {
        const t = new c(this.type, e);
        for (const e of this.#i) t.copyIn(e);
        return t;
      }
      static #u(e, t, s, i) {
        let r = !1,
          a = !1,
          o = -1,
          l = !1;
        if (null === t.type) {
          let h = s,
            d = '';
          for (; h < e.length; ) {
            const s = e.charAt(h++);
            if (r || '\\' === s) (r = !r), (d += s);
            else if (a)
              h === o + 1
                ? ('^' !== s && '!' !== s) || (l = !0)
                : ']' !== s || (h === o + 2 && l) || (a = !1),
                (d += s);
            else if ('[' !== s)
              if (i.noext || !n(s) || '(' !== e.charAt(h)) d += s;
              else {
                t.push(d), (d = '');
                const r = new c(s, t);
                (h = c.#u(e, r, h, i)), t.push(r);
              }
            else (a = !0), (o = h), (l = !1), (d += s);
          }
          return t.push(d), h;
        }
        let h = s + 1,
          d = new c(null, t);
        const p = [];
        let u = '';
        for (; h < e.length; ) {
          const s = e.charAt(h++);
          if (r || '\\' === s) (r = !r), (u += s);
          else if (a)
            h === o + 1
              ? ('^' !== s && '!' !== s) || (l = !0)
              : ']' !== s || (h === o + 2 && l) || (a = !1),
              (u += s);
          else if ('[' !== s)
            if (n(s) && '(' === e.charAt(h)) {
              d.push(u), (u = '');
              const t = new c(s, d);
              d.push(t), (h = c.#u(e, t, h, i));
            } else if ('|' !== s) {
              if (')' === s)
                return (
                  '' === u && 0 === t.#i.length && (t.#d = !0),
                  d.push(u),
                  (u = ''),
                  t.push(...p, d),
                  h
                );
              u += s;
            } else d.push(u), (u = ''), p.push(d), (d = new c(null, t));
          else (a = !0), (o = h), (l = !1), (u += s);
        }
        return (
          (t.type = null), (t.#t = void 0), (t.#i = [e.substring(s - 1)]), h
        );
      }
      static fromGlob(e, t = {}) {
        const s = new c(null, void 0, t);
        return c.#u(e, s, 0, t), s;
      }
      toMMPattern() {
        if (this !== this.#e) return this.#e.toMMPattern();
        const e = this.toString(),
          [t, s, i, r] = this.toRegExpSource();
        if (
          !(
            i ||
            this.#t ||
            (this.#l.nocase &&
              !this.#l.nocaseMagicOnly &&
              e.toUpperCase() !== e.toLowerCase())
          )
        )
          return s;
        const n = (this.#l.nocase ? 'i' : '') + (r ? 'u' : '');
        return Object.assign(new RegExp(`^${t}$`, n), { _src: t, _glob: e });
      }
      toRegExpSource() {
        if ((this.#e === this && this.#p(), !this.type)) {
          const e = this.isStart() && this.isEnd(),
            t = this.#i
              .map((t) => {
                const [s, i, r, n] =
                  'string' == typeof t
                    ? c.#c(t, this.#t, e)
                    : t.toRegExpSource();
                return (this.#t = this.#t || r), (this.#s = this.#s || n), s;
              })
              .join('');
          let s = '';
          if (this.isStart() && 'string' == typeof this.#i[0]) {
            if (!(1 === this.#i.length && l.has(this.#i[0]))) {
              const e = o,
                i =
                  (this.#l.dot && e.has(t.charAt(0))) ||
                  (t.startsWith('\\.') && e.has(t.charAt(2))) ||
                  (t.startsWith('\\.\\.') && e.has(t.charAt(4))),
                r = !this.#l.dot && e.has(t.charAt(0));
              s = i ? '(?!\\.\\.?(?:$|/))' : r ? a : '';
            }
          }
          let r = '';
          this.isEnd() &&
            this.#e.#o &&
            '!' === this.#r?.type &&
            (r = '(?:$|\\/)');
          return [
            s + t + r,
            (0, i.unescape)(t),
            (this.#t = !!this.#t),
            this.#s,
          ];
        }
        const e = '!' === this.type ? '(?:(?!(?:' : '(?:',
          t = this.#i
            .map((e) => {
              if ('string' == typeof e)
                throw new Error('string type in extglob ast??');
              const [t, s, i, r] = e.toRegExpSource();
              return (this.#s = this.#s || r), t;
            })
            .filter((e) => !(this.isStart() && this.isEnd() && !e))
            .join('|');
        if (this.isStart() && this.isEnd() && !t && '!' !== this.type) {
          const e = this.toString();
          return (
            (this.#i = [e]),
            (this.type = null),
            (this.#t = void 0),
            [e, (0, i.unescape)(this.toString()), !1, !1]
          );
        }
        let s = '';
        if ('!' === this.type && this.#d)
          s = (this.isStart() && !this.#l.dot ? a : '') + u;
        else {
          s =
            e +
            t +
            ('!' === this.type
              ? '))' + (this.isStart() && !this.#l.dot ? a : '') + p + ')'
              : '@' === this.type
              ? ')'
              : `)${this.type}`);
        }
        return [s, (0, i.unescape)(t), (this.#t = !!this.#t), this.#s];
      }
      static #c(e, t, r = !1) {
        let n = !1,
          a = '',
          o = !1;
        for (let i = 0; i < e.length; i++) {
          const l = e.charAt(i);
          if (n) (n = !1), (a += (h.has(l) ? '\\' : '') + l);
          else if ('\\' !== l) {
            if ('[' === l) {
              const [r, n, l, h] = (0, s.parseClass)(e, i);
              if (l) {
                (a += r), (o = o || n), (i += l - 1), (t = t || h);
                continue;
              }
            }
            '*' !== l
              ? '?' !== l
                ? (a += l.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'))
                : ((a += d), (t = !0))
              : ((a += r && '*' === e ? u : p), (t = !0));
          } else i === e.length - 1 ? (a += '\\\\') : (n = !0);
        }
        return [a, (0, i.unescape)(e), !!t, o];
      }
    }
  }),
  parcelRequire.register('axb5s', function (e, t) {
    $parcel$export(e.exports, 'parseClass', () => n);
    const s = {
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
      i = (e) => e.replace(/[[\]\\-]/g, '\\$&'),
      r = (e) => e.join(''),
      n = (e, t) => {
        const n = t;
        if ('[' !== e.charAt(n)) throw new Error('not in a brace expression');
        const a = [],
          o = [];
        let l = n + 1,
          h = !1,
          d = !1,
          p = !1,
          u = !1,
          c = n,
          f = '';
        e: for (; l < e.length; ) {
          const t = e.charAt(l);
          if (('!' !== t && '^' !== t) || l !== n + 1) {
            if (']' === t && h && !p) {
              c = l + 1;
              break;
            }
            if (((h = !0), '\\' !== t || p)) {
              if ('[' === t && !p)
                for (const [t, [i, r, h]] of Object.entries(s))
                  if (e.startsWith(t, l)) {
                    if (f) return ['$.', !1, e.length - n, !0];
                    (l += t.length), h ? o.push(i) : a.push(i), (d = d || r);
                    continue e;
                  }
              (p = !1),
                f
                  ? (t > f
                      ? a.push(i(f) + '-' + i(t))
                      : t === f && a.push(i(t)),
                    (f = ''),
                    l++)
                  : e.startsWith('-]', l + 1)
                  ? (a.push(i(t + '-')), (l += 2))
                  : e.startsWith('-', l + 1)
                  ? ((f = t), (l += 2))
                  : (a.push(i(t)), l++);
            } else (p = !0), l++;
          } else (u = !0), l++;
        }
        if (c < l) return ['', !1, 0, !1];
        if (!a.length && !o.length) return ['$.', !1, e.length - n, !0];
        if (0 === o.length && 1 === a.length && /^\\?.$/.test(a[0]) && !u) {
          const e = 2 === a[0].length ? a[0].slice(-1) : a[0];
          return [
            ((m = e), m.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')),
            !1,
            c - n,
            !1,
          ];
        }
        var m;
        const y = '[' + (u ? '^' : '') + r(a) + ']',
          g = '[' + (u ? '' : '^') + r(o) + ']';
        return [
          a.length && o.length ? '(' + y + '|' + g + ')' : a.length ? y : g,
          d,
          c - n,
          !0,
        ];
      };
  }),
  parcelRequire.register('gEmDE', function (e, t) {
    $parcel$export(e.exports, 'unescape', () => s);
    const s = (e, { windowsPathsNoEscape: t = !1 } = {}) =>
      t
        ? e.replace(/\[([^\/\\])\]/g, '$1')
        : e
            .replace(/((?!\\).|^)\[([^\/\\])\]/g, '$1$2')
            .replace(/\\([^\/])/g, '$1');
  }),
  parcelRequire.register('3YJWY', function (e, t) {
    $parcel$export(e.exports, 'escape', () => s);
    const s = (e, { windowsPathsNoEscape: t = !1 } = {}) =>
      t ? e.replace(/[?*()[\]]/g, '[$&]') : e.replace(/[?*()[\]\\]/g, '\\$&');
  }),
  parcelRequire.register('93vBo', function (e, t) {
    $parcel$export(e.exports, 'Glob', () => o);
    var s = parcelRequire('iwEVV'),
      i = parcelRequire('angVO'),
      r = parcelRequire('zJ6SL'),
      n = parcelRequire('ael6h');
    const a =
      'object' == typeof process &&
      process &&
      'string' == typeof process.platform
        ? process.platform
        : 'linux';
    class o {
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
          this.windowsPathsNoEscape &&
            (e = e.map((e) => e.replace(/\\/g, '/'))),
          this.matchBase)
        ) {
          if (t.noglobstar)
            throw new TypeError('base matching requires globstar');
          e = e.map((e) => (e.includes('/') ? e : `./**/${e}`));
        }
        if (
          ((this.pattern = e),
          (this.platform = t.platform || a),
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
              ? i.PathScurryWin32
              : 'darwin' === t.platform
              ? i.PathScurryDarwin
              : t.platform
              ? i.PathScurryPosix
              : i.PathScurry;
          this.scurry = new e(this.cwd, { nocase: t.nocase, fs: t.fs });
        }
        this.nocase = this.scurry.nocase;
        const n = {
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
            debug: !!this.opts.debug,
          },
          o = this.pattern.map((e) => new (0, s.Minimatch)(e, n)),
          [l, h] = o.reduce(
            (e, t) => (e[0].push(...t.set), e[1].push(...t.globParts), e),
            [[], []]
          );
        this.patterns = l.map(
          (e, t) => new (0, r.Pattern)(e, h[t], 0, this.platform)
        );
      }
      async walk() {
        return [
          ...(await new (0, n.GlobWalker)(this.patterns, this.scurry.cwd, {
            ...this.opts,
            maxDepth:
              this.maxDepth !== 1 / 0
                ? this.maxDepth + this.scurry.cwd.depth()
                : 1 / 0,
            platform: this.platform,
            nocase: this.nocase,
          }).walk()),
        ];
      }
      walkSync() {
        return [
          ...new (0, n.GlobWalker)(this.patterns, this.scurry.cwd, {
            ...this.opts,
            maxDepth:
              this.maxDepth !== 1 / 0
                ? this.maxDepth + this.scurry.cwd.depth()
                : 1 / 0,
            platform: this.platform,
            nocase: this.nocase,
          }).walkSync(),
        ];
      }
      stream() {
        return new (0, n.GlobStream)(this.patterns, this.scurry.cwd, {
          ...this.opts,
          maxDepth:
            this.maxDepth !== 1 / 0
              ? this.maxDepth + this.scurry.cwd.depth()
              : 1 / 0,
          platform: this.platform,
          nocase: this.nocase,
        }).stream();
      }
      streamSync() {
        return new (0, n.GlobStream)(this.patterns, this.scurry.cwd, {
          ...this.opts,
          maxDepth:
            this.maxDepth !== 1 / 0
              ? this.maxDepth + this.scurry.cwd.depth()
              : 1 / 0,
          platform: this.platform,
          nocase: this.nocase,
        }).streamSync();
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
  }),
  parcelRequire.register('angVO', function (e, t) {
    $parcel$export(e.exports, 'PathScurryWin32', () => N),
      $parcel$export(e.exports, 'PathScurryPosix', () => k),
      $parcel$export(e.exports, 'PathScurryDarwin', () => T),
      $parcel$export(e.exports, 'PathScurry', () => R);
    var s = parcelRequire('6h6Nt'),
      i = parcelRequire('lsF96');
    const r = $7bVUU$fs.realpathSync.native,
      n = {
        lstatSync: $7bVUU$fs.lstatSync,
        readdir: $7bVUU$fs.readdir,
        readdirSync: $7bVUU$fs.readdirSync,
        readlinkSync: $7bVUU$fs.readlinkSync,
        realpathSync: r,
        promises: {
          lstat: $7bVUU$fspromises.lstat,
          readdir: $7bVUU$fspromises.readdir,
          readlink: $7bVUU$fspromises.readlink,
          realpath: $7bVUU$fspromises.realpath,
        },
      },
      a = (e) =>
        e && e !== n && e !== $7bVUU$fs
          ? { ...n, ...e, promises: { ...n.promises, ...(e.promises || {}) } }
          : n,
      o = /^\\\\\?\\([a-z]:)\\?$/i,
      l = /[\\\/]/,
      h = 10,
      d = 15,
      p = -16,
      u = 128,
      c = 256,
      f = 512,
      m = (e) =>
        e.isFile()
          ? 8
          : e.isDirectory()
          ? 4
          : e.isSymbolicLink()
          ? h
          : e.isCharacterDevice()
          ? 2
          : e.isBlockDevice()
          ? 6
          : e.isSocket()
          ? 12
          : e.isFIFO()
          ? 1
          : 0,
      y = new Map(),
      g = (e) => {
        const t = y.get(e);
        if (t) return t;
        const s = e.normalize('NFKD');
        return y.set(e, s), s;
      },
      b = new Map(),
      w = (e) => {
        const t = b.get(e);
        if (t) return t;
        const s = g(e.toLowerCase());
        return b.set(e, s), s;
      };
    class x extends s.LRUCache {
      constructor() {
        super({ max: 256 });
      }
    }
    class $ extends s.LRUCache {
      constructor(e = 16384) {
        super({ maxSize: e, sizeCalculation: (e) => e.length + 1 });
      }
    }
    class v {
      name;
      root;
      roots;
      parent;
      nocase;
      #f;
      #m;
      get dev() {
        return this.#m;
      }
      #y;
      get mode() {
        return this.#y;
      }
      #g;
      get nlink() {
        return this.#g;
      }
      #b;
      get uid() {
        return this.#b;
      }
      #w;
      get gid() {
        return this.#w;
      }
      #x;
      get rdev() {
        return this.#x;
      }
      #$;
      get blksize() {
        return this.#$;
      }
      #v;
      get ino() {
        return this.#v;
      }
      #S;
      get size() {
        return this.#S;
      }
      #_;
      get blocks() {
        return this.#_;
      }
      #E;
      get atimeMs() {
        return this.#E;
      }
      #N;
      get mtimeMs() {
        return this.#N;
      }
      #k;
      get ctimeMs() {
        return this.#k;
      }
      #T;
      get birthtimeMs() {
        return this.#T;
      }
      #R;
      get atime() {
        return this.#R;
      }
      #q;
      get mtime() {
        return this.#q;
      }
      #L;
      get ctime() {
        return this.#L;
      }
      #C;
      get birthtime() {
        return this.#C;
      }
      #P;
      #M;
      #F;
      #O;
      #A;
      #j;
      #D;
      #z;
      #I;
      #U;
      constructor(e, t = 0, s, i, r, n, o) {
        (this.name = e),
          (this.#P = r ? w(e) : g(e)),
          (this.#D = 1023 & t),
          (this.nocase = r),
          (this.roots = i),
          (this.root = s || this),
          (this.#z = n),
          (this.#F = o.fullpath),
          (this.#A = o.relative),
          (this.#j = o.relativePosix),
          (this.parent = o.parent),
          this.parent ? (this.#f = this.parent.#f) : (this.#f = a(o.fs));
      }
      depth() {
        return void 0 !== this.#M
          ? this.#M
          : this.parent
          ? (this.#M = this.parent.depth() + 1)
          : (this.#M = 0);
      }
      childrenCache() {
        return this.#z;
      }
      resolve(e) {
        if (!e) return this;
        const t = this.getRootString(e),
          s = e.substring(t.length).split(this.splitSep);
        return t ? this.getRoot(t).#B(s) : this.#B(s);
      }
      #B(e) {
        let t = this;
        for (const s of e) t = t.child(s);
        return t;
      }
      children() {
        const e = this.#z.get(this);
        if (e) return e;
        const t = Object.assign([], { provisional: 0 });
        return this.#z.set(this, t), (this.#D &= -17), t;
      }
      child(e, t) {
        if ('' === e || '.' === e) return this;
        if ('..' === e) return this.parent || this;
        const s = this.children(),
          i = this.nocase ? w(e) : g(e);
        for (const e of s) if (e.#P === i) return e;
        const r = this.parent ? this.sep : '',
          n = this.#F ? this.#F + r + e : void 0,
          a = this.newChild(e, 0, { ...t, parent: this, fullpath: n });
        return this.canReaddir() || (a.#D |= u), s.push(a), a;
      }
      relative() {
        if (void 0 !== this.#A) return this.#A;
        const e = this.name,
          t = this.parent;
        if (!t) return (this.#A = this.name);
        const s = t.relative(),
          i = s + (s && t.parent ? this.sep : '') + e;
        return (this.#A = i);
      }
      relativePosix() {
        if ('/' === this.sep) return this.relative();
        if (void 0 !== this.#j) return this.#j;
        const e = this.name,
          t = this.parent;
        if (!t) return (this.#j = this.fullpathPosix());
        const s = t.relativePosix(),
          i = s + (s && t.parent ? '/' : '') + e;
        return (this.#j = i);
      }
      fullpath() {
        if (void 0 !== this.#F) return this.#F;
        const e = this.name,
          t = this.parent;
        if (!t) return (this.#F = this.name);
        const s = t.fullpath() + (t.parent ? this.sep : '') + e;
        return (this.#F = s);
      }
      fullpathPosix() {
        if (void 0 !== this.#O) return this.#O;
        if ('/' === this.sep) return (this.#O = this.fullpath());
        if (!this.parent) {
          const e = this.fullpath().replace(/\\/g, '/');
          return /^[a-z]:\//i.test(e) ? (this.#O = `//?/${e}`) : (this.#O = e);
        }
        const e = this.parent,
          t = e.fullpathPosix(),
          s = t + (t && e.parent ? '/' : '') + this.name;
        return (this.#O = s);
      }
      isUnknown() {
        return 0 == (this.#D & d);
      }
      isFile() {
        return 8 == (this.#D & d);
      }
      isDirectory() {
        return 4 == (this.#D & d);
      }
      isCharacterDevice() {
        return 2 == (this.#D & d);
      }
      isBlockDevice() {
        return 6 == (this.#D & d);
      }
      isFIFO() {
        return 1 == (this.#D & d);
      }
      isSocket() {
        return 12 == (this.#D & d);
      }
      isSymbolicLink() {
        return (this.#D & h) === h;
      }
      lstatCached() {
        return 32 & this.#D ? this : void 0;
      }
      readlinkCached() {
        return this.#I;
      }
      realpathCached() {
        return this.#U;
      }
      readdirCached() {
        const e = this.children();
        return e.slice(0, e.provisional);
      }
      canReadlink() {
        if (this.#I) return !0;
        if (!this.parent) return !1;
        const e = this.#D & d;
        return !((0 !== e && e !== h) || this.#D & c || this.#D & u);
      }
      calledReaddir() {
        return !!(16 & this.#D);
      }
      isENOENT() {
        return !!(this.#D & u);
      }
      isNamed(e) {
        return this.nocase ? this.#P === w(e) : this.#P === g(e);
      }
      async readlink() {
        const e = this.#I;
        if (e) return e;
        if (this.canReadlink() && this.parent)
          try {
            const e = await this.#f.promises.readlink(this.fullpath()),
              t = this.parent.resolve(e);
            if (t) return (this.#I = t);
          } catch (e) {
            return void this.#W(e.code);
          }
      }
      readlinkSync() {
        const e = this.#I;
        if (e) return e;
        if (this.canReadlink() && this.parent)
          try {
            const e = this.#f.readlinkSync(this.fullpath()),
              t = this.parent.resolve(e);
            if (t) return (this.#I = t);
          } catch (e) {
            return void this.#W(e.code);
          }
      }
      #G(e) {
        this.#D |= 16;
        for (let t = e.provisional; t < e.length; t++) e[t].#V();
      }
      #V() {
        this.#D & u || ((this.#D = (this.#D | u) & p), this.#Y());
      }
      #Y() {
        const e = this.children();
        e.provisional = 0;
        for (const t of e) t.#V();
      }
      #J() {
        (this.#D |= f), this.#H();
      }
      #H() {
        if (64 & this.#D) return;
        let e = this.#D;
        4 == (e & d) && (e &= p), (this.#D = 64 | e), this.#Y();
      }
      #Z(e = '') {
        'ENOTDIR' === e || 'EPERM' === e
          ? this.#H()
          : 'ENOENT' === e
          ? this.#V()
          : (this.children().provisional = 0);
      }
      #Q(e = '') {
        if ('ENOTDIR' === e) {
          this.parent.#H();
        } else 'ENOENT' === e && this.#V();
      }
      #W(e = '') {
        let t = this.#D;
        (t |= c),
          'ENOENT' === e && (t |= u),
          ('EINVAL' !== e && 'UNKNOWN' !== e) || (t &= p),
          (this.#D = t),
          'ENOTDIR' === e && this.parent && this.parent.#H();
      }
      #K(e, t) {
        return this.#X(e, t) || this.#ee(e, t);
      }
      #ee(e, t) {
        const s = m(e),
          i = this.newChild(e.name, s, { parent: this }),
          r = i.#D & d;
        return (
          4 !== r && r !== h && 0 !== r && (i.#D |= 64),
          t.unshift(i),
          t.provisional++,
          i
        );
      }
      #X(e, t) {
        for (let s = t.provisional; s < t.length; s++) {
          const i = t[s];
          if ((this.nocase ? w(e.name) : g(e.name)) === i.#P)
            return this.#te(e, i, s, t);
        }
      }
      #te(e, t, s, i) {
        const r = t.name;
        return (
          (t.#D = (t.#D & p) | m(e)),
          r !== e.name && (t.name = e.name),
          s !== i.provisional &&
            (s === i.length - 1 ? i.pop() : i.splice(s, 1), i.unshift(t)),
          i.provisional++,
          t
        );
      }
      async lstat() {
        if (0 == (this.#D & u))
          try {
            return (
              this.#se(await this.#f.promises.lstat(this.fullpath())), this
            );
          } catch (e) {
            this.#Q(e.code);
          }
      }
      lstatSync() {
        if (0 == (this.#D & u))
          try {
            return this.#se(this.#f.lstatSync(this.fullpath())), this;
          } catch (e) {
            this.#Q(e.code);
          }
      }
      #se(e) {
        const {
          atime: t,
          atimeMs: s,
          birthtime: i,
          birthtimeMs: r,
          blksize: n,
          blocks: a,
          ctime: o,
          ctimeMs: l,
          dev: d,
          gid: u,
          ino: c,
          mode: f,
          mtime: y,
          mtimeMs: g,
          nlink: b,
          rdev: w,
          size: x,
          uid: $,
        } = e;
        (this.#R = t),
          (this.#E = s),
          (this.#C = i),
          (this.#T = r),
          (this.#$ = n),
          (this.#_ = a),
          (this.#L = o),
          (this.#k = l),
          (this.#m = d),
          (this.#w = u),
          (this.#v = c),
          (this.#y = f),
          (this.#q = y),
          (this.#N = g),
          (this.#g = b),
          (this.#x = w),
          (this.#S = x),
          (this.#b = $);
        const v = m(e);
        (this.#D = (this.#D & p) | v | 32),
          0 !== v && 4 !== v && v !== h && (this.#D |= 64);
      }
      #ie = [];
      #re = !1;
      #ne(e) {
        this.#re = !1;
        const t = this.#ie.slice();
        (this.#ie.length = 0), t.forEach((t) => t(null, e));
      }
      readdirCB(e, t = !1) {
        if (!this.canReaddir())
          return void (t ? e(null, []) : queueMicrotask(() => e(null, [])));
        const s = this.children();
        if (this.calledReaddir()) {
          const i = s.slice(0, s.provisional);
          return void (t ? e(null, i) : queueMicrotask(() => e(null, i)));
        }
        if ((this.#ie.push(e), this.#re)) return;
        this.#re = !0;
        const i = this.fullpath();
        this.#f.readdir(i, { withFileTypes: !0 }, (e, t) => {
          if (e) this.#Z(e.code), (s.provisional = 0);
          else {
            for (const e of t) this.#K(e, s);
            this.#G(s);
          }
          this.#ne(s.slice(0, s.provisional));
        });
      }
      #ae;
      async readdir() {
        if (!this.canReaddir()) return [];
        const e = this.children();
        if (this.calledReaddir()) return e.slice(0, e.provisional);
        const t = this.fullpath();
        if (this.#ae) await this.#ae;
        else {
          let s = () => {};
          this.#ae = new Promise((e) => (s = e));
          try {
            for (const s of await this.#f.promises.readdir(t, {
              withFileTypes: !0,
            }))
              this.#K(s, e);
            this.#G(e);
          } catch (t) {
            this.#Z(t.code), (e.provisional = 0);
          }
          (this.#ae = void 0), s();
        }
        return e.slice(0, e.provisional);
      }
      readdirSync() {
        if (!this.canReaddir()) return [];
        const e = this.children();
        if (this.calledReaddir()) return e.slice(0, e.provisional);
        const t = this.fullpath();
        try {
          for (const s of this.#f.readdirSync(t, { withFileTypes: !0 }))
            this.#K(s, e);
          this.#G(e);
        } catch (t) {
          this.#Z(t.code), (e.provisional = 0);
        }
        return e.slice(0, e.provisional);
      }
      canReaddir() {
        if (704 & this.#D) return !1;
        const e = d & this.#D;
        return 0 === e || 4 === e || e === h;
      }
      shouldWalk(e, t) {
        return (
          4 == (4 & this.#D) &&
          !(704 & this.#D) &&
          !e.has(this) &&
          (!t || t(this))
        );
      }
      async realpath() {
        if (this.#U) return this.#U;
        if (!(896 & this.#D))
          try {
            const e = await this.#f.promises.realpath(this.fullpath());
            return (this.#U = this.resolve(e));
          } catch (e) {
            this.#J();
          }
      }
      realpathSync() {
        if (this.#U) return this.#U;
        if (!(896 & this.#D))
          try {
            const e = this.#f.realpathSync(this.fullpath());
            return (this.#U = this.resolve(e));
          } catch (e) {
            this.#J();
          }
      }
    }
    class S extends v {
      sep = '\\';
      splitSep = l;
      constructor(e, t = 0, s, i, r, n, a) {
        super(e, t, s, i, r, n, a);
      }
      newChild(e, t = 0, s = {}) {
        return new S(
          e,
          t,
          this.root,
          this.roots,
          this.nocase,
          this.childrenCache(),
          s
        );
      }
      getRootString(e) {
        return $7bVUU$path.win32.parse(e).root;
      }
      getRoot(e) {
        if (
          (e = ((e) => e.replace(/\//g, '\\').replace(o, '$1\\'))(
            e.toUpperCase()
          )) === this.root.name
        )
          return this.root;
        for (const [t, s] of Object.entries(this.roots))
          if (this.sameRoot(e, t)) return (this.roots[e] = s);
        return (this.roots[e] = new N(e, this).root);
      }
      sameRoot(e, t = this.root.name) {
        return (
          (e = e.toUpperCase().replace(/\//g, '\\').replace(o, '$1\\')) === t
        );
      }
    }
    class _ extends v {
      splitSep = '/';
      sep = '/';
      constructor(e, t = 0, s, i, r, n, a) {
        super(e, t, s, i, r, n, a);
      }
      getRootString(e) {
        return e.startsWith('/') ? '/' : '';
      }
      getRoot(e) {
        return this.root;
      }
      newChild(e, t = 0, s = {}) {
        return new _(
          e,
          t,
          this.root,
          this.roots,
          this.nocase,
          this.childrenCache(),
          s
        );
      }
    }
    class E {
      root;
      rootPath;
      roots;
      cwd;
      #oe;
      #le;
      #z;
      nocase;
      #f;
      constructor(
        e = process.cwd(),
        t,
        s,
        { nocase: i, childrenCacheSize: r = 16384, fs: o = n } = {}
      ) {
        (this.#f = a(o)),
          (e instanceof URL || e.startsWith('file://')) &&
            (e = (0, $7bVUU$url.fileURLToPath)(e));
        const l = t.resolve(e);
        (this.roots = Object.create(null)),
          (this.rootPath = this.parseRootPath(l)),
          (this.#oe = new x()),
          (this.#le = new x()),
          (this.#z = new $(r));
        const h = l.substring(this.rootPath.length).split(s);
        if ((1 !== h.length || h[0] || h.pop(), void 0 === i))
          throw new TypeError(
            'must provide nocase setting to PathScurryBase ctor'
          );
        (this.nocase = i),
          (this.root = this.newRoot(this.#f)),
          (this.roots[this.rootPath] = this.root);
        let d = this.root,
          p = h.length - 1;
        const u = t.sep;
        let c = this.rootPath,
          f = !1;
        for (const e of h) {
          const t = p--;
          (d = d.child(e, {
            relative: new Array(t).fill('..').join(u),
            relativePosix: new Array(t).fill('..').join('/'),
            fullpath: (c += (f ? '' : u) + e),
          })),
            (f = !0);
        }
        this.cwd = d;
      }
      depth(e = this.cwd) {
        return 'string' == typeof e && (e = this.cwd.resolve(e)), e.depth();
      }
      childrenCache() {
        return this.#z;
      }
      resolve(...e) {
        let t = '';
        for (let s = e.length - 1; s >= 0; s--) {
          const i = e[s];
          if (i && '.' !== i && ((t = t ? `${i}/${t}` : i), this.isAbsolute(i)))
            break;
        }
        const s = this.#oe.get(t);
        if (void 0 !== s) return s;
        const i = this.cwd.resolve(t).fullpath();
        return this.#oe.set(t, i), i;
      }
      resolvePosix(...e) {
        let t = '';
        for (let s = e.length - 1; s >= 0; s--) {
          const i = e[s];
          if (i && '.' !== i && ((t = t ? `${i}/${t}` : i), this.isAbsolute(i)))
            break;
        }
        const s = this.#le.get(t);
        if (void 0 !== s) return s;
        const i = this.cwd.resolve(t).fullpathPosix();
        return this.#le.set(t, i), i;
      }
      relative(e = this.cwd) {
        return 'string' == typeof e && (e = this.cwd.resolve(e)), e.relative();
      }
      relativePosix(e = this.cwd) {
        return (
          'string' == typeof e && (e = this.cwd.resolve(e)), e.relativePosix()
        );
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
          : e instanceof v || ((t = e), (e = this.cwd));
        const { withFileTypes: s } = t;
        if (e.canReaddir()) {
          const t = await e.readdir();
          return s ? t : t.map((e) => e.name);
        }
        return [];
      }
      readdirSync(e = this.cwd, t = { withFileTypes: !0 }) {
        'string' == typeof e
          ? (e = this.cwd.resolve(e))
          : e instanceof v || ((t = e), (e = this.cwd));
        const { withFileTypes: s = !0 } = t;
        return e.canReaddir()
          ? s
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
      async readlink(
        e = this.cwd,
        { withFileTypes: t } = { withFileTypes: !1 }
      ) {
        'string' == typeof e
          ? (e = this.cwd.resolve(e))
          : e instanceof v || ((t = e.withFileTypes), (e = this.cwd));
        const s = await e.readlink();
        return t ? s : s?.fullpath();
      }
      readlinkSync(e = this.cwd, { withFileTypes: t } = { withFileTypes: !1 }) {
        'string' == typeof e
          ? (e = this.cwd.resolve(e))
          : e instanceof v || ((t = e.withFileTypes), (e = this.cwd));
        const s = e.readlinkSync();
        return t ? s : s?.fullpath();
      }
      async realpath(
        e = this.cwd,
        { withFileTypes: t } = { withFileTypes: !1 }
      ) {
        'string' == typeof e
          ? (e = this.cwd.resolve(e))
          : e instanceof v || ((t = e.withFileTypes), (e = this.cwd));
        const s = await e.realpath();
        return t ? s : s?.fullpath();
      }
      realpathSync(e = this.cwd, { withFileTypes: t } = { withFileTypes: !1 }) {
        'string' == typeof e
          ? (e = this.cwd.resolve(e))
          : e instanceof v || ((t = e.withFileTypes), (e = this.cwd));
        const s = e.realpathSync();
        return t ? s : s?.fullpath();
      }
      async walk(e = this.cwd, t = {}) {
        'string' == typeof e
          ? (e = this.cwd.resolve(e))
          : e instanceof v || ((t = e), (e = this.cwd));
        const {
            withFileTypes: s = !0,
            follow: i = !1,
            filter: r,
            walkFilter: n,
          } = t,
          a = [];
        (r && !r(e)) || a.push(s ? e : e.fullpath());
        const o = new Set(),
          l = (e, t) => {
            o.add(e),
              e.readdirCB((e, h) => {
                if (e) return t(e);
                let d = h.length;
                if (!d) return t();
                const p = () => {
                  0 == --d && t();
                };
                for (const e of h)
                  (r && !r(e)) || a.push(s ? e : e.fullpath()),
                    i && e.isSymbolicLink()
                      ? e
                          .realpath()
                          .then((e) => (e?.isUnknown() ? e.lstat() : e))
                          .then((e) => (e?.shouldWalk(o, n) ? l(e, p) : p()))
                      : e.shouldWalk(o, n)
                      ? l(e, p)
                      : p();
              }, !0);
          },
          h = e;
        return new Promise((e, t) => {
          l(h, (s) => {
            if (s) return t(s);
            e(a);
          });
        });
      }
      walkSync(e = this.cwd, t = {}) {
        'string' == typeof e
          ? (e = this.cwd.resolve(e))
          : e instanceof v || ((t = e), (e = this.cwd));
        const {
            withFileTypes: s = !0,
            follow: i = !1,
            filter: r,
            walkFilter: n,
          } = t,
          a = [];
        (r && !r(e)) || a.push(s ? e : e.fullpath());
        const o = new Set([e]);
        for (const e of o) {
          const t = e.readdirSync();
          for (const e of t) {
            (r && !r(e)) || a.push(s ? e : e.fullpath());
            let t = e;
            if (e.isSymbolicLink()) {
              if (!i || !(t = e.realpathSync())) continue;
              t.isUnknown() && t.lstatSync();
            }
            t.shouldWalk(o, n) && o.add(t);
          }
        }
        return a;
      }
      [Symbol.asyncIterator]() {
        return this.iterate();
      }
      iterate(e = this.cwd, t = {}) {
        return (
          'string' == typeof e
            ? (e = this.cwd.resolve(e))
            : e instanceof v || ((t = e), (e = this.cwd)),
          this.stream(e, t)[Symbol.asyncIterator]()
        );
      }
      [Symbol.iterator]() {
        return this.iterateSync();
      }
      *iterateSync(e = this.cwd, t = {}) {
        'string' == typeof e
          ? (e = this.cwd.resolve(e))
          : e instanceof v || ((t = e), (e = this.cwd));
        const {
          withFileTypes: s = !0,
          follow: i = !1,
          filter: r,
          walkFilter: n,
        } = t;
        (r && !r(e)) || (yield s ? e : e.fullpath());
        const a = new Set([e]);
        for (const e of a) {
          const t = e.readdirSync();
          for (const e of t) {
            (r && !r(e)) || (yield s ? e : e.fullpath());
            let t = e;
            if (e.isSymbolicLink()) {
              if (!i || !(t = e.realpathSync())) continue;
              t.isUnknown() && t.lstatSync();
            }
            t.shouldWalk(a, n) && a.add(t);
          }
        }
      }
      stream(e = this.cwd, t = {}) {
        'string' == typeof e
          ? (e = this.cwd.resolve(e))
          : e instanceof v || ((t = e), (e = this.cwd));
        const {
            withFileTypes: s = !0,
            follow: r = !1,
            filter: n,
            walkFilter: a,
          } = t,
          o = new (0, i.Minipass)({ objectMode: !0 });
        (n && !n(e)) || o.write(s ? e : e.fullpath());
        const l = new Set(),
          h = [e];
        let d = 0;
        const p = () => {
          let e = !1;
          for (; !e; ) {
            const t = h.shift();
            if (!t) return void (0 === d && o.end());
            d++, l.add(t);
            const i = (t, c, f = !1) => {
              if (t) return o.emit('error', t);
              if (r && !f) {
                const e = [];
                for (const t of c)
                  t.isSymbolicLink() &&
                    e.push(
                      t.realpath().then((e) => (e?.isUnknown() ? e.lstat() : e))
                    );
                if (e.length)
                  return void Promise.all(e).then(() => i(null, c, !0));
              }
              for (const t of c)
                !t || (n && !n(t)) || o.write(s ? t : t.fullpath()) || (e = !0);
              d--;
              for (const e of c) {
                const t = e.realpathCached() || e;
                t.shouldWalk(l, a) && h.push(t);
              }
              e && !o.flowing ? o.once('drain', p) : u || p();
            };
            let u = !0;
            t.readdirCB(i, !0), (u = !1);
          }
        };
        return p(), o;
      }
      streamSync(e = this.cwd, t = {}) {
        'string' == typeof e
          ? (e = this.cwd.resolve(e))
          : e instanceof v || ((t = e), (e = this.cwd));
        const {
            withFileTypes: s = !0,
            follow: r = !1,
            filter: n,
            walkFilter: a,
          } = t,
          o = new (0, i.Minipass)({ objectMode: !0 }),
          l = new Set();
        (n && !n(e)) || o.write(s ? e : e.fullpath());
        const h = [e];
        let d = 0;
        const p = () => {
          let e = !1;
          for (; !e; ) {
            const t = h.shift();
            if (!t) return void (0 === d && o.end());
            d++, l.add(t);
            const i = t.readdirSync();
            for (const t of i)
              (n && !n(t)) || o.write(s ? t : t.fullpath()) || (e = !0);
            d--;
            for (const e of i) {
              let t = e;
              if (e.isSymbolicLink()) {
                if (!r || !(t = e.realpathSync())) continue;
                t.isUnknown() && t.lstatSync();
              }
              t.shouldWalk(l, a) && h.push(t);
            }
          }
          e && !o.flowing && o.once('drain', p);
        };
        return p(), o;
      }
    }
    class N extends E {
      sep = '\\';
      constructor(e = process.cwd(), t = {}) {
        const { nocase: s = !0 } = t;
        super(e, $7bVUU$path.win32, '\\', { ...t, nocase: s }),
          (this.nocase = s);
        for (let e = this.cwd; e; e = e.parent) e.nocase = this.nocase;
      }
      parseRootPath(e) {
        return $7bVUU$path.win32.parse(e).root.toUpperCase();
      }
      newRoot(e) {
        return new S(
          this.rootPath,
          4,
          void 0,
          this.roots,
          this.nocase,
          this.childrenCache(),
          { fs: e }
        );
      }
      isAbsolute(e) {
        return (
          e.startsWith('/') || e.startsWith('\\') || /^[a-z]:(\/|\\)/i.test(e)
        );
      }
    }
    class k extends E {
      sep = '/';
      constructor(e = process.cwd(), t = {}) {
        const { nocase: s = !1 } = t;
        super(e, $7bVUU$path.posix, '/', { ...t, nocase: s }),
          (this.nocase = s);
      }
      parseRootPath(e) {
        return '/';
      }
      newRoot(e) {
        return new _(
          this.rootPath,
          4,
          void 0,
          this.roots,
          this.nocase,
          this.childrenCache(),
          { fs: e }
        );
      }
      isAbsolute(e) {
        return e.startsWith('/');
      }
    }
    class T extends k {
      constructor(e = process.cwd(), t = {}) {
        const { nocase: s = !0 } = t;
        super(e, { ...t, nocase: s });
      }
    }
    process.platform;
    const R =
      'win32' === process.platform ? N : 'darwin' === process.platform ? T : k;
  }),
  parcelRequire.register('6h6Nt', function (e, t) {
    $parcel$export(e.exports, 'LRUCache', () => u);
    const s =
        'object' == typeof performance &&
        performance &&
        'function' == typeof performance.now
          ? performance
          : Date,
      i = new Set(),
      r = 'object' == typeof process && process ? process : {},
      n = (e, t, s, i) => {
        'function' == typeof r.emitWarning
          ? r.emitWarning(e, t, s, i)
          : console.error(`[${s}] ${t}: ${e}`);
      };
    let a = globalThis.AbortController,
      o = globalThis.AbortSignal;
    if (void 0 === a) {
      (o = class {
        onabort;
        _onabort = [];
        reason;
        aborted = !1;
        addEventListener(e, t) {
          this._onabort.push(t);
        }
      }),
        (a = class {
          constructor() {
            t();
          }
          signal = new o();
          abort(e) {
            if (!this.signal.aborted) {
              (this.signal.reason = e), (this.signal.aborted = !0);
              for (const t of this.signal._onabort) t(e);
              this.signal.onabort?.(e);
            }
          }
        });
      let e = '1' !== r.env?.LRU_CACHE_IGNORE_AC_WARNING;
      const t = () => {
        e &&
          ((e = !1),
          n(
            'AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.',
            'NO_ABORT_CONTROLLER',
            'ENOTSUP',
            t
          ));
      };
    }
    Symbol('type');
    const l = (e) => e && e === Math.floor(e) && e > 0 && isFinite(e),
      h = (e) =>
        l(e)
          ? e <= Math.pow(2, 8)
            ? Uint8Array
            : e <= Math.pow(2, 16)
            ? Uint16Array
            : e <= Math.pow(2, 32)
            ? Uint32Array
            : e <= Number.MAX_SAFE_INTEGER
            ? d
            : null
          : null;
    class d extends Array {
      constructor(e) {
        super(e), this.fill(0);
      }
    }
    class p {
      heap;
      length;
      static #he = !1;
      static create(e) {
        const t = h(e);
        if (!t) return [];
        p.#he = !0;
        const s = new p(e, t);
        return (p.#he = !1), s;
      }
      constructor(e, t) {
        if (!p.#he)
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
    class u {
      #de;
      #pe;
      #ue;
      #ce;
      #fe;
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
      #S;
      #me;
      #ye;
      #ge;
      #be;
      #we;
      #xe;
      #$e;
      #ve;
      #Se;
      #_e;
      #Ee;
      #Ne;
      #ke;
      #Te;
      #Re;
      #qe;
      static unsafeExposeInternals(e) {
        return {
          starts: e.#Ne,
          ttls: e.#ke,
          sizes: e.#Ee,
          keyMap: e.#ye,
          keyList: e.#ge,
          valList: e.#be,
          next: e.#we,
          prev: e.#xe,
          get head() {
            return e.#$e;
          },
          get tail() {
            return e.#ve;
          },
          free: e.#Se,
          isBackgroundFetch: (t) => e.#Le(t),
          backgroundFetch: (t, s, i, r) => e.#Ce(t, s, i, r),
          moveToTail: (t) => e.#Pe(t),
          indexes: (t) => e.#Me(t),
          rindexes: (t) => e.#Fe(t),
          isStale: (t) => e.#Oe(t),
        };
      }
      get max() {
        return this.#de;
      }
      get maxSize() {
        return this.#pe;
      }
      get calculatedSize() {
        return this.#me;
      }
      get size() {
        return this.#S;
      }
      get fetchMethod() {
        return this.#fe;
      }
      get dispose() {
        return this.#ue;
      }
      get disposeAfter() {
        return this.#ce;
      }
      constructor(e) {
        const {
          max: t = 0,
          ttl: s,
          ttlResolution: r = 1,
          ttlAutopurge: a,
          updateAgeOnGet: o,
          updateAgeOnHas: d,
          allowStale: c,
          dispose: f,
          disposeAfter: m,
          noDisposeOnSet: y,
          noUpdateTTL: g,
          maxSize: b = 0,
          maxEntrySize: w = 0,
          sizeCalculation: x,
          fetchMethod: $,
          noDeleteOnFetchRejection: v,
          noDeleteOnStaleGet: S,
          allowStaleOnFetchRejection: _,
          allowStaleOnFetchAbort: E,
          ignoreFetchAbort: N,
        } = e;
        if (0 !== t && !l(t))
          throw new TypeError('max option must be a nonnegative integer');
        const k = t ? h(t) : Array;
        if (!k) throw new Error('invalid max value: ' + t);
        if (
          ((this.#de = t),
          (this.#pe = b),
          (this.maxEntrySize = w || this.#pe),
          (this.sizeCalculation = x),
          this.sizeCalculation)
        ) {
          if (!this.#pe && !this.maxEntrySize)
            throw new TypeError(
              'cannot set sizeCalculation without setting maxSize or maxEntrySize'
            );
          if ('function' != typeof this.sizeCalculation)
            throw new TypeError('sizeCalculation set to non-function');
        }
        if (void 0 !== $ && 'function' != typeof $)
          throw new TypeError('fetchMethod must be a function if specified');
        if (
          ((this.#fe = $),
          (this.#Re = !!$),
          (this.#ye = new Map()),
          (this.#ge = new Array(t).fill(void 0)),
          (this.#be = new Array(t).fill(void 0)),
          (this.#we = new k(t)),
          (this.#xe = new k(t)),
          (this.#$e = 0),
          (this.#ve = 0),
          (this.#Se = p.create(t)),
          (this.#S = 0),
          (this.#me = 0),
          'function' == typeof f && (this.#ue = f),
          'function' == typeof m
            ? ((this.#ce = m), (this.#_e = []))
            : ((this.#ce = void 0), (this.#_e = void 0)),
          (this.#Te = !!this.#ue),
          (this.#qe = !!this.#ce),
          (this.noDisposeOnSet = !!y),
          (this.noUpdateTTL = !!g),
          (this.noDeleteOnFetchRejection = !!v),
          (this.allowStaleOnFetchRejection = !!_),
          (this.allowStaleOnFetchAbort = !!E),
          (this.ignoreFetchAbort = !!N),
          0 !== this.maxEntrySize)
        ) {
          if (0 !== this.#pe && !l(this.#pe))
            throw new TypeError(
              'maxSize must be a positive integer if specified'
            );
          if (!l(this.maxEntrySize))
            throw new TypeError(
              'maxEntrySize must be a positive integer if specified'
            );
          this.#Ae();
        }
        if (
          ((this.allowStale = !!c),
          (this.noDeleteOnStaleGet = !!S),
          (this.updateAgeOnGet = !!o),
          (this.updateAgeOnHas = !!d),
          (this.ttlResolution = l(r) || 0 === r ? r : 1),
          (this.ttlAutopurge = !!a),
          (this.ttl = s || 0),
          this.ttl)
        ) {
          if (!l(this.ttl))
            throw new TypeError('ttl must be a positive integer if specified');
          this.#je();
        }
        if (0 === this.#de && 0 === this.ttl && 0 === this.#pe)
          throw new TypeError(
            'At least one of max, maxSize, or ttl is required'
          );
        if (!this.ttlAutopurge && !this.#de && !this.#pe) {
          const e = 'LRU_CACHE_UNBOUNDED';
          if (((e) => !i.has(e))(e)) {
            i.add(e);
            n(
              'TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.',
              'UnboundedCacheWarning',
              e,
              u
            );
          }
        }
      }
      getRemainingTTL(e) {
        return this.#ye.has(e) ? 1 / 0 : 0;
      }
      #je() {
        const e = new d(this.#de),
          t = new d(this.#de);
        (this.#ke = e),
          (this.#Ne = t),
          (this.#De = (i, r, n = s.now()) => {
            if (
              ((t[i] = 0 !== r ? n : 0),
              (e[i] = r),
              0 !== r && this.ttlAutopurge)
            ) {
              const e = setTimeout(() => {
                this.#Oe(i) && this.delete(this.#ge[i]);
              }, r + 1);
              e.unref && e.unref();
            }
          }),
          (this.#ze = (i) => {
            t[i] = 0 !== e[i] ? s.now() : 0;
          }),
          (this.#Ie = (s, n) => {
            if (e[n]) {
              const a = e[n],
                o = t[n];
              (s.ttl = a),
                (s.start = o),
                (s.now = i || r()),
                (s.remainingTTL = s.now + a - o);
            }
          });
        let i = 0;
        const r = () => {
          const e = s.now();
          if (this.ttlResolution > 0) {
            i = e;
            const t = setTimeout(() => (i = 0), this.ttlResolution);
            t.unref && t.unref();
          }
          return e;
        };
        (this.getRemainingTTL = (s) => {
          const n = this.#ye.get(s);
          return void 0 === n
            ? 0
            : 0 === e[n] || 0 === t[n]
            ? 1 / 0
            : t[n] + e[n] - (i || r());
        }),
          (this.#Oe = (s) =>
            0 !== e[s] && 0 !== t[s] && (i || r()) - t[s] > e[s]);
      }
      #ze = () => {};
      #Ie = () => {};
      #De = () => {};
      #Oe = () => !1;
      #Ae() {
        const e = new d(this.#de);
        (this.#me = 0),
          (this.#Ee = e),
          (this.#Ue = (t) => {
            (this.#me -= e[t]), (e[t] = 0);
          }),
          (this.#Be = (e, t, s, i) => {
            if (this.#Le(t)) return 0;
            if (!l(s)) {
              if (!i)
                throw new TypeError(
                  'invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.'
                );
              if ('function' != typeof i)
                throw new TypeError('sizeCalculation must be a function');
              if (((s = i(t, e)), !l(s)))
                throw new TypeError(
                  'sizeCalculation return invalid (expect positive integer)'
                );
            }
            return s;
          }),
          (this.#We = (t, s, i) => {
            if (((e[t] = s), this.#pe)) {
              const s = this.#pe - e[t];
              for (; this.#me > s; ) this.#Ge(!0);
            }
            (this.#me += e[t]),
              i && ((i.entrySize = s), (i.totalCalculatedSize = this.#me));
          });
      }
      #Ue = (e) => {};
      #We = (e, t, s) => {};
      #Be = (e, t, s, i) => {
        if (s || i)
          throw new TypeError(
            'cannot set size without setting maxSize or maxEntrySize on cache'
          );
        return 0;
      };
      *#Me({ allowStale: e = this.allowStale } = {}) {
        if (this.#S)
          for (
            let t = this.#ve;
            this.#Ve(t) && ((!e && this.#Oe(t)) || (yield t), t !== this.#$e);

          )
            t = this.#xe[t];
      }
      *#Fe({ allowStale: e = this.allowStale } = {}) {
        if (this.#S)
          for (
            let t = this.#$e;
            this.#Ve(t) && ((!e && this.#Oe(t)) || (yield t), t !== this.#ve);

          )
            t = this.#we[t];
      }
      #Ve(e) {
        return void 0 !== e && this.#ye.get(this.#ge[e]) === e;
      }
      *entries() {
        for (const e of this.#Me())
          void 0 === this.#be[e] ||
            void 0 === this.#ge[e] ||
            this.#Le(this.#be[e]) ||
            (yield [this.#ge[e], this.#be[e]]);
      }
      *rentries() {
        for (const e of this.#Fe())
          void 0 === this.#be[e] ||
            void 0 === this.#ge[e] ||
            this.#Le(this.#be[e]) ||
            (yield [this.#ge[e], this.#be[e]]);
      }
      *keys() {
        for (const e of this.#Me()) {
          const t = this.#ge[e];
          void 0 === t || this.#Le(this.#be[e]) || (yield t);
        }
      }
      *rkeys() {
        for (const e of this.#Fe()) {
          const t = this.#ge[e];
          void 0 === t || this.#Le(this.#be[e]) || (yield t);
        }
      }
      *values() {
        for (const e of this.#Me()) {
          void 0 === this.#be[e] ||
            this.#Le(this.#be[e]) ||
            (yield this.#be[e]);
        }
      }
      *rvalues() {
        for (const e of this.#Fe()) {
          void 0 === this.#be[e] ||
            this.#Le(this.#be[e]) ||
            (yield this.#be[e]);
        }
      }
      [Symbol.iterator]() {
        return this.entries();
      }
      find(e, t = {}) {
        for (const s of this.#Me()) {
          const i = this.#be[s],
            r = this.#Le(i) ? i.__staleWhileFetching : i;
          if (void 0 !== r && e(r, this.#ge[s], this))
            return this.get(this.#ge[s], t);
        }
      }
      forEach(e, t = this) {
        for (const s of this.#Me()) {
          const i = this.#be[s],
            r = this.#Le(i) ? i.__staleWhileFetching : i;
          void 0 !== r && e.call(t, r, this.#ge[s], this);
        }
      }
      rforEach(e, t = this) {
        for (const s of this.#Fe()) {
          const i = this.#be[s],
            r = this.#Le(i) ? i.__staleWhileFetching : i;
          void 0 !== r && e.call(t, r, this.#ge[s], this);
        }
      }
      purgeStale() {
        let e = !1;
        for (const t of this.#Fe({ allowStale: !0 }))
          this.#Oe(t) && (this.delete(this.#ge[t]), (e = !0));
        return e;
      }
      dump() {
        const e = [];
        for (const t of this.#Me({ allowStale: !0 })) {
          const i = this.#ge[t],
            r = this.#be[t],
            n = this.#Le(r) ? r.__staleWhileFetching : r;
          if (void 0 === n || void 0 === i) continue;
          const a = { value: n };
          if (this.#ke && this.#Ne) {
            a.ttl = this.#ke[t];
            const e = s.now() - this.#Ne[t];
            a.start = Math.floor(Date.now() - e);
          }
          this.#Ee && (a.size = this.#Ee[t]), e.unshift([i, a]);
        }
        return e;
      }
      load(e) {
        this.clear();
        for (const [t, i] of e) {
          if (i.start) {
            const e = Date.now() - i.start;
            i.start = s.now() - e;
          }
          this.set(t, i.value, i);
        }
      }
      set(e, t, s = {}) {
        if (void 0 === t) return this.delete(e), this;
        const {
          ttl: i = this.ttl,
          start: r,
          noDisposeOnSet: n = this.noDisposeOnSet,
          sizeCalculation: a = this.sizeCalculation,
          status: o,
        } = s;
        let { noUpdateTTL: l = this.noUpdateTTL } = s;
        const h = this.#Be(e, t, s.size || 0, a);
        if (this.maxEntrySize && h > this.maxEntrySize)
          return (
            o && ((o.set = 'miss'), (o.maxEntrySizeExceeded = !0)),
            this.delete(e),
            this
          );
        let d = 0 === this.#S ? void 0 : this.#ye.get(e);
        if (void 0 === d)
          (d =
            0 === this.#S
              ? this.#ve
              : 0 !== this.#Se.length
              ? this.#Se.pop()
              : this.#S === this.#de
              ? this.#Ge(!1)
              : this.#S),
            (this.#ge[d] = e),
            (this.#be[d] = t),
            this.#ye.set(e, d),
            (this.#we[this.#ve] = d),
            (this.#xe[d] = this.#ve),
            (this.#ve = d),
            this.#S++,
            this.#We(d, h, o),
            o && (o.set = 'add'),
            (l = !1);
        else {
          this.#Pe(d);
          const s = this.#be[d];
          if (t !== s) {
            if (
              (this.#Re && this.#Le(s)
                ? s.__abortController.abort(new Error('replaced'))
                : n ||
                  (this.#Te && this.#ue?.(s, e, 'set'),
                  this.#qe && this.#_e?.push([s, e, 'set'])),
              this.#Ue(d),
              this.#We(d, h, o),
              (this.#be[d] = t),
              o)
            ) {
              o.set = 'replace';
              const e = s && this.#Le(s) ? s.__staleWhileFetching : s;
              void 0 !== e && (o.oldValue = e);
            }
          } else o && (o.set = 'update');
        }
        if (
          (0 === i || this.#ke || this.#je(),
          this.#ke && (l || this.#De(d, i, r), o && this.#Ie(o, d)),
          !n && this.#qe && this.#_e)
        ) {
          const e = this.#_e;
          let t;
          for (; (t = e?.shift()); ) this.#ce?.(...t);
        }
        return this;
      }
      pop() {
        try {
          for (; this.#S; ) {
            const e = this.#be[this.#$e];
            if ((this.#Ge(!0), this.#Le(e))) {
              if (e.__staleWhileFetching) return e.__staleWhileFetching;
            } else if (void 0 !== e) return e;
          }
        } finally {
          if (this.#qe && this.#_e) {
            const e = this.#_e;
            let t;
            for (; (t = e?.shift()); ) this.#ce?.(...t);
          }
        }
      }
      #Ge(e) {
        const t = this.#$e,
          s = this.#ge[t],
          i = this.#be[t];
        return (
          this.#Re && this.#Le(i)
            ? i.__abortController.abort(new Error('evicted'))
            : (this.#Te || this.#qe) &&
              (this.#Te && this.#ue?.(i, s, 'evict'),
              this.#qe && this.#_e?.push([i, s, 'evict'])),
          this.#Ue(t),
          e &&
            ((this.#ge[t] = void 0), (this.#be[t] = void 0), this.#Se.push(t)),
          1 === this.#S
            ? ((this.#$e = this.#ve = 0), (this.#Se.length = 0))
            : (this.#$e = this.#we[t]),
          this.#ye.delete(s),
          this.#S--,
          t
        );
      }
      has(e, t = {}) {
        const { updateAgeOnHas: s = this.updateAgeOnHas, status: i } = t,
          r = this.#ye.get(e);
        if (void 0 !== r) {
          const e = this.#be[r];
          if (this.#Le(e) && void 0 === e.__staleWhileFetching) return !1;
          if (!this.#Oe(r))
            return s && this.#ze(r), i && ((i.has = 'hit'), this.#Ie(i, r)), !0;
          i && ((i.has = 'stale'), this.#Ie(i, r));
        } else i && (i.has = 'miss');
        return !1;
      }
      peek(e, t = {}) {
        const { allowStale: s = this.allowStale } = t,
          i = this.#ye.get(e);
        if (void 0 !== i && (s || !this.#Oe(i))) {
          const e = this.#be[i];
          return this.#Le(e) ? e.__staleWhileFetching : e;
        }
      }
      #Ce(e, t, s, i) {
        const r = void 0 === t ? void 0 : this.#be[t];
        if (this.#Le(r)) return r;
        const n = new a(),
          { signal: o } = s;
        o?.addEventListener('abort', () => n.abort(o.reason), {
          signal: n.signal,
        });
        const l = { signal: n.signal, options: s, context: i },
          h = (i, r = !1) => {
            const { aborted: a } = n.signal,
              o = s.ignoreFetchAbort && void 0 !== i;
            if (
              (s.status &&
                (a && !r
                  ? ((s.status.fetchAborted = !0),
                    (s.status.fetchError = n.signal.reason),
                    o && (s.status.fetchAbortIgnored = !0))
                  : (s.status.fetchResolved = !0)),
              a && !o && !r)
            )
              return d(n.signal.reason);
            const h = p;
            return (
              this.#be[t] === p &&
                (void 0 === i
                  ? h.__staleWhileFetching
                    ? (this.#be[t] = h.__staleWhileFetching)
                    : this.delete(e)
                  : (s.status && (s.status.fetchUpdated = !0),
                    this.set(e, i, l.options))),
              i
            );
          },
          d = (i) => {
            const { aborted: r } = n.signal,
              a = r && s.allowStaleOnFetchAbort,
              o = a || s.allowStaleOnFetchRejection,
              l = o || s.noDeleteOnFetchRejection,
              h = p;
            if (this.#be[t] === p) {
              !l || void 0 === h.__staleWhileFetching
                ? this.delete(e)
                : a || (this.#be[t] = h.__staleWhileFetching);
            }
            if (o)
              return (
                s.status &&
                  void 0 !== h.__staleWhileFetching &&
                  (s.status.returnedStale = !0),
                h.__staleWhileFetching
              );
            if (h.__returned === h) throw i;
          };
        s.status && (s.status.fetchDispatched = !0);
        const p = new Promise((t, i) => {
            const a = this.#fe?.(e, r, l);
            a && a instanceof Promise && a.then((e) => t(e), i),
              n.signal.addEventListener('abort', () => {
                (s.ignoreFetchAbort && !s.allowStaleOnFetchAbort) ||
                  (t(), s.allowStaleOnFetchAbort && (t = (e) => h(e, !0)));
              });
          }).then(
            h,
            (e) => (
              s.status &&
                ((s.status.fetchRejected = !0), (s.status.fetchError = e)),
              d(e)
            )
          ),
          u = Object.assign(p, {
            __abortController: n,
            __staleWhileFetching: r,
            __returned: void 0,
          });
        return (
          void 0 === t
            ? (this.set(e, u, { ...l.options, status: void 0 }),
              (t = this.#ye.get(e)))
            : (this.#be[t] = u),
          u
        );
      }
      #Le(e) {
        if (!this.#Re) return !1;
        const t = e;
        return (
          !!t &&
          t instanceof Promise &&
          t.hasOwnProperty('__staleWhileFetching') &&
          t.__abortController instanceof a
        );
      }
      async fetch(e, t = {}) {
        const {
          allowStale: s = this.allowStale,
          updateAgeOnGet: i = this.updateAgeOnGet,
          noDeleteOnStaleGet: r = this.noDeleteOnStaleGet,
          ttl: n = this.ttl,
          noDisposeOnSet: a = this.noDisposeOnSet,
          size: o = 0,
          sizeCalculation: l = this.sizeCalculation,
          noUpdateTTL: h = this.noUpdateTTL,
          noDeleteOnFetchRejection: d = this.noDeleteOnFetchRejection,
          allowStaleOnFetchRejection: p = this.allowStaleOnFetchRejection,
          ignoreFetchAbort: u = this.ignoreFetchAbort,
          allowStaleOnFetchAbort: c = this.allowStaleOnFetchAbort,
          context: f,
          forceRefresh: m = !1,
          status: y,
          signal: g,
        } = t;
        if (!this.#Re)
          return (
            y && (y.fetch = 'get'),
            this.get(e, {
              allowStale: s,
              updateAgeOnGet: i,
              noDeleteOnStaleGet: r,
              status: y,
            })
          );
        const b = {
          allowStale: s,
          updateAgeOnGet: i,
          noDeleteOnStaleGet: r,
          ttl: n,
          noDisposeOnSet: a,
          size: o,
          sizeCalculation: l,
          noUpdateTTL: h,
          noDeleteOnFetchRejection: d,
          allowStaleOnFetchRejection: p,
          allowStaleOnFetchAbort: c,
          ignoreFetchAbort: u,
          status: y,
          signal: g,
        };
        let w = this.#ye.get(e);
        if (void 0 === w) {
          y && (y.fetch = 'miss');
          const t = this.#Ce(e, w, b, f);
          return (t.__returned = t);
        }
        {
          const t = this.#be[w];
          if (this.#Le(t)) {
            const e = s && void 0 !== t.__staleWhileFetching;
            return (
              y && ((y.fetch = 'inflight'), e && (y.returnedStale = !0)),
              e ? t.__staleWhileFetching : (t.__returned = t)
            );
          }
          const r = this.#Oe(w);
          if (!m && !r)
            return (
              y && (y.fetch = 'hit'),
              this.#Pe(w),
              i && this.#ze(w),
              y && this.#Ie(y, w),
              t
            );
          const n = this.#Ce(e, w, b, f),
            a = void 0 !== n.__staleWhileFetching && s;
          return (
            y &&
              ((y.fetch = r ? 'stale' : 'refresh'),
              a && r && (y.returnedStale = !0)),
            a ? n.__staleWhileFetching : (n.__returned = n)
          );
        }
      }
      get(e, t = {}) {
        const {
            allowStale: s = this.allowStale,
            updateAgeOnGet: i = this.updateAgeOnGet,
            noDeleteOnStaleGet: r = this.noDeleteOnStaleGet,
            status: n,
          } = t,
          a = this.#ye.get(e);
        if (void 0 !== a) {
          const t = this.#be[a],
            o = this.#Le(t);
          return (
            n && this.#Ie(n, a),
            this.#Oe(a)
              ? (n && (n.get = 'stale'),
                o
                  ? (n &&
                      s &&
                      void 0 !== t.__staleWhileFetching &&
                      (n.returnedStale = !0),
                    s ? t.__staleWhileFetching : void 0)
                  : (r || this.delete(e),
                    n && s && (n.returnedStale = !0),
                    s ? t : void 0))
              : (n && (n.get = 'hit'),
                o ? t.__staleWhileFetching : (this.#Pe(a), i && this.#ze(a), t))
          );
        }
        n && (n.get = 'miss');
      }
      #Ye(e, t) {
        (this.#xe[t] = e), (this.#we[e] = t);
      }
      #Pe(e) {
        e !== this.#ve &&
          (e === this.#$e
            ? (this.#$e = this.#we[e])
            : this.#Ye(this.#xe[e], this.#we[e]),
          this.#Ye(this.#ve, e),
          (this.#ve = e));
      }
      delete(e) {
        let t = !1;
        if (0 !== this.#S) {
          const s = this.#ye.get(e);
          if (void 0 !== s)
            if (((t = !0), 1 === this.#S)) this.clear();
            else {
              this.#Ue(s);
              const t = this.#be[s];
              this.#Le(t)
                ? t.__abortController.abort(new Error('deleted'))
                : (this.#Te || this.#qe) &&
                  (this.#Te && this.#ue?.(t, e, 'delete'),
                  this.#qe && this.#_e?.push([t, e, 'delete'])),
                this.#ye.delete(e),
                (this.#ge[s] = void 0),
                (this.#be[s] = void 0),
                s === this.#ve
                  ? (this.#ve = this.#xe[s])
                  : s === this.#$e
                  ? (this.#$e = this.#we[s])
                  : ((this.#we[this.#xe[s]] = this.#we[s]),
                    (this.#xe[this.#we[s]] = this.#xe[s])),
                this.#S--,
                this.#Se.push(s);
            }
        }
        if (this.#qe && this.#_e?.length) {
          const e = this.#_e;
          let t;
          for (; (t = e?.shift()); ) this.#ce?.(...t);
        }
        return t;
      }
      clear() {
        for (const e of this.#Fe({ allowStale: !0 })) {
          const t = this.#be[e];
          if (this.#Le(t)) t.__abortController.abort(new Error('deleted'));
          else {
            const s = this.#ge[e];
            this.#Te && this.#ue?.(t, s, 'delete'),
              this.#qe && this.#_e?.push([t, s, 'delete']);
          }
        }
        if (
          (this.#ye.clear(),
          this.#be.fill(void 0),
          this.#ge.fill(void 0),
          this.#ke && this.#Ne && (this.#ke.fill(0), this.#Ne.fill(0)),
          this.#Ee && this.#Ee.fill(0),
          (this.#$e = 0),
          (this.#ve = 0),
          (this.#Se.length = 0),
          (this.#me = 0),
          (this.#S = 0),
          this.#qe && this.#_e)
        ) {
          const e = this.#_e;
          let t;
          for (; (t = e?.shift()); ) this.#ce?.(...t);
        }
      }
    }
  }),
  parcelRequire.register('lsF96', function (e, t) {
    $parcel$export(e.exports, 'Minipass', () => D);
    const s =
        'object' == typeof process && process
          ? process
          : { stdout: null, stderr: null },
      i = $parcel$interopDefault($7bVUU$string_decoder).StringDecoder,
      r = Symbol('EOF'),
      n = Symbol('maybeEmitEnd'),
      a = Symbol('emittedEnd'),
      o = Symbol('emittingEnd'),
      l = Symbol('emittedError'),
      h = Symbol('closed'),
      d = Symbol('read'),
      p = Symbol('flush'),
      u = Symbol('flushChunk'),
      c = Symbol('encoding'),
      f = Symbol('decoder'),
      m = Symbol('flowing'),
      y = Symbol('paused'),
      g = Symbol('resume'),
      b = Symbol('buffer'),
      w = Symbol('pipes'),
      x = Symbol('bufferLength'),
      $ = Symbol('bufferPush'),
      v = Symbol('bufferShift'),
      S = Symbol('objectMode'),
      _ = Symbol('destroyed'),
      E = Symbol('error'),
      N = Symbol('emitData'),
      k = Symbol('emitEnd'),
      T = Symbol('emitEnd2'),
      R = Symbol('async'),
      q = Symbol('abort'),
      L = Symbol('aborted'),
      C = Symbol('signal'),
      P = (e) => Promise.resolve().then(e),
      M = '1' !== $parcel$global._MP_NO_ITERATOR_SYMBOLS_,
      F =
        (M && Symbol.asyncIterator) || Symbol('asyncIterator not implemented'),
      O = (M && Symbol.iterator) || Symbol('iterator not implemented');
    class A {
      constructor(e, t, s) {
        (this.src = e),
          (this.dest = t),
          (this.opts = s),
          (this.ondrain = () => e[g]()),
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
    class j extends A {
      unpipe() {
        this.src.removeListener('error', this.proxyErrors), super.unpipe();
      }
      constructor(e, t, s) {
        super(e, t, s),
          (this.proxyErrors = (e) => t.emit('error', e)),
          e.on('error', this.proxyErrors);
      }
    }
    class D extends $parcel$interopDefault($7bVUU$stream) {
      constructor(e) {
        super(),
          (this[m] = !1),
          (this[y] = !1),
          (this[w] = []),
          (this[b] = []),
          (this[S] = (e && e.objectMode) || !1),
          this[S] ? (this[c] = null) : (this[c] = (e && e.encoding) || null),
          'buffer' === this[c] && (this[c] = null),
          (this[R] = (e && !!e.async) || !1),
          (this[f] = this[c] ? new i(this[c]) : null),
          (this[r] = !1),
          (this[a] = !1),
          (this[o] = !1),
          (this[h] = !1),
          (this[l] = null),
          (this.writable = !0),
          (this.readable = !0),
          (this[x] = 0),
          (this[_] = !1),
          e &&
            !0 === e.debugExposeBuffer &&
            Object.defineProperty(this, 'buffer', { get: () => this[b] }),
          e &&
            !0 === e.debugExposePipes &&
            Object.defineProperty(this, 'pipes', { get: () => this[w] }),
          (this[C] = e && e.signal),
          (this[L] = !1),
          this[C] &&
            (this[C].addEventListener('abort', () => this[q]()),
            this[C].aborted && this[q]());
      }
      get bufferLength() {
        return this[x];
      }
      get encoding() {
        return this[c];
      }
      set encoding(e) {
        if (this[S]) throw new Error('cannot set encoding in objectMode');
        if (
          this[c] &&
          e !== this[c] &&
          ((this[f] && this[f].lastNeed) || this[x])
        )
          throw new Error('cannot change encoding');
        this[c] !== e &&
          ((this[f] = e ? new i(e) : null),
          this[b].length && (this[b] = this[b].map((e) => this[f].write(e)))),
          (this[c] = e);
      }
      setEncoding(e) {
        this.encoding = e;
      }
      get objectMode() {
        return this[S];
      }
      set objectMode(e) {
        this[S] = this[S] || !!e;
      }
      get async() {
        return this[R];
      }
      set async(e) {
        this[R] = this[R] || !!e;
      }
      [q]() {
        (this[L] = !0),
          this.emit('abort', this[C].reason),
          this.destroy(this[C].reason);
      }
      get aborted() {
        return this[L];
      }
      set aborted(e) {}
      write(e, t, s) {
        if (this[L]) return !1;
        if (this[r]) throw new Error('write after end');
        if (this[_])
          return (
            this.emit(
              'error',
              Object.assign(
                new Error('Cannot call write after a stream was destroyed'),
                { code: 'ERR_STREAM_DESTROYED' }
              )
            ),
            !0
          );
        'function' == typeof t && ((s = t), (t = 'utf8')), t || (t = 'utf8');
        const i = this[R] ? P : (e) => e();
        var n;
        return (
          this[S] ||
            Buffer.isBuffer(e) ||
            ((n = e),
            !Buffer.isBuffer(n) && ArrayBuffer.isView(n)
              ? (e = Buffer.from(e.buffer, e.byteOffset, e.byteLength))
              : ((e) =>
                  e instanceof ArrayBuffer ||
                  ('object' == typeof e &&
                    e.constructor &&
                    'ArrayBuffer' === e.constructor.name &&
                    e.byteLength >= 0))(e)
              ? (e = Buffer.from(e))
              : 'string' != typeof e && (this.objectMode = !0)),
          this[S]
            ? (this.flowing && 0 !== this[x] && this[p](!0),
              this.flowing ? this.emit('data', e) : this[$](e),
              0 !== this[x] && this.emit('readable'),
              s && i(s),
              this.flowing)
            : e.length
            ? ('string' != typeof e ||
                (t === this[c] && !this[f].lastNeed) ||
                (e = Buffer.from(e, t)),
              Buffer.isBuffer(e) && this[c] && (e = this[f].write(e)),
              this.flowing && 0 !== this[x] && this[p](!0),
              this.flowing ? this.emit('data', e) : this[$](e),
              0 !== this[x] && this.emit('readable'),
              s && i(s),
              this.flowing)
            : (0 !== this[x] && this.emit('readable'), s && i(s), this.flowing)
        );
      }
      read(e) {
        if (this[_]) return null;
        if (0 === this[x] || 0 === e || e > this[x]) return this[n](), null;
        this[S] && (e = null),
          this[b].length > 1 &&
            !this[S] &&
            (this.encoding
              ? (this[b] = [this[b].join('')])
              : (this[b] = [Buffer.concat(this[b], this[x])]));
        const t = this[d](e || null, this[b][0]);
        return this[n](), t;
      }
      [d](e, t) {
        return (
          e === t.length || null === e
            ? this[v]()
            : ((this[b][0] = t.slice(e)), (t = t.slice(0, e)), (this[x] -= e)),
          this.emit('data', t),
          this[b].length || this[r] || this.emit('drain'),
          t
        );
      }
      end(e, t, s) {
        return (
          'function' == typeof e && ((s = e), (e = null)),
          'function' == typeof t && ((s = t), (t = 'utf8')),
          e && this.write(e, t),
          s && this.once('end', s),
          (this[r] = !0),
          (this.writable = !1),
          (!this.flowing && this[y]) || this[n](),
          this
        );
      }
      [g]() {
        this[_] ||
          ((this[y] = !1),
          (this[m] = !0),
          this.emit('resume'),
          this[b].length
            ? this[p]()
            : this[r]
            ? this[n]()
            : this.emit('drain'));
      }
      resume() {
        return this[g]();
      }
      pause() {
        (this[m] = !1), (this[y] = !0);
      }
      get destroyed() {
        return this[_];
      }
      get flowing() {
        return this[m];
      }
      get paused() {
        return this[y];
      }
      [$](e) {
        this[S] ? (this[x] += 1) : (this[x] += e.length), this[b].push(e);
      }
      [v]() {
        return (
          this[S] ? (this[x] -= 1) : (this[x] -= this[b][0].length),
          this[b].shift()
        );
      }
      [p](e) {
        do {} while (this[u](this[v]()) && this[b].length);
        e || this[b].length || this[r] || this.emit('drain');
      }
      [u](e) {
        return this.emit('data', e), this.flowing;
      }
      pipe(e, t) {
        if (this[_]) return;
        const i = this[a];
        return (
          (t = t || {}),
          e === s.stdout || e === s.stderr
            ? (t.end = !1)
            : (t.end = !1 !== t.end),
          (t.proxyErrors = !!t.proxyErrors),
          i
            ? t.end && e.end()
            : (this[w].push(
                t.proxyErrors ? new j(this, e, t) : new A(this, e, t)
              ),
              this[R] ? P(() => this[g]()) : this[g]()),
          e
        );
      }
      unpipe(e) {
        const t = this[w].find((t) => t.dest === e);
        t && (this[w].splice(this[w].indexOf(t), 1), t.unpipe());
      }
      addListener(e, t) {
        return this.on(e, t);
      }
      on(e, t) {
        const s = super.on(e, t);
        return (
          'data' !== e || this[w].length || this.flowing
            ? 'readable' === e && 0 !== this[x]
              ? super.emit('readable')
              : ((e) => 'end' === e || 'finish' === e || 'prefinish' === e)(
                  e
                ) && this[a]
              ? (super.emit(e), this.removeAllListeners(e))
              : 'error' === e &&
                this[l] &&
                (this[R]
                  ? P(() => t.call(this, this[l]))
                  : t.call(this, this[l]))
            : this[g](),
          s
        );
      }
      get emittedEnd() {
        return this[a];
      }
      [n]() {
        this[o] ||
          this[a] ||
          this[_] ||
          0 !== this[b].length ||
          !this[r] ||
          ((this[o] = !0),
          this.emit('end'),
          this.emit('prefinish'),
          this.emit('finish'),
          this[h] && this.emit('close'),
          (this[o] = !1));
      }
      emit(e, t, ...s) {
        if ('error' !== e && 'close' !== e && e !== _ && this[_]) return;
        if ('data' === e)
          return (
            !(!this[S] && !t) && (this[R] ? P(() => this[N](t)) : this[N](t))
          );
        if ('end' === e) return this[k]();
        if ('close' === e) {
          if (((this[h] = !0), !this[a] && !this[_])) return;
          const e = super.emit('close');
          return this.removeAllListeners('close'), e;
        }
        if ('error' === e) {
          (this[l] = t), super.emit(E, t);
          const e =
            !(this[C] && !this.listeners('error').length) &&
            super.emit('error', t);
          return this[n](), e;
        }
        if ('resume' === e) {
          const e = super.emit('resume');
          return this[n](), e;
        }
        if ('finish' === e || 'prefinish' === e) {
          const t = super.emit(e);
          return this.removeAllListeners(e), t;
        }
        const i = super.emit(e, t, ...s);
        return this[n](), i;
      }
      [N](e) {
        for (const t of this[w]) !1 === t.dest.write(e) && this.pause();
        const t = super.emit('data', e);
        return this[n](), t;
      }
      [k]() {
        this[a] ||
          ((this[a] = !0),
          (this.readable = !1),
          this[R] ? P(() => this[T]()) : this[T]());
      }
      [T]() {
        if (this[f]) {
          const e = this[f].end();
          if (e) {
            for (const t of this[w]) t.dest.write(e);
            super.emit('data', e);
          }
        }
        for (const e of this[w]) e.end();
        const e = super.emit('end');
        return this.removeAllListeners('end'), e;
      }
      collect() {
        const e = [];
        this[S] || (e.dataLength = 0);
        const t = this.promise();
        return (
          this.on('data', (t) => {
            e.push(t), this[S] || (e.dataLength += t.length);
          }),
          t.then(() => e)
        );
      }
      concat() {
        return this[S]
          ? Promise.reject(new Error('cannot concat in objectMode'))
          : this.collect().then((e) =>
              this[S]
                ? Promise.reject(new Error('cannot concat in objectMode'))
                : this[c]
                ? e.join('')
                : Buffer.concat(e, e.dataLength)
            );
      }
      promise() {
        return new Promise((e, t) => {
          this.on(_, () => t(new Error('stream destroyed'))),
            this.on('error', (e) => t(e)),
            this.on('end', () => e());
        });
      }
      [F]() {
        let e = !1;
        const t = () => (this.pause(), (e = !0), Promise.resolve({ done: !0 }));
        return {
          next: () => {
            if (e) return t();
            const s = this.read();
            if (null !== s) return Promise.resolve({ done: !1, value: s });
            if (this[r]) return t();
            let i = null,
              n = null;
            const a = (e) => {
                this.removeListener('data', o),
                  this.removeListener('end', l),
                  this.removeListener(_, h),
                  t(),
                  n(e);
              },
              o = (e) => {
                this.removeListener('error', a),
                  this.removeListener('end', l),
                  this.removeListener(_, h),
                  this.pause(),
                  i({ value: e, done: !!this[r] });
              },
              l = () => {
                this.removeListener('error', a),
                  this.removeListener('data', o),
                  this.removeListener(_, h),
                  t(),
                  i({ done: !0 });
              },
              h = () => a(new Error('stream destroyed'));
            return new Promise((e, t) => {
              (n = t),
                (i = e),
                this.once(_, h),
                this.once('error', a),
                this.once('end', l),
                this.once('data', o);
            });
          },
          throw: t,
          return: t,
          [F]() {
            return this;
          },
        };
      }
      [O]() {
        let e = !1;
        const t = () => (
          this.pause(),
          this.removeListener(E, t),
          this.removeListener(_, t),
          this.removeListener('end', t),
          (e = !0),
          { done: !0 }
        );
        return (
          this.once('end', t),
          this.once(E, t),
          this.once(_, t),
          {
            next: () => {
              if (e) return t();
              const s = this.read();
              return null === s ? t() : { value: s };
            },
            throw: t,
            return: t,
            [O]() {
              return this;
            },
          }
        );
      }
      destroy(e) {
        return this[_]
          ? (e ? this.emit('error', e) : this.emit(_), this)
          : ((this[_] = !0),
            (this[b].length = 0),
            (this[x] = 0),
            'function' != typeof this.close || this[h] || this.close(),
            e ? this.emit('error', e) : this.emit(_),
            this);
      }
      static isStream(e) {
        return (
          !!e &&
          (e instanceof D ||
            e instanceof $parcel$interopDefault($7bVUU$stream) ||
            (e instanceof $parcel$interopDefault($7bVUU$events) &&
              ('function' == typeof e.pipe ||
                ('function' == typeof e.write && 'function' == typeof e.end))))
        );
      }
    }
  }),
  parcelRequire.register('zJ6SL', function (e, t) {
    $parcel$export(e.exports, 'Pattern', () => i);
    var s = parcelRequire('iwEVV');
    class i {
      #Je;
      #He;
      #Ze;
      length;
      #Qe;
      #Ke;
      #Xe;
      #et;
      #tt;
      #st;
      #it = !0;
      constructor(e, t, s, i) {
        if (!(e.length >= 1)) throw new TypeError('empty pattern list');
        if (!(t.length >= 1)) throw new TypeError('empty glob list');
        if (t.length !== e.length)
          throw new TypeError('mismatched pattern list and glob list lengths');
        if (((this.length = e.length), s < 0 || s >= this.length))
          throw new TypeError('index out of range');
        if (
          ((this.#Je = e),
          (this.#He = t),
          (this.#Ze = s),
          (this.#Qe = i),
          0 === this.#Ze)
        )
          if (this.isUNC()) {
            const [e, t, s, i, ...r] = this.#Je,
              [n, a, o, l, ...h] = this.#He;
            '' === r[0] && (r.shift(), h.shift());
            const d = [e, t, s, i, ''].join('/'),
              p = [n, a, o, l, ''].join('/');
            (this.#Je = [d, ...r]),
              (this.#He = [p, ...h]),
              (this.length = this.#Je.length);
          } else if (this.isDrive() || this.isAbsolute()) {
            const [e, ...t] = this.#Je,
              [s, ...i] = this.#He;
            '' === t[0] && (t.shift(), i.shift());
            const r = e + '/',
              n = s + '/';
            (this.#Je = [r, ...t]),
              (this.#He = [n, ...i]),
              (this.length = this.#Je.length);
          }
      }
      pattern() {
        return this.#Je[this.#Ze];
      }
      isString() {
        return 'string' == typeof this.#Je[this.#Ze];
      }
      isGlobstar() {
        return this.#Je[this.#Ze] === s.GLOBSTAR;
      }
      isRegExp() {
        return this.#Je[this.#Ze] instanceof RegExp;
      }
      globString() {
        return (this.#Xe =
          this.#Xe ||
          (0 === this.#Ze
            ? this.isAbsolute()
              ? this.#He[0] + this.#He.slice(1).join('/')
              : this.#He.join('/')
            : this.#He.slice(this.#Ze).join('/')));
      }
      hasMore() {
        return this.length > this.#Ze + 1;
      }
      rest() {
        return void 0 !== this.#Ke
          ? this.#Ke
          : this.hasMore()
          ? ((this.#Ke = new i(this.#Je, this.#He, this.#Ze + 1, this.#Qe)),
            (this.#Ke.#st = this.#st),
            (this.#Ke.#tt = this.#tt),
            (this.#Ke.#et = this.#et),
            this.#Ke)
          : (this.#Ke = null);
      }
      isUNC() {
        const e = this.#Je;
        return void 0 !== this.#tt
          ? this.#tt
          : (this.#tt =
              'win32' === this.#Qe &&
              0 === this.#Ze &&
              '' === e[0] &&
              '' === e[1] &&
              'string' == typeof e[2] &&
              !!e[2] &&
              'string' == typeof e[3] &&
              !!e[3]);
      }
      isDrive() {
        const e = this.#Je;
        return void 0 !== this.#et
          ? this.#et
          : (this.#et =
              'win32' === this.#Qe &&
              0 === this.#Ze &&
              this.length > 1 &&
              'string' == typeof e[0] &&
              /^[a-z]:$/i.test(e[0]));
      }
      isAbsolute() {
        const e = this.#Je;
        return void 0 !== this.#st
          ? this.#st
          : (this.#st =
              ('' === e[0] && e.length > 1) || this.isDrive() || this.isUNC());
      }
      root() {
        const e = this.#Je[0];
        return 'string' == typeof e && this.isAbsolute() && 0 === this.#Ze
          ? e
          : '';
      }
      checkFollowGlobstar() {
        return !(0 === this.#Ze || !this.isGlobstar() || !this.#it);
      }
      markFollowGlobstar() {
        return (
          !(0 === this.#Ze || !this.isGlobstar() || !this.#it) &&
          ((this.#it = !1), !0)
        );
      }
    }
  }),
  parcelRequire.register('ael6h', function (e, t) {
    $parcel$export(e.exports, 'GlobWalker', () => a),
      $parcel$export(e.exports, 'GlobStream', () => o);
    var s = parcelRequire('gtitX'),
      i = parcelRequire('bF3OO'),
      r = parcelRequire('bKH5z');
    class n {
      path;
      patterns;
      opts;
      seen = new Set();
      paused = !1;
      aborted = !1;
      #rt = [];
      #nt;
      #at;
      signal;
      maxDepth;
      constructor(e, t, s) {
        (this.patterns = e),
          (this.path = t),
          (this.opts = s),
          (this.#at = 'win32' === s.platform ? '\\' : '/'),
          s.ignore &&
            (this.#nt = ((e, t) =>
              'string' == typeof e
                ? new (0, i.Ignore)([e], t)
                : Array.isArray(e)
                ? new (0, i.Ignore)(e, t)
                : e)(s.ignore, s)),
          (this.maxDepth = s.maxDepth || 1 / 0),
          s.signal &&
            ((this.signal = s.signal),
            this.signal.addEventListener('abort', () => {
              this.#rt.length = 0;
            }));
      }
      #ot(e) {
        return this.seen.has(e) || !!this.#nt?.ignored?.(e);
      }
      #lt(e) {
        return !!this.#nt?.childrenIgnored?.(e);
      }
      pause() {
        this.paused = !0;
      }
      resume() {
        if (this.signal?.aborted) return;
        let e;
        for (this.paused = !1; !this.paused && (e = this.#rt.shift()); ) e();
      }
      onResume(e) {
        this.signal?.aborted || (this.paused ? this.#rt.push(e) : e());
      }
      async matchCheck(e, t) {
        if (t && this.opts.nodir) return;
        let s;
        if (this.opts.realpath) {
          if (((s = e.realpathCached() || (await e.realpath())), !s)) return;
          e = s;
        }
        const i = e.isUnknown() || this.opts.stat;
        return this.matchCheckTest(i ? await e.lstat() : e, t);
      }
      matchCheckTest(e, t) {
        return !e ||
          !(this.maxDepth === 1 / 0 || e.depth() <= this.maxDepth) ||
          (t && !e.canReaddir()) ||
          (this.opts.nodir && e.isDirectory()) ||
          this.#ot(e)
          ? void 0
          : e;
      }
      matchCheckSync(e, t) {
        if (t && this.opts.nodir) return;
        let s;
        if (this.opts.realpath) {
          if (((s = e.realpathCached() || e.realpathSync()), !s)) return;
          e = s;
        }
        const i = e.isUnknown() || this.opts.stat;
        return this.matchCheckTest(i ? e.lstatSync() : e, t);
      }
      matchFinish(e, t) {
        if (this.#ot(e)) return;
        const s = void 0 === this.opts.absolute ? t : this.opts.absolute;
        this.seen.add(e);
        const i = this.opts.mark && e.isDirectory() ? this.#at : '';
        if (this.opts.withFileTypes) this.matchEmit(e);
        else if (s) this.matchEmit(e.fullpath() + i);
        else {
          const t = e.relative(),
            s =
              this.opts.dotRelative && !t.startsWith('..' + this.#at)
                ? '.' + this.#at
                : '';
          this.matchEmit(!t && i ? '.' + i : s + t + i);
        }
      }
      async match(e, t, s) {
        const i = await this.matchCheck(e, s);
        i && this.matchFinish(i, t);
      }
      matchSync(e, t, s) {
        const i = this.matchCheckSync(e, s);
        i && this.matchFinish(i, t);
      }
      walkCB(e, t, s) {
        this.signal?.aborted && s(),
          this.walkCB2(e, t, new (0, r.Processor)(this.opts), s);
      }
      walkCB2(e, t, s, i) {
        if (this.#lt(e)) return i();
        if ((this.signal?.aborted && i(), this.paused))
          return void this.onResume(() => this.walkCB2(e, t, s, i));
        s.processPatterns(e, t);
        let r = 1;
        const n = () => {
          0 == --r && i();
        };
        for (const [e, t, i] of s.matches.entries())
          this.#ot(e) || (r++, this.match(e, t, i).then(() => n()));
        for (const e of s.subwalkTargets()) {
          if (this.maxDepth !== 1 / 0 && e.depth() >= this.maxDepth) continue;
          r++;
          const t = e.readdirCached();
          e.calledReaddir()
            ? this.walkCB3(e, t, s, n)
            : e.readdirCB((t, i) => this.walkCB3(e, i, s, n), !0);
        }
        n();
      }
      walkCB3(e, t, s, i) {
        s = s.filterEntries(e, t);
        let r = 1;
        const n = () => {
          0 == --r && i();
        };
        for (const [e, t, i] of s.matches.entries())
          this.#ot(e) || (r++, this.match(e, t, i).then(() => n()));
        for (const [e, t] of s.subwalks.entries())
          r++, this.walkCB2(e, t, s.child(), n);
        n();
      }
      walkCBSync(e, t, s) {
        this.signal?.aborted && s(),
          this.walkCB2Sync(e, t, new (0, r.Processor)(this.opts), s);
      }
      walkCB2Sync(e, t, s, i) {
        if (this.#lt(e)) return i();
        if ((this.signal?.aborted && i(), this.paused))
          return void this.onResume(() => this.walkCB2Sync(e, t, s, i));
        s.processPatterns(e, t);
        let r = 1;
        const n = () => {
          0 == --r && i();
        };
        for (const [e, t, i] of s.matches.entries())
          this.#ot(e) || this.matchSync(e, t, i);
        for (const e of s.subwalkTargets()) {
          if (this.maxDepth !== 1 / 0 && e.depth() >= this.maxDepth) continue;
          r++;
          const t = e.readdirSync();
          this.walkCB3Sync(e, t, s, n);
        }
        n();
      }
      walkCB3Sync(e, t, s, i) {
        s = s.filterEntries(e, t);
        let r = 1;
        const n = () => {
          0 == --r && i();
        };
        for (const [e, t, i] of s.matches.entries())
          this.#ot(e) || this.matchSync(e, t, i);
        for (const [e, t] of s.subwalks.entries())
          r++, this.walkCB2Sync(e, t, s.child(), n);
        n();
      }
    }
    class a extends n {
      matches;
      constructor(e, t, s) {
        super(e, t, s), (this.matches = new Set());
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
    class o extends n {
      results;
      constructor(e, t, i) {
        super(e, t, i),
          (this.results = new (0, s.default)({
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
  }),
  parcelRequire.register('gtitX', function (e, t) {
    $parcel$export(e.exports, 'default', () => z);
    const s =
        'object' == typeof process && process
          ? process
          : { stdout: null, stderr: null },
      i = $parcel$interopDefault($7bVUU$string_decoder).StringDecoder,
      r = Symbol('EOF'),
      n = Symbol('maybeEmitEnd'),
      a = Symbol('emittedEnd'),
      o = Symbol('emittingEnd'),
      l = Symbol('emittedError'),
      h = Symbol('closed'),
      d = Symbol('read'),
      p = Symbol('flush'),
      u = Symbol('flushChunk'),
      c = Symbol('encoding'),
      f = Symbol('decoder'),
      m = Symbol('flowing'),
      y = Symbol('paused'),
      g = Symbol('resume'),
      b = Symbol('buffer'),
      w = Symbol('pipes'),
      x = Symbol('bufferLength'),
      $ = Symbol('bufferPush'),
      v = Symbol('bufferShift'),
      S = Symbol('objectMode'),
      _ = Symbol('destroyed'),
      E = Symbol('error'),
      N = Symbol('emitData'),
      k = Symbol('emitEnd'),
      T = Symbol('emitEnd2'),
      R = Symbol('async'),
      q = Symbol('abort'),
      L = Symbol('aborted'),
      C = Symbol('signal'),
      P = (e) => Promise.resolve().then(e),
      M = '1' !== $parcel$global._MP_NO_ITERATOR_SYMBOLS_,
      F =
        (M && Symbol.asyncIterator) || Symbol('asyncIterator not implemented'),
      O = (M && Symbol.iterator) || Symbol('iterator not implemented');
    class A {
      constructor(e, t, s) {
        (this.src = e),
          (this.dest = t),
          (this.opts = s),
          (this.ondrain = () => e[g]()),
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
    class j extends A {
      unpipe() {
        this.src.removeListener('error', this.proxyErrors), super.unpipe();
      }
      constructor(e, t, s) {
        super(e, t, s),
          (this.proxyErrors = (e) => t.emit('error', e)),
          e.on('error', this.proxyErrors);
      }
    }
    class D extends $parcel$interopDefault($7bVUU$stream) {
      constructor(e) {
        super(),
          (this[m] = !1),
          (this[y] = !1),
          (this[w] = []),
          (this[b] = []),
          (this[S] = (e && e.objectMode) || !1),
          this[S] ? (this[c] = null) : (this[c] = (e && e.encoding) || null),
          'buffer' === this[c] && (this[c] = null),
          (this[R] = (e && !!e.async) || !1),
          (this[f] = this[c] ? new i(this[c]) : null),
          (this[r] = !1),
          (this[a] = !1),
          (this[o] = !1),
          (this[h] = !1),
          (this[l] = null),
          (this.writable = !0),
          (this.readable = !0),
          (this[x] = 0),
          (this[_] = !1),
          e &&
            !0 === e.debugExposeBuffer &&
            Object.defineProperty(this, 'buffer', { get: () => this[b] }),
          e &&
            !0 === e.debugExposePipes &&
            Object.defineProperty(this, 'pipes', { get: () => this[w] }),
          (this[C] = e && e.signal),
          (this[L] = !1),
          this[C] &&
            (this[C].addEventListener('abort', () => this[q]()),
            this[C].aborted && this[q]());
      }
      get bufferLength() {
        return this[x];
      }
      get encoding() {
        return this[c];
      }
      set encoding(e) {
        if (this[S]) throw new Error('cannot set encoding in objectMode');
        if (
          this[c] &&
          e !== this[c] &&
          ((this[f] && this[f].lastNeed) || this[x])
        )
          throw new Error('cannot change encoding');
        this[c] !== e &&
          ((this[f] = e ? new i(e) : null),
          this[b].length && (this[b] = this[b].map((e) => this[f].write(e)))),
          (this[c] = e);
      }
      setEncoding(e) {
        this.encoding = e;
      }
      get objectMode() {
        return this[S];
      }
      set objectMode(e) {
        this[S] = this[S] || !!e;
      }
      get async() {
        return this[R];
      }
      set async(e) {
        this[R] = this[R] || !!e;
      }
      [q]() {
        (this[L] = !0),
          this.emit('abort', this[C].reason),
          this.destroy(this[C].reason);
      }
      get aborted() {
        return this[L];
      }
      set aborted(e) {}
      write(e, t, s) {
        if (this[L]) return !1;
        if (this[r]) throw new Error('write after end');
        if (this[_])
          return (
            this.emit(
              'error',
              Object.assign(
                new Error('Cannot call write after a stream was destroyed'),
                { code: 'ERR_STREAM_DESTROYED' }
              )
            ),
            !0
          );
        'function' == typeof t && ((s = t), (t = 'utf8')), t || (t = 'utf8');
        const i = this[R] ? P : (e) => e();
        var n;
        return (
          this[S] ||
            Buffer.isBuffer(e) ||
            ((n = e),
            !Buffer.isBuffer(n) && ArrayBuffer.isView(n)
              ? (e = Buffer.from(e.buffer, e.byteOffset, e.byteLength))
              : ((e) =>
                  e instanceof ArrayBuffer ||
                  ('object' == typeof e &&
                    e.constructor &&
                    'ArrayBuffer' === e.constructor.name &&
                    e.byteLength >= 0))(e)
              ? (e = Buffer.from(e))
              : 'string' != typeof e && (this.objectMode = !0)),
          this[S]
            ? (this.flowing && 0 !== this[x] && this[p](!0),
              this.flowing ? this.emit('data', e) : this[$](e),
              0 !== this[x] && this.emit('readable'),
              s && i(s),
              this.flowing)
            : e.length
            ? ('string' != typeof e ||
                (t === this[c] && !this[f].lastNeed) ||
                (e = Buffer.from(e, t)),
              Buffer.isBuffer(e) && this[c] && (e = this[f].write(e)),
              this.flowing && 0 !== this[x] && this[p](!0),
              this.flowing ? this.emit('data', e) : this[$](e),
              0 !== this[x] && this.emit('readable'),
              s && i(s),
              this.flowing)
            : (0 !== this[x] && this.emit('readable'), s && i(s), this.flowing)
        );
      }
      read(e) {
        if (this[_]) return null;
        if (0 === this[x] || 0 === e || e > this[x]) return this[n](), null;
        this[S] && (e = null),
          this[b].length > 1 &&
            !this[S] &&
            (this.encoding
              ? (this[b] = [this[b].join('')])
              : (this[b] = [Buffer.concat(this[b], this[x])]));
        const t = this[d](e || null, this[b][0]);
        return this[n](), t;
      }
      [d](e, t) {
        return (
          e === t.length || null === e
            ? this[v]()
            : ((this[b][0] = t.slice(e)), (t = t.slice(0, e)), (this[x] -= e)),
          this.emit('data', t),
          this[b].length || this[r] || this.emit('drain'),
          t
        );
      }
      end(e, t, s) {
        return (
          'function' == typeof e && ((s = e), (e = null)),
          'function' == typeof t && ((s = t), (t = 'utf8')),
          e && this.write(e, t),
          s && this.once('end', s),
          (this[r] = !0),
          (this.writable = !1),
          (!this.flowing && this[y]) || this[n](),
          this
        );
      }
      [g]() {
        this[_] ||
          ((this[y] = !1),
          (this[m] = !0),
          this.emit('resume'),
          this[b].length
            ? this[p]()
            : this[r]
            ? this[n]()
            : this.emit('drain'));
      }
      resume() {
        return this[g]();
      }
      pause() {
        (this[m] = !1), (this[y] = !0);
      }
      get destroyed() {
        return this[_];
      }
      get flowing() {
        return this[m];
      }
      get paused() {
        return this[y];
      }
      [$](e) {
        this[S] ? (this[x] += 1) : (this[x] += e.length), this[b].push(e);
      }
      [v]() {
        return (
          this[S] ? (this[x] -= 1) : (this[x] -= this[b][0].length),
          this[b].shift()
        );
      }
      [p](e) {
        do {} while (this[u](this[v]()) && this[b].length);
        e || this[b].length || this[r] || this.emit('drain');
      }
      [u](e) {
        return this.emit('data', e), this.flowing;
      }
      pipe(e, t) {
        if (this[_]) return;
        const i = this[a];
        return (
          (t = t || {}),
          e === s.stdout || e === s.stderr
            ? (t.end = !1)
            : (t.end = !1 !== t.end),
          (t.proxyErrors = !!t.proxyErrors),
          i
            ? t.end && e.end()
            : (this[w].push(
                t.proxyErrors ? new j(this, e, t) : new A(this, e, t)
              ),
              this[R] ? P(() => this[g]()) : this[g]()),
          e
        );
      }
      unpipe(e) {
        const t = this[w].find((t) => t.dest === e);
        t && (this[w].splice(this[w].indexOf(t), 1), t.unpipe());
      }
      addListener(e, t) {
        return this.on(e, t);
      }
      on(e, t) {
        const s = super.on(e, t);
        return (
          'data' !== e || this[w].length || this.flowing
            ? 'readable' === e && 0 !== this[x]
              ? super.emit('readable')
              : ((e) => 'end' === e || 'finish' === e || 'prefinish' === e)(
                  e
                ) && this[a]
              ? (super.emit(e), this.removeAllListeners(e))
              : 'error' === e &&
                this[l] &&
                (this[R]
                  ? P(() => t.call(this, this[l]))
                  : t.call(this, this[l]))
            : this[g](),
          s
        );
      }
      get emittedEnd() {
        return this[a];
      }
      [n]() {
        this[o] ||
          this[a] ||
          this[_] ||
          0 !== this[b].length ||
          !this[r] ||
          ((this[o] = !0),
          this.emit('end'),
          this.emit('prefinish'),
          this.emit('finish'),
          this[h] && this.emit('close'),
          (this[o] = !1));
      }
      emit(e, t, ...s) {
        if ('error' !== e && 'close' !== e && e !== _ && this[_]) return;
        if ('data' === e)
          return (
            !(!this[S] && !t) && (this[R] ? P(() => this[N](t)) : this[N](t))
          );
        if ('end' === e) return this[k]();
        if ('close' === e) {
          if (((this[h] = !0), !this[a] && !this[_])) return;
          const e = super.emit('close');
          return this.removeAllListeners('close'), e;
        }
        if ('error' === e) {
          (this[l] = t), super.emit(E, t);
          const e =
            !(this[C] && !this.listeners('error').length) &&
            super.emit('error', t);
          return this[n](), e;
        }
        if ('resume' === e) {
          const e = super.emit('resume');
          return this[n](), e;
        }
        if ('finish' === e || 'prefinish' === e) {
          const t = super.emit(e);
          return this.removeAllListeners(e), t;
        }
        const i = super.emit(e, t, ...s);
        return this[n](), i;
      }
      [N](e) {
        for (const t of this[w]) !1 === t.dest.write(e) && this.pause();
        const t = super.emit('data', e);
        return this[n](), t;
      }
      [k]() {
        this[a] ||
          ((this[a] = !0),
          (this.readable = !1),
          this[R] ? P(() => this[T]()) : this[T]());
      }
      [T]() {
        if (this[f]) {
          const e = this[f].end();
          if (e) {
            for (const t of this[w]) t.dest.write(e);
            super.emit('data', e);
          }
        }
        for (const e of this[w]) e.end();
        const e = super.emit('end');
        return this.removeAllListeners('end'), e;
      }
      collect() {
        const e = [];
        this[S] || (e.dataLength = 0);
        const t = this.promise();
        return (
          this.on('data', (t) => {
            e.push(t), this[S] || (e.dataLength += t.length);
          }),
          t.then(() => e)
        );
      }
      concat() {
        return this[S]
          ? Promise.reject(new Error('cannot concat in objectMode'))
          : this.collect().then((e) =>
              this[S]
                ? Promise.reject(new Error('cannot concat in objectMode'))
                : this[c]
                ? e.join('')
                : Buffer.concat(e, e.dataLength)
            );
      }
      promise() {
        return new Promise((e, t) => {
          this.on(_, () => t(new Error('stream destroyed'))),
            this.on('error', (e) => t(e)),
            this.on('end', () => e());
        });
      }
      [F]() {
        let e = !1;
        const t = () => (this.pause(), (e = !0), Promise.resolve({ done: !0 }));
        return {
          next: () => {
            if (e) return t();
            const s = this.read();
            if (null !== s) return Promise.resolve({ done: !1, value: s });
            if (this[r]) return t();
            let i = null,
              n = null;
            const a = (e) => {
                this.removeListener('data', o),
                  this.removeListener('end', l),
                  this.removeListener(_, h),
                  t(),
                  n(e);
              },
              o = (e) => {
                this.removeListener('error', a),
                  this.removeListener('end', l),
                  this.removeListener(_, h),
                  this.pause(),
                  i({ value: e, done: !!this[r] });
              },
              l = () => {
                this.removeListener('error', a),
                  this.removeListener('data', o),
                  this.removeListener(_, h),
                  t(),
                  i({ done: !0 });
              },
              h = () => a(new Error('stream destroyed'));
            return new Promise((e, t) => {
              (n = t),
                (i = e),
                this.once(_, h),
                this.once('error', a),
                this.once('end', l),
                this.once('data', o);
            });
          },
          throw: t,
          return: t,
          [F]() {
            return this;
          },
        };
      }
      [O]() {
        let e = !1;
        const t = () => (
          this.pause(),
          this.removeListener(E, t),
          this.removeListener(_, t),
          this.removeListener('end', t),
          (e = !0),
          { done: !0 }
        );
        return (
          this.once('end', t),
          this.once(E, t),
          this.once(_, t),
          {
            next: () => {
              if (e) return t();
              const s = this.read();
              return null === s ? t() : { value: s };
            },
            throw: t,
            return: t,
            [O]() {
              return this;
            },
          }
        );
      }
      destroy(e) {
        return this[_]
          ? (e ? this.emit('error', e) : this.emit(_), this)
          : ((this[_] = !0),
            (this[b].length = 0),
            (this[x] = 0),
            'function' != typeof this.close || this[h] || this.close(),
            e ? this.emit('error', e) : this.emit(_),
            this);
      }
      static isStream(e) {
        return (
          !!e &&
          (e instanceof D ||
            e instanceof $parcel$interopDefault($7bVUU$stream) ||
            (e instanceof $parcel$interopDefault($7bVUU$events) &&
              ('function' == typeof e.pipe ||
                ('function' == typeof e.write && 'function' == typeof e.end))))
        );
      }
    }
    var z = D;
  }),
  parcelRequire.register('bF3OO', function (e, t) {
    $parcel$export(e.exports, 'Ignore', () => n);
    var s = parcelRequire('iwEVV'),
      i = parcelRequire('zJ6SL');
    const r =
      'object' == typeof process &&
      process &&
      'string' == typeof process.platform
        ? process.platform
        : 'linux';
    class n {
      relative;
      relativeChildren;
      absolute;
      absoluteChildren;
      constructor(
        e,
        { nobrace: t, nocase: n, noext: a, noglobstar: o, platform: l = r }
      ) {
        (this.relative = []),
          (this.absolute = []),
          (this.relativeChildren = []),
          (this.absoluteChildren = []);
        const h = {
          dot: !0,
          nobrace: t,
          nocase: n,
          noext: a,
          noglobstar: o,
          optimizationLevel: 2,
          platform: l,
          nocomment: !0,
          nonegate: !0,
        };
        for (const t of e) {
          const e = new (0, s.Minimatch)(t, h);
          for (let t = 0; t < e.set.length; t++) {
            const r = e.set[t],
              n = e.globParts[t],
              a = new (0, i.Pattern)(r, n, 0, l),
              o = new (0, s.Minimatch)(a.globString(), h),
              d = '**' === n[n.length - 1],
              p = a.isAbsolute();
            p ? this.absolute.push(o) : this.relative.push(o),
              d &&
                (p
                  ? this.absoluteChildren.push(o)
                  : this.relativeChildren.push(o));
          }
        }
      }
      ignored(e) {
        const t = e.fullpath(),
          s = `${t}/`,
          i = e.relative() || '.',
          r = `${i}/`;
        for (const e of this.relative) if (e.match(i) || e.match(r)) return !0;
        for (const e of this.absolute) if (e.match(t) || e.match(s)) return !0;
        return !1;
      }
      childrenIgnored(e) {
        const t = e.fullpath() + '/',
          s = (e.relative() || '.') + '/';
        for (const e of this.relativeChildren) if (e.match(s)) return !0;
        for (const e of this.absoluteChildren) e.match(t);
        return !1;
      }
    }
  }),
  parcelRequire.register('bKH5z', function (e, t) {
    $parcel$export(e.exports, 'Processor', () => a);
    var s = parcelRequire('iwEVV');
    class i {
      store;
      constructor(e = new Map()) {
        this.store = e;
      }
      copy() {
        return new i(new Map(this.store));
      }
      hasWalked(e, t) {
        return this.store.get(e.fullpath())?.has(t.globString());
      }
      storeWalked(e, t) {
        const s = e.fullpath(),
          i = this.store.get(s);
        i
          ? i.add(t.globString())
          : this.store.set(s, new Set([t.globString()]));
      }
    }
    class r {
      store = new Map();
      add(e, t, s) {
        const i = (t ? 2 : 0) | (s ? 1 : 0),
          r = this.store.get(e);
        this.store.set(e, void 0 === r ? i : i & r);
      }
      entries() {
        return [...this.store.entries()].map(([e, t]) => [
          e,
          !!(2 & t),
          !!(1 & t),
        ]);
      }
    }
    class n {
      store = new Map();
      add(e, t) {
        if (!e.canReaddir()) return;
        const s = this.store.get(e);
        s
          ? s.find((e) => e.globString() === t.globString()) || s.push(t)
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
    class a {
      hasWalkedCache;
      matches = new r();
      subwalks = new n();
      patterns;
      follow;
      dot;
      opts;
      constructor(e, t) {
        (this.opts = e),
          (this.follow = !!e.follow),
          (this.dot = !!e.dot),
          (this.hasWalkedCache = t ? t.copy() : new i());
      }
      processPatterns(e, t) {
        this.patterns = t;
        const i = t.map((t) => [e, t]);
        for (let [e, t] of i) {
          this.hasWalkedCache.storeWalked(e, t);
          const i = t.root(),
            r = t.isAbsolute() && !1 !== this.opts.absolute;
          if (i) {
            e = e.resolve(
              '/' === i && void 0 !== this.opts.root ? this.opts.root : i
            );
            const s = t.rest();
            if (!s) {
              this.matches.add(e, !0, !1);
              continue;
            }
            t = s;
          }
          if (e.isENOENT()) continue;
          let n,
            a,
            o = !1;
          for (; 'string' == typeof (n = t.pattern()) && (a = t.rest()); ) {
            const s = e.resolve(n);
            if (s.isUnknown() && '..' !== n) break;
            (e = s), (t = a), (o = !0);
          }
          if (((n = t.pattern()), (a = t.rest()), o)) {
            if (this.hasWalkedCache.hasWalked(e, t)) continue;
            this.hasWalkedCache.storeWalked(e, t);
          }
          if ('string' != typeof n)
            if (n === s.GLOBSTAR) {
              (!e.isSymbolicLink() || this.follow || t.checkFollowGlobstar()) &&
                this.subwalks.add(e, t);
              const s = a?.pattern(),
                i = a?.rest();
              if (a && (('' !== s && '.' !== s) || i)) {
                if ('..' === s) {
                  const t = e.parent || e;
                  i
                    ? this.hasWalkedCache.hasWalked(t, i) ||
                      this.subwalks.add(t, i)
                    : this.matches.add(t, r, !0);
                }
              } else this.matches.add(e, r, '' === s || '.' === s);
            } else n instanceof RegExp && this.subwalks.add(e, t);
          else if (a) this.subwalks.add(e, t);
          else {
            const t = '..' === n || '' === n || '.' === n;
            this.matches.add(e.resolve(n), r, t);
          }
        }
        return this;
      }
      subwalkTargets() {
        return this.subwalks.keys();
      }
      child() {
        return new a(this.opts, this.hasWalkedCache);
      }
      filterEntries(e, t) {
        const i = this.subwalks.get(e),
          r = this.child();
        for (const e of t)
          for (const t of i) {
            const i = t.isAbsolute(),
              n = t.pattern(),
              a = t.rest();
            n === s.GLOBSTAR
              ? r.testGlobstar(e, t, a, i)
              : n instanceof RegExp
              ? r.testRegExp(e, n, a, i)
              : r.testString(e, n, a, i);
          }
        return r;
      }
      testGlobstar(e, t, s, i) {
        if (
          ((!this.dot && e.name.startsWith('.')) ||
            (t.hasMore() || this.matches.add(e, i, !1),
            e.canReaddir() &&
              (this.follow || !e.isSymbolicLink()
                ? this.subwalks.add(e, t)
                : e.isSymbolicLink() &&
                  (s && t.checkFollowGlobstar()
                    ? this.subwalks.add(e, s)
                    : t.markFollowGlobstar() && this.subwalks.add(e, t)))),
          s)
        ) {
          const t = s.pattern();
          if ('string' == typeof t && '..' !== t && '' !== t && '.' !== t)
            this.testString(e, t, s.rest(), i);
          else if ('..' === t) {
            const t = e.parent || e;
            this.subwalks.add(t, s);
          } else t instanceof RegExp && this.testRegExp(e, t, s.rest(), i);
        }
      }
      testRegExp(e, t, s, i) {
        t.test(e.name) &&
          (s ? this.subwalks.add(e, s) : this.matches.add(e, i, !1));
      }
      testString(e, t, s, i) {
        e.isNamed(t) &&
          (s ? this.subwalks.add(e, s) : this.matches.add(e, i, !1));
      }
    }
  }),
  parcelRequire.register('Umi74', function (e, t) {
    $parcel$export(e.exports, 'hasMagic', () => i);
    var s = parcelRequire('iwEVV');
    const i = (e, t = {}) => {
      Array.isArray(e) || (e = [e]);
      for (const i of e) if (new (0, s.Minimatch)(i, t).hasMagic()) return !0;
      return !1;
    };
  });
var $f897722ffed11529$var$_nodeFs =
    $f897722ffed11529$var$_interopRequireDefault($7bVUU$nodefs),
  $f897722ffed11529$var$_treeSitter =
    $f897722ffed11529$var$_interopRequireDefault(parcelRequire('cT3hc')),
  $f897722ffed11529$var$_treeSitterJavascript =
    $f897722ffed11529$var$_interopRequireDefault(parcelRequire('18YZE')),
  $f897722ffed11529$var$_glob = $f897722ffed11529$var$_interopRequireDefault(
    parcelRequire('ZEtZr')
  ),
  $9ed1a9793ead15f8$exports = {};
Object.defineProperty($9ed1a9793ead15f8$exports, '__esModule', { value: !0 }),
  ($9ed1a9793ead15f8$exports.runMutationForFile =
    $9ed1a9793ead15f8$exports.mutateSourceFile =
    $9ed1a9793ead15f8$exports.identifyMutations =
      void 0);
var $9ed1a9793ead15f8$var$_treeSitter =
    $9ed1a9793ead15f8$var$_interopRequireDefault(parcelRequire('cT3hc')),
  $9ed1a9793ead15f8$var$_treeSitterJavascript =
    $9ed1a9793ead15f8$var$_interopRequireDefault(parcelRequire('18YZE')),
  $9ed1a9793ead15f8$var$_crypto =
    $9ed1a9793ead15f8$var$_interopRequireDefault($7bVUU$crypto),
  $9ed1a9793ead15f8$var$_nodeFs =
    $9ed1a9793ead15f8$var$_interopRequireDefault($7bVUU$nodefs),
  $394c362111c05ced$exports = {};
Object.defineProperty($394c362111c05ced$exports, '__esModule', { value: !0 }),
  ($394c362111c05ced$exports.executeScript = void 0);
const $394c362111c05ced$var$executeScript = async (e) =>
  new Promise((t) => {
    (0, $7bVUU$nodechild_process.exec)(e, (e, s, i) => {
      if (e) return console.log(`error: ${e.message}`), void t(!1);
      console.log(`stdout: ${s}`),
        console.log('script executed succesfully'),
        t(s);
    });
  });
function $9ed1a9793ead15f8$var$_interopRequireDefault(e) {
  return e && e.__esModule ? e : { default: e };
}
$394c362111c05ced$exports.executeScript = $394c362111c05ced$var$executeScript;
const $9ed1a9793ead15f8$var$parser =
  new $9ed1a9793ead15f8$var$_treeSitter.default();
$9ed1a9793ead15f8$var$parser.setLanguage(
  $9ed1a9793ead15f8$var$_treeSitterJavascript.default
);
const $9ed1a9793ead15f8$var$max_iterations = 500,
  $9ed1a9793ead15f8$var$TEST_COMMAND = process.env.TEST_COMMAND || 'pnpm test',
  $9ed1a9793ead15f8$var$mutateSourceFile = (e, t) => {
    console.log('mutating', e);
    const s = $9ed1a9793ead15f8$var$parser.parse(t),
      i = s.rootNode.walk();
    i.reset(s.rootNode), i.gotoFirstChildForIndex(e.index);
    const r = i.nodeText,
      n = i.nodeText.replace('===', '!=='),
      a = t.replace(r, n);
    return (
      console.log('mutated source code', n),
      { mutatedStatement: n, mutatedSourceCode: a, originalStatement: r }
    );
  };
$9ed1a9793ead15f8$exports.mutateSourceFile =
  $9ed1a9793ead15f8$var$mutateSourceFile;
const $9ed1a9793ead15f8$var$identifyMutations = (e) => {
  console.log('identifyng mutations in ', e);
  const t = $9ed1a9793ead15f8$var$parser.parse(e),
    s = [],
    i = t.walk();
  i.gotoFirstChild();
  let r = 0;
  do {
    if ('binary_expression' === i.currentNode.type) {
      const e = {
          type: i.currentNode.type,
          text: i.nodeText,
          index: i.currentNode.startIndex,
        },
        t = $9ed1a9793ead15f8$var$getMutationHash(e);
      s.push({ id: t, ...e }), console.log('identified mutation', e);
    }
    if (!i.gotoFirstChild() && !i.gotoNextSibling()) {
      do {
        i.gotoParent(), i.currentNode.nextSibling;
      } while (
        r++ < $9ed1a9793ead15f8$var$max_iterations &&
        !i.currentNode.nextSibling &&
        i.currentNode !== t.rootNode
      );
      i.gotoNextSibling();
    }
  } while (
    r++ < $9ed1a9793ead15f8$var$max_iterations &&
    i.currentNode !== t.rootNode
  );
  return console.debug('loop took ', r, ' iterations found mutations', s), s;
};
$9ed1a9793ead15f8$exports.identifyMutations =
  $9ed1a9793ead15f8$var$identifyMutations;
const $9ed1a9793ead15f8$var$getMutationHash = (e) =>
    $9ed1a9793ead15f8$var$_crypto.default
      .createHash('md5')
      .update(`${e.index}-${e.fileName}-${e.type}-${e.text}`)
      .digest('hex'),
  $9ed1a9793ead15f8$var$runMutationForFile = async (e, t) => {
    const { fileName: s } = t,
      i = $9ed1a9793ead15f8$var$_nodeFs.default.readFileSync(s, 'utf8'),
      { mutatedStatement: r, mutatedSourceCode: n } =
        $9ed1a9793ead15f8$var$mutateSourceFile(t, i);
    $9ed1a9793ead15f8$var$_nodeFs.default.writeFileSync(s, n),
      console.log('running tests for mutation ', t);
    const a = await (0, $394c362111c05ced$exports.executeScript)(
      $9ed1a9793ead15f8$var$TEST_COMMAND
    );
    if (
      ((e[`${t.id}`] = {
        ...e[`${t.id}`],
        mutationTested: !0,
        mutatedStatement: r,
      }),
      a)
    )
      console.log('test succeeded, added surviving mutation'),
        (e[`${t.id}`] = { ...e[`${t.id}`], mutationSurvived: !0 });
    else {
      if (
        (console.log('some test failed, mutation was killed'), t.issueCreated)
      ) {
        const e = t.issueCreated.split('issues/')[1].replaceAll(/\n/g, '');
        console.log('mutation was killed now, closing issue ', e),
          await (0, $394c362111c05ced$exports.executeScript)(
            `gh issue close ${e}`
          );
      }
      e[`${t.id}`] = {
        ...e[`${t.id}`],
        mutationSurvived: !1,
        issueCreated: void 0,
      };
    }
    return $9ed1a9793ead15f8$var$_nodeFs.default.writeFileSync(s, i), e;
  };
$9ed1a9793ead15f8$exports.runMutationForFile =
  $9ed1a9793ead15f8$var$runMutationForFile;
var $f897722ffed11529$var$_nodePath =
    $f897722ffed11529$var$_interopRequireDefault($7bVUU$nodepath),
  $6be7fdedcc278f38$exports = {};
Object.defineProperty($6be7fdedcc278f38$exports, '__esModule', { value: !0 }),
  ($6be7fdedcc278f38$exports.getIssueBody = void 0);
const $6be7fdedcc278f38$var$getIssueBody = (e) =>
  `Mutation location: ${e.fileName} - ${e.index}\n\nOriginal statement: "${e.text}"\n\nMutated code:\n\n  ${e.mutatedStatement}\n\n`.replaceAll(
    '"',
    "'"
  );
function $f897722ffed11529$var$_interopRequireDefault(e) {
  return e && e.__esModule ? e : { default: e };
}
$6be7fdedcc278f38$exports.getIssueBody = $6be7fdedcc278f38$var$getIssueBody;
const $f897722ffed11529$var$parser =
  new $f897722ffed11529$var$_treeSitter.default();
$f897722ffed11529$var$parser.setLanguage(
  $f897722ffed11529$var$_treeSitterJavascript.default
);
const $f897722ffed11529$var$sourceGlob =
    process.env.FILE_GLOB || '**/test/!(*.test).js',
  $f897722ffed11529$var$processMutationResults = async (e) => {
    console.log('processing mutation results', e);
    for (const t of Object.values(e).filter(({ mutationSurvived: e }) => e)) {
      if (t.issueCreated) {
        console.log('issue ', t.issueCreated, ' already exists');
        continue;
      }
      console.log(
        'creating issue for ',
        t,
        (0, $6be7fdedcc278f38$exports.getIssueBody)(t)
      );
      const s = await (0, $394c362111c05ced$exports.executeScript)(
        `gh issue create --title "Mutation survived in ${t.fileName} (${
          t.id
        })" --body "${(0, $6be7fdedcc278f38$exports.getIssueBody)(
          t
        )}" --assignee gvdp`
      );
      if (((e[t.id] = { ...t, issueCreated: s }), s)) {
        console.log('created issue ', s);
        break;
      }
      throw new Error('Creating github issue failed');
    }
    return e;
  },
  $f897722ffed11529$var$mergeMutations = (e, t) => ({ ...t, ...e }),
  $f897722ffed11529$var$closeObsoleteIssues = async (e) => {
    const t = await (0, $394c362111c05ced$exports.executeScript)(
      'gh issue list --state open'
    );
    console.log('existingIssues', t.split('\n'));
    for (const s of t.split('\n')) {
      const t = Object.keys(e).some((e) => s.includes(e));
      if ((console.log(s, t), s))
        if (t) {
          const t = Object.keys(e).find((e) => s.includes(e)),
            i = s.split('\t')[0];
          console.log(`issue ${i} exists for mutation`, e[t]),
            console.log(
              'updating issue with latest form of body',
              (0, $6be7fdedcc278f38$exports.getIssueBody)(e[t])
            ),
            await (0, $394c362111c05ced$exports.executeScript)(
              `gh issue edit ${i} --body "${(0,
              $6be7fdedcc278f38$exports.getIssueBody)(e[t])}"`
            );
        } else {
          console.log(
            'issue has key which does not exist as mutation, deleting'
          );
          const e = s.split('\t')[0];
          await (0, $394c362111c05ced$exports.executeScript)(
            `gh issue close ${e}`
          );
        }
    }
  },
  $f897722ffed11529$var$getMutationsState = () => {
    const e = $f897722ffed11529$var$_nodePath.default.resolve(
      process.cwd(),
      'mutations.json'
    );
    let t;
    return (
      console.log('mutationsPath', e),
      (t = $f897722ffed11529$var$_nodeFs.default.existsSync(e)
        ? JSON.parse(
            $f897722ffed11529$var$_nodeFs.default.readFileSync(e, 'utf8')
          )
        : {}),
      t
    );
  },
  $f897722ffed11529$var$saveMutationState = (e) => {
    $f897722ffed11529$var$_nodeFs.default.writeFileSync(
      './mutations.json',
      JSON.stringify(e, null, 2)
    );
  };
(async () => {
  console.log('starting mutation process');
  const e = await (0, $f897722ffed11529$var$_glob.default)(
    $f897722ffed11529$var$sourceGlob,
    { ignore: 'node_modules/**' }
  );
  if ((console.log('sourceFiles', e), !e.length))
    return void console.log('no files to mutate');
  const t = $f897722ffed11529$var$getMutationsState();
  let s = {};
  for (const t of e) {
    const e = $f897722ffed11529$var$_nodeFs.default.readFileSync(t, 'utf8'),
      i = (0, $9ed1a9793ead15f8$exports.identifyMutations)(e)
        .map((e) => ({ ...e, fileName: t }))
        .reduce((e, t) => ({ ...e, [t.id]: t }), {});
    s = { ...s, ...i };
  }
  console.log('merging old and new mutations'), console.log('newMutations', s);
  const i = $f897722ffed11529$var$mergeMutations(t, s);
  console.log('mutations after merge', i);
  const r = Object.keys(t).filter((e) => !Object.keys(s).includes(e));
  console.log('old mutations', r);
  for (const e of r) delete i[e];
  if (
    ($f897722ffed11529$var$saveMutationState(i),
    console.log('mutations found', i),
    !Object.values(i))
  )
    return void console.log('no mutations, exiting');
  let n = [];
  for (const e of Object.values(i).filter(
    ({ type: e }) => 'binary_expression' === e
  ))
    if (
      ((n = await (0, $9ed1a9793ead15f8$exports.runMutationForFile)(i, e)),
      $f897722ffed11529$var$saveMutationState(n),
      console.log(
        'issuesCreated',
        Object.values(n).map(({ issueCreated: e }) => e)
      ),
      Object.values(n).some(({ mutationSurvived: e }) => !!e))
    ) {
      console.log('found a survived mutation');
      break;
    }
  const a = await $f897722ffed11529$var$processMutationResults(n);
  await $f897722ffed11529$var$closeObsoleteIssues(a),
    $f897722ffed11529$var$saveMutationState(a);
})();
//# sourceMappingURL=index.js.map
