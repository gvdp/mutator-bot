#!/usr/bin/env node
var $lAS8A$util = require('util'),
  $lAS8A$path = require('path'),
  $lAS8A$assert = require('assert'),
  $lAS8A$fs = require('fs'),
  $lAS8A$nodefs = require('node:fs'),
  $lAS8A$nodepath = require('node:path'),
  $lAS8A$nodechild_process = require('node:child_process'),
  $lAS8A$nodecrypto = require('node:crypto'),
  $lAS8A$url = require('url'),
  $lAS8A$fspromises = require('fs/promises'),
  $lAS8A$events = require('events'),
  $lAS8A$stream = require('stream'),
  $lAS8A$string_decoder = require('string_decoder');
function $parcel$export(r, s, i, a) {
  Object.defineProperty(r, s, {
    get: i,
    set: a,
    enumerable: !0,
    configurable: !0,
  });
}
function $parcel$interopDefault(r) {
  return r && r.__esModule ? r.default : r;
}
function $parcel$defineInteropFlag(r) {
  Object.defineProperty(r, '__esModule', { value: !0, configurable: !0 });
}
var $parcel$global = globalThis,
  $parcel$modules = {},
  $parcel$inits = {},
  parcelRequire = $parcel$global.parcelRequire33ce;
null == parcelRequire &&
  (((parcelRequire = function (r) {
    if (r in $parcel$modules) return $parcel$modules[r].exports;
    if (r in $parcel$inits) {
      var s = $parcel$inits[r];
      delete $parcel$inits[r];
      var i = { id: r, exports: {} };
      return (
        ($parcel$modules[r] = i), s.call(i.exports, i, i.exports), i.exports
      );
    }
    var a = Error("Cannot find module '" + r + "'");
    throw ((a.code = 'MODULE_NOT_FOUND'), a);
  }).register = function (r, s) {
    $parcel$inits[r] = s;
  }),
  ($parcel$global.parcelRequire33ce = parcelRequire));
var parcelRegister = parcelRequire.register;
parcelRegister('NgcaU', function (r, s) {
  Object.defineProperty(r.exports, '__esModule', { value: !0 }),
    (r.exports.testOnly =
      r.exports.customCleanEnv =
      r.exports.cleanEnv =
        void 0);
  var i = parcelRequire('iQwAK'),
    a = parcelRequire('2EPDb');
  /**
   * Returns a sanitized, immutable environment object. _Only_ the env vars
   * specified in the `validators` parameter will be accessible on the returned
   * object.
   * @param environment An object containing your env vars (eg. process.env).
   * @param specs An object that specifies the format of required vars.
   * @param options An object that specifies options for cleanEnv.
   */ function u(r, s, u) {
    void 0 === u && (u = {});
    var l = (0, i.getSanitizedEnv)(r, s, u);
    return Object.freeze((0, a.applyDefaultMiddleware)(l, r));
  }
  /**
   * Returns a sanitized, immutable environment object, and passes it through a custom
   * applyMiddleware function before being frozen. Most users won't need the flexibility of custom
   * middleware; prefer cleanEnv() unless you're sure you need it
   *
   * @param environment An object containing your env vars (eg. process.env).
   * @param specs An object that specifies the format of required vars.
   * @param applyMiddleware A function that applies transformations to the cleaned env object
   * @param options An object that specifies options for cleanEnv.
   */ function l(r, s, a, u) {
    return (
      void 0 === u && (u = {}),
      Object.freeze(a((0, i.getSanitizedEnv)(r, s, u), r))
    );
  }
  (r.exports.cleanEnv = u), (r.exports.customCleanEnv = l);
  /**
   * Utility function for providing default values only when NODE_ENV=test
   *
   * For more context, see https://github.com/af/envalid/issues/32
   */ var p = function (r) {
    return 'test' === process.env.NODE_ENV ? r : i.testOnlySymbol; // T is not strictly correct, but prevents type errors during usage
  };
  r.exports.testOnly = p;
}),
  parcelRegister('iQwAK', function (r, s) {
    Object.defineProperty(r.exports, '__esModule', { value: !0 }),
      (r.exports.getSanitizedEnv = r.exports.testOnlySymbol = void 0);
    var i = parcelRequire('2uUOe'),
      a = parcelRequire('cFG7F');
    /**
     * Validate a single env var, given a spec object
     *
     * @throws EnvError - If validation is unsuccessful
     * @return - The cleaned value
     */ function u(r) {
      var s = r.spec,
        a = r.name,
        u = r.rawValue;
      if ('function' != typeof s._parse)
        throw new i.EnvError('Invalid spec for "'.concat(a, '"'));
      var l = s._parse(u);
      if (s.choices) {
        if (Array.isArray(s.choices)) {
          if (!s.choices.includes(l))
            throw new i.EnvError(
              'Value "'.concat(l, '" not in choices [').concat(s.choices, ']'),
            );
        } else
          throw TypeError(
            '"choices" must be an array (in spec for "'.concat(a, '")'),
          );
      }
      if (null == l)
        throw new i.EnvError('Invalid value for env var "'.concat(a, '"'));
      return l;
    } // Format a string error message for when a required env var is missing
    function l(r) {
      var s = r.example ? ' (eg. "'.concat(r.example, '")') : '',
        i = r.docs ? '. See '.concat(r.docs) : '';
      return ''.concat(r.desc).concat(s).concat(i);
    }
    r.exports.testOnlySymbol = Symbol('envalid - test only');
    var p = function (r, s) {
        return r[s];
      },
      o = function (s) {
        return s === r.exports.testOnlySymbol;
      };
    /**
     * Perform the central validation/sanitization logic on the full environment object
     */ function d(r, s, d) {
      void 0 === d && (d = {});
      for (
        var m = {},
          y = s,
          h = {},
          f = Object.keys(y),
          c = p(r, 'NODE_ENV'),
          g = 0,
          D = f;
        g < D.length;
        g++
      ) {
        var b = D[g],
          x = y[b],
          v = p(r, b); // If no value was given and default/devDefault were provided, return the appropriate default
        // value without passing it through validation
        if (void 0 === v) {
          if (c && 'production' !== c && x.hasOwnProperty('devDefault')) {
            if (((m[b] = x.devDefault), o(x.devDefault) && 'test' != c))
              throw new i.EnvMissingError(l(x));
            continue;
          }
          if ('default' in x) {
            m[b] = x.default;
            continue;
          }
        }
        try {
          if (void 0 === v)
            throw ((m[b] = void 0), new i.EnvMissingError(l(x)));
          m[b] = u({ name: b, spec: x, rawValue: v });
        } catch (r) {
          if ((null == d ? void 0 : d.reporter) === null) throw r;
          r instanceof Error && (h[b] = r);
        }
      }
      return (
        ((null == d ? void 0 : d.reporter) || a.defaultReporter)({
          errors: h,
          env: m,
        }),
        m
      );
    }
    r.exports.getSanitizedEnv = d;
  }),
  parcelRegister('2uUOe', function (r, s) {
    // Surprisingly involved error subclassing
    // See https://stackoverflow.com/questions/41102060/typescript-extending-error-class
    Object.defineProperty(r.exports, '__esModule', { value: !0 }),
      (r.exports.EnvMissingError = r.exports.EnvError = void 0);
    var i = parcelRequire('d6FMZ'),
      a = /** @class */ (function (r) {
        function s(i) {
          var a = this.constructor,
            u = r.call(this, i) || this;
          return (
            Object.setPrototypeOf(u, a.prototype),
            Error.captureStackTrace(u, s),
            (u.name = u.constructor.name),
            u
          );
        }
        return i.__extends(s, r), s;
      })(TypeError);
    r.exports.EnvError = a;
    var u = /** @class */ (function (r) {
      function s(i) {
        var a = this.constructor,
          u = r.call(this, i) || this;
        return (
          Object.setPrototypeOf(u, a.prototype),
          Error.captureStackTrace(u, s),
          (u.name = u.constructor.name),
          u
        );
      }
      return i.__extends(s, r), s;
    })(ReferenceError);
    r.exports.EnvMissingError = u;
  }),
  parcelRegister('d6FMZ', function (r, s) {
    $parcel$export(r.exports, '__extends', () => a),
      $parcel$export(r.exports, '__assign', () => u),
      $parcel$export(r.exports, '__exportStar', () => p);
    /******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */ /* global Reflect, Promise, SuppressedError, Symbol */ var i =
      function (r, s) {
        return (i =
          Object.setPrototypeOf ||
          ({ __proto__: [] } instanceof Array &&
            function (r, s) {
              r.__proto__ = s;
            }) ||
          function (r, s) {
            for (var i in s)
              Object.prototype.hasOwnProperty.call(s, i) && (r[i] = s[i]);
          })(r, s);
      };
    function a(r, s) {
      if ('function' != typeof s && null !== s)
        throw TypeError(
          'Class extends value ' + String(s) + ' is not a constructor or null',
        );
      function a() {
        this.constructor = r;
      }
      i(r, s),
        (r.prototype =
          null === s
            ? Object.create(s)
            : ((a.prototype = s.prototype), new a()));
    }
    var u = function () {
        return (u =
          Object.assign ||
          function (r) {
            for (var s, i = 1, a = arguments.length; i < a; i++)
              for (var u in (s = arguments[i]))
                Object.prototype.hasOwnProperty.call(s, u) && (r[u] = s[u]);
            return r;
          }).apply(this, arguments);
      },
      l = Object.create
        ? function (r, s, i, a) {
            void 0 === a && (a = i);
            var u = Object.getOwnPropertyDescriptor(s, i);
            (!u ||
              ('get' in u ? !s.__esModule : u.writable || u.configurable)) &&
              (u = {
                enumerable: !0,
                get: function () {
                  return s[i];
                },
              }),
              Object.defineProperty(r, a, u);
          }
        : function (r, s, i, a) {
            void 0 === a && (a = i), (r[a] = s[i]);
          };
    function p(r, s) {
      for (var i in r)
        'default' === i ||
          Object.prototype.hasOwnProperty.call(s, i) ||
          l(s, r, i);
    }
    'function' == typeof SuppressedError && SuppressedError;
  }),
  parcelRegister('cFG7F', function (r, s) {
    Object.defineProperty(r.exports, '__esModule', { value: !0 }),
      (r.exports.defaultReporter = r.exports.envalidErrorFormatter = void 0);
    var i,
      a = parcelRequire('2uUOe'),
      u = console.error.bind(console),
      l = !!(
        'object' == typeof process &&
        (null === (i = null == process ? void 0 : process.versions) ||
        void 0 === i
          ? void 0
          : i.node)
      ),
      p = function (r) {
        return function (s) {
          return l ? '\x1b['.concat(r, 'm').concat(s, '\x1b[0m') : s;
        };
      },
      o = { blue: p('34'), white: p('37'), yellow: p('33') },
      d = o.white('================================'),
      m = function (r, s) {
        void 0 === s && (s = u);
        for (
          var i = [], l = [], p = 0, m = Object.entries(r);
          p < m.length;
          p++
        ) {
          var y = m[p],
            h = y[0],
            f = y[1];
          f instanceof a.EnvMissingError
            ? i.push(
                '    '
                  .concat(o.blue(h), ': ')
                  .concat(f.message || '(required)'),
              )
            : l.push(
                '    '
                  .concat(o.blue(h), ': ')
                  .concat(
                    (null == f ? void 0 : f.message) || '(invalid format)',
                  ),
              );
        }
        l.length &&
          l.unshift(' '.concat(o.yellow('Invalid'), ' environment variables:')),
          i.length &&
            i.unshift(
              ' '.concat(o.yellow('Missing'), ' environment variables:'),
            ),
          s(
            [d, l.sort().join('\n'), i.sort().join('\n'), d]
              .filter(function (r) {
                return !!r;
              })
              .join('\n'),
          );
      };
    r.exports.envalidErrorFormatter = m;
    var y = function (s, i) {
      var a = s.errors,
        p = void 0 === a ? {} : a,
        d = void 0 === i ? { logger: u } : i,
        m = d.onError,
        y = d.logger;
      if (Object.keys(p).length) {
        if (((0, r.exports.envalidErrorFormatter)(p, y), m)) m(p);
        else if (l)
          y(o.yellow('\n Exiting with error code 1')), process.exit(1);
        else throw TypeError('Environment validation failed');
      }
    };
    r.exports.defaultReporter = y;
  }),
  parcelRegister('2EPDb', function (r, s) {
    Object.defineProperty(r.exports, '__esModule', { value: !0 }),
      (r.exports.applyDefaultMiddleware =
        r.exports.accessorMiddleware =
        r.exports.strictProxyMiddleware =
          void 0);
    var i = function (r, s, i) {
      void 0 === i && (i = {});
      var a = i.extraInspectables,
        u = void 0 === a ? [] : a,
        l = [
          'length',
          'inspect',
          'hasOwnProperty',
          'toJSON',
          Symbol.toStringTag,
          Symbol.iterator, // For jest
          'asymmetricMatch',
          'nodeType', // For react-refresh, see #150
          '$$typeof', // For libs that use `then` checks to see if objects are Promises (see #74):
          'then', // For usage with TypeScript esModuleInterop flag
          '__esModule',
        ],
        p = [
          'Symbol(util.inspect.custom)',
          'Symbol(nodejs.util.inspect.custom)',
        ];
      return new Proxy(r, {
        get: function (r, i) {
          var a; // These checks are needed because calling console.log on a
          // proxy that throws crashes the entire process. This permits access on
          // the necessary properties for `console.log(envObj)`, `envObj.length`,
          // `envObj.hasOwnProperty('string')` to work.
          if (l.includes(i) || p.includes(i.toString()) || u.includes(i))
            return r[i];
          if (!r.hasOwnProperty(i)) {
            if (
              'object' == typeof s &&
              (null === (a = null == s ? void 0 : s.hasOwnProperty) ||
              void 0 === a
                ? void 0
                : a.call(s, i))
            )
              throw ReferenceError(
                '[envalid] Env var '.concat(
                  i,
                  ' was accessed but not validated. This var is set in the environment; please add an envalid validator for it.',
                ),
              );
            throw ReferenceError('[envalid] Env var not found: '.concat(i));
          }
          return r[i];
        },
        set: function (r, s) {
          throw TypeError(
            '[envalid] Attempt to mutate environment value: '.concat(s),
          );
        },
      });
    };
    r.exports.strictProxyMiddleware = i;
    var a = function (r, s) {
      // Attach is{Prod/Dev/Test} properties for more readable NODE_ENV checks
      // Note that isDev and isProd are just aliases to isDevelopment and isProduction
      // @ts-ignore attempt to read NODE_ENV even if it's not in the spec
      var i = r.NODE_ENV || s.NODE_ENV,
        a = !i || 'production' === i;
      return (
        Object.defineProperties(r, {
          isDevelopment: { value: 'development' === i },
          isDev: { value: 'development' === i },
          isProduction: { value: a },
          isProd: { value: a },
          isTest: { value: 'test' === i },
        }),
        r
      );
    };
    r.exports.accessorMiddleware = a;
    var u = function (s, i) {
      // Note: Ideally we would declare the default middlewares in an array and apply them in series with
      // a generic pipe() function. However, a generically typed variadic pipe() appears to not be possible
      // in TypeScript as of 4.x, so we just manually apply them below. See
      // https://github.com/microsoft/TypeScript/pull/39094#issuecomment-647042984
      return (0, r.exports.strictProxyMiddleware)(
        (0, r.exports.accessorMiddleware)(s, i),
        i,
      );
    };
    r.exports.applyDefaultMiddleware = u;
  }),
  parcelRegister('kXeZK', function (r, s) {
    Object.defineProperty(r.exports, '__esModule', { value: !0 });
  }),
  parcelRegister('jFlhF', function (r, s) {
    Object.defineProperty(r.exports, '__esModule', { value: !0 }),
      (r.exports.json =
        r.exports.url =
        r.exports.port =
        r.exports.host =
        r.exports.email =
        r.exports.str =
        r.exports.num =
        r.exports.bool =
          void 0);
    var i = parcelRequire('2uUOe'),
      a = parcelRequire('dPRJz'),
      u = function (r) {
        if (!r.length) return !1;
        for (var s = r.split('.'), i = void 0, a = 0; a < s.length; a++)
          if (
            ((i = s[a]),
            !/^[a-z\u00a1-\uffff0-9-]+$/i.test(i) ||
              /[\uff01-\uff5e]/.test(i) ||
              '-' === i[0] ||
              '-' === i[i.length - 1])
          )
            return !1;
        return !0;
      },
      l =
        /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/,
      p = /([a-f0-9]+:+)+[a-f0-9]+/,
      o = function (r) {
        return !!r.length && (l.test(r) || p.test(r));
      },
      d = /^[^@\s]+@[^@\s]+\.[^@\s]+$/; // We use exact validator here because narrowing down to either 'true' or 'false'
    // makes no sense.
    (r.exports.bool = (0, a.makeExactValidator)(function (r) {
      switch (r) {
        case !0:
        case 'true':
        case 't':
        case '1':
          return !0;
        case !1:
        case 'false':
        case 'f':
        case '0':
          return !1;
        default:
          throw new i.EnvError('Invalid bool input: "'.concat(r, '"'));
      }
    })),
      (r.exports.num = (0, a.makeValidator)(function (r) {
        var s = parseFloat(r);
        if (Number.isNaN(s))
          throw new i.EnvError('Invalid number input: "'.concat(r, '"'));
        return s;
      })),
      (r.exports.str = (0, a.makeValidator)(function (r) {
        if ('string' == typeof r) return r;
        throw new i.EnvError('Not a string: "'.concat(r, '"'));
      })),
      (r.exports.email = (0, a.makeValidator)(function (r) {
        if (d.test(r)) return r;
        throw new i.EnvError('Invalid email address: "'.concat(r, '"'));
      })),
      (r.exports.host = (0, a.makeValidator)(function (r) {
        if (!u(r) && !o(r))
          throw new i.EnvError('Invalid host (domain or ip): "'.concat(r, '"'));
        return r;
      })),
      (r.exports.port = (0, a.makeValidator)(function (r) {
        var s = +r;
        if (
          Number.isNaN(s) ||
          ''.concat(s) !== ''.concat(r) ||
          s % 1 != 0 ||
          s < 1 ||
          s > 65535
        )
          throw new i.EnvError('Invalid port input: "'.concat(r, '"'));
        return s;
      })),
      (r.exports.url = (0, a.makeValidator)(function (r) {
        try {
          return new URL(r), r;
        } catch (s) {
          throw new i.EnvError('Invalid url: "'.concat(r, '"'));
        }
      })),
      /**
       * Unless passing a default property, it's recommended that you provide an explicit type parameter
       * for json validation if you're using TypeScript. Otherwise the output will be typed as `any`.
       * For example:
       *
       * ```ts
       * cleanEnv({
       *   MY_VAR: json<{ foo: number }>(),
       * })
       * ```
       */ (r.exports.json = (0, a.makeStructuredValidator)(function (r) {
        try {
          return JSON.parse(r);
        } catch (s) {
          throw new i.EnvError('Invalid json: "'.concat(r, '"'));
        }
      }));
  }),
  parcelRegister('dPRJz', function (r, s) {
    Object.defineProperty(r.exports, '__esModule', { value: !0 }),
      (r.exports.makeStructuredValidator =
        r.exports.makeExactValidator =
        r.exports.makeValidator =
          void 0);
    var i = parcelRequire('d6FMZ'),
      a = function (r) {
        return function (s) {
          return i.__assign(i.__assign({}, s), { _parse: r });
        };
      },
      u = function (r) {
        return a(r);
      };
    r.exports.makeValidator = u;
    /**
     * Creates a validator which output type is exactly T:
     *
     * ```ts
     * const int = makeExactValidator<number>((input: string) => {
     *   // Implementation details
     * })
     * const MAX_RETRIES = int({ choices: [1, 2, 3, 4] })
     * // Output type 'number'
     * ```
     *
     * @param parseFn - A function to parse and validate input.
     * @returns A validator which output type is exactly `T`
     */ var l = function (r) {
      return a(r);
    };
    r.exports.makeExactValidator = l;
    /**
     * This validator is meant for inputs which can produce arbitrary output types (e.g. json).
     * The typing logic behaves differently from other makers:
     *
     * - makeStructuredValidator has no type parameter.
     * - When no types can be inferred from context, output type defaults to any.
     * - Otherwise, infers type from `default` or `devDefault`.
     * - Also generated validators have an output type parameter.
     * - Finally, the generated validators disallow `choices` parameter.
     *
     * Below is an example of a validator for query parameters (e.g. `option1=foo&option2=bar`):
     *
     * ```ts
     * const queryParams = makeStructuredValidator((input: string) => {
     *   const params = new URLSearchParams(input)
     *   return Object.fromEntries(params.entries())
     * })
     * const OPTIONS1 = queryParams()
     * // Output type 'any'
     * const OPTIONS2 = queryParams({ default: { option1: 'foo', option2: 'bar' } })
     * // Output type '{ option1: string, option2: string }'
     * const OPTIONS3 = queryParams<{ option1?: string; option2?: string }>({
     *   default: { option1: 'foo', option2: 'bar' },
     * })
     * // Output type '{ option1?: string, option2?: string }'
     * ```
     *
     * @param parseFn - A function to parse and validate input.
     * @returns A validator which output type is exactly `T`
     */ var p = function (r) {
      return a(r);
    };
    r.exports.makeStructuredValidator = p;
  }),
  parcelRegister('ujPjD', function (module, exports) {
    let binding;
    try {
      binding = $05b22e9ed0e1d7a5$import$fed5df4a3b4d1e1;
    } catch (e) {
      try {
        binding = $05b22e9ed0e1d7a5$import$79e0d0fc4cfffc2a;
      } catch (_) {
        throw e;
      }
    }
    let { Query, Parser, NodeMethods, Tree, TreeCursor } = binding,
      { rootNode, edit } = Tree.prototype;
    Object.defineProperty(Tree.prototype, 'rootNode', {
      get() {
        /*
      Due to a race condition arising from Jest's worker pool, "this"
      has no knowledge of the native extension if the extension has not
      yet loaded when multiple Jest tests are being run simultaneously.
      If the extension has correctly loaded, "this" should be an instance 
      of the class whose prototype we are acting on (in this case, Tree).
      Furthermore, the race condition sometimes results in the function in 
      question being undefined even when the context is correct, so we also 
      perform a null function check.
    */ if (this instanceof Tree && rootNode)
          return unmarshalNode(rootNode.call(this), this);
      }, // Jest worker pool may attempt to override property due to race condition,
      // we don't want to error on this
      configurable: !0,
    }),
      (Tree.prototype.edit = function (r) {
        this instanceof Tree &&
          edit &&
          edit.call(
            this,
            r.startPosition.row,
            r.startPosition.column,
            r.oldEndPosition.row,
            r.oldEndPosition.column,
            r.newEndPosition.row,
            r.newEndPosition.column,
            r.startIndex,
            r.oldEndIndex,
            r.newEndIndex,
          );
      }),
      (Tree.prototype.walk = function () {
        return this.rootNode.walk();
      });
    /*
     * Node
     */ class SyntaxNode {
      constructor(r) {
        this.tree = r;
      }
      [$lAS8A$util.inspect.custom]() {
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
      child(r) {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.child(this.tree, r), this.tree)
        );
      }
      namedChild(r) {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.namedChild(this.tree, r), this.tree)
        );
      }
      firstChildForIndex(r) {
        return (
          marshalNode(this),
          unmarshalNode(NodeMethods.firstChildForIndex(this.tree, r), this.tree)
        );
      }
      firstNamedChildForIndex(r) {
        return (
          marshalNode(this),
          unmarshalNode(
            NodeMethods.firstNamedChildForIndex(this.tree, r),
            this.tree,
          )
        );
      }
      namedDescendantForIndex(r, s) {
        return (
          marshalNode(this),
          null == s && (s = r),
          unmarshalNode(
            NodeMethods.namedDescendantForIndex(this.tree, r, s),
            this.tree,
          )
        );
      }
      descendantForIndex(r, s) {
        return (
          marshalNode(this),
          null == s && (s = r),
          unmarshalNode(
            NodeMethods.descendantForIndex(this.tree, r, s),
            this.tree,
          )
        );
      }
      descendantsOfType(r, s, i) {
        return (
          marshalNode(this),
          'string' == typeof r && (r = [r]),
          unmarshalNodes(
            NodeMethods.descendantsOfType(this.tree, r, s, i),
            this.tree,
          )
        );
      }
      namedDescendantForPosition(r, s) {
        return (
          marshalNode(this),
          null == s && (s = r),
          unmarshalNode(
            NodeMethods.namedDescendantForPosition(this.tree, r, s),
            this.tree,
          )
        );
      }
      descendantForPosition(r, s) {
        return (
          marshalNode(this),
          null == s && (s = r),
          unmarshalNode(
            NodeMethods.descendantForPosition(this.tree, r, s),
            this.tree,
          )
        );
      }
      closest(r) {
        return (
          marshalNode(this),
          'string' == typeof r && (r = [r]),
          unmarshalNode(NodeMethods.closest(this.tree, r), this.tree)
        );
      }
      walk() {
        marshalNode(this);
        let r = NodeMethods.walk(this.tree);
        return (r.tree = this.tree), r;
      }
    }
    /*
     * Parser
     */ let { parse, setLanguage } = Parser.prototype,
      languageSymbol = Symbol('parser.language');
    (Parser.prototype.setLanguage = function (r) {
      return (
        this instanceof Parser && setLanguage && setLanguage.call(this, r),
        (this[languageSymbol] = r),
        r.nodeSubclasses || initializeLanguageNodeClasses(r),
        this
      );
    }),
      (Parser.prototype.getLanguage = function (r) {
        return this[languageSymbol] || null;
      }),
      (Parser.prototype.parse = function (
        r,
        s,
        { bufferSize: i, includedRanges: a } = {},
      ) {
        let u,
          l = r;
        if ('string' == typeof r) {
          let s = r;
          (r = (r, i) => s.slice(r)), (u = getTextFromString);
        } else u = getTextFromFunction;
        let p =
          this instanceof Parser && parse
            ? parse.call(this, r, s, i, a)
            : void 0;
        return (
          p &&
            ((p.input = l), (p.getText = u), (p.language = this.getLanguage())),
          p
        );
      });
    /*
     * TreeCursor
     */ let { startPosition, endPosition, currentNode, reset } =
      TreeCursor.prototype;
    Object.defineProperties(TreeCursor.prototype, {
      currentNode: {
        get() {
          if (this instanceof TreeCursor && currentNode)
            return unmarshalNode(currentNode.call(this), this.tree);
        },
        configurable: !0,
      },
      startPosition: {
        get() {
          if (this instanceof TreeCursor && startPosition)
            return startPosition.call(this), unmarshalPoint();
        },
        configurable: !0,
      },
      endPosition: {
        get() {
          if (this instanceof TreeCursor && endPosition)
            return endPosition.call(this), unmarshalPoint();
        },
        configurable: !0,
      },
      nodeText: {
        get() {
          return this.tree.getText(this);
        },
        configurable: !0,
      },
    }),
      (TreeCursor.prototype.reset = function (r) {
        marshalNode(r), this instanceof TreeCursor && reset && reset.call(this);
      });
    /*
     * Query
     */ let { _matches, _captures } = Query.prototype,
      PREDICATE_STEP_TYPE = { CAPTURE: 1, STRING: 2 },
      ZERO_POINT = { row: 0, column: 0 };
    /*
     * Other functions
     */ function getTextFromString(r) {
      return this.input.substring(r.startIndex, r.endIndex);
    }
    function getTextFromFunction({ startIndex: r, endIndex: s }) {
      let { input: i } = this,
        a = '',
        u = s - r;
      for (; a.length < u; ) {
        let s = i(r + a.length);
        a += s;
      }
      return a.substr(0, u);
    }
    (Query.prototype._init = function () {
      /*
       * Initialize predicate functions
       * format: [type1, value1, type2, value2, ...]
       */ let r = this._getPredicates(),
        s = r.length,
        i = Array(s),
        a = Array(s),
        u = Array(s),
        l = Array(s),
        p = 0,
        o = 2,
        d = 4;
      for (let s = 0; s < r.length; s++) {
        l[s] = [];
        for (let m = 0; m < r[s].length; m++) {
          let y = r[s][m],
            h = y.length / 2;
          if (y[p] !== PREDICATE_STEP_TYPE.STRING)
            throw Error('Predicates must begin with a literal value');
          let f = y[p + 1],
            c = !0;
          switch (f) {
            case 'not-eq?':
              c = !1;
            case 'eq?':
              if (3 !== h)
                throw Error(
                  `Wrong number of arguments to \`#eq?\` predicate. Expected 2, got ${
                    h - 1
                  }`,
                );
              if (y[o] !== PREDICATE_STEP_TYPE.CAPTURE)
                throw Error(
                  `First argument of \`#eq?\` predicate must be a capture. Got "${
                    y[o + 1]
                  }"`,
                );
              if (y[d] === PREDICATE_STEP_TYPE.CAPTURE) {
                let r = y[o + 1],
                  i = y[d + 1];
                l[s].push(function (s) {
                  let a, u;
                  for (let l of s)
                    l.name === r && (a = l.node), l.name === i && (u = l.node);
                  return (
                    void 0 === a || void 0 === u || (a.text === u.text) === c
                  );
                });
              } else {
                let r = y[o + 1],
                  i = y[d + 1];
                l[s].push(function (s) {
                  for (let a of s)
                    if (a.name === r) return (a.node.text === i) === c;
                  return !0;
                });
              }
              break;
            case 'match?':
              if (3 !== h)
                throw Error(
                  `Wrong number of arguments to \`#match?\` predicate. Expected 2, got ${
                    h - 1
                  }.`,
                );
              if (y[o] !== PREDICATE_STEP_TYPE.CAPTURE)
                throw Error(
                  `First argument of \`#match?\` predicate must be a capture. Got "${
                    y[o + 1]
                  }".`,
                );
              if (y[d] !== PREDICATE_STEP_TYPE.STRING)
                throw Error(
                  `Second argument of \`#match?\` predicate must be a string. Got @${
                    y[d + 1]
                  }.`,
                );
              let g = y[o + 1],
                D = new RegExp(y[d + 1]);
              l[s].push(function (r) {
                for (let s of r) if (s.name === g) return D.test(s.node.text);
                return !0;
              });
              break;
            case 'set!':
              if (h < 2 || h > 3)
                throw Error(
                  `Wrong number of arguments to \`#set!\` predicate. Expected 1 or 2. Got ${
                    h - 1
                  }.`,
                );
              if (
                y.some((r, s) => s % 2 != 1 && r !== PREDICATE_STEP_TYPE.STRING)
              )
                throw Error(
                  'Arguments to `#set!` predicate must be a strings.".',
                );
              i[s] || (i[s] = {}), (i[s][y[o + 1]] = y[d] ? y[d + 1] : null);
              break;
            case 'is?':
            case 'is-not?':
              if (h < 2 || h > 3)
                throw Error(
                  `Wrong number of arguments to \`#${f}\` predicate. Expected 1 or 2. Got ${
                    h - 1
                  }.`,
                );
              if (
                y.some((r, s) => s % 2 != 1 && r !== PREDICATE_STEP_TYPE.STRING)
              )
                throw Error(
                  `Arguments to \`#${f}\` predicate must be a strings.".`,
                );
              let b = 'is?' === f ? a : u;
              b[s] || (b[s] = {}), (b[s][y[o + 1]] = y[d] ? y[d + 1] : null);
              break;
            default:
              throw Error(`Unknown query predicate \`#${y[p + 1]}\``);
          }
        }
      }
      (this.predicates = Object.freeze(l)),
        (this.setProperties = Object.freeze(i)),
        (this.assertedProperties = Object.freeze(a)),
        (this.refutedProperties = Object.freeze(u));
    }),
      (Query.prototype.matches = function (r, s = ZERO_POINT, i = ZERO_POINT) {
        marshalNode(r);
        let [a, u] = _matches.call(
            this,
            r.tree,
            s.row,
            s.column,
            i.row,
            i.column,
          ),
          l = unmarshalNodes(u, r.tree),
          p = [],
          o = 0,
          d = 0;
        for (; o < a.length; ) {
          let r = a[o++],
            s = [];
          for (; o < a.length && 'string' == typeof a[o]; ) {
            let r = a[o++];
            s.push({ name: r, node: l[d++] });
          }
          if (this.predicates[r].every((r) => r(s))) {
            let i = { pattern: r, captures: s },
              a = this.setProperties[r],
              u = this.assertedProperties[r],
              l = this.refutedProperties[r];
            a && (i.setProperties = a),
              u && (i.assertedProperties = u),
              l && (i.refutedProperties = l),
              p.push(i);
          }
        }
        return p;
      }),
      (Query.prototype.captures = function (r, s = ZERO_POINT, i = ZERO_POINT) {
        marshalNode(r);
        let [a, u] = _captures.call(
            this,
            r.tree,
            s.row,
            s.column,
            i.row,
            i.column,
          ),
          l = unmarshalNodes(u, r.tree),
          p = [],
          o = 0,
          d = 0;
        for (; o < a.length; ) {
          let r = a[o++],
            s = a[o++],
            i = [];
          for (; o < a.length && 'string' == typeof a[o]; ) {
            let r = a[o++];
            i.push({ name: r, node: l[d++] });
          }
          if (this.predicates[r].every((r) => r(i))) {
            let a = i[s],
              u = this.setProperties[r],
              l = this.assertedProperties[r],
              o = this.refutedProperties[r];
            u && (a.setProperties = u),
              l && (a.assertedProperties = l),
              o && (a.refutedProperties = o),
              p.push(a);
          }
        }
        return p;
      });
    let { pointTransferArray } = binding,
      NODE_FIELD_COUNT = 6,
      ERROR_TYPE_ID = 65535;
    function getID(r, s) {
      let i = BigInt(r[s]),
        a = BigInt(r[s + 1]);
      return (a << 32n) + i;
    }
    function unmarshalNode(r, s, i = 0, a = null) {
      let u;
      /* case 1: node from the tree cache */ if ('object' == typeof r) {
        let s = r;
        return s;
      }
      /* case 2: node being transferred */ let l = r,
        p = l === ERROR_TYPE_ID ? SyntaxNode : s.language.nodeSubclasses[l],
        { nodeTransferArray: o } = binding,
        d = getID(o, i);
      if (0n === d) return null;
      if (a && (u = a.get(d))) return u;
      let m = new p(s);
      for (let r = 0; r < NODE_FIELD_COUNT; r++) m[r] = o[i + r];
      return a ? a.set(d, m) : s._cacheNode(m), m;
    }
    function unmarshalNodes(r, s) {
      let i = new Map(),
        a = 0;
      for (let u = 0, { length: l } = r; u < l; u++) {
        let l = unmarshalNode(r[u], s, a, i);
        l !== r[u] && ((r[u] = l), (a += NODE_FIELD_COUNT));
      }
      return s._cacheNodes(Array.from(i.values())), r;
    }
    function marshalNode(r) {
      if (!(r.tree instanceof Tree))
        throw TypeError('SyntaxNode must belong to a Tree');
      let { nodeTransferArray: s } = binding;
      for (let i = 0; i < NODE_FIELD_COUNT; i++) s[i] = r[i];
    }
    function unmarshalPoint() {
      return { row: pointTransferArray[0], column: pointTransferArray[1] };
    }
    function pointToString(r) {
      return `{row: ${r.row}, column: ${r.column}}`;
    }
    function initializeLanguageNodeClasses(language) {
      let nodeTypeNamesById = binding.getNodeTypeNamesById(language),
        nodeFieldNamesById = binding.getNodeFieldNamesById(language),
        nodeTypeInfo = language.nodeTypeInfo || [],
        nodeSubclasses = [];
      for (let id = 0, n = nodeTypeNamesById.length; id < n; id++) {
        nodeSubclasses[id] = SyntaxNode;
        let typeName = nodeTypeNamesById[id];
        if (!typeName) continue;
        let typeInfo = nodeTypeInfo.find((r) => r.named && r.type === typeName);
        if (!typeInfo) continue;
        let fieldNames = [],
          classBody = '\n';
        if (typeInfo.fields)
          for (let fieldName in typeInfo.fields) {
            let fieldId = nodeFieldNamesById.indexOf(fieldName);
            if (-1 !== fieldId) {
              if (typeInfo.fields[fieldName].multiple) {
                let getterName = camelCase(fieldName) + 'Nodes';
                fieldNames.push(getterName),
                  (classBody +=
                    `
            get ${getterName}() {
              marshalNode(this);
              return unmarshalNodes(NodeMethods.childNodesForFieldId(this.tree, ${fieldId}), this.tree);
            }
          `.replace(/\s+/g, ' ') + '\n');
              } else {
                let getterName = camelCase(fieldName, !1) + 'Node';
                fieldNames.push(getterName),
                  (classBody +=
                    `
            get ${getterName}() {
              marshalNode(this);
              return unmarshalNode(NodeMethods.childNodeForFieldId(this.tree, ${fieldId}), this.tree);
            }
          `.replace(/\s+/g, ' ') + '\n');
              }
            }
          }
        let className = camelCase(typeName, !0) + 'Node',
          nodeSubclass = eval(
            `class ${className} extends SyntaxNode {${classBody}}; ${className}`,
          );
        (nodeSubclass.prototype.type = typeName),
          (nodeSubclass.prototype.fields = Object.freeze(fieldNames.sort())),
          (nodeSubclasses[id] = nodeSubclass);
      }
      language.nodeSubclasses = nodeSubclasses;
    }
    function camelCase(r, s) {
      return (
        (r = r.replace(/_(\w)/g, (r, s) => s.toUpperCase())),
        s && (r = r[0].toUpperCase() + r.slice(1)),
        r
      );
    }
    (module.exports = Parser),
      (module.exports.Query = Query),
      (module.exports.Tree = Tree),
      (module.exports.SyntaxNode = SyntaxNode),
      (module.exports.TreeCursor = TreeCursor);
  }),
  parcelRegister('lJ98e', function (r, s) {
    r.exports = JSON.parse(
      '[{"type":"declaration","named":true,"subtypes":[{"type":"class_declaration","named":true},{"type":"function_declaration","named":true},{"type":"generator_function_declaration","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]},{"type":"expression","named":true,"subtypes":[{"type":"assignment_expression","named":true},{"type":"augmented_assignment_expression","named":true},{"type":"await_expression","named":true},{"type":"binary_expression","named":true},{"type":"glimmer_template","named":true},{"type":"jsx_element","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"new_expression","named":true},{"type":"primary_expression","named":true},{"type":"ternary_expression","named":true},{"type":"unary_expression","named":true},{"type":"update_expression","named":true},{"type":"yield_expression","named":true}]},{"type":"pattern","named":true,"subtypes":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},{"type":"primary_expression","named":true,"subtypes":[{"type":"array","named":true},{"type":"arrow_function","named":true},{"type":"call_expression","named":true},{"type":"class","named":true},{"type":"false","named":true},{"type":"function","named":true},{"type":"generator_function","named":true},{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"meta_property","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"object","named":true},{"type":"parenthesized_expression","named":true},{"type":"regex","named":true},{"type":"string","named":true},{"type":"subscript_expression","named":true},{"type":"super","named":true},{"type":"template_string","named":true},{"type":"this","named":true},{"type":"true","named":true},{"type":"undefined","named":true}]},{"type":"statement","named":true,"subtypes":[{"type":"break_statement","named":true},{"type":"continue_statement","named":true},{"type":"debugger_statement","named":true},{"type":"declaration","named":true},{"type":"do_statement","named":true},{"type":"empty_statement","named":true},{"type":"export_statement","named":true},{"type":"expression_statement","named":true},{"type":"for_in_statement","named":true},{"type":"for_statement","named":true},{"type":"if_statement","named":true},{"type":"import_statement","named":true},{"type":"labeled_statement","named":true},{"type":"return_statement","named":true},{"type":"statement_block","named":true},{"type":"switch_statement","named":true},{"type":"throw_statement","named":true},{"type":"try_statement","named":true},{"type":"while_statement","named":true},{"type":"with_statement","named":true}]},{"type":"arguments","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"arrow_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":false,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"augmented_assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"%=","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+=","named":false},{"type":"-=","named":false},{"type":"/=","named":false},{"type":"<<=","named":false},{"type":">>=","named":false},{"type":">>>=","named":false},{"type":"??=","named":false},{"type":"^=","named":false},{"type":"|=","named":false},{"type":"||=","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"await_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"binary_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"private_property_identifier","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!=","named":false},{"type":"!==","named":false},{"type":"%","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"/","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>>","named":false},{"type":"??","named":false},{"type":"^","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"|","named":false},{"type":"||","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"break_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"call_expression","named":true,"fields":{"arguments":{"multiple":false,"required":true,"types":[{"type":"arguments","named":true},{"type":"template_string","named":true}]},"function":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]}}},{"type":"catch_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]}}},{"type":"class","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_body","named":true,"fields":{"member":{"multiple":true,"required":false,"types":[{"type":"class_static_block","named":true},{"type":"field_definition","named":true},{"type":"method_definition","named":true}]},"template":{"multiple":true,"required":false,"types":[{"type":"glimmer_template","named":true}]}}},{"type":"class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_heritage","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"class_static_block","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"computed_property_name","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"continue_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"debugger_statement","named":true,"fields":{}},{"type":"decorator","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true}]}},{"type":"do_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"else_clause","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"empty_statement","named":true,"fields":{}},{"type":"export_clause","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"export_specifier","named":true}]}},{"type":"export_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"export_statement","named":true,"fields":{"declaration":{"multiple":false,"required":false,"types":[{"type":"declaration","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"export_clause","named":true},{"type":"namespace_export","named":true}]}},{"type":"expression_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"field_definition","named":true,"fields":{"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"property":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"finally_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"for_in_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"kind":{"multiple":false,"required":false,"types":[{"type":"const","named":false},{"type":"let","named":false},{"type":"var","named":false}]},"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"in","named":false},{"type":"of","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"for_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true}]},"increment":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"initializer":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]}}},{"type":"formal_parameters","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"generator_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"generator_function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"glimmer_closing_tag","named":true,"fields":{}},{"type":"glimmer_opening_tag","named":true,"fields":{}},{"type":"glimmer_template","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_closing_tag","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_opening_tag","named":true}]}}},{"type":"if_statement","named":true,"fields":{"alternative":{"multiple":false,"required":false,"types":[{"type":"else_clause","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}}},{"type":"import","named":true,"fields":{}},{"type":"import_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"named_imports","named":true},{"type":"namespace_import","named":true}]}},{"type":"import_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"import_statement","named":true,"fields":{"source":{"multiple":false,"required":true,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"import_clause","named":true}]}},{"type":"jsx_attribute","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_namespace_name","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},{"type":"jsx_closing_element","named":true,"fields":{"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]}}},{"type":"jsx_element","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_closing_element","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_opening_element","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true},{"type":"spread_element","named":true}]}},{"type":"jsx_namespace_name","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"jsx_opening_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]}}},{"type":"jsx_self_closing_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]}}},{"type":"jsx_text","named":true,"fields":{}},{"type":"labeled_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"label":{"multiple":false,"required":true,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"lexical_declaration","named":true,"fields":{"kind":{"multiple":false,"required":true,"types":[{"type":"const","named":false},{"type":"let","named":false}]}},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"member_expression","named":true,"fields":{"object":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]},"property":{"multiple":false,"required":false,"types":[{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"property_identifier","named":true}]}},{"type":"meta_property","named":true,"fields":{}},{"type":"method_definition","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]}}},{"type":"named_imports","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"import_specifier","named":true}]}},{"type":"namespace_export","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}},{"type":"namespace_import","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"new_expression","named":true,"fields":{"arguments":{"multiple":false,"required":false,"types":[{"type":"arguments","named":true}]},"constructor":{"multiple":false,"required":true,"types":[{"type":"new_expression","named":true},{"type":"primary_expression","named":true}]}}},{"type":"object","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"pair","named":true},{"type":"shorthand_property_identifier","named":true},{"type":"spread_element","named":true}]}},{"type":"object_assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"object_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"object_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"object_assignment_pattern","named":true},{"type":"pair_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]}},{"type":"pair","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"pair_pattern","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}}},{"type":"parenthesized_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"program","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"hash_bang_line","named":true},{"type":"statement","named":true}]}},{"type":"regex","named":true,"fields":{"flags":{"multiple":false,"required":false,"types":[{"type":"regex_flags","named":true}]},"pattern":{"multiple":false,"required":true,"types":[{"type":"regex_pattern","named":true}]}}},{"type":"rest_pattern","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"object_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]}},{"type":"return_statement","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"sequence_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"spread_element","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"statement_block","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"string_fragment","named":true}]}},{"type":"subscript_expression","named":true,"fields":{"index":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]}}},{"type":"switch_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"switch_case","named":true},{"type":"switch_default","named":true}]}},{"type":"switch_case","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"switch_default","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}}},{"type":"switch_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"switch_body","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"template_string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"template_substitution","named":true}]}},{"type":"template_substitution","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"ternary_expression","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"throw_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"try_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"finalizer":{"multiple":false,"required":false,"types":[{"type":"finally_clause","named":true}]},"handler":{"multiple":false,"required":false,"types":[{"type":"catch_clause","named":true}]}}},{"type":"unary_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"delete","named":false},{"type":"typeof","named":false},{"type":"void","named":false},{"type":"~","named":false}]}}},{"type":"update_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"++","named":false},{"type":"--","named":false}]}}},{"type":"variable_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"variable_declarator","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"while_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"with_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"yield_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"!","named":false},{"type":"!=","named":false},{"type":"!==","named":false},{"type":"\\"","named":false},{"type":"${","named":false},{"type":"%","named":false},{"type":"%=","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"\'","named":false},{"type":"(","named":false},{"type":")","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+","named":false},{"type":"++","named":false},{"type":"+=","named":false},{"type":",","named":false},{"type":"-","named":false},{"type":"--","named":false},{"type":"-=","named":false},{"type":".","named":false},{"type":"...","named":false},{"type":"/","named":false},{"type":"/=","named":false},{"type":"/>","named":false},{"type":":","named":false},{"type":";","named":false},{"type":"<","named":false},{"type":"</","named":false},{"type":"</template>","named":false},{"type":"<<","named":false},{"type":"<<=","named":false},{"type":"<=","named":false},{"type":"<template>","named":false},{"type":"=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":"=>","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>=","named":false},{"type":">>>","named":false},{"type":">>>=","named":false},{"type":"?","named":false},{"type":"??","named":false},{"type":"??=","named":false},{"type":"@","named":false},{"type":"[","named":false},{"type":"]","named":false},{"type":"^","named":false},{"type":"^=","named":false},{"type":"`","named":false},{"type":"as","named":false},{"type":"async","named":false},{"type":"await","named":false},{"type":"break","named":false},{"type":"case","named":false},{"type":"catch","named":false},{"type":"class","named":false},{"type":"comment","named":true},{"type":"const","named":false},{"type":"continue","named":false},{"type":"debugger","named":false},{"type":"default","named":false},{"type":"delete","named":false},{"type":"do","named":false},{"type":"else","named":false},{"type":"escape_sequence","named":true},{"type":"export","named":false},{"type":"extends","named":false},{"type":"false","named":true},{"type":"finally","named":false},{"type":"for","named":false},{"type":"from","named":false},{"type":"function","named":false},{"type":"get","named":false},{"type":"hash_bang_line","named":true},{"type":"identifier","named":true},{"type":"if","named":false},{"type":"import","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"let","named":false},{"type":"new","named":false},{"type":"null","named":true},{"type":"number","named":true},{"type":"of","named":false},{"type":"optional_chain","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"regex_flags","named":true},{"type":"regex_pattern","named":true},{"type":"return","named":false},{"type":"set","named":false},{"type":"shorthand_property_identifier","named":true},{"type":"shorthand_property_identifier_pattern","named":true},{"type":"statement_identifier","named":true},{"type":"static","named":false},{"type":"static get","named":false},{"type":"string_fragment","named":true},{"type":"super","named":true},{"type":"switch","named":false},{"type":"target","named":false},{"type":"this","named":true},{"type":"throw","named":false},{"type":"true","named":true},{"type":"try","named":false},{"type":"typeof","named":false},{"type":"undefined","named":true},{"type":"var","named":false},{"type":"void","named":false},{"type":"while","named":false},{"type":"with","named":false},{"type":"yield","named":false},{"type":"{","named":false},{"type":"|","named":false},{"type":"|=","named":false},{"type":"||","named":false},{"type":"||=","named":false},{"type":"}","named":false},{"type":"~","named":false}]',
    );
  }),
  parcelRegister('6oIfz', function (r, s) {
    r.exports = JSON.parse(
      '[{"type":"_primary_type","named":true,"subtypes":[{"type":"array_type","named":true},{"type":"conditional_type","named":true},{"type":"existential_type","named":true},{"type":"flow_maybe_type","named":true},{"type":"generic_type","named":true},{"type":"index_type_query","named":true},{"type":"intersection_type","named":true},{"type":"literal_type","named":true},{"type":"lookup_type","named":true},{"type":"nested_type_identifier","named":true},{"type":"object_type","named":true},{"type":"parenthesized_type","named":true},{"type":"predefined_type","named":true},{"type":"template_literal_type","named":true},{"type":"this_type","named":true},{"type":"tuple_type","named":true},{"type":"type_identifier","named":true},{"type":"type_query","named":true},{"type":"union_type","named":true}]},{"type":"declaration","named":true,"subtypes":[{"type":"abstract_class_declaration","named":true},{"type":"ambient_declaration","named":true},{"type":"class_declaration","named":true},{"type":"enum_declaration","named":true},{"type":"function_declaration","named":true},{"type":"function_signature","named":true},{"type":"generator_function_declaration","named":true},{"type":"import_alias","named":true},{"type":"interface_declaration","named":true},{"type":"internal_module","named":true},{"type":"lexical_declaration","named":true},{"type":"module","named":true},{"type":"type_alias_declaration","named":true},{"type":"variable_declaration","named":true}]},{"type":"expression","named":true,"subtypes":[{"type":"as_expression","named":true},{"type":"assignment_expression","named":true},{"type":"augmented_assignment_expression","named":true},{"type":"await_expression","named":true},{"type":"binary_expression","named":true},{"type":"glimmer_template","named":true},{"type":"instantiation_expression","named":true},{"type":"internal_module","named":true},{"type":"new_expression","named":true},{"type":"primary_expression","named":true},{"type":"satisfies_expression","named":true},{"type":"ternary_expression","named":true},{"type":"type_assertion","named":true},{"type":"unary_expression","named":true},{"type":"update_expression","named":true},{"type":"yield_expression","named":true}]},{"type":"pattern","named":true,"subtypes":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},{"type":"primary_expression","named":true,"subtypes":[{"type":"array","named":true},{"type":"arrow_function","named":true},{"type":"call_expression","named":true},{"type":"class","named":true},{"type":"false","named":true},{"type":"function","named":true},{"type":"generator_function","named":true},{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"meta_property","named":true},{"type":"non_null_expression","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"object","named":true},{"type":"parenthesized_expression","named":true},{"type":"regex","named":true},{"type":"string","named":true},{"type":"subscript_expression","named":true},{"type":"super","named":true},{"type":"template_string","named":true},{"type":"this","named":true},{"type":"true","named":true},{"type":"undefined","named":true}]},{"type":"statement","named":true,"subtypes":[{"type":"break_statement","named":true},{"type":"continue_statement","named":true},{"type":"debugger_statement","named":true},{"type":"declaration","named":true},{"type":"do_statement","named":true},{"type":"empty_statement","named":true},{"type":"export_statement","named":true},{"type":"expression_statement","named":true},{"type":"for_in_statement","named":true},{"type":"for_statement","named":true},{"type":"if_statement","named":true},{"type":"import_statement","named":true},{"type":"labeled_statement","named":true},{"type":"return_statement","named":true},{"type":"statement_block","named":true},{"type":"switch_statement","named":true},{"type":"throw_statement","named":true},{"type":"try_statement","named":true},{"type":"while_statement","named":true},{"type":"with_statement","named":true}]},{"type":"abstract_class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"abstract_method_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"accessibility_modifier","named":true}]}},{"type":"accessibility_modifier","named":true,"fields":{}},{"type":"ambient_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"declaration","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"property_identifier","named":true},{"type":"readonly_type","named":true},{"type":"statement_block","named":true}]}},{"type":"arguments","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"array_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"arrow_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":false,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"as_expression","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"expression","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"asserts","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"this","named":true},{"type":"type_predicate","named":true}]}},{"type":"asserts_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"asserts","named":true}]}},{"type":"assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"augmented_assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"%=","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+=","named":false},{"type":"-=","named":false},{"type":"/=","named":false},{"type":"<<=","named":false},{"type":">>=","named":false},{"type":">>>=","named":false},{"type":"??=","named":false},{"type":"^=","named":false},{"type":"|=","named":false},{"type":"||=","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"await_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"binary_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!=","named":false},{"type":"!==","named":false},{"type":"%","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"/","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>>","named":false},{"type":"??","named":false},{"type":"^","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"|","named":false},{"type":"||","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"break_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"call_expression","named":true,"fields":{"arguments":{"multiple":false,"required":true,"types":[{"type":"arguments","named":true},{"type":"template_string","named":true}]},"function":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"call_signature","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"catch_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}}},{"type":"class","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"abstract_method_signature","named":true},{"type":"class_static_block","named":true},{"type":"decorator","named":true},{"type":"index_signature","named":true},{"type":"method_definition","named":true},{"type":"method_signature","named":true},{"type":"public_field_definition","named":true}]}},{"type":"class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_heritage","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"extends_clause","named":true},{"type":"implements_clause","named":true}]}},{"type":"class_static_block","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"computed_property_name","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"conditional_type","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"left":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"constraint","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"construct_signature","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"constructor_type","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"continue_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"debugger_statement","named":true,"fields":{}},{"type":"decorator","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true}]}},{"type":"default_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"do_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"else_clause","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"empty_statement","named":true,"fields":{}},{"type":"enum_assignment","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"enum_body","named":true,"fields":{"name":{"multiple":true,"required":false,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"enum_assignment","named":true}]}},{"type":"enum_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"enum_body","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}}},{"type":"existential_type","named":true,"fields":{}},{"type":"export_clause","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"export_specifier","named":true}]}},{"type":"export_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"export_statement","named":true,"fields":{"declaration":{"multiple":false,"required":false,"types":[{"type":"declaration","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"export_clause","named":true},{"type":"expression","named":true},{"type":"identifier","named":true},{"type":"namespace_export","named":true}]}},{"type":"expression_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"extends_clause","named":true,"fields":{"type_arguments":{"multiple":true,"required":false,"types":[{"type":"type_arguments","named":true}]},"value":{"multiple":true,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"extends_type_clause","named":true,"fields":{"type":{"multiple":true,"required":true,"types":[{"type":"generic_type","named":true},{"type":"nested_type_identifier","named":true},{"type":"type_identifier","named":true}]}}},{"type":"finally_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"flow_maybe_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"for_in_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"kind":{"multiple":false,"required":false,"types":[{"type":"const","named":false},{"type":"let","named":false},{"type":"var","named":false}]},"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"in","named":false},{"type":"of","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"for_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true}]},"increment":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"initializer":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]}}},{"type":"formal_parameters","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"optional_parameter","named":true},{"type":"required_parameter","named":true}]}},{"type":"function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_type","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"asserts","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true},{"type":"type_predicate","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generator_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generator_function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generic_type","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"nested_type_identifier","named":true},{"type":"type_identifier","named":true}]},"type_arguments":{"multiple":false,"required":true,"types":[{"type":"type_arguments","named":true}]}}},{"type":"glimmer_closing_tag","named":true,"fields":{}},{"type":"glimmer_opening_tag","named":true,"fields":{}},{"type":"glimmer_template","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_closing_tag","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_opening_tag","named":true}]}}},{"type":"identifier","named":true,"fields":{}},{"type":"if_statement","named":true,"fields":{"alternative":{"multiple":false,"required":false,"types":[{"type":"else_clause","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}}},{"type":"implements_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"import","named":true,"fields":{}},{"type":"import_alias","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true}]}},{"type":"import_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"named_imports","named":true},{"type":"namespace_import","named":true}]}},{"type":"import_require_clause","named":true,"fields":{"source":{"multiple":false,"required":true,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"import_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"import_statement","named":true,"fields":{"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"import_clause","named":true},{"type":"import_require_clause","named":true}]}},{"type":"index_signature","named":true,"fields":{"index_type":{"multiple":false,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"sign":{"multiple":false,"required":false,"types":[{"type":"-","named":false}]},"type":{"multiple":false,"required":true,"types":[{"type":"omitting_type_annotation","named":true},{"type":"opting_type_annotation","named":true},{"type":"type_annotation","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"mapped_type_clause","named":true}]}},{"type":"index_type_query","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"infer_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"instantiation_expression","named":true,"fields":{"function":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"subscript_expression","named":true}]},"type_arguments":{"multiple":false,"required":true,"types":[{"type":"type_arguments","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"interface_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"object_type","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"extends_type_clause","named":true}]}},{"type":"internal_module","named":true,"fields":{"body":{"multiple":false,"required":false,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true},{"type":"string","named":true}]}}},{"type":"intersection_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"jsx_attribute","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_namespace_name","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},{"type":"jsx_closing_element","named":true,"fields":{"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]}}},{"type":"jsx_element","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_closing_element","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_opening_element","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true},{"type":"spread_element","named":true}]}},{"type":"jsx_namespace_name","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"jsx_opening_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"jsx_self_closing_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"jsx_text","named":true,"fields":{}},{"type":"labeled_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"label":{"multiple":false,"required":true,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"lexical_declaration","named":true,"fields":{"kind":{"multiple":false,"required":true,"types":[{"type":"const","named":false},{"type":"let","named":false}]}},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"literal_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"false","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"string","named":true},{"type":"true","named":true},{"type":"unary_expression","named":true},{"type":"undefined","named":true}]}},{"type":"lookup_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"mapped_type_clause","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"member_expression","named":true,"fields":{"object":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]},"property":{"multiple":false,"required":false,"types":[{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"property_identifier","named":true}]}},{"type":"meta_property","named":true,"fields":{}},{"type":"method_definition","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"method_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"module","named":true,"fields":{"body":{"multiple":false,"required":false,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true},{"type":"string","named":true}]}}},{"type":"named_imports","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"import_specifier","named":true}]}},{"type":"namespace_export","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}},{"type":"namespace_import","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"nested_identifier","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"property_identifier","named":true}]}},{"type":"nested_type_identifier","named":true,"fields":{"module":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]}}},{"type":"new_expression","named":true,"fields":{"arguments":{"multiple":false,"required":false,"types":[{"type":"arguments","named":true}]},"constructor":{"multiple":false,"required":true,"types":[{"type":"primary_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"non_null_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"object","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"pair","named":true},{"type":"shorthand_property_identifier","named":true},{"type":"spread_element","named":true}]}},{"type":"object_assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"object_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"object_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"object_assignment_pattern","named":true},{"type":"pair_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]}},{"type":"object_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"call_signature","named":true},{"type":"construct_signature","named":true},{"type":"export_statement","named":true},{"type":"index_signature","named":true},{"type":"method_signature","named":true},{"type":"property_signature","named":true}]}},{"type":"omitting_type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"opting_type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"optional_chain","named":true,"fields":{}},{"type":"optional_parameter","named":true,"fields":{"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"pattern":{"multiple":false,"required":false,"types":[{"type":"pattern","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"optional_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"override_modifier","named":true,"fields":{}},{"type":"pair","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"pair_pattern","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}}},{"type":"parenthesized_expression","named":true,"fields":{"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"parenthesized_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"predefined_type","named":true,"fields":{}},{"type":"program","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"hash_bang_line","named":true},{"type":"statement","named":true}]}},{"type":"property_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"public_field_definition","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"readonly_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"regex","named":true,"fields":{"flags":{"multiple":false,"required":false,"types":[{"type":"regex_flags","named":true}]},"pattern":{"multiple":false,"required":true,"types":[{"type":"regex_pattern","named":true}]}}},{"type":"required_parameter","named":true,"fields":{"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"rest_pattern","named":true}]},"pattern":{"multiple":false,"required":false,"types":[{"type":"pattern","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"rest_pattern","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]}},{"type":"rest_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"return_statement","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"satisfies_expression","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"expression","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"sequence_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"spread_element","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"statement_block","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"string_fragment","named":true}]}},{"type":"subscript_expression","named":true,"fields":{"index":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"number","named":true},{"type":"predefined_type","named":true},{"type":"sequence_expression","named":true},{"type":"string","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]}}},{"type":"switch_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"switch_case","named":true},{"type":"switch_default","named":true}]}},{"type":"switch_case","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"switch_default","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}}},{"type":"switch_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"switch_body","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"template_literal_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"template_type","named":true}]}},{"type":"template_string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"template_substitution","named":true}]}},{"type":"template_substitution","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"template_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"infer_type","named":true}]}},{"type":"ternary_expression","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"throw_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"try_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"finalizer":{"multiple":false,"required":false,"types":[{"type":"finally_clause","named":true}]},"handler":{"multiple":false,"required":false,"types":[{"type":"catch_clause","named":true}]}}},{"type":"tuple_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"optional_parameter","named":true},{"type":"optional_type","named":true},{"type":"readonly_type","named":true},{"type":"required_parameter","named":true},{"type":"rest_type","named":true}]}},{"type":"type_alias_declaration","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"type_arguments","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"type_assertion","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"expression","named":true},{"type":"type_arguments","named":true}]}},{"type":"type_parameter","named":true,"fields":{"constraint":{"multiple":false,"required":false,"types":[{"type":"constraint","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"default_type","named":true}]}}},{"type":"type_parameters","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"type_parameter","named":true}]}},{"type":"type_predicate","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"type_predicate_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"type_predicate","named":true}]}},{"type":"type_query","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"instantiation_expression","named":true},{"type":"member_expression","named":true},{"type":"subscript_expression","named":true}]}},{"type":"unary_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"number","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"delete","named":false},{"type":"typeof","named":false},{"type":"void","named":false},{"type":"~","named":false}]}}},{"type":"union_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"update_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"++","named":false},{"type":"--","named":false}]}}},{"type":"variable_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"variable_declarator","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"while_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"with_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"yield_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"!","named":false},{"type":"!=","named":false},{"type":"!==","named":false},{"type":"\\"","named":false},{"type":"${","named":false},{"type":"%","named":false},{"type":"%=","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"\'","named":false},{"type":"(","named":false},{"type":")","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+","named":false},{"type":"++","named":false},{"type":"+=","named":false},{"type":",","named":false},{"type":"-","named":false},{"type":"--","named":false},{"type":"-=","named":false},{"type":"-?:","named":false},{"type":".","named":false},{"type":"...","named":false},{"type":"/","named":false},{"type":"/=","named":false},{"type":"/>","named":false},{"type":":","named":false},{"type":";","named":false},{"type":"<","named":false},{"type":"</","named":false},{"type":"</template>","named":false},{"type":"<<","named":false},{"type":"<<=","named":false},{"type":"<=","named":false},{"type":"<template>","named":false},{"type":"=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":"=>","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>=","named":false},{"type":">>>","named":false},{"type":">>>=","named":false},{"type":"?","named":false},{"type":"?.","named":false},{"type":"?:","named":false},{"type":"??","named":false},{"type":"??=","named":false},{"type":"@","named":false},{"type":"[","named":false},{"type":"]","named":false},{"type":"^","named":false},{"type":"^=","named":false},{"type":"`","named":false},{"type":"abstract","named":false},{"type":"any","named":false},{"type":"as","named":false},{"type":"asserts","named":false},{"type":"async","named":false},{"type":"await","named":false},{"type":"boolean","named":false},{"type":"break","named":false},{"type":"case","named":false},{"type":"catch","named":false},{"type":"class","named":false},{"type":"comment","named":true},{"type":"const","named":false},{"type":"continue","named":false},{"type":"debugger","named":false},{"type":"declare","named":false},{"type":"default","named":false},{"type":"delete","named":false},{"type":"do","named":false},{"type":"else","named":false},{"type":"enum","named":false},{"type":"escape_sequence","named":true},{"type":"export","named":false},{"type":"extends","named":false},{"type":"false","named":true},{"type":"finally","named":false},{"type":"for","named":false},{"type":"from","named":false},{"type":"function","named":false},{"type":"get","named":false},{"type":"global","named":false},{"type":"hash_bang_line","named":true},{"type":"if","named":false},{"type":"implements","named":false},{"type":"import","named":false},{"type":"in","named":false},{"type":"infer","named":false},{"type":"instanceof","named":false},{"type":"interface","named":false},{"type":"is","named":false},{"type":"keyof","named":false},{"type":"let","named":false},{"type":"module","named":false},{"type":"namespace","named":false},{"type":"never","named":false},{"type":"new","named":false},{"type":"null","named":true},{"type":"number","named":true},{"type":"number","named":false},{"type":"object","named":false},{"type":"of","named":false},{"type":"override","named":false},{"type":"private","named":false},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"protected","named":false},{"type":"public","named":false},{"type":"readonly","named":false},{"type":"regex_flags","named":true},{"type":"regex_pattern","named":true},{"type":"require","named":false},{"type":"return","named":false},{"type":"satisfies","named":false},{"type":"set","named":false},{"type":"shorthand_property_identifier","named":true},{"type":"shorthand_property_identifier_pattern","named":true},{"type":"statement_identifier","named":true},{"type":"static","named":false},{"type":"string","named":false},{"type":"string_fragment","named":true},{"type":"super","named":true},{"type":"switch","named":false},{"type":"symbol","named":false},{"type":"target","named":false},{"type":"this","named":true},{"type":"this_type","named":true},{"type":"throw","named":false},{"type":"true","named":true},{"type":"try","named":false},{"type":"type","named":false},{"type":"type_identifier","named":true},{"type":"typeof","named":false},{"type":"undefined","named":true},{"type":"unique symbol","named":false},{"type":"unknown","named":false},{"type":"var","named":false},{"type":"void","named":false},{"type":"while","named":false},{"type":"with","named":false},{"type":"yield","named":false},{"type":"{","named":false},{"type":"{|","named":false},{"type":"|","named":false},{"type":"|=","named":false},{"type":"||","named":false},{"type":"||=","named":false},{"type":"|}","named":false},{"type":"}","named":false},{"type":"~","named":false}]',
    );
  }),
  parcelRegister('aQMjn', function (r, s) {
    r.exports = JSON.parse(
      '[{"type":"_primary_type","named":true,"subtypes":[{"type":"array_type","named":true},{"type":"conditional_type","named":true},{"type":"existential_type","named":true},{"type":"flow_maybe_type","named":true},{"type":"generic_type","named":true},{"type":"index_type_query","named":true},{"type":"intersection_type","named":true},{"type":"literal_type","named":true},{"type":"lookup_type","named":true},{"type":"nested_type_identifier","named":true},{"type":"object_type","named":true},{"type":"parenthesized_type","named":true},{"type":"predefined_type","named":true},{"type":"template_literal_type","named":true},{"type":"this_type","named":true},{"type":"tuple_type","named":true},{"type":"type_identifier","named":true},{"type":"type_query","named":true},{"type":"union_type","named":true}]},{"type":"declaration","named":true,"subtypes":[{"type":"abstract_class_declaration","named":true},{"type":"ambient_declaration","named":true},{"type":"class_declaration","named":true},{"type":"enum_declaration","named":true},{"type":"function_declaration","named":true},{"type":"function_signature","named":true},{"type":"generator_function_declaration","named":true},{"type":"import_alias","named":true},{"type":"interface_declaration","named":true},{"type":"internal_module","named":true},{"type":"lexical_declaration","named":true},{"type":"module","named":true},{"type":"type_alias_declaration","named":true},{"type":"variable_declaration","named":true}]},{"type":"expression","named":true,"subtypes":[{"type":"as_expression","named":true},{"type":"assignment_expression","named":true},{"type":"augmented_assignment_expression","named":true},{"type":"await_expression","named":true},{"type":"binary_expression","named":true},{"type":"glimmer_template","named":true},{"type":"instantiation_expression","named":true},{"type":"internal_module","named":true},{"type":"jsx_element","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"new_expression","named":true},{"type":"primary_expression","named":true},{"type":"satisfies_expression","named":true},{"type":"ternary_expression","named":true},{"type":"unary_expression","named":true},{"type":"update_expression","named":true},{"type":"yield_expression","named":true}]},{"type":"pattern","named":true,"subtypes":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},{"type":"primary_expression","named":true,"subtypes":[{"type":"array","named":true},{"type":"arrow_function","named":true},{"type":"call_expression","named":true},{"type":"class","named":true},{"type":"false","named":true},{"type":"function","named":true},{"type":"generator_function","named":true},{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"meta_property","named":true},{"type":"non_null_expression","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"object","named":true},{"type":"parenthesized_expression","named":true},{"type":"regex","named":true},{"type":"string","named":true},{"type":"subscript_expression","named":true},{"type":"super","named":true},{"type":"template_string","named":true},{"type":"this","named":true},{"type":"true","named":true},{"type":"undefined","named":true}]},{"type":"statement","named":true,"subtypes":[{"type":"break_statement","named":true},{"type":"continue_statement","named":true},{"type":"debugger_statement","named":true},{"type":"declaration","named":true},{"type":"do_statement","named":true},{"type":"empty_statement","named":true},{"type":"export_statement","named":true},{"type":"expression_statement","named":true},{"type":"for_in_statement","named":true},{"type":"for_statement","named":true},{"type":"if_statement","named":true},{"type":"import_statement","named":true},{"type":"labeled_statement","named":true},{"type":"return_statement","named":true},{"type":"statement_block","named":true},{"type":"switch_statement","named":true},{"type":"throw_statement","named":true},{"type":"try_statement","named":true},{"type":"while_statement","named":true},{"type":"with_statement","named":true}]},{"type":"abstract_class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"abstract_method_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"accessibility_modifier","named":true}]}},{"type":"accessibility_modifier","named":true,"fields":{}},{"type":"ambient_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"declaration","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"property_identifier","named":true},{"type":"readonly_type","named":true},{"type":"statement_block","named":true}]}},{"type":"arguments","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"expression","named":true},{"type":"spread_element","named":true}]}},{"type":"array_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}},{"type":"array_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"arrow_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":false,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"as_expression","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"expression","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"asserts","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"this","named":true},{"type":"type_predicate","named":true}]}},{"type":"asserts_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"asserts","named":true}]}},{"type":"assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"augmented_assignment_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"%=","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+=","named":false},{"type":"-=","named":false},{"type":"/=","named":false},{"type":"<<=","named":false},{"type":">>=","named":false},{"type":">>>=","named":false},{"type":"??=","named":false},{"type":"^=","named":false},{"type":"|=","named":false},{"type":"||=","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"await_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"binary_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!=","named":false},{"type":"!==","named":false},{"type":"%","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"/","named":false},{"type":"<","named":false},{"type":"<<","named":false},{"type":"<=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>>","named":false},{"type":"??","named":false},{"type":"^","named":false},{"type":"in","named":false},{"type":"instanceof","named":false},{"type":"|","named":false},{"type":"||","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"break_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"call_expression","named":true,"fields":{"arguments":{"multiple":false,"required":true,"types":[{"type":"arguments","named":true},{"type":"template_string","named":true}]},"function":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"call_signature","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"catch_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"parameter":{"multiple":false,"required":false,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}}},{"type":"class","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"abstract_method_signature","named":true},{"type":"class_static_block","named":true},{"type":"decorator","named":true},{"type":"index_signature","named":true},{"type":"method_definition","named":true},{"type":"method_signature","named":true},{"type":"public_field_definition","named":true}]}},{"type":"class_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"class_body","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"class_heritage","named":true}]}},{"type":"class_heritage","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"extends_clause","named":true},{"type":"implements_clause","named":true}]}},{"type":"class_static_block","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"computed_property_name","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"conditional_type","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"left":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"constraint","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"construct_signature","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"constructor_type","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"continue_statement","named":true,"fields":{"label":{"multiple":false,"required":false,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"debugger_statement","named":true,"fields":{}},{"type":"decorator","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true}]}},{"type":"default_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"do_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"else_clause","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}},{"type":"empty_statement","named":true,"fields":{}},{"type":"enum_assignment","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"enum_body","named":true,"fields":{"name":{"multiple":true,"required":false,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"enum_assignment","named":true}]}},{"type":"enum_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"enum_body","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}}},{"type":"existential_type","named":true,"fields":{}},{"type":"export_clause","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"export_specifier","named":true}]}},{"type":"export_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"export_statement","named":true,"fields":{"declaration":{"multiple":false,"required":false,"types":[{"type":"declaration","named":true}]},"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"export_clause","named":true},{"type":"expression","named":true},{"type":"identifier","named":true},{"type":"namespace_export","named":true}]}},{"type":"expression_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"extends_clause","named":true,"fields":{"type_arguments":{"multiple":true,"required":false,"types":[{"type":"type_arguments","named":true}]},"value":{"multiple":true,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"extends_type_clause","named":true,"fields":{"type":{"multiple":true,"required":true,"types":[{"type":"generic_type","named":true},{"type":"nested_type_identifier","named":true},{"type":"type_identifier","named":true}]}}},{"type":"finally_clause","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]}}},{"type":"flow_maybe_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"for_in_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"kind":{"multiple":false,"required":false,"types":[{"type":"const","named":false},{"type":"let","named":false},{"type":"var","named":false}]},"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"parenthesized_expression","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"in","named":false},{"type":"of","named":false}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"for_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true}]},"increment":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]},"initializer":{"multiple":false,"required":true,"types":[{"type":"empty_statement","named":true},{"type":"expression_statement","named":true},{"type":"lexical_declaration","named":true},{"type":"variable_declaration","named":true}]}}},{"type":"formal_parameters","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"optional_parameter","named":true},{"type":"required_parameter","named":true}]}},{"type":"function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"function_type","named":true,"fields":{"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"asserts","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true},{"type":"type_predicate","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generator_function","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generator_function_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}}},{"type":"generic_type","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"nested_type_identifier","named":true},{"type":"type_identifier","named":true}]},"type_arguments":{"multiple":false,"required":true,"types":[{"type":"type_arguments","named":true}]}}},{"type":"glimmer_closing_tag","named":true,"fields":{}},{"type":"glimmer_opening_tag","named":true,"fields":{}},{"type":"glimmer_template","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_closing_tag","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"glimmer_opening_tag","named":true}]}}},{"type":"identifier","named":true,"fields":{}},{"type":"if_statement","named":true,"fields":{"alternative":{"multiple":false,"required":false,"types":[{"type":"else_clause","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]}}},{"type":"implements_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"import","named":true,"fields":{}},{"type":"import_alias","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true}]}},{"type":"import_clause","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"named_imports","named":true},{"type":"namespace_import","named":true}]}},{"type":"import_require_clause","named":true,"fields":{"source":{"multiple":false,"required":true,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"import_specifier","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}}},{"type":"import_statement","named":true,"fields":{"source":{"multiple":false,"required":false,"types":[{"type":"string","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"import_clause","named":true},{"type":"import_require_clause","named":true}]}},{"type":"index_signature","named":true,"fields":{"index_type":{"multiple":false,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"sign":{"multiple":false,"required":false,"types":[{"type":"-","named":false}]},"type":{"multiple":false,"required":true,"types":[{"type":"omitting_type_annotation","named":true},{"type":"opting_type_annotation","named":true},{"type":"type_annotation","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"mapped_type_clause","named":true}]}},{"type":"index_type_query","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true}]}},{"type":"infer_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"instantiation_expression","named":true,"fields":{"function":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"import","named":true},{"type":"member_expression","named":true},{"type":"subscript_expression","named":true}]},"type_arguments":{"multiple":false,"required":true,"types":[{"type":"type_arguments","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"interface_declaration","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"object_type","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":false,"required":false,"types":[{"type":"extends_type_clause","named":true}]}},{"type":"internal_module","named":true,"fields":{"body":{"multiple":false,"required":false,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true},{"type":"string","named":true}]}}},{"type":"intersection_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"jsx_attribute","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_namespace_name","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]}},{"type":"jsx_closing_element","named":true,"fields":{"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]}}},{"type":"jsx_element","named":true,"fields":{"close_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_closing_element","named":true}]},"open_tag":{"multiple":false,"required":true,"types":[{"type":"jsx_opening_element","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"jsx_element","named":true},{"type":"jsx_expression","named":true},{"type":"jsx_self_closing_element","named":true},{"type":"jsx_text","named":true}]}},{"type":"jsx_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true},{"type":"spread_element","named":true}]}},{"type":"jsx_namespace_name","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"jsx_opening_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"jsx_self_closing_element","named":true,"fields":{"attribute":{"multiple":true,"required":false,"types":[{"type":"jsx_attribute","named":true},{"type":"jsx_expression","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"jsx_namespace_name","named":true},{"type":"member_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"jsx_text","named":true,"fields":{}},{"type":"labeled_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"label":{"multiple":false,"required":true,"types":[{"type":"statement_identifier","named":true}]}}},{"type":"lexical_declaration","named":true,"fields":{"kind":{"multiple":false,"required":true,"types":[{"type":"const","named":false},{"type":"let","named":false}]}},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"literal_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"false","named":true},{"type":"null","named":true},{"type":"number","named":true},{"type":"string","named":true},{"type":"true","named":true},{"type":"unary_expression","named":true},{"type":"undefined","named":true}]}},{"type":"lookup_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"mapped_type_clause","named":true,"fields":{"alias":{"multiple":false,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"member_expression","named":true,"fields":{"object":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]},"property":{"multiple":false,"required":false,"types":[{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"property_identifier","named":true}]}},{"type":"meta_property","named":true,"fields":{}},{"type":"method_definition","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"method_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"parameters":{"multiple":false,"required":true,"types":[{"type":"formal_parameters","named":true}]},"return_type":{"multiple":false,"required":false,"types":[{"type":"asserts_annotation","named":true},{"type":"type_annotation","named":true},{"type":"type_predicate_annotation","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"module","named":true,"fields":{"body":{"multiple":false,"required":false,"types":[{"type":"statement_block","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true},{"type":"string","named":true}]}}},{"type":"named_imports","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"import_specifier","named":true}]}},{"type":"namespace_export","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"string","named":true}]}},{"type":"namespace_import","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true}]}},{"type":"nested_identifier","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"property_identifier","named":true}]}},{"type":"nested_type_identifier","named":true,"fields":{"module":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"nested_identifier","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]}}},{"type":"new_expression","named":true,"fields":{"arguments":{"multiple":false,"required":false,"types":[{"type":"arguments","named":true}]},"constructor":{"multiple":false,"required":true,"types":[{"type":"primary_expression","named":true}]},"type_arguments":{"multiple":false,"required":false,"types":[{"type":"type_arguments","named":true}]}}},{"type":"non_null_expression","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"object","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"method_definition","named":true},{"type":"pair","named":true},{"type":"shorthand_property_identifier","named":true},{"type":"spread_element","named":true}]}},{"type":"object_assignment_pattern","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"object_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"object_pattern","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"object_assignment_pattern","named":true},{"type":"pair_pattern","named":true},{"type":"rest_pattern","named":true},{"type":"shorthand_property_identifier_pattern","named":true}]}},{"type":"object_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"call_signature","named":true},{"type":"construct_signature","named":true},{"type":"export_statement","named":true},{"type":"index_signature","named":true},{"type":"method_signature","named":true},{"type":"property_signature","named":true}]}},{"type":"omitting_type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"opting_type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"optional_chain","named":true,"fields":{}},{"type":"optional_parameter","named":true,"fields":{"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true}]},"pattern":{"multiple":false,"required":false,"types":[{"type":"pattern","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"optional_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"override_modifier","named":true,"fields":{}},{"type":"pair","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"pair_pattern","named":true,"fields":{"key":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"assignment_pattern","named":true},{"type":"pattern","named":true}]}}},{"type":"parenthesized_expression","named":true,"fields":{"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"parenthesized_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"predefined_type","named":true,"fields":{}},{"type":"program","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"hash_bang_line","named":true},{"type":"statement","named":true}]}},{"type":"property_signature","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"public_field_definition","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"computed_property_name","named":true},{"type":"number","named":true},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"string","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"readonly_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"regex","named":true,"fields":{"flags":{"multiple":false,"required":false,"types":[{"type":"regex_flags","named":true}]},"pattern":{"multiple":false,"required":true,"types":[{"type":"regex_pattern","named":true}]}}},{"type":"required_parameter","named":true,"fields":{"decorator":{"multiple":true,"required":false,"types":[{"type":"decorator","named":true}]},"name":{"multiple":false,"required":false,"types":[{"type":"identifier","named":true},{"type":"rest_pattern","named":true}]},"pattern":{"multiple":false,"required":false,"types":[{"type":"pattern","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},"children":{"multiple":true,"required":false,"types":[{"type":"accessibility_modifier","named":true},{"type":"override_modifier","named":true}]}},{"type":"rest_pattern","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"member_expression","named":true},{"type":"non_null_expression","named":true},{"type":"object_pattern","named":true},{"type":"subscript_expression","named":true},{"type":"undefined","named":true}]}},{"type":"rest_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"return_statement","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"satisfies_expression","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"expression","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"sequence_expression","named":true,"fields":{"left":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"right":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"spread_element","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}},{"type":"statement_block","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}},{"type":"string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"string_fragment","named":true}]}},{"type":"subscript_expression","named":true,"fields":{"index":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"number","named":true},{"type":"predefined_type","named":true},{"type":"sequence_expression","named":true},{"type":"string","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"optional_chain":{"multiple":false,"required":false,"types":[{"type":"optional_chain","named":true}]}}},{"type":"switch_body","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"switch_case","named":true},{"type":"switch_default","named":true}]}},{"type":"switch_case","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}}},{"type":"switch_default","named":true,"fields":{"body":{"multiple":true,"required":false,"types":[{"type":"statement","named":true}]}}},{"type":"switch_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"switch_body","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"template_literal_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"template_type","named":true}]}},{"type":"template_string","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"escape_sequence","named":true},{"type":"template_substitution","named":true}]}},{"type":"template_substitution","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"template_type","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"infer_type","named":true}]}},{"type":"ternary_expression","named":true,"fields":{"alternative":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"consequence":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]}}},{"type":"throw_statement","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"sequence_expression","named":true}]}},{"type":"try_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement_block","named":true}]},"finalizer":{"multiple":false,"required":false,"types":[{"type":"finally_clause","named":true}]},"handler":{"multiple":false,"required":false,"types":[{"type":"catch_clause","named":true}]}}},{"type":"tuple_type","named":true,"fields":{},"children":{"multiple":true,"required":false,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"optional_parameter","named":true},{"type":"optional_type","named":true},{"type":"readonly_type","named":true},{"type":"required_parameter","named":true},{"type":"rest_type","named":true}]}},{"type":"type_alias_declaration","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"type_parameters":{"multiple":false,"required":false,"types":[{"type":"type_parameters","named":true}]},"value":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"type_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"type_arguments","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"type_parameter","named":true,"fields":{"constraint":{"multiple":false,"required":false,"types":[{"type":"constraint","named":true}]},"name":{"multiple":false,"required":true,"types":[{"type":"type_identifier","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"default_type","named":true}]}}},{"type":"type_parameters","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"type_parameter","named":true}]}},{"type":"type_predicate","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"identifier","named":true},{"type":"this","named":true}]},"type":{"multiple":false,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}}},{"type":"type_predicate_annotation","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"type_predicate","named":true}]}},{"type":"type_query","named":true,"fields":{},"children":{"multiple":false,"required":true,"types":[{"type":"call_expression","named":true},{"type":"identifier","named":true},{"type":"instantiation_expression","named":true},{"type":"member_expression","named":true},{"type":"subscript_expression","named":true}]}},{"type":"unary_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true},{"type":"number","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"!","named":false},{"type":"+","named":false},{"type":"-","named":false},{"type":"delete","named":false},{"type":"typeof","named":false},{"type":"void","named":false},{"type":"~","named":false}]}}},{"type":"union_type","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"_primary_type","named":true},{"type":"constructor_type","named":true},{"type":"function_type","named":true},{"type":"infer_type","named":true},{"type":"readonly_type","named":true}]}},{"type":"update_expression","named":true,"fields":{"argument":{"multiple":false,"required":true,"types":[{"type":"expression","named":true}]},"operator":{"multiple":false,"required":true,"types":[{"type":"++","named":false},{"type":"--","named":false}]}}},{"type":"variable_declaration","named":true,"fields":{},"children":{"multiple":true,"required":true,"types":[{"type":"variable_declarator","named":true}]}},{"type":"variable_declarator","named":true,"fields":{"name":{"multiple":false,"required":true,"types":[{"type":"array_pattern","named":true},{"type":"identifier","named":true},{"type":"object_pattern","named":true}]},"type":{"multiple":false,"required":false,"types":[{"type":"type_annotation","named":true}]},"value":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}}},{"type":"while_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"condition":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"with_statement","named":true,"fields":{"body":{"multiple":false,"required":true,"types":[{"type":"statement","named":true}]},"object":{"multiple":false,"required":true,"types":[{"type":"parenthesized_expression","named":true}]}}},{"type":"yield_expression","named":true,"fields":{},"children":{"multiple":false,"required":false,"types":[{"type":"expression","named":true}]}},{"type":"!","named":false},{"type":"!=","named":false},{"type":"!==","named":false},{"type":"\\"","named":false},{"type":"${","named":false},{"type":"%","named":false},{"type":"%=","named":false},{"type":"&","named":false},{"type":"&&","named":false},{"type":"&&=","named":false},{"type":"&=","named":false},{"type":"\'","named":false},{"type":"(","named":false},{"type":")","named":false},{"type":"*","named":false},{"type":"**","named":false},{"type":"**=","named":false},{"type":"*=","named":false},{"type":"+","named":false},{"type":"++","named":false},{"type":"+=","named":false},{"type":",","named":false},{"type":"-","named":false},{"type":"--","named":false},{"type":"-=","named":false},{"type":"-?:","named":false},{"type":".","named":false},{"type":"...","named":false},{"type":"/","named":false},{"type":"/=","named":false},{"type":"/>","named":false},{"type":":","named":false},{"type":";","named":false},{"type":"<","named":false},{"type":"</","named":false},{"type":"</template>","named":false},{"type":"<<","named":false},{"type":"<<=","named":false},{"type":"<=","named":false},{"type":"<template>","named":false},{"type":"=","named":false},{"type":"==","named":false},{"type":"===","named":false},{"type":"=>","named":false},{"type":">","named":false},{"type":">=","named":false},{"type":">>","named":false},{"type":">>=","named":false},{"type":">>>","named":false},{"type":">>>=","named":false},{"type":"?","named":false},{"type":"?.","named":false},{"type":"?:","named":false},{"type":"??","named":false},{"type":"??=","named":false},{"type":"@","named":false},{"type":"[","named":false},{"type":"]","named":false},{"type":"^","named":false},{"type":"^=","named":false},{"type":"`","named":false},{"type":"abstract","named":false},{"type":"any","named":false},{"type":"as","named":false},{"type":"asserts","named":false},{"type":"async","named":false},{"type":"await","named":false},{"type":"boolean","named":false},{"type":"break","named":false},{"type":"case","named":false},{"type":"catch","named":false},{"type":"class","named":false},{"type":"comment","named":true},{"type":"const","named":false},{"type":"continue","named":false},{"type":"debugger","named":false},{"type":"declare","named":false},{"type":"default","named":false},{"type":"delete","named":false},{"type":"do","named":false},{"type":"else","named":false},{"type":"enum","named":false},{"type":"escape_sequence","named":true},{"type":"export","named":false},{"type":"extends","named":false},{"type":"false","named":true},{"type":"finally","named":false},{"type":"for","named":false},{"type":"from","named":false},{"type":"function","named":false},{"type":"get","named":false},{"type":"global","named":false},{"type":"hash_bang_line","named":true},{"type":"if","named":false},{"type":"implements","named":false},{"type":"import","named":false},{"type":"in","named":false},{"type":"infer","named":false},{"type":"instanceof","named":false},{"type":"interface","named":false},{"type":"is","named":false},{"type":"keyof","named":false},{"type":"let","named":false},{"type":"module","named":false},{"type":"namespace","named":false},{"type":"never","named":false},{"type":"new","named":false},{"type":"null","named":true},{"type":"number","named":true},{"type":"number","named":false},{"type":"object","named":false},{"type":"of","named":false},{"type":"override","named":false},{"type":"private","named":false},{"type":"private_property_identifier","named":true},{"type":"property_identifier","named":true},{"type":"protected","named":false},{"type":"public","named":false},{"type":"readonly","named":false},{"type":"regex_flags","named":true},{"type":"regex_pattern","named":true},{"type":"require","named":false},{"type":"return","named":false},{"type":"satisfies","named":false},{"type":"set","named":false},{"type":"shorthand_property_identifier","named":true},{"type":"shorthand_property_identifier_pattern","named":true},{"type":"statement_identifier","named":true},{"type":"static","named":false},{"type":"string","named":false},{"type":"string_fragment","named":true},{"type":"super","named":true},{"type":"switch","named":false},{"type":"symbol","named":false},{"type":"target","named":false},{"type":"this","named":true},{"type":"this_type","named":true},{"type":"throw","named":false},{"type":"true","named":true},{"type":"try","named":false},{"type":"type","named":false},{"type":"type_identifier","named":true},{"type":"typeof","named":false},{"type":"undefined","named":true},{"type":"unique symbol","named":false},{"type":"unknown","named":false},{"type":"var","named":false},{"type":"void","named":false},{"type":"while","named":false},{"type":"with","named":false},{"type":"yield","named":false},{"type":"{","named":false},{"type":"{|","named":false},{"type":"|","named":false},{"type":"|=","named":false},{"type":"||","named":false},{"type":"||=","named":false},{"type":"|}","named":false},{"type":"}","named":false},{"type":"~","named":false}]',
    );
  }),
  parcelRegister('4vrNm', function (r, s) {
    $parcel$defineInteropFlag(r.exports),
      $parcel$export(r.exports, 'default', () => d); // TODO: consolidate on using a helpers file at some point in the future, which
    // is the approach currently used to export Parser and applyExtends for ESM:
    var i = parcelRequire('8h0Ra');
    let {
      applyExtends: a,
      cjsPlatformShim: u,
      Parser: l,
      processArgv: p,
      Yargs: o,
    } = /*@__PURE__*/ $parcel$interopDefault(i);
    (o.applyExtends = (r, s, i) => a(r, s, i, u)),
      (o.hideBin = p.hideBin),
      (o.Parser = l);
    var d = o;
  }),
  parcelRegister('8h0Ra', function (r, s) {
    var i = $lAS8A$path.resolve(
      __dirname,
      '../node_modules/.pnpm/yargs@17.7.2/node_modules/yargs/build',
    );
    class a extends Error {
      constructor(r) {
        super(r || 'yargs error'),
          (this.name = 'YError'),
          Error.captureStackTrace && Error.captureStackTrace(this, a);
      }
    }
    let u,
      l = [];
    function p(r, s, i, d) {
      u = d;
      let m = {};
      if (Object.prototype.hasOwnProperty.call(r, 'extends')) {
        if ('string' != typeof r.extends) return m;
        let o = /\.json|\..*rc$/.test(r.extends),
          d = null;
        if (o)
          d = (function (r, s) {
            return u.path.resolve(r, s);
          })(s, r.extends);
        else
          try {
            d = (void 0)(r.extends);
          } catch (s) {
            return r;
          }
        (function (r) {
          if (l.indexOf(r) > -1)
            throw new a(`Circular extended configurations: '${r}'.`);
        })(d),
          l.push(d),
          (m = o ? JSON.parse(u.readFileSync(d, 'utf8')) : require(r.extends)),
          delete r.extends,
          (m = p(m, u.path.dirname(d), i, u));
      }
      return (l = []), i ? o(m, r) : Object.assign({}, m, r);
    }
    function o(r, s) {
      let i = {};
      function a(r) {
        return r && 'object' == typeof r && !Array.isArray(r);
      }
      for (let u of (Object.assign(i, r), Object.keys(s)))
        a(s[u]) && a(i[u]) ? (i[u] = o(r[u], s[u])) : (i[u] = s[u]);
      return i;
    }
    function d(r) {
      let s = r.replace(/\s{2,}/g, ' ').split(/\s+(?![^[]*]|[^<]*>)/),
        i = /\.*[\][<>]/g,
        a = s.shift();
      if (!a) throw Error(`No command found in: ${r}`);
      let u = { cmd: a.replace(i, ''), demanded: [], optional: [] };
      return (
        s.forEach((r, a) => {
          let l = !1;
          (r = r.replace(/\s/g, '')),
            /\.+[\]>]/.test(r) && a === s.length - 1 && (l = !0),
            /^\[/.test(r)
              ? u.optional.push({
                  cmd: r.replace(i, '').split('|'),
                  variadic: l,
                })
              : u.demanded.push({
                  cmd: r.replace(i, '').split('|'),
                  variadic: l,
                });
        }),
        u
      );
    }
    let m = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
    function y(r, s, i) {
      try {
        let u = 0,
          [l, p, o] =
            'object' == typeof r
              ? [{ demanded: [], optional: [] }, r, s]
              : [d(`cmd ${r}`), s, i],
          m = [].slice.call(p);
        for (; m.length && void 0 === m[m.length - 1]; ) m.pop();
        let y = o || m.length;
        if (y < l.demanded.length)
          throw new a(
            `Not enough arguments provided. Expected ${l.demanded.length} but received ${m.length}.`,
          );
        let c = l.demanded.length + l.optional.length;
        if (y > c)
          throw new a(
            `Too many arguments provided. Expected max ${c} but received ${y}.`,
          );
        l.demanded.forEach((r) => {
          let s = h(m.shift());
          0 === r.cmd.filter((r) => r === s || '*' === r).length &&
            f(s, r.cmd, u),
            (u += 1);
        }),
          l.optional.forEach((r) => {
            if (0 === m.length) return;
            let s = h(m.shift());
            0 === r.cmd.filter((r) => r === s || '*' === r).length &&
              f(s, r.cmd, u),
              (u += 1);
          });
      } catch (r) {
        console.warn(r.stack);
      }
    }
    function h(r) {
      return Array.isArray(r) ? 'array' : null === r ? 'null' : typeof r;
    }
    function f(r, s, i) {
      throw new a(
        `Invalid ${m[i] || 'manyith'} argument. Expected ${s.join(
          ' or ',
        )} but received ${r}.`,
      );
    }
    function c(r) {
      return !!r && !!r.then && 'function' == typeof r.then;
    }
    function g(r, s, i, a) {
      i.assert.notStrictEqual(r, s, a);
    }
    function D(r, s) {
      s.assert.strictEqual(typeof r, 'string');
    }
    function b(r) {
      return Object.keys(r);
    }
    function x(r = {}, s = () => !0) {
      let i = {};
      return (
        b(r).forEach((a) => {
          s(a, r[a]) && (i[a] = r[a]);
        }),
        i
      );
    }
    function v() {
      return process.versions.electron && !process.defaultApp ? 0 : 1;
    }
    function w() {
      return process.argv[v()];
    }
    var E = Object.freeze({
      __proto__: null,
      hideBin: function (r) {
        return r.slice(v() + 1);
      },
      getProcessArgvBin: w,
    });
    function q(r, s, i, a) {
      if ('a' === i && !a)
        throw TypeError('Private accessor was defined without a getter');
      if ('function' == typeof s ? r !== s || !a : !s.has(r))
        throw TypeError(
          'Cannot read private member from an object whose class did not declare it',
        );
      return 'm' === i ? a : 'a' === i ? a.call(r) : a ? a.value : s.get(r);
    }
    function C(r, s, i, a, u) {
      if ('m' === a) throw TypeError('Private method is not writable');
      if ('a' === a && !u)
        throw TypeError('Private accessor was defined without a setter');
      if ('function' == typeof s ? r !== s || !u : !s.has(r))
        throw TypeError(
          'Cannot write private member to an object whose class did not declare it',
        );
      return 'a' === a ? u.call(r, i) : u ? (u.value = i) : s.set(r, i), i;
    }
    class F {
      constructor(r) {
        (this.globalMiddleware = []), (this.frozens = []), (this.yargs = r);
      }
      addMiddleware(r, s, i = !0, a = !1) {
        if (
          (y(
            '<array|function> [boolean] [boolean] [boolean]',
            [r, s, i],
            arguments.length,
          ),
          Array.isArray(r))
        ) {
          for (let a = 0; a < r.length; a++) {
            if ('function' != typeof r[a])
              throw Error('middleware must be a function');
            let u = r[a];
            (u.applyBeforeValidation = s), (u.global = i);
          }
          Array.prototype.push.apply(this.globalMiddleware, r);
        } else if ('function' == typeof r) {
          let u = r;
          (u.applyBeforeValidation = s),
            (u.global = i),
            (u.mutates = a),
            this.globalMiddleware.push(r);
        }
        return this.yargs;
      }
      addCoerceMiddleware(r, s) {
        let i = this.yargs.getAliases();
        return (
          (this.globalMiddleware = this.globalMiddleware.filter((r) => {
            let a = [...(i[s] || []), s];
            return !r.option || !a.includes(r.option);
          })),
          (r.option = s),
          this.addMiddleware(r, !0, !0, !0)
        );
      }
      getMiddleware() {
        return this.globalMiddleware;
      }
      freeze() {
        this.frozens.push([...this.globalMiddleware]);
      }
      unfreeze() {
        let r = this.frozens.pop();
        void 0 !== r && (this.globalMiddleware = r);
      }
      reset() {
        this.globalMiddleware = this.globalMiddleware.filter((r) => r.global);
      }
    }
    function S(r, s, i, a) {
      return i.reduce((r, i) => {
        if (i.applyBeforeValidation !== a) return r;
        if (i.mutates) {
          if (i.applied) return r;
          i.applied = !0;
        }
        if (c(r))
          return r
            .then((r) => Promise.all([r, i(r, s)]))
            .then(([r, s]) => Object.assign(r, s));
        {
          let a = i(r, s);
          return c(a)
            ? a.then((s) => Object.assign(r, s))
            : Object.assign(r, a);
        }
      }, r);
    }
    function k(
      r,
      s,
      i = (r) => {
        throw r;
      },
    ) {
      try {
        let i = 'function' == typeof r ? r() : r;
        return c(i) ? i.then((r) => s(r)) : s(i);
      } catch (r) {
        return i(r);
      }
    }
    let O = /(^\*)|(^\$0)/;
    class A {
      constructor(r, s, i, a) {
        (this.requireCache = new Set()),
          (this.handlers = {}),
          (this.aliasMap = {}),
          (this.frozens = []),
          (this.shim = a),
          (this.usage = r),
          (this.globalMiddleware = i),
          (this.validation = s);
      }
      addDirectory(r, s, i, a) {
        'boolean' != typeof (a = a || {}).recurse && (a.recurse = !1),
          Array.isArray(a.extensions) || (a.extensions = ['js']);
        let u = 'function' == typeof a.visit ? a.visit : (r) => r;
        (a.visit = (r, s, i) => {
          let a = u(r, s, i);
          if (a) {
            if (this.requireCache.has(s)) return a;
            this.requireCache.add(s), this.addHandler(a);
          }
          return a;
        }),
          this.shim.requireDirectory({ require: s, filename: i }, r, a);
      }
      addHandler(r, s, i, a, u, l) {
        let p = [],
          o = (function (r) {
            return r ? r.map((r) => ((r.applyBeforeValidation = !1), r)) : [];
          })(u);
        if (((a = a || (() => {})), Array.isArray(r))) {
          if (
            (function (r) {
              return r.every((r) => 'string' == typeof r);
            })(r)
          )
            [r, ...p] = r;
          else for (let s of r) this.addHandler(s);
        } else {
          if (
            (function (r) {
              return 'object' == typeof r && !Array.isArray(r);
            })(r)
          ) {
            let s =
              Array.isArray(r.command) || 'string' == typeof r.command
                ? r.command
                : this.moduleName(r);
            return (
              r.aliases && (s = [].concat(s).concat(r.aliases)),
              void this.addHandler(
                s,
                this.extractDesc(r),
                r.builder,
                r.handler,
                r.middlewares,
                r.deprecated,
              )
            );
          }
          if (j(i))
            return void this.addHandler(
              [r].concat(p),
              s,
              i.builder,
              i.handler,
              i.middlewares,
              i.deprecated,
            );
        }
        if ('string' == typeof r) {
          let u = d(r);
          p = p.map((r) => d(r).cmd);
          let m = !1,
            y = [u.cmd].concat(p).filter((r) => !O.test(r) || ((m = !0), !1));
          0 === y.length && m && y.push('$0'),
            m && ((u.cmd = y[0]), (p = y.slice(1)), (r = r.replace(O, u.cmd))),
            p.forEach((r) => {
              this.aliasMap[r] = u.cmd;
            }),
            !1 !== s && this.usage.command(r, s, m, p, l),
            (this.handlers[u.cmd] = {
              original: r,
              description: s,
              handler: a,
              builder: i || {},
              middlewares: o,
              deprecated: l,
              demanded: u.demanded,
              optional: u.optional,
            }),
            m && (this.defaultCommand = this.handlers[u.cmd]);
        }
      }
      getCommandHandlers() {
        return this.handlers;
      }
      getCommands() {
        return Object.keys(this.handlers).concat(Object.keys(this.aliasMap));
      }
      hasDefaultCommand() {
        return !!this.defaultCommand;
      }
      runCommand(r, s, i, a, u, l) {
        let p =
            this.handlers[r] ||
            this.handlers[this.aliasMap[r]] ||
            this.defaultCommand,
          o = s.getInternalMethods().getContext(),
          d = o.commands.slice(),
          m = !r;
        r && (o.commands.push(r), o.fullCommands.push(p.original));
        let y = this.applyBuilderUpdateUsageAndParse(
          m,
          p,
          s,
          i.aliases,
          d,
          a,
          u,
          l,
        );
        return c(y)
          ? y.then((r) =>
              this.applyMiddlewareAndGetResult(
                m,
                p,
                r.innerArgv,
                o,
                u,
                r.aliases,
                s,
              ),
            )
          : this.applyMiddlewareAndGetResult(
              m,
              p,
              y.innerArgv,
              o,
              u,
              y.aliases,
              s,
            );
      }
      applyBuilderUpdateUsageAndParse(r, s, i, a, u, l, p, o) {
        let d = s.builder,
          m = i;
        if (M(d)) {
          i.getInternalMethods().getUsageInstance().freeze();
          let y = d(i.getInternalMethods().reset(a), o);
          if (c(y))
            return y.then((a) => {
              var o;
              return (
                (m =
                  (o = a) && 'function' == typeof o.getInternalMethods ? a : i),
                this.parseAndUpdateUsage(r, s, m, u, l, p)
              );
            });
        } else
          (function (r) {
            return 'object' == typeof r;
          })(d) &&
            (i.getInternalMethods().getUsageInstance().freeze(),
            (m = i.getInternalMethods().reset(a)),
            Object.keys(s.builder).forEach((r) => {
              m.option(r, d[r]);
            }));
        return this.parseAndUpdateUsage(r, s, m, u, l, p);
      }
      parseAndUpdateUsage(r, s, i, a, u, l) {
        r && i.getInternalMethods().getUsageInstance().unfreeze(!0),
          this.shouldUpdateUsage(i) &&
            i
              .getInternalMethods()
              .getUsageInstance()
              .usage(
                this.usageFromParentCommandsCommandHandler(a, s),
                s.description,
              );
        let p = i
          .getInternalMethods()
          .runYargsParserAndExecuteCommands(null, void 0, !0, u, l);
        return c(p)
          ? p.then((r) => ({ aliases: i.parsed.aliases, innerArgv: r }))
          : { aliases: i.parsed.aliases, innerArgv: p };
      }
      shouldUpdateUsage(r) {
        return (
          !r.getInternalMethods().getUsageInstance().getUsageDisabled() &&
          0 === r.getInternalMethods().getUsageInstance().getUsage().length
        );
      }
      usageFromParentCommandsCommandHandler(r, s) {
        let i = O.test(s.original)
            ? s.original.replace(O, '').trim()
            : s.original,
          a = r.filter((r) => !O.test(r));
        return a.push(i), `$0 ${a.join(' ')}`;
      }
      handleValidationAndGetResult(r, s, i, a, u, l, p, o) {
        if (!l.getInternalMethods().getHasOutput()) {
          let s = l.getInternalMethods().runValidation(u, o, l.parsed.error, r);
          i = k(i, (r) => (s(r), r));
        }
        if (s.handler && !l.getInternalMethods().getHasOutput()) {
          l.getInternalMethods().setHasOutput();
          let a = !!l.getOptions().configuration['populate--'];
          l.getInternalMethods().postProcess(i, a, !1, !1),
            (i = k((i = S(i, l, p, !1)), (r) => {
              let i = s.handler(r);
              return c(i) ? i.then(() => r) : r;
            })),
            r || l.getInternalMethods().getUsageInstance().cacheHelpMessage(),
            c(i) &&
              !l.getInternalMethods().hasParseCallback() &&
              i.catch((r) => {
                try {
                  l.getInternalMethods().getUsageInstance().fail(null, r);
                } catch (r) {}
              });
        }
        return r || (a.commands.pop(), a.fullCommands.pop()), i;
      }
      applyMiddlewareAndGetResult(r, s, i, a, u, l, p) {
        let o = {};
        if (u) return i;
        p.getInternalMethods().getHasOutput() ||
          (o = this.populatePositionals(s, i, a, p));
        let d = this.globalMiddleware
            .getMiddleware()
            .slice(0)
            .concat(s.middlewares),
          m = S(i, p, d, !0);
        return c(m)
          ? m.then((i) =>
              this.handleValidationAndGetResult(r, s, i, a, l, p, d, o),
            )
          : this.handleValidationAndGetResult(r, s, m, a, l, p, d, o);
      }
      populatePositionals(r, s, i, a) {
        s._ = s._.slice(i.commands.length);
        let u = r.demanded.slice(0),
          l = r.optional.slice(0),
          p = {};
        for (
          this.validation.positionalCount(u.length, s._.length);
          u.length;

        ) {
          let r = u.shift();
          this.populatePositional(r, s, p);
        }
        for (; l.length; ) {
          let r = l.shift();
          this.populatePositional(r, s, p);
        }
        return (
          (s._ = i.commands.concat(s._.map((r) => '' + r))),
          this.postProcessPositionals(
            s,
            p,
            this.cmdToParseOptions(r.original),
            a,
          ),
          p
        );
      }
      populatePositional(r, s, i) {
        let a = r.cmd[0];
        r.variadic
          ? (i[a] = s._.splice(0).map(String))
          : s._.length && (i[a] = [String(s._.shift())]);
      }
      cmdToParseOptions(r) {
        let s = { array: [], default: {}, alias: {}, demand: {} },
          i = d(r);
        return (
          i.demanded.forEach((r) => {
            let [i, ...a] = r.cmd;
            r.variadic && (s.array.push(i), (s.default[i] = [])),
              (s.alias[i] = a),
              (s.demand[i] = !0);
          }),
          i.optional.forEach((r) => {
            let [i, ...a] = r.cmd;
            r.variadic && (s.array.push(i), (s.default[i] = [])),
              (s.alias[i] = a);
          }),
          s
        );
      }
      postProcessPositionals(r, s, i, a) {
        let u = Object.assign({}, a.getOptions());
        for (let r of ((u.default = Object.assign(i.default, u.default)),
        Object.keys(i.alias)))
          u.alias[r] = (u.alias[r] || []).concat(i.alias[r]);
        (u.array = u.array.concat(i.array)), (u.config = {});
        let l = [];
        if (
          (Object.keys(s).forEach((r) => {
            s[r].map((s) => {
              u.configuration['unknown-options-as-args'] && (u.key[r] = !0),
                l.push(`--${r}`),
                l.push(s);
            });
          }),
          !l.length)
        )
          return;
        let p = Object.assign({}, u.configuration, { 'populate--': !1 }),
          o = this.shim.Parser.detailed(
            l,
            Object.assign({}, u, { configuration: p }),
          );
        if (o.error)
          a.getInternalMethods()
            .getUsageInstance()
            .fail(o.error.message, o.error);
        else {
          let i = Object.keys(s);
          Object.keys(s).forEach((r) => {
            i.push(...o.aliases[r]);
          }),
            Object.keys(o.argv).forEach((u) => {
              i.includes(u) &&
                (s[u] || (s[u] = o.argv[u]),
                !this.isInConfigs(a, u) &&
                !this.isDefaulted(a, u) &&
                Object.prototype.hasOwnProperty.call(r, u) &&
                Object.prototype.hasOwnProperty.call(o.argv, u) &&
                (Array.isArray(r[u]) || Array.isArray(o.argv[u]))
                  ? (r[u] = [].concat(r[u], o.argv[u]))
                  : (r[u] = o.argv[u]));
            });
        }
      }
      isDefaulted(r, s) {
        let { default: i } = r.getOptions();
        return (
          Object.prototype.hasOwnProperty.call(i, s) ||
          Object.prototype.hasOwnProperty.call(i, this.shim.Parser.camelCase(s))
        );
      }
      isInConfigs(r, s) {
        let { configObjects: i } = r.getOptions();
        return (
          i.some((r) => Object.prototype.hasOwnProperty.call(r, s)) ||
          i.some((r) =>
            Object.prototype.hasOwnProperty.call(
              r,
              this.shim.Parser.camelCase(s),
            ),
          )
        );
      }
      runDefaultBuilderOn(r) {
        if (!this.defaultCommand) return;
        if (this.shouldUpdateUsage(r)) {
          let s = O.test(this.defaultCommand.original)
            ? this.defaultCommand.original
            : this.defaultCommand.original.replace(/^[^[\]<>]*/, '$0 ');
          r.getInternalMethods()
            .getUsageInstance()
            .usage(s, this.defaultCommand.description);
        }
        let s = this.defaultCommand.builder;
        if (M(s)) return s(r, !0);
        j(s) ||
          Object.keys(s).forEach((i) => {
            r.option(i, s[i]);
          });
      }
      moduleName(r) {
        let s = (function (r) {
          for (let s, i = 0, a = Object.keys(void 0); i < a.length; i++)
            if ((s = (void 0)[a[i]]).exports === r) return s;
          return null;
        })(r);
        if (!s)
          throw Error(
            `No command name given for module: ${this.shim.inspect(r)}`,
          );
        return this.commandFromFilename(s.filename);
      }
      commandFromFilename(r) {
        return this.shim.path.basename(r, this.shim.path.extname(r));
      }
      extractDesc({ describe: r, description: s, desc: i }) {
        for (let a of [r, s, i]) {
          if ('string' == typeof a || !1 === a) return a;
          g(a, !0, this.shim);
        }
        return !1;
      }
      freeze() {
        this.frozens.push({
          handlers: this.handlers,
          aliasMap: this.aliasMap,
          defaultCommand: this.defaultCommand,
        });
      }
      unfreeze() {
        let r = this.frozens.pop();
        g(r, void 0, this.shim),
          ({
            handlers: this.handlers,
            aliasMap: this.aliasMap,
            defaultCommand: this.defaultCommand,
          } = r);
      }
      reset() {
        return (
          (this.handlers = {}),
          (this.aliasMap = {}),
          (this.defaultCommand = void 0),
          (this.requireCache = new Set()),
          this
        );
      }
    }
    function j(r) {
      return (
        'object' == typeof r && !!r.builder && 'function' == typeof r.handler
      );
    }
    function M(r) {
      return 'function' == typeof r;
    }
    function P(r) {
      'undefined' != typeof process &&
        [process.stdout, process.stderr].forEach((s) => {
          let i = s;
          i._handle &&
            i.isTTY &&
            'function' == typeof i._handle.setBlocking &&
            i._handle.setBlocking(r);
        });
    }
    function B(r) {
      return 'boolean' == typeof r;
    }
    function N(r, s) {
      let i;
      let u = s.y18n.__,
        l = {},
        p = [];
      l.failFn = function (r) {
        p.push(r);
      };
      let o = null,
        d = null,
        m = !0;
      l.showHelpOnFail = function (s = !0, i) {
        let [a, u] = 'string' == typeof s ? [!0, s] : [s, i];
        return (
          r.getInternalMethods().isGlobalContext() && (d = u),
          (o = u),
          (m = a),
          l
        );
      };
      let y = !1;
      l.fail = function (s, i) {
        let u = r.getInternalMethods().getLoggerInstance();
        if (!p.length) {
          if ((r.getExitProcess() && P(!0), !y)) {
            (y = !0),
              m && (r.showHelp('error'), u.error()),
              (s || i) && u.error(s || i);
            let a = o || d;
            a && ((s || i) && u.error(''), u.error(a));
          }
          if (((i = i || new a(s)), r.getExitProcess())) return r.exit(1);
          if (r.getInternalMethods().hasParseCallback()) return r.exit(1, i);
          throw i;
        }
        for (let r = p.length - 1; r >= 0; --r) {
          let a = p[r];
          if (B(a)) {
            if (i) throw i;
            if (s) throw Error(s);
          } else a(s, i, l);
        }
      };
      let h = [],
        f = !1;
      (l.usage = (r, s) => (
        null === r ? ((f = !0), (h = [])) : ((f = !1), h.push([r, s || ''])), l
      )),
        (l.getUsage = () => h),
        (l.getUsageDisabled = () => f),
        (l.getPositionalGroupName = () => u('Positionals:'));
      let c = [];
      l.example = (r, s) => {
        c.push([r, s || '']);
      };
      let g = [];
      (l.command = function (r, s, i, a, u = !1) {
        i && (g = g.map((r) => ((r[2] = !1), r))),
          g.push([r, s || '', i, a, u]);
      }),
        (l.getCommands = () => g);
      let D = {};
      (l.describe = function (r, s) {
        Array.isArray(r)
          ? r.forEach((r) => {
              l.describe(r, s);
            })
          : 'object' == typeof r
          ? Object.keys(r).forEach((s) => {
              l.describe(s, r[s]);
            })
          : (D[r] = s);
      }),
        (l.getDescriptions = () => D);
      let b = [];
      l.epilog = (r) => {
        b.push(r);
      };
      let v,
        w = !1;
      (l.wrap = (r) => {
        (w = !0), (v = r);
      }),
        (l.getWrap = () =>
          s.getEnv('YARGS_DISABLE_WRAP')
            ? null
            : (w ||
                ((v = (function () {
                  let r = 80;
                  return s.process.stdColumns
                    ? Math.min(r, s.process.stdColumns)
                    : r;
                })()),
                (w = !0)),
              v));
      let E = '__yargsString__:';
      function q(r, i, a) {
        let u = 0;
        return (
          Array.isArray(r) || (r = Object.values(r).map((r) => [r])),
          r.forEach((r) => {
            u = Math.max(
              s.stringWidth(a ? `${a} ${z(r[0])}` : z(r[0])) + T(r[0]),
              u,
            );
          }),
          i && (u = Math.min(u, parseInt((0.5 * i).toString(), 10))),
          u
        );
      }
      function C(s) {
        return (
          0 > r.getOptions().hiddenOptions.indexOf(s) ||
          r.parsed.argv[r.getOptions().showHiddenOpt]
        );
      }
      function F(r, s) {
        let i = `[${u('default:')} `;
        if (void 0 === r && !s) return null;
        if (s) i += s;
        else
          switch (typeof r) {
            case 'string':
              i += `"${r}"`;
              break;
            case 'object':
              i += JSON.stringify(r);
              break;
            default:
              i += r;
          }
        return `${i}]`;
      }
      (l.deferY18nLookup = (r) => E + r),
        (l.help = function () {
          if (i) return i;
          !(function () {
            let s = r.getDemandedOptions(),
              i = r.getOptions();
            (Object.keys(i.alias) || []).forEach((a) => {
              i.alias[a].forEach((u) => {
                D[u] && l.describe(a, D[u]),
                  u in s && r.demandOption(a, s[u]),
                  i.boolean.includes(u) && r.boolean(a),
                  i.count.includes(u) && r.count(a),
                  i.string.includes(u) && r.string(a),
                  i.normalize.includes(u) && r.normalize(a),
                  i.array.includes(u) && r.array(a),
                  i.number.includes(u) && r.number(a);
              });
            });
          })();
          let a = r.customScriptName ? r.$0 : s.path.basename(r.$0),
            p = r.getDemandedOptions(),
            o = r.getDemandedCommands(),
            d = r.getDeprecatedOptions(),
            m = r.getGroups(),
            y = r.getOptions(),
            x = [];
          x = Object.keys(
            (x = (x = (x = (x = (x = x.concat(Object.keys(D))).concat(
              Object.keys(p),
            )).concat(Object.keys(o))).concat(Object.keys(y.default))).filter(
              C,
            )).reduce((r, s) => ('_' !== s && (r[s] = !0), r), {}),
          );
          let v = l.getWrap(),
            w = s.cliui({ width: v, wrap: !!v });
          if (!f) {
            if (h.length)
              h.forEach((r) => {
                w.div({ text: `${r[0].replace(/\$0/g, a)}` }),
                  r[1] && w.div({ text: `${r[1]}`, padding: [1, 0, 0, 0] });
              }),
                w.div();
            else if (g.length) {
              let r = null;
              (r = o._
                ? `${a} <${u('command')}>
`
                : `${a} [${u('command')}]
`),
                w.div(`${r}`);
            }
          }
          if (g.length > 1 || (1 === g.length && !g[0][2])) {
            w.div(u('Commands:'));
            let s = r.getInternalMethods().getContext(),
              i = s.commands.length ? `${s.commands.join(' ')} ` : '';
            !0 ===
              r.getInternalMethods().getParserConfiguration()[
                'sort-commands'
              ] && (g = g.sort((r, s) => r[0].localeCompare(s[0])));
            let l = a ? `${a} ` : '';
            g.forEach((r) => {
              let s = `${l}${i}${r[0].replace(/^\$0 ?/, '')}`;
              w.span(
                {
                  text: s,
                  padding: [0, 2, 0, 2],
                  width: q(g, v, `${a}${i}`) + 4,
                },
                { text: r[1] },
              );
              let p = [];
              r[2] && p.push(`[${u('default')}]`),
                r[3] &&
                  r[3].length &&
                  p.push(`[${u('aliases:')} ${r[3].join(', ')}]`),
                r[4] &&
                  ('string' == typeof r[4]
                    ? p.push(`[${u('deprecated: %s', r[4])}]`)
                    : p.push(`[${u('deprecated')}]`)),
                p.length
                  ? w.div({
                      text: p.join(' '),
                      padding: [0, 0, 0, 2],
                      align: 'right',
                    })
                  : w.div();
            }),
              w.div();
          }
          let S = (Object.keys(y.alias) || []).concat(
            Object.keys(r.parsed.newAliases) || [],
          );
          x = x.filter(
            (s) =>
              !r.parsed.newAliases[s] &&
              S.every((r) => -1 === (y.alias[r] || []).indexOf(s)),
          );
          let k = u('Options:');
          m[k] || (m[k] = []),
            (function (r, s, i, a) {
              let u = [],
                l = null;
              Object.keys(i).forEach((r) => {
                u = u.concat(i[r]);
              }),
                r.forEach((r) => {
                  (l = [r].concat(s[r])).some((r) => -1 !== u.indexOf(r)) ||
                    i[a].push(r);
                });
            })(x, y.alias, m, k);
          let O = (r) => /^--/.test(z(r)),
            A = Object.keys(m)
              .filter((r) => m[r].length > 0)
              .map((r) => ({
                groupName: r,
                normalizedKeys: m[r].filter(C).map((r) => {
                  if (S.includes(r)) return r;
                  for (let s, i = 0; void 0 !== (s = S[i]); i++)
                    if ((y.alias[s] || []).includes(r)) return s;
                  return r;
                }),
              }))
              .filter(({ normalizedKeys: r }) => r.length > 0)
              .map(({ groupName: r, normalizedKeys: s }) => {
                let i = s.reduce(
                  (s, i) => (
                    (s[i] = [i]
                      .concat(y.alias[i] || [])
                      .map((s) =>
                        r === l.getPositionalGroupName()
                          ? s
                          : (/^[0-9]$/.test(s)
                              ? y.boolean.includes(i)
                                ? '-'
                                : '--'
                              : s.length > 1
                              ? '--'
                              : '-') + s,
                      )
                      .sort((r, s) => (O(r) === O(s) ? 0 : O(r) ? 1 : -1))
                      .join(', ')),
                    s
                  ),
                  {},
                );
                return { groupName: r, normalizedKeys: s, switches: i };
              });
          if (
            (A.filter(
              ({ groupName: r }) => r !== l.getPositionalGroupName(),
            ).some(
              ({ normalizedKeys: r, switches: s }) => !r.every((r) => O(s[r])),
            ) &&
              A.filter(
                ({ groupName: r }) => r !== l.getPositionalGroupName(),
              ).forEach(({ normalizedKeys: r, switches: s }) => {
                r.forEach((r) => {
                  var i, a;
                  O(s[r]) &&
                    (s[r] =
                      ((i = s[r]),
                      (a = 4),
                      L(i)
                        ? { text: i.text, indentation: i.indentation + a }
                        : { text: i, indentation: a }));
                });
              }),
            A.forEach(({ groupName: s, normalizedKeys: i, switches: a }) => {
              w.div(s),
                i.forEach((s) => {
                  var i;
                  let o = a[s],
                    m = D[s] || '',
                    h = null;
                  m.includes(E) && (m = u(m.substring(16))),
                    y.boolean.includes(s) && (h = `[${u('boolean')}]`),
                    y.count.includes(s) && (h = `[${u('count')}]`),
                    y.string.includes(s) && (h = `[${u('string')}]`),
                    y.normalize.includes(s) && (h = `[${u('string')}]`),
                    y.array.includes(s) && (h = `[${u('array')}]`),
                    y.number.includes(s) && (h = `[${u('number')}]`);
                  let f = [
                    s in d
                      ? 'string' == typeof (i = d[s])
                        ? `[${u('deprecated: %s', i)}]`
                        : `[${u('deprecated')}]`
                      : null,
                    h,
                    s in p ? `[${u('required')}]` : null,
                    y.choices && y.choices[s]
                      ? `[${u('choices:')} ${l.stringifiedValues(
                          y.choices[s],
                        )}]`
                      : null,
                    F(y.default[s], y.defaultDescription[s]),
                  ]
                    .filter(Boolean)
                    .join(' ');
                  w.span(
                    {
                      text: z(o),
                      padding: [0, 2, 0, 2 + T(o)],
                      width: q(a, v) + 4,
                    },
                    m,
                  );
                  let c =
                    !0 ===
                    r.getInternalMethods().getUsageConfiguration()[
                      'hide-types'
                    ];
                  f && !c
                    ? w.div({ text: f, padding: [0, 0, 0, 2], align: 'right' })
                    : w.div();
                }),
                w.div();
            }),
            c.length &&
              (w.div(u('Examples:')),
              c.forEach((r) => {
                r[0] = r[0].replace(/\$0/g, a);
              }),
              c.forEach((r) => {
                '' === r[1]
                  ? w.div({ text: r[0], padding: [0, 2, 0, 2] })
                  : w.div(
                      { text: r[0], padding: [0, 2, 0, 2], width: q(c, v) + 4 },
                      { text: r[1] },
                    );
              }),
              w.div()),
            b.length > 0)
          ) {
            let r = b.map((r) => r.replace(/\$0/g, a)).join('\n');
            w.div(`${r}
`);
          }
          return w.toString().replace(/\s*$/, '');
        }),
        (l.cacheHelpMessage = function () {
          i = this.help();
        }),
        (l.clearCachedHelpMessage = function () {
          i = void 0;
        }),
        (l.hasCachedHelpMessage = function () {
          return !!i;
        }),
        (l.showHelp = (s) => {
          let i = r.getInternalMethods().getLoggerInstance();
          s || (s = 'error'), ('function' == typeof s ? s : i[s])(l.help());
        }),
        (l.functionDescription = (r) =>
          [
            '(',
            r.name ? s.Parser.decamelize(r.name, '-') : u('generated-value'),
            ')',
          ].join('')),
        (l.stringifiedValues = function (r, s) {
          let i = '',
            a = s || ', ',
            u = [].concat(r);
          return (
            r &&
              u.length &&
              u.forEach((r) => {
                i.length && (i += a), (i += JSON.stringify(r));
              }),
            i
          );
        });
      let S = null;
      (l.version = (r) => {
        S = r;
      }),
        (l.showVersion = (s) => {
          let i = r.getInternalMethods().getLoggerInstance();
          s || (s = 'error'), ('function' == typeof s ? s : i[s])(S);
        }),
        (l.reset = function (r) {
          return (
            (o = null),
            (y = !1),
            (h = []),
            (f = !1),
            (b = []),
            (c = []),
            (g = []),
            (D = x(D, (s) => !r[s])),
            l
          );
        });
      let k = [];
      return (
        (l.freeze = function () {
          k.push({
            failMessage: o,
            failureOutput: y,
            usages: h,
            usageDisabled: f,
            epilogs: b,
            examples: c,
            commands: g,
            descriptions: D,
          });
        }),
        (l.unfreeze = function (r = !1) {
          let s = k.pop();
          s &&
            (r
              ? ((D = { ...s.descriptions, ...D }),
                (g = [...s.commands, ...g]),
                (h = [...s.usages, ...h]),
                (c = [...s.examples, ...c]),
                (b = [...s.epilogs, ...b]))
              : ({
                  failMessage: o,
                  failureOutput: y,
                  usages: h,
                  usageDisabled: f,
                  epilogs: b,
                  examples: c,
                  commands: g,
                  descriptions: D,
                } = s));
        }),
        l
      );
    }
    function L(r) {
      return 'object' == typeof r;
    }
    function T(r) {
      return L(r) ? r.indentation : 0;
    }
    function z(r) {
      return L(r) ? r.text : r;
    }
    class $ {
      constructor(r, s, i, a) {
        var u, l, p;
        (this.yargs = r),
          (this.usage = s),
          (this.command = i),
          (this.shim = a),
          (this.completionKey = 'get-yargs-completions'),
          (this.aliases = null),
          (this.customCompletionFunction = null),
          (this.indexAfterLastReset = 0),
          (this.zshShell =
            null !==
              (p =
                (null === (u = this.shim.getEnv('SHELL')) || void 0 === u
                  ? void 0
                  : u.includes('zsh')) ||
                (null === (l = this.shim.getEnv('ZSH_NAME')) || void 0 === l
                  ? void 0
                  : l.includes('zsh'))) &&
            void 0 !== p &&
            p);
      }
      defaultCompletion(r, s, i, a) {
        let u = this.command.getCommandHandlers();
        for (let s = 0, i = r.length; s < i; ++s)
          if (u[r[s]] && u[r[s]].builder) {
            let i = u[r[s]].builder;
            if (M(i)) {
              this.indexAfterLastReset = s + 1;
              let r = this.yargs.getInternalMethods().reset();
              return i(r, !0), r.argv;
            }
          }
        let l = [];
        this.commandCompletions(l, r, i),
          this.optionCompletions(l, r, s, i),
          this.choicesFromOptionsCompletions(l, r, s, i),
          this.choicesFromPositionalsCompletions(l, r, s, i),
          a(null, l);
      }
      commandCompletions(r, s, i) {
        let a = this.yargs.getInternalMethods().getContext().commands;
        i.match(/^-/) ||
          a[a.length - 1] === i ||
          this.previousArgHasChoices(s) ||
          this.usage.getCommands().forEach((i) => {
            let a = d(i[0]).cmd;
            if (-1 === s.indexOf(a)) {
              if (this.zshShell) {
                let s = i[1] || '';
                r.push(a.replace(/:/g, '\\:') + ':' + s);
              } else r.push(a);
            }
          });
      }
      optionCompletions(r, s, i, a) {
        if (
          (a.match(/^-/) || ('' === a && 0 === r.length)) &&
          !this.previousArgHasChoices(s)
        ) {
          let i = this.yargs.getOptions(),
            u =
              this.yargs.getGroups()[this.usage.getPositionalGroupName()] || [];
          Object.keys(i.key).forEach((l) => {
            let p =
              !!i.configuration['boolean-negation'] && i.boolean.includes(l);
            u.includes(l) ||
              i.hiddenOptions.includes(l) ||
              this.argsContainKey(s, l, p) ||
              this.completeOptionKey(l, r, a, p && !!i.default[l]);
          });
        }
      }
      choicesFromOptionsCompletions(r, s, i, a) {
        if (this.previousArgHasChoices(s)) {
          let i = this.getPreviousArgChoices(s);
          i && i.length > 0 && r.push(...i.map((r) => r.replace(/:/g, '\\:')));
        }
      }
      choicesFromPositionalsCompletions(r, s, i, a) {
        if ('' === a && r.length > 0 && this.previousArgHasChoices(s)) return;
        let u =
            this.yargs.getGroups()[this.usage.getPositionalGroupName()] || [],
          l = Math.max(
            this.indexAfterLastReset,
            this.yargs.getInternalMethods().getContext().commands.length + 1,
          ),
          p = u[i._.length - l - 1];
        if (!p) return;
        let o = this.yargs.getOptions().choices[p] || [];
        for (let s of o) s.startsWith(a) && r.push(s.replace(/:/g, '\\:'));
      }
      getPreviousArgChoices(r) {
        let s;
        if (r.length < 1) return;
        let i = r[r.length - 1],
          a = '';
        if (
          (!i.startsWith('-') &&
            r.length > 1 &&
            ((a = i), (i = r[r.length - 2])),
          !i.startsWith('-'))
        )
          return;
        let u = i.replace(/^-+/, ''),
          l = this.yargs.getOptions(),
          p = [u, ...(this.yargs.getAliases()[u] || [])];
        for (let r of p)
          if (
            Object.prototype.hasOwnProperty.call(l.key, r) &&
            Array.isArray(l.choices[r])
          ) {
            s = l.choices[r];
            break;
          }
        return s ? s.filter((r) => !a || r.startsWith(a)) : void 0;
      }
      previousArgHasChoices(r) {
        let s = this.getPreviousArgChoices(r);
        return void 0 !== s && s.length > 0;
      }
      argsContainKey(r, s, i) {
        let a = (s) => -1 !== r.indexOf((/^[^0-9]$/.test(s) ? '-' : '--') + s);
        if (a(s) || (i && a(`no-${s}`))) return !0;
        if (this.aliases) {
          for (let r of this.aliases[s]) if (a(r)) return !0;
        }
        return !1;
      }
      completeOptionKey(r, s, i, a) {
        var u, l, p, o, d;
        let m = r;
        if (this.zshShell) {
          let s = this.usage.getDescriptions(),
            i =
              null ===
                (l =
                  null === (u = null == this ? void 0 : this.aliases) ||
                  void 0 === u
                    ? void 0
                    : u[r]) || void 0 === l
                ? void 0
                : l.find((r) => {
                    let i = s[r];
                    return 'string' == typeof i && i.length > 0;
                  }),
            a = i ? s[i] : void 0,
            d =
              null !== (o = null !== (p = s[r]) && void 0 !== p ? p : a) &&
              void 0 !== o
                ? o
                : '';
          m = `${r.replace(/:/g, '\\:')}:${d
            .replace('__yargsString__:', '')
            .replace(/(\r\n|\n|\r)/gm, ' ')}`;
        }
        let y = !/^--/.test(i) && ((d = r), /^[^0-9]$/.test(d)) ? '-' : '--';
        s.push(y + m), a && s.push(y + 'no-' + m);
      }
      customCompletion(r, s, i, a) {
        if (
          (g(this.customCompletionFunction, null, this.shim),
          this.customCompletionFunction.length < 3)
        ) {
          let r = this.customCompletionFunction(i, s);
          return c(r)
            ? r
                .then((r) => {
                  this.shim.process.nextTick(() => {
                    a(null, r);
                  });
                })
                .catch((r) => {
                  this.shim.process.nextTick(() => {
                    a(r, void 0);
                  });
                })
            : a(null, r);
        }
        return !(function (r) {
          return r.length > 3;
        })(this.customCompletionFunction)
          ? this.customCompletionFunction(i, s, (r) => {
              a(null, r);
            })
          : this.customCompletionFunction(
              i,
              s,
              (u = a) => this.defaultCompletion(r, s, i, u),
              (r) => {
                a(null, r);
              },
            );
      }
      getCompletion(r, s) {
        let i = r.length ? r[r.length - 1] : '',
          a = this.yargs.parse(r, !0),
          u = this.customCompletionFunction
            ? (a) => this.customCompletion(r, a, i, s)
            : (a) => this.defaultCompletion(r, a, i, s);
        return c(a) ? a.then(u) : u(a);
      }
      generateCompletionScript(r, s) {
        let i = this.zshShell
            ? '#compdef {{app_name}}\n###-begin-{{app_name}}-completions-###\n#\n# yargs command completion script\n#\n# Installation: {{app_path}} {{completion_command}} >> ~/.zshrc\n#    or {{app_path}} {{completion_command}} >> ~/.zprofile on OSX.\n#\n_{{app_name}}_yargs_completions()\n{\n  local reply\n  local si=$IFS\n  IFS=$\'\n\' reply=($(COMP_CWORD="$((CURRENT-1))" COMP_LINE="$BUFFER" COMP_POINT="$CURSOR" {{app_path}} --get-yargs-completions "${words[@]}"))\n  IFS=$si\n  _describe \'values\' reply\n}\ncompdef _{{app_name}}_yargs_completions {{app_name}}\n###-end-{{app_name}}-completions-###\n'
            : '###-begin-{{app_name}}-completions-###\n#\n# yargs command completion script\n#\n# Installation: {{app_path}} {{completion_command}} >> ~/.bashrc\n#    or {{app_path}} {{completion_command}} >> ~/.bash_profile on OSX.\n#\n_{{app_name}}_yargs_completions()\n{\n    local cur_word args type_list\n\n    cur_word="${COMP_WORDS[COMP_CWORD]}"\n    args=("${COMP_WORDS[@]}")\n\n    # ask yargs to generate completions.\n    type_list=$({{app_path}} --get-yargs-completions "${args[@]}")\n\n    COMPREPLY=( $(compgen -W "${type_list}" -- ${cur_word}) )\n\n    # if no match was found, fall back to filename completion\n    if [ ${#COMPREPLY[@]} -eq 0 ]; then\n      COMPREPLY=()\n    fi\n\n    return 0\n}\ncomplete -o bashdefault -o default -F _{{app_name}}_yargs_completions {{app_name}}\n###-end-{{app_name}}-completions-###\n',
          a = this.shim.path.basename(r);
        return (
          r.match(/\.js$/) && (r = `./${r}`),
          (i = (i = i.replace(/{{app_name}}/g, a)).replace(
            /{{completion_command}}/g,
            s,
          )).replace(/{{app_path}}/g, r)
        );
      }
      registerFunction(r) {
        this.customCompletionFunction = r;
      }
      setParsed(r) {
        this.aliases = r.aliases;
      }
    }
    function I(r, s) {
      let i, a;
      if (0 === r.length) return s.length;
      if (0 === s.length) return r.length;
      let u = [];
      for (i = 0; i <= s.length; i++) u[i] = [i];
      for (a = 0; a <= r.length; a++) u[0][a] = a;
      for (i = 1; i <= s.length; i++)
        for (a = 1; a <= r.length; a++)
          s.charAt(i - 1) === r.charAt(a - 1)
            ? (u[i][a] = u[i - 1][a - 1])
            : i > 1 &&
              a > 1 &&
              s.charAt(i - 2) === r.charAt(a - 1) &&
              s.charAt(i - 1) === r.charAt(a - 2)
            ? (u[i][a] = u[i - 2][a - 2] + 1)
            : (u[i][a] = Math.min(
                u[i - 1][a - 1] + 1,
                Math.min(u[i][a - 1] + 1, u[i - 1][a] + 1),
              ));
      return u[s.length][r.length];
    }
    let R = ['$0', '--', '_'],
      W = Symbol('copyDoubleDash'),
      U = Symbol('copyDoubleDash'),
      G = Symbol('deleteFromParserHintObject'),
      V = Symbol('emitWarning'),
      H = Symbol('freeze'),
      K = Symbol('getDollarZero'),
      Y = Symbol('getParserConfiguration'),
      Z = Symbol('getUsageConfiguration'),
      J = Symbol('guessLocale'),
      Q = Symbol('guessVersion'),
      X = Symbol('parsePositionalNumbers'),
      ee = Symbol('pkgUp'),
      et = Symbol('populateParserHintArray'),
      er = Symbol('populateParserHintSingleValueDictionary'),
      es = Symbol('populateParserHintArrayDictionary'),
      ei = Symbol('populateParserHintDictionary'),
      en = Symbol('sanitizeKey'),
      ea = Symbol('setKey'),
      eu = Symbol('unfreeze'),
      el = Symbol('validateAsync'),
      ep = Symbol('getCommandInstance'),
      eo = Symbol('getContext'),
      ed = Symbol('getHasOutput'),
      em = Symbol('getLoggerInstance'),
      ey = Symbol('getParseContext'),
      eh = Symbol('getUsageInstance'),
      ef = Symbol('getValidationInstance'),
      ec = Symbol('hasParseCallback'),
      eg = Symbol('isGlobalContext'),
      e_ = Symbol('postProcess'),
      eD = Symbol('rebase'),
      eb = Symbol('reset'),
      ex = Symbol('runYargsParserAndExecuteCommands'),
      ev = Symbol('runValidation'),
      ew = Symbol('setHasOutput'),
      eE = Symbol('kTrackManuallySetKeys');
    class eq {
      constructor(r = [], s, i, a) {
        (this.customScriptName = !1),
          (this.parsed = !1),
          eM.set(this, void 0),
          eP.set(this, void 0),
          eB.set(this, { commands: [], fullCommands: [] }),
          eN.set(this, null),
          eL.set(this, null),
          eT.set(this, 'show-hidden'),
          ez.set(this, null),
          e$.set(this, !0),
          eI.set(this, {}),
          eR.set(this, !0),
          eW.set(this, []),
          eU.set(this, void 0),
          eG.set(this, {}),
          eV.set(this, !1),
          eH.set(this, null),
          eK.set(this, !0),
          eY.set(this, void 0),
          eZ.set(this, ''),
          eJ.set(this, void 0),
          eQ.set(this, void 0),
          eX.set(this, {}),
          e0.set(this, null),
          e1.set(this, null),
          e3.set(this, {}),
          e8.set(this, {}),
          e6.set(this, void 0),
          e7.set(this, !1),
          e9.set(this, void 0),
          e4.set(this, !1),
          e5.set(this, !1),
          te.set(this, !1),
          tt.set(this, void 0),
          tr.set(this, {}),
          ts.set(this, null),
          ti.set(this, void 0),
          C(this, e9, a, 'f'),
          C(this, e6, r, 'f'),
          C(this, eP, s, 'f'),
          C(this, eQ, i, 'f'),
          C(this, eU, new F(this), 'f'),
          (this.$0 = this[K]()),
          this[eb](),
          C(this, eM, q(this, eM, 'f'), 'f'),
          C(this, tt, q(this, tt, 'f'), 'f'),
          C(this, ti, q(this, ti, 'f'), 'f'),
          C(this, eJ, q(this, eJ, 'f'), 'f'),
          (q(this, eJ, 'f').showHiddenOpt = q(this, eT, 'f')),
          C(this, eY, this[U](), 'f');
      }
      addHelpOpt(r, s) {
        return (
          y('[string|boolean] [string]', [r, s], arguments.length),
          q(this, eH, 'f') &&
            (this[G](q(this, eH, 'f')), C(this, eH, null, 'f')),
          (!1 === r && void 0 === s) ||
            (C(this, eH, 'string' == typeof r ? r : 'help', 'f'),
            this.boolean(q(this, eH, 'f')),
            this.describe(
              q(this, eH, 'f'),
              s || q(this, tt, 'f').deferY18nLookup('Show help'),
            )),
          this
        );
      }
      help(r, s) {
        return this.addHelpOpt(r, s);
      }
      addShowHiddenOpt(r, s) {
        if (
          (y('[string|boolean] [string]', [r, s], arguments.length),
          !1 === r && void 0 === s)
        )
          return this;
        let i = 'string' == typeof r ? r : q(this, eT, 'f');
        return (
          this.boolean(i),
          this.describe(
            i,
            s || q(this, tt, 'f').deferY18nLookup('Show hidden options'),
          ),
          (q(this, eJ, 'f').showHiddenOpt = i),
          this
        );
      }
      showHidden(r, s) {
        return this.addShowHiddenOpt(r, s);
      }
      alias(r, s) {
        return (
          y('<object|string|array> [string|array]', [r, s], arguments.length),
          this[es](this.alias.bind(this), 'alias', r, s),
          this
        );
      }
      array(r) {
        return (
          y('<array|string>', [r], arguments.length),
          this[et]('array', r),
          this[eE](r),
          this
        );
      }
      boolean(r) {
        return (
          y('<array|string>', [r], arguments.length),
          this[et]('boolean', r),
          this[eE](r),
          this
        );
      }
      check(r, s) {
        return (
          y('<function> [boolean]', [r, s], arguments.length),
          this.middleware(
            (s, i) =>
              k(
                () => r(s, i.getOptions()),
                (i) => (
                  i
                    ? ('string' == typeof i || i instanceof Error) &&
                      q(this, tt, 'f').fail(i.toString(), i)
                    : q(this, tt, 'f').fail(
                        q(this, e9, 'f').y18n.__(
                          'Argument check failed: %s',
                          r.toString(),
                        ),
                      ),
                  s
                ),
                (r) => (
                  q(this, tt, 'f').fail(
                    r.message ? r.message : r.toString(),
                    r,
                  ),
                  s
                ),
              ),
            !1,
            s,
          ),
          this
        );
      }
      choices(r, s) {
        return (
          y('<object|string|array> [string|array]', [r, s], arguments.length),
          this[es](this.choices.bind(this), 'choices', r, s),
          this
        );
      }
      coerce(r, s) {
        if (
          (y('<object|string|array> [function]', [r, s], arguments.length),
          Array.isArray(r))
        ) {
          if (!s) throw new a('coerce callback must be provided');
          for (let i of r) this.coerce(i, s);
          return this;
        }
        if ('object' == typeof r) {
          for (let s of Object.keys(r)) this.coerce(s, r[s]);
          return this;
        }
        if (!s) throw new a('coerce callback must be provided');
        return (
          (q(this, eJ, 'f').key[r] = !0),
          q(this, eU, 'f').addCoerceMiddleware((i, u) => {
            let l;
            return Object.prototype.hasOwnProperty.call(i, r)
              ? k(
                  () => ((l = u.getAliases()), s(i[r])),
                  (s) => {
                    i[r] = s;
                    let a = u.getInternalMethods().getParserConfiguration()[
                      'strip-aliased'
                    ];
                    if (l[r] && !0 !== a) for (let a of l[r]) i[a] = s;
                    return i;
                  },
                  (r) => {
                    throw new a(r.message);
                  },
                )
              : i;
          }, r),
          this
        );
      }
      conflicts(r, s) {
        return (
          y('<string|object> [string|array]', [r, s], arguments.length),
          q(this, ti, 'f').conflicts(r, s),
          this
        );
      }
      config(r = 'config', s, i) {
        return (
          y(
            '[object|string] [string|function] [function]',
            [r, s, i],
            arguments.length,
          ),
          'object' != typeof r || Array.isArray(r)
            ? ('function' == typeof s && ((i = s), (s = void 0)),
              this.describe(
                r,
                s ||
                  q(this, tt, 'f').deferY18nLookup('Path to JSON config file'),
              ),
              (Array.isArray(r) ? r : [r]).forEach((r) => {
                q(this, eJ, 'f').config[r] = i || !0;
              }))
            : ((r = p(
                r,
                q(this, eP, 'f'),
                this[Y]()['deep-merge-config'] || !1,
                q(this, e9, 'f'),
              )),
              (q(this, eJ, 'f').configObjects = (
                q(this, eJ, 'f').configObjects || []
              ).concat(r))),
          this
        );
      }
      completion(r, s, i) {
        return (
          y(
            '[string] [string|boolean|function] [function]',
            [r, s, i],
            arguments.length,
          ),
          'function' == typeof s && ((i = s), (s = void 0)),
          C(this, eL, r || q(this, eL, 'f') || 'completion', 'f'),
          s || !1 === s || (s = 'generate completion script'),
          this.command(q(this, eL, 'f'), s),
          i && q(this, eN, 'f').registerFunction(i),
          this
        );
      }
      command(r, s, i, a, u, l) {
        return (
          y(
            '<string|array|object> [string|boolean] [function|object] [function] [array] [boolean|string]',
            [r, s, i, a, u, l],
            arguments.length,
          ),
          q(this, eM, 'f').addHandler(r, s, i, a, u, l),
          this
        );
      }
      commands(r, s, i, a, u, l) {
        return this.command(r, s, i, a, u, l);
      }
      commandDir(r, s) {
        y('<string> [object]', [r, s], arguments.length);
        let i = q(this, eQ, 'f') || q(this, e9, 'f').require;
        return (
          q(this, eM, 'f').addDirectory(
            r,
            i,
            q(this, e9, 'f').getCallerFile(),
            s,
          ),
          this
        );
      }
      count(r) {
        return (
          y('<array|string>', [r], arguments.length),
          this[et]('count', r),
          this[eE](r),
          this
        );
      }
      default(r, s, i) {
        return (
          y('<object|string|array> [*] [string]', [r, s, i], arguments.length),
          i &&
            (D(r, q(this, e9, 'f')),
            (q(this, eJ, 'f').defaultDescription[r] = i)),
          'function' == typeof s &&
            (D(r, q(this, e9, 'f')),
            q(this, eJ, 'f').defaultDescription[r] ||
              (q(this, eJ, 'f').defaultDescription[r] = q(
                this,
                tt,
                'f',
              ).functionDescription(s)),
            (s = s.call())),
          this[er](this.default.bind(this), 'default', r, s),
          this
        );
      }
      defaults(r, s, i) {
        return this.default(r, s, i);
      }
      demandCommand(r = 1, s, i, a) {
        return (
          y(
            '[number] [number|string] [string|null|undefined] [string|null|undefined]',
            [r, s, i, a],
            arguments.length,
          ),
          'number' != typeof s && ((i = s), (s = 1 / 0)),
          this.global('_', !1),
          (q(this, eJ, 'f').demandedCommands._ = {
            min: r,
            max: s,
            minMsg: i,
            maxMsg: a,
          }),
          this
        );
      }
      demand(r, s, i) {
        return (
          Array.isArray(s)
            ? (s.forEach((r) => {
                g(i, !0, q(this, e9, 'f')), this.demandOption(r, i);
              }),
              (s = 1 / 0))
            : 'number' != typeof s && ((i = s), (s = 1 / 0)),
          'number' == typeof r
            ? (g(i, !0, q(this, e9, 'f')), this.demandCommand(r, s, i, i))
            : Array.isArray(r)
            ? r.forEach((r) => {
                g(i, !0, q(this, e9, 'f')), this.demandOption(r, i);
              })
            : 'string' == typeof i
            ? this.demandOption(r, i)
            : (!0 !== i && void 0 !== i) || this.demandOption(r),
          this
        );
      }
      demandOption(r, s) {
        return (
          y('<object|string|array> [string]', [r, s], arguments.length),
          this[er](this.demandOption.bind(this), 'demandedOptions', r, s),
          this
        );
      }
      deprecateOption(r, s) {
        return (
          y('<string> [string|boolean]', [r, s], arguments.length),
          (q(this, eJ, 'f').deprecatedOptions[r] = s),
          this
        );
      }
      describe(r, s) {
        return (
          y('<object|string|array> [string]', [r, s], arguments.length),
          this[ea](r, !0),
          q(this, tt, 'f').describe(r, s),
          this
        );
      }
      detectLocale(r) {
        return y('<boolean>', [r], arguments.length), C(this, e$, r, 'f'), this;
      }
      env(r) {
        return (
          y('[string|boolean]', [r], arguments.length),
          !1 === r
            ? delete q(this, eJ, 'f').envPrefix
            : (q(this, eJ, 'f').envPrefix = r || ''),
          this
        );
      }
      epilogue(r) {
        return (
          y('<string>', [r], arguments.length), q(this, tt, 'f').epilog(r), this
        );
      }
      epilog(r) {
        return this.epilogue(r);
      }
      example(r, s) {
        return (
          y('<string|array> [string]', [r, s], arguments.length),
          Array.isArray(r)
            ? r.forEach((r) => this.example(...r))
            : q(this, tt, 'f').example(r, s),
          this
        );
      }
      exit(r, s) {
        C(this, eV, !0, 'f'),
          C(this, ez, s, 'f'),
          q(this, eR, 'f') && q(this, e9, 'f').process.exit(r);
      }
      exitProcess(r = !0) {
        return y('[boolean]', [r], arguments.length), C(this, eR, r, 'f'), this;
      }
      fail(r) {
        if (
          (y('<function|boolean>', [r], arguments.length),
          'boolean' == typeof r && !1 !== r)
        )
          throw new a(
            "Invalid first argument. Expected function or boolean 'false'",
          );
        return q(this, tt, 'f').failFn(r), this;
      }
      getAliases() {
        return this.parsed ? this.parsed.aliases : {};
      }
      async getCompletion(r, s) {
        return (
          y('<array> [function]', [r, s], arguments.length),
          s
            ? q(this, eN, 'f').getCompletion(r, s)
            : new Promise((s, i) => {
                q(this, eN, 'f').getCompletion(r, (r, a) => {
                  r ? i(r) : s(a);
                });
              })
        );
      }
      getDemandedOptions() {
        return y([], 0), q(this, eJ, 'f').demandedOptions;
      }
      getDemandedCommands() {
        return y([], 0), q(this, eJ, 'f').demandedCommands;
      }
      getDeprecatedOptions() {
        return y([], 0), q(this, eJ, 'f').deprecatedOptions;
      }
      getDetectLocale() {
        return q(this, e$, 'f');
      }
      getExitProcess() {
        return q(this, eR, 'f');
      }
      getGroups() {
        return Object.assign({}, q(this, eG, 'f'), q(this, e8, 'f'));
      }
      getHelp() {
        if ((C(this, eV, !0, 'f'), !q(this, tt, 'f').hasCachedHelpMessage())) {
          if (!this.parsed) {
            let r = this[ex](q(this, e6, 'f'), void 0, void 0, 0, !0);
            if (c(r)) return r.then(() => q(this, tt, 'f').help());
          }
          let r = q(this, eM, 'f').runDefaultBuilderOn(this);
          if (c(r)) return r.then(() => q(this, tt, 'f').help());
        }
        return Promise.resolve(q(this, tt, 'f').help());
      }
      getOptions() {
        return q(this, eJ, 'f');
      }
      getStrict() {
        return q(this, e4, 'f');
      }
      getStrictCommands() {
        return q(this, e5, 'f');
      }
      getStrictOptions() {
        return q(this, te, 'f');
      }
      global(r, s) {
        return (
          y('<string|array> [boolean]', [r, s], arguments.length),
          (r = [].concat(r)),
          !1 !== s
            ? (q(this, eJ, 'f').local = q(this, eJ, 'f').local.filter(
                (s) => -1 === r.indexOf(s),
              ))
            : r.forEach((r) => {
                q(this, eJ, 'f').local.includes(r) ||
                  q(this, eJ, 'f').local.push(r);
              }),
          this
        );
      }
      group(r, s) {
        y('<string|array> <string>', [r, s], arguments.length);
        let i = q(this, e8, 'f')[s] || q(this, eG, 'f')[s];
        q(this, e8, 'f')[s] && delete q(this, e8, 'f')[s];
        let a = {};
        return (
          (q(this, eG, 'f')[s] = (i || [])
            .concat(r)
            .filter((r) => !a[r] && (a[r] = !0))),
          this
        );
      }
      hide(r) {
        return (
          y('<string>', [r], arguments.length),
          q(this, eJ, 'f').hiddenOptions.push(r),
          this
        );
      }
      implies(r, s) {
        return (
          y('<string|object> [number|string|array]', [r, s], arguments.length),
          q(this, ti, 'f').implies(r, s),
          this
        );
      }
      locale(r) {
        return (
          y('[string]', [r], arguments.length),
          void 0 === r
            ? (this[J](), q(this, e9, 'f').y18n.getLocale())
            : (C(this, e$, !1, 'f'), q(this, e9, 'f').y18n.setLocale(r), this)
        );
      }
      middleware(r, s, i) {
        return q(this, eU, 'f').addMiddleware(r, !!s, i);
      }
      nargs(r, s) {
        return (
          y('<string|object|array> [number]', [r, s], arguments.length),
          this[er](this.nargs.bind(this), 'narg', r, s),
          this
        );
      }
      normalize(r) {
        return (
          y('<array|string>', [r], arguments.length),
          this[et]('normalize', r),
          this
        );
      }
      number(r) {
        return (
          y('<array|string>', [r], arguments.length),
          this[et]('number', r),
          this[eE](r),
          this
        );
      }
      option(r, s) {
        if (
          (y('<string|object> [object]', [r, s], arguments.length),
          'object' == typeof r)
        )
          Object.keys(r).forEach((s) => {
            this.options(s, r[s]);
          });
        else {
          'object' != typeof s && (s = {}),
            this[eE](r),
            q(this, ts, 'f') &&
              ('version' === r ||
                'version' === (null == s ? void 0 : s.alias)) &&
              this[V](
                '"version" is a reserved word.\nPlease do one of the following:\n- Disable version with `yargs.version(false)` if using "version" as an option\n- Use the built-in `yargs.version` method instead (if applicable)\n- Use a different option key\nhttps://yargs.js.org/docs/#api-reference-version',
                void 0,
                'versionWarning',
              ),
            (q(this, eJ, 'f').key[r] = !0),
            s.alias && this.alias(r, s.alias);
          let i = s.deprecate || s.deprecated;
          i && this.deprecateOption(r, i);
          let a = s.demand || s.required || s.require;
          a && this.demand(r, a),
            s.demandOption &&
              this.demandOption(
                r,
                'string' == typeof s.demandOption ? s.demandOption : void 0,
              ),
            s.conflicts && this.conflicts(r, s.conflicts),
            'default' in s && this.default(r, s.default),
            void 0 !== s.implies && this.implies(r, s.implies),
            void 0 !== s.nargs && this.nargs(r, s.nargs),
            s.config && this.config(r, s.configParser),
            s.normalize && this.normalize(r),
            s.choices && this.choices(r, s.choices),
            s.coerce && this.coerce(r, s.coerce),
            s.group && this.group(r, s.group),
            (s.boolean || 'boolean' === s.type) &&
              (this.boolean(r), s.alias && this.boolean(s.alias)),
            (s.array || 'array' === s.type) &&
              (this.array(r), s.alias && this.array(s.alias)),
            (s.number || 'number' === s.type) &&
              (this.number(r), s.alias && this.number(s.alias)),
            (s.string || 'string' === s.type) &&
              (this.string(r), s.alias && this.string(s.alias)),
            (s.count || 'count' === s.type) && this.count(r),
            'boolean' == typeof s.global && this.global(r, s.global),
            s.defaultDescription &&
              (q(this, eJ, 'f').defaultDescription[r] = s.defaultDescription),
            s.skipValidation && this.skipValidation(r);
          let u = s.describe || s.description || s.desc,
            l = q(this, tt, 'f').getDescriptions();
          (Object.prototype.hasOwnProperty.call(l, r) &&
            'string' != typeof u) ||
            this.describe(r, u),
            s.hidden && this.hide(r),
            s.requiresArg && this.requiresArg(r);
        }
        return this;
      }
      options(r, s) {
        return this.option(r, s);
      }
      parse(r, s, i) {
        y(
          '[string|array] [function|boolean|object] [function]',
          [r, s, i],
          arguments.length,
        ),
          this[H](),
          void 0 === r && (r = q(this, e6, 'f')),
          'object' == typeof s && (C(this, e1, s, 'f'), (s = i)),
          'function' == typeof s && (C(this, e0, s, 'f'), (s = !1)),
          s || C(this, e6, r, 'f'),
          q(this, e0, 'f') && C(this, eR, !1, 'f');
        let a = this[ex](r, !!s),
          u = this.parsed;
        return (
          q(this, eN, 'f').setParsed(this.parsed),
          c(a)
            ? a
                .then(
                  (r) => (
                    q(this, e0, 'f') &&
                      q(this, e0, 'f').call(
                        this,
                        q(this, ez, 'f'),
                        r,
                        q(this, eZ, 'f'),
                      ),
                    r
                  ),
                )
                .catch((r) => {
                  throw (
                    (q(this, e0, 'f') &&
                      q(this, e0, 'f')(r, this.parsed.argv, q(this, eZ, 'f')),
                    r)
                  );
                })
                .finally(() => {
                  this[eu](), (this.parsed = u);
                })
            : (q(this, e0, 'f') &&
                q(this, e0, 'f').call(
                  this,
                  q(this, ez, 'f'),
                  a,
                  q(this, eZ, 'f'),
                ),
              this[eu](),
              (this.parsed = u),
              a)
        );
      }
      parseAsync(r, s, i) {
        let a = this.parse(r, s, i);
        return c(a) ? a : Promise.resolve(a);
      }
      parseSync(r, s, i) {
        let u = this.parse(r, s, i);
        if (c(u))
          throw new a(
            '.parseSync() must not be used with asynchronous builders, handlers, or middleware',
          );
        return u;
      }
      parserConfiguration(r) {
        return y('<object>', [r], arguments.length), C(this, eX, r, 'f'), this;
      }
      pkgConf(r, s) {
        y('<string> [string]', [r, s], arguments.length);
        let i = null,
          a = this[ee](s || q(this, eP, 'f'));
        return (
          a[r] &&
            'object' == typeof a[r] &&
            ((i = p(
              a[r],
              s || q(this, eP, 'f'),
              this[Y]()['deep-merge-config'] || !1,
              q(this, e9, 'f'),
            )),
            (q(this, eJ, 'f').configObjects = (
              q(this, eJ, 'f').configObjects || []
            ).concat(i))),
          this
        );
      }
      positional(r, s) {
        y('<string> <object>', [r, s], arguments.length);
        let i = [
          'default',
          'defaultDescription',
          'implies',
          'normalize',
          'choices',
          'conflicts',
          'coerce',
          'type',
          'describe',
          'desc',
          'description',
          'alias',
        ];
        s = x(
          s,
          (r, s) =>
            !('type' === r && !['string', 'number', 'boolean'].includes(s)) &&
            i.includes(r),
        );
        let a = q(this, eB, 'f').fullCommands[
            q(this, eB, 'f').fullCommands.length - 1
          ],
          u = a
            ? q(this, eM, 'f').cmdToParseOptions(a)
            : { array: [], alias: {}, default: {}, demand: {} };
        return (
          b(u).forEach((i) => {
            let a = u[i];
            Array.isArray(a)
              ? -1 !== a.indexOf(r) && (s[i] = !0)
              : !a[r] || i in s || (s[i] = a[r]);
          }),
          this.group(r, q(this, tt, 'f').getPositionalGroupName()),
          this.option(r, s)
        );
      }
      recommendCommands(r = !0) {
        return y('[boolean]', [r], arguments.length), C(this, e7, r, 'f'), this;
      }
      required(r, s, i) {
        return this.demand(r, s, i);
      }
      require(r, s, i) {
        return this.demand(r, s, i);
      }
      requiresArg(r) {
        return (
          y('<array|string|object> [number]', [r], arguments.length),
          ('string' == typeof r && q(this, eJ, 'f').narg[r]) ||
            this[er](this.requiresArg.bind(this), 'narg', r, NaN),
          this
        );
      }
      showCompletionScript(r, s) {
        return (
          y('[string] [string]', [r, s], arguments.length),
          (r = r || this.$0),
          q(this, eY, 'f').log(
            q(this, eN, 'f').generateCompletionScript(
              r,
              s || q(this, eL, 'f') || 'completion',
            ),
          ),
          this
        );
      }
      showHelp(r) {
        if (
          (y('[string|function]', [r], arguments.length),
          C(this, eV, !0, 'f'),
          !q(this, tt, 'f').hasCachedHelpMessage())
        ) {
          if (!this.parsed) {
            let s = this[ex](q(this, e6, 'f'), void 0, void 0, 0, !0);
            if (c(s))
              return (
                s.then(() => {
                  q(this, tt, 'f').showHelp(r);
                }),
                this
              );
          }
          let s = q(this, eM, 'f').runDefaultBuilderOn(this);
          if (c(s))
            return (
              s.then(() => {
                q(this, tt, 'f').showHelp(r);
              }),
              this
            );
        }
        return q(this, tt, 'f').showHelp(r), this;
      }
      scriptName(r) {
        return (this.customScriptName = !0), (this.$0 = r), this;
      }
      showHelpOnFail(r, s) {
        return (
          y('[boolean|string] [string]', [r, s], arguments.length),
          q(this, tt, 'f').showHelpOnFail(r, s),
          this
        );
      }
      showVersion(r) {
        return (
          y('[string|function]', [r], arguments.length),
          q(this, tt, 'f').showVersion(r),
          this
        );
      }
      skipValidation(r) {
        return (
          y('<array|string>', [r], arguments.length),
          this[et]('skipValidation', r),
          this
        );
      }
      strict(r) {
        return (
          y('[boolean]', [r], arguments.length),
          C(this, e4, !1 !== r, 'f'),
          this
        );
      }
      strictCommands(r) {
        return (
          y('[boolean]', [r], arguments.length),
          C(this, e5, !1 !== r, 'f'),
          this
        );
      }
      strictOptions(r) {
        return (
          y('[boolean]', [r], arguments.length),
          C(this, te, !1 !== r, 'f'),
          this
        );
      }
      string(r) {
        return (
          y('<array|string>', [r], arguments.length),
          this[et]('string', r),
          this[eE](r),
          this
        );
      }
      terminalWidth() {
        return y([], 0), q(this, e9, 'f').process.stdColumns;
      }
      updateLocale(r) {
        return this.updateStrings(r);
      }
      updateStrings(r) {
        return (
          y('<object>', [r], arguments.length),
          C(this, e$, !1, 'f'),
          q(this, e9, 'f').y18n.updateLocale(r),
          this
        );
      }
      usage(r, s, i, u) {
        if (
          (y(
            '<string|null|undefined> [string|boolean] [function|object] [function]',
            [r, s, i, u],
            arguments.length,
          ),
          void 0 !== s)
        ) {
          if ((g(r, null, q(this, e9, 'f')), (r || '').match(/^\$0( |$)/)))
            return this.command(r, s, i, u);
          throw new a(
            '.usage() description must start with $0 if being used as alias for .command()',
          );
        }
        return q(this, tt, 'f').usage(r), this;
      }
      usageConfiguration(r) {
        return y('<object>', [r], arguments.length), C(this, tr, r, 'f'), this;
      }
      version(r, s, i) {
        let a = 'version';
        if (
          (y('[boolean|string] [string] [string]', [r, s, i], arguments.length),
          q(this, ts, 'f') &&
            (this[G](q(this, ts, 'f')),
            q(this, tt, 'f').version(void 0),
            C(this, ts, null, 'f')),
          0 == arguments.length)
        )
          (i = this[Q]()), (r = a);
        else if (1 == arguments.length) {
          if (!1 === r) return this;
          (i = r), (r = a);
        } else 2 == arguments.length && ((i = s), (s = void 0));
        return (
          C(this, ts, 'string' == typeof r ? r : a, 'f'),
          (s = s || q(this, tt, 'f').deferY18nLookup('Show version number')),
          q(this, tt, 'f').version(i || void 0),
          this.boolean(q(this, ts, 'f')),
          this.describe(q(this, ts, 'f'), s),
          this
        );
      }
      wrap(r) {
        return (
          y('<number|null|undefined>', [r], arguments.length),
          q(this, tt, 'f').wrap(r),
          this
        );
      }
      [((eM = new WeakMap()),
      (eP = new WeakMap()),
      (eB = new WeakMap()),
      (eN = new WeakMap()),
      (eL = new WeakMap()),
      (eT = new WeakMap()),
      (ez = new WeakMap()),
      (e$ = new WeakMap()),
      (eI = new WeakMap()),
      (eR = new WeakMap()),
      (eW = new WeakMap()),
      (eU = new WeakMap()),
      (eG = new WeakMap()),
      (eV = new WeakMap()),
      (eH = new WeakMap()),
      (eK = new WeakMap()),
      (eY = new WeakMap()),
      (eZ = new WeakMap()),
      (eJ = new WeakMap()),
      (eQ = new WeakMap()),
      (eX = new WeakMap()),
      (e0 = new WeakMap()),
      (e1 = new WeakMap()),
      (e3 = new WeakMap()),
      (e8 = new WeakMap()),
      (e6 = new WeakMap()),
      (e7 = new WeakMap()),
      (e9 = new WeakMap()),
      (e4 = new WeakMap()),
      (e5 = new WeakMap()),
      (te = new WeakMap()),
      (tt = new WeakMap()),
      (tr = new WeakMap()),
      (ts = new WeakMap()),
      (ti = new WeakMap()),
      W)](r) {
        if (!r._ || !r['--']) return r;
        r._.push.apply(r._, r['--']);
        try {
          delete r['--'];
        } catch (r) {}
        return r;
      }
      [U]() {
        return {
          log: (...r) => {
            this[ec]() || console.log(...r),
              C(this, eV, !0, 'f'),
              q(this, eZ, 'f').length &&
                C(this, eZ, q(this, eZ, 'f') + '\n', 'f'),
              C(this, eZ, q(this, eZ, 'f') + r.join(' '), 'f');
          },
          error: (...r) => {
            this[ec]() || console.error(...r),
              C(this, eV, !0, 'f'),
              q(this, eZ, 'f').length &&
                C(this, eZ, q(this, eZ, 'f') + '\n', 'f'),
              C(this, eZ, q(this, eZ, 'f') + r.join(' '), 'f');
          },
        };
      }
      [G](r) {
        b(q(this, eJ, 'f')).forEach((s) => {
          if ('configObjects' === s) return;
          let i = q(this, eJ, 'f')[s];
          Array.isArray(i)
            ? i.includes(r) && i.splice(i.indexOf(r), 1)
            : 'object' == typeof i && delete i[r];
        }),
          delete q(this, tt, 'f').getDescriptions()[r];
      }
      [V](r, s, i) {
        q(this, eI, 'f')[i] ||
          (q(this, e9, 'f').process.emitWarning(r, s),
          (q(this, eI, 'f')[i] = !0));
      }
      [H]() {
        q(this, eW, 'f').push({
          options: q(this, eJ, 'f'),
          configObjects: q(this, eJ, 'f').configObjects.slice(0),
          exitProcess: q(this, eR, 'f'),
          groups: q(this, eG, 'f'),
          strict: q(this, e4, 'f'),
          strictCommands: q(this, e5, 'f'),
          strictOptions: q(this, te, 'f'),
          completionCommand: q(this, eL, 'f'),
          output: q(this, eZ, 'f'),
          exitError: q(this, ez, 'f'),
          hasOutput: q(this, eV, 'f'),
          parsed: this.parsed,
          parseFn: q(this, e0, 'f'),
          parseContext: q(this, e1, 'f'),
        }),
          q(this, tt, 'f').freeze(),
          q(this, ti, 'f').freeze(),
          q(this, eM, 'f').freeze(),
          q(this, eU, 'f').freeze();
      }
      [K]() {
        let r = '';
        return (
          (r = (
            /\b(node|iojs|electron)(\.exe)?$/.test(
              q(this, e9, 'f').process.argv()[0],
            )
              ? q(this, e9, 'f').process.argv().slice(1, 2)
              : q(this, e9, 'f').process.argv().slice(0, 1)
          )
            .map((r) => {
              let s = this[eD](q(this, eP, 'f'), r);
              return r.match(/^(\/|([a-zA-Z]:)?\\)/) && s.length < r.length
                ? s
                : r;
            })
            .join(' ')
            .trim()),
          q(this, e9, 'f').getEnv('_') &&
            q(this, e9, 'f').getProcessArgvBin() ===
              q(this, e9, 'f').getEnv('_') &&
            (r = q(this, e9, 'f')
              .getEnv('_')
              .replace(
                `${q(this, e9, 'f').path.dirname(
                  q(this, e9, 'f').process.execPath(),
                )}/`,
                '',
              )),
          r
        );
      }
      [Y]() {
        return q(this, eX, 'f');
      }
      [Z]() {
        return q(this, tr, 'f');
      }
      [J]() {
        if (!q(this, e$, 'f')) return;
        let r =
          q(this, e9, 'f').getEnv('LC_ALL') ||
          q(this, e9, 'f').getEnv('LC_MESSAGES') ||
          q(this, e9, 'f').getEnv('LANG') ||
          q(this, e9, 'f').getEnv('LANGUAGE') ||
          'en_US';
        this.locale(r.replace(/[.:].*/, ''));
      }
      [Q]() {
        return this[ee]().version || 'unknown';
      }
      [X](r) {
        let s = r['--'] ? r['--'] : r._;
        for (let r, i = 0; void 0 !== (r = s[i]); i++)
          q(this, e9, 'f').Parser.looksLikeNumber(r) &&
            Number.isSafeInteger(Math.floor(parseFloat(`${r}`))) &&
            (s[i] = Number(r));
        return r;
      }
      [ee](r) {
        let s = r || '*';
        if (q(this, e3, 'f')[s]) return q(this, e3, 'f')[s];
        let i = {};
        try {
          let s = r || q(this, e9, 'f').mainFilename;
          !r &&
            q(this, e9, 'f').path.extname(s) &&
            (s = q(this, e9, 'f').path.dirname(s));
          let a = q(this, e9, 'f').findUp(s, (r, s) =>
            s.includes('package.json') ? 'package.json' : void 0,
          );
          g(a, void 0, q(this, e9, 'f')),
            (i = JSON.parse(q(this, e9, 'f').readFileSync(a, 'utf8')));
        } catch (r) {}
        return (q(this, e3, 'f')[s] = i || {}), q(this, e3, 'f')[s];
      }
      [et](r, s) {
        (s = [].concat(s)).forEach((s) => {
          (s = this[en](s)), q(this, eJ, 'f')[r].push(s);
        });
      }
      [er](r, s, i, a) {
        this[ei](r, s, i, a, (r, s, i) => {
          q(this, eJ, 'f')[r][s] = i;
        });
      }
      [es](r, s, i, a) {
        this[ei](r, s, i, a, (r, s, i) => {
          q(this, eJ, 'f')[r][s] = (q(this, eJ, 'f')[r][s] || []).concat(i);
        });
      }
      [ei](r, s, i, a, u) {
        if (Array.isArray(i))
          i.forEach((s) => {
            r(s, a);
          });
        else {
          var l;
          if (((l = i), 'object' == typeof l)) for (let s of b(i)) r(s, i[s]);
          else u(s, this[en](i), a);
        }
      }
      [en](r) {
        return '__proto__' === r ? '___proto___' : r;
      }
      [ea](r, s) {
        return this[er](this[ea].bind(this), 'key', r, s), this;
      }
      [eu]() {
        var r, s, i, a, u, l, p, o, d, m, y, h;
        let f;
        let c = q(this, eW, 'f').pop();
        g(c, void 0, q(this, e9, 'f')),
          (r = this),
          (s = this),
          (i = this),
          (a = this),
          (u = this),
          (l = this),
          (p = this),
          (o = this),
          (d = this),
          (m = this),
          (y = this),
          (h = this),
          ({
            options: {
              set value(e) {
                C(r, eJ, e, 'f');
              },
            }.value,
            configObjects: f,
            exitProcess: {
              set value(t) {
                C(s, eR, t, 'f');
              },
            }.value,
            groups: {
              set value(t) {
                C(i, eG, t, 'f');
              },
            }.value,
            output: {
              set value(t) {
                C(a, eZ, t, 'f');
              },
            }.value,
            exitError: {
              set value(t) {
                C(u, ez, t, 'f');
              },
            }.value,
            hasOutput: {
              set value(t) {
                C(l, eV, t, 'f');
              },
            }.value,
            parsed: this.parsed,
            strict: {
              set value(t) {
                C(p, e4, t, 'f');
              },
            }.value,
            strictCommands: {
              set value(t) {
                C(o, e5, t, 'f');
              },
            }.value,
            strictOptions: {
              set value(t) {
                C(d, te, t, 'f');
              },
            }.value,
            completionCommand: {
              set value(t) {
                C(m, eL, t, 'f');
              },
            }.value,
            parseFn: {
              set value(t) {
                C(y, e0, t, 'f');
              },
            }.value,
            parseContext: {
              set value(t) {
                C(h, e1, t, 'f');
              },
            }.value,
          } = c),
          (q(this, eJ, 'f').configObjects = f),
          q(this, tt, 'f').unfreeze(),
          q(this, ti, 'f').unfreeze(),
          q(this, eM, 'f').unfreeze(),
          q(this, eU, 'f').unfreeze();
      }
      [el](r, s) {
        return k(s, (s) => (r(s), s));
      }
      getInternalMethods() {
        return {
          getCommandInstance: this[ep].bind(this),
          getContext: this[eo].bind(this),
          getHasOutput: this[ed].bind(this),
          getLoggerInstance: this[em].bind(this),
          getParseContext: this[ey].bind(this),
          getParserConfiguration: this[Y].bind(this),
          getUsageConfiguration: this[Z].bind(this),
          getUsageInstance: this[eh].bind(this),
          getValidationInstance: this[ef].bind(this),
          hasParseCallback: this[ec].bind(this),
          isGlobalContext: this[eg].bind(this),
          postProcess: this[e_].bind(this),
          reset: this[eb].bind(this),
          runValidation: this[ev].bind(this),
          runYargsParserAndExecuteCommands: this[ex].bind(this),
          setHasOutput: this[ew].bind(this),
        };
      }
      [ep]() {
        return q(this, eM, 'f');
      }
      [eo]() {
        return q(this, eB, 'f');
      }
      [ed]() {
        return q(this, eV, 'f');
      }
      [em]() {
        return q(this, eY, 'f');
      }
      [ey]() {
        return q(this, e1, 'f') || {};
      }
      [eh]() {
        return q(this, tt, 'f');
      }
      [ef]() {
        return q(this, ti, 'f');
      }
      [ec]() {
        return !!q(this, e0, 'f');
      }
      [eg]() {
        return q(this, eK, 'f');
      }
      [e_](r, s, i, a) {
        return (
          i ||
            c(r) ||
            (s || (r = this[W](r)),
            (this[Y]()['parse-positional-numbers'] ||
              void 0 === this[Y]()['parse-positional-numbers']) &&
              (r = this[X](r)),
            a && (r = S(r, this, q(this, eU, 'f').getMiddleware(), !1))),
          r
        );
      }
      [eb](r = {}) {
        C(this, eJ, q(this, eJ, 'f') || {}, 'f');
        let s = {};
        (s.local = q(this, eJ, 'f').local || []),
          (s.configObjects = q(this, eJ, 'f').configObjects || []);
        let i = {};
        return (
          s.local.forEach((s) => {
            (i[s] = !0),
              (r[s] || []).forEach((r) => {
                i[r] = !0;
              });
          }),
          Object.assign(
            q(this, e8, 'f'),
            Object.keys(q(this, eG, 'f')).reduce((r, s) => {
              let a = q(this, eG, 'f')[s].filter((r) => !(r in i));
              return a.length > 0 && (r[s] = a), r;
            }, {}),
          ),
          C(this, eG, {}, 'f'),
          [
            'array',
            'boolean',
            'string',
            'skipValidation',
            'count',
            'normalize',
            'number',
            'hiddenOptions',
          ].forEach((r) => {
            s[r] = (q(this, eJ, 'f')[r] || []).filter((r) => !i[r]);
          }),
          [
            'narg',
            'key',
            'alias',
            'default',
            'defaultDescription',
            'config',
            'choices',
            'demandedOptions',
            'demandedCommands',
            'deprecatedOptions',
          ].forEach((r) => {
            s[r] = x(q(this, eJ, 'f')[r], (r) => !i[r]);
          }),
          (s.envPrefix = q(this, eJ, 'f').envPrefix),
          C(this, eJ, s, 'f'),
          C(
            this,
            tt,
            q(this, tt, 'f')
              ? q(this, tt, 'f').reset(i)
              : N(this, q(this, e9, 'f')),
            'f',
          ),
          C(
            this,
            ti,
            q(this, ti, 'f')
              ? q(this, ti, 'f').reset(i)
              : (function (r, s, i) {
                  let a = i.y18n.__,
                    u = i.y18n.__n,
                    l = {
                      nonOptionCount: function (i) {
                        let a = r.getDemandedCommands(),
                          l =
                            i._.length +
                            (i['--'] ? i['--'].length : 0) -
                            r.getInternalMethods().getContext().commands.length;
                        a._ &&
                          (l < a._.min || l > a._.max) &&
                          (l < a._.min
                            ? void 0 !== a._.minMsg
                              ? s.fail(
                                  a._.minMsg
                                    ? a._.minMsg
                                        .replace(/\$0/g, l.toString())
                                        .replace(/\$1/, a._.min.toString())
                                    : null,
                                )
                              : s.fail(
                                  u(
                                    'Not enough non-option arguments: got %s, need at least %s',
                                    'Not enough non-option arguments: got %s, need at least %s',
                                    l,
                                    l.toString(),
                                    a._.min.toString(),
                                  ),
                                )
                            : l > a._.max &&
                              (void 0 !== a._.maxMsg
                                ? s.fail(
                                    a._.maxMsg
                                      ? a._.maxMsg
                                          .replace(/\$0/g, l.toString())
                                          .replace(/\$1/, a._.max.toString())
                                      : null,
                                  )
                                : s.fail(
                                    u(
                                      'Too many non-option arguments: got %s, maximum of %s',
                                      'Too many non-option arguments: got %s, maximum of %s',
                                      l,
                                      l.toString(),
                                      a._.max.toString(),
                                    ),
                                  )));
                      },
                      positionalCount: function (r, i) {
                        i < r &&
                          s.fail(
                            u(
                              'Not enough non-option arguments: got %s, need at least %s',
                              'Not enough non-option arguments: got %s, need at least %s',
                              i,
                              i + '',
                              r + '',
                            ),
                          );
                      },
                      requiredArguments: function (r, i) {
                        let a = null;
                        for (let s of Object.keys(i))
                          (Object.prototype.hasOwnProperty.call(r, s) &&
                            void 0 !== r[s]) ||
                            ((a = a || {})[s] = i[s]);
                        if (a) {
                          let r = [];
                          for (let s of Object.keys(a)) {
                            let i = a[s];
                            i && 0 > r.indexOf(i) && r.push(i);
                          }
                          let i = r.length
                            ? `
${r.join('\n')}`
                            : '';
                          s.fail(
                            u(
                              'Missing required argument: %s',
                              'Missing required arguments: %s',
                              Object.keys(a).length,
                              Object.keys(a).join(', ') + i,
                            ),
                          );
                        }
                      },
                      unknownArguments: function (i, a, p, o, d = !0) {
                        var m;
                        let y = r
                            .getInternalMethods()
                            .getCommandInstance()
                            .getCommands(),
                          h = [],
                          f = r.getInternalMethods().getContext();
                        if (
                          (Object.keys(i).forEach((s) => {
                            R.includes(s) ||
                              Object.prototype.hasOwnProperty.call(p, s) ||
                              Object.prototype.hasOwnProperty.call(
                                r.getInternalMethods().getParseContext(),
                                s,
                              ) ||
                              l.isValidAndSomeAliasIsNotNew(s, a) ||
                              h.push(s);
                          }),
                          d &&
                            (f.commands.length > 0 || y.length > 0 || o) &&
                            i._.slice(f.commands.length).forEach((r) => {
                              y.includes('' + r) || h.push('' + r);
                            }),
                          d)
                        ) {
                          let s =
                              (null === (m = r.getDemandedCommands()._) ||
                              void 0 === m
                                ? void 0
                                : m.max) || 0,
                            a = f.commands.length + s;
                          a < i._.length &&
                            i._.slice(a).forEach((r) => {
                              (r = String(r)),
                                f.commands.includes(r) ||
                                  h.includes(r) ||
                                  h.push(r);
                            });
                        }
                        h.length &&
                          s.fail(
                            u(
                              'Unknown argument: %s',
                              'Unknown arguments: %s',
                              h.length,
                              h
                                .map((r) => (r.trim() ? r : `"${r}"`))
                                .join(', '),
                            ),
                          );
                      },
                      unknownCommands: function (i) {
                        let a = r
                            .getInternalMethods()
                            .getCommandInstance()
                            .getCommands(),
                          l = [],
                          p = r.getInternalMethods().getContext();
                        return (
                          (p.commands.length > 0 || a.length > 0) &&
                            i._.slice(p.commands.length).forEach((r) => {
                              a.includes('' + r) || l.push('' + r);
                            }),
                          l.length > 0 &&
                            (s.fail(
                              u(
                                'Unknown command: %s',
                                'Unknown commands: %s',
                                l.length,
                                l.join(', '),
                              ),
                            ),
                            !0)
                        );
                      },
                      isValidAndSomeAliasIsNotNew: function (s, i) {
                        if (!Object.prototype.hasOwnProperty.call(i, s))
                          return !1;
                        let a = r.parsed.newAliases;
                        return [s, ...i[s]].some(
                          (r) =>
                            !Object.prototype.hasOwnProperty.call(a, r) ||
                            !a[s],
                        );
                      },
                      limitedChoices: function (i) {
                        let u = r.getOptions(),
                          l = {};
                        if (!Object.keys(u.choices).length) return;
                        Object.keys(i).forEach((r) => {
                          -1 === R.indexOf(r) &&
                            Object.prototype.hasOwnProperty.call(
                              u.choices,
                              r,
                            ) &&
                            [].concat(i[r]).forEach((s) => {
                              -1 === u.choices[r].indexOf(s) &&
                                void 0 !== s &&
                                (l[r] = (l[r] || []).concat(s));
                            });
                        });
                        let p = Object.keys(l);
                        if (!p.length) return;
                        let o = a('Invalid values:');
                        p.forEach((r) => {
                          o += `
  ${a(
    'Argument: %s, Given: %s, Choices: %s',
    r,
    s.stringifiedValues(l[r]),
    s.stringifiedValues(u.choices[r]),
  )}`;
                        }),
                          s.fail(o);
                      },
                    },
                    p = {};
                  function o(r, s) {
                    let i = Number(s);
                    return (
                      'number' == typeof (s = isNaN(i) ? s : i)
                        ? (s = r._.length >= s)
                        : s.match(/^--no-.+/)
                        ? ((s = s.match(/^--no-(.+)/)[1]),
                          (s = !Object.prototype.hasOwnProperty.call(r, s)))
                        : (s = Object.prototype.hasOwnProperty.call(r, s)),
                      s
                    );
                  }
                  (l.implies = function (s, a) {
                    y(
                      '<string|object> [array|number|string]',
                      [s, a],
                      arguments.length,
                    ),
                      'object' == typeof s
                        ? Object.keys(s).forEach((r) => {
                            l.implies(r, s[r]);
                          })
                        : (r.global(s),
                          p[s] || (p[s] = []),
                          Array.isArray(a)
                            ? a.forEach((r) => l.implies(s, r))
                            : (g(a, void 0, i), p[s].push(a)));
                  }),
                    (l.getImplied = function () {
                      return p;
                    }),
                    (l.implications = function (r) {
                      let i = [];
                      if (
                        (Object.keys(p).forEach((s) => {
                          let a = s;
                          (p[s] || []).forEach((s) => {
                            let u = a,
                              l = s;
                            (u = o(r, u)),
                              (s = o(r, s)),
                              u && !s && i.push(` ${a} -> ${l}`);
                          });
                        }),
                        i.length)
                      ) {
                        let r = `${a('Implications failed:')}
`;
                        i.forEach((s) => {
                          r += s;
                        }),
                          s.fail(r);
                      }
                    });
                  let d = {};
                  (l.conflicts = function (s, i) {
                    y(
                      '<string|object> [array|string]',
                      [s, i],
                      arguments.length,
                    ),
                      'object' == typeof s
                        ? Object.keys(s).forEach((r) => {
                            l.conflicts(r, s[r]);
                          })
                        : (r.global(s),
                          d[s] || (d[s] = []),
                          Array.isArray(i)
                            ? i.forEach((r) => l.conflicts(s, r))
                            : d[s].push(i));
                  }),
                    (l.getConflicting = () => d),
                    (l.conflicting = function (u) {
                      Object.keys(u).forEach((r) => {
                        d[r] &&
                          d[r].forEach((i) => {
                            i &&
                              void 0 !== u[r] &&
                              void 0 !== u[i] &&
                              s.fail(
                                a(
                                  'Arguments %s and %s are mutually exclusive',
                                  r,
                                  i,
                                ),
                              );
                          });
                      }),
                        r.getInternalMethods().getParserConfiguration()[
                          'strip-dashed'
                        ] &&
                          Object.keys(d).forEach((r) => {
                            d[r].forEach((l) => {
                              l &&
                                void 0 !== u[i.Parser.camelCase(r)] &&
                                void 0 !== u[i.Parser.camelCase(l)] &&
                                s.fail(
                                  a(
                                    'Arguments %s and %s are mutually exclusive',
                                    r,
                                    l,
                                  ),
                                );
                            });
                          });
                    }),
                    (l.recommendCommands = function (r, i) {
                      i = i.sort((r, s) => s.length - r.length);
                      let u = null,
                        l = 1 / 0;
                      for (let s, a = 0; void 0 !== (s = i[a]); a++) {
                        let i = I(r, s);
                        i <= 3 && i < l && ((l = i), (u = s));
                      }
                      u && s.fail(a('Did you mean %s?', u));
                    }),
                    (l.reset = function (r) {
                      return (
                        (p = x(p, (s) => !r[s])), (d = x(d, (s) => !r[s])), l
                      );
                    });
                  let m = [];
                  return (
                    (l.freeze = function () {
                      m.push({ implied: p, conflicting: d });
                    }),
                    (l.unfreeze = function () {
                      let r = m.pop();
                      g(r, void 0, i), ({ implied: p, conflicting: d } = r);
                    }),
                    l
                  );
                })(this, q(this, tt, 'f'), q(this, e9, 'f')),
            'f',
          ),
          C(
            this,
            eM,
            q(this, eM, 'f')
              ? q(this, eM, 'f').reset()
              : (function (r, s, i, a) {
                  return new A(r, s, i, a);
                })(
                  q(this, tt, 'f'),
                  q(this, ti, 'f'),
                  q(this, eU, 'f'),
                  q(this, e9, 'f'),
                ),
            'f',
          ),
          q(this, eN, 'f') ||
            C(
              this,
              eN,
              (function (r, s, i, a) {
                return new $(r, s, i, a);
              })(this, q(this, tt, 'f'), q(this, eM, 'f'), q(this, e9, 'f')),
              'f',
            ),
          q(this, eU, 'f').reset(),
          C(this, eL, null, 'f'),
          C(this, eZ, '', 'f'),
          C(this, ez, null, 'f'),
          C(this, eV, !1, 'f'),
          (this.parsed = !1),
          this
        );
      }
      [eD](r, s) {
        return q(this, e9, 'f').path.relative(r, s);
      }
      [ex](r, s, i, u = 0, l = !1) {
        let p,
          o = !!i || l;
        (r = r || q(this, e6, 'f')),
          (q(this, eJ, 'f').__ = q(this, e9, 'f').y18n.__),
          (q(this, eJ, 'f').configuration = this[Y]());
        let d = !!q(this, eJ, 'f').configuration['populate--'],
          m = Object.assign({}, q(this, eJ, 'f').configuration, {
            'populate--': !0,
          }),
          y = q(this, e9, 'f').Parser.detailed(
            r,
            Object.assign({}, q(this, eJ, 'f'), {
              configuration: { 'parse-positional-numbers': !1, ...m },
            }),
          ),
          h = Object.assign(y.argv, q(this, e1, 'f')),
          f = y.aliases,
          g = !1,
          D = !1;
        Object.keys(h).forEach((r) => {
          r === q(this, eH, 'f') && h[r]
            ? (g = !0)
            : r === q(this, ts, 'f') && h[r] && (D = !0);
        }),
          (h.$0 = this.$0),
          (this.parsed = y),
          0 === u && q(this, tt, 'f').clearCachedHelpMessage();
        try {
          if ((this[J](), s)) return this[e_](h, d, !!i, !1);
          q(this, eH, 'f') &&
            [q(this, eH, 'f')]
              .concat(f[q(this, eH, 'f')] || [])
              .filter((r) => r.length > 1)
              .includes('' + h._[h._.length - 1]) &&
            (h._.pop(), (g = !0)),
            C(this, eK, !1, 'f');
          let m = q(this, eM, 'f').getCommands(),
            b = q(this, eN, 'f').completionKey in h,
            x = g || b || l;
          if (h._.length) {
            if (m.length) {
              let r;
              for (let s, a = u || 0; void 0 !== h._[a]; a++) {
                if (
                  ((s = String(h._[a])),
                  m.includes(s) && s !== q(this, eL, 'f'))
                ) {
                  let r = q(this, eM, 'f').runCommand(
                    s,
                    this,
                    y,
                    a + 1,
                    l,
                    g || D || l,
                  );
                  return this[e_](r, d, !!i, !1);
                }
                if (!r && s !== q(this, eL, 'f')) {
                  r = s;
                  break;
                }
              }
              !q(this, eM, 'f').hasDefaultCommand() &&
                q(this, e7, 'f') &&
                r &&
                !x &&
                q(this, ti, 'f').recommendCommands(r, m);
            }
            q(this, eL, 'f') &&
              h._.includes(q(this, eL, 'f')) &&
              !b &&
              (q(this, eR, 'f') && P(!0),
              this.showCompletionScript(),
              this.exit(0));
          }
          if (q(this, eM, 'f').hasDefaultCommand() && !x) {
            let r = q(this, eM, 'f').runCommand(
              null,
              this,
              y,
              0,
              l,
              g || D || l,
            );
            return this[e_](r, d, !!i, !1);
          }
          if (b) {
            q(this, eR, 'f') && P(!0);
            let s = (r = [].concat(r)).slice(
              r.indexOf(`--${q(this, eN, 'f').completionKey}`) + 1,
            );
            return (
              q(this, eN, 'f').getCompletion(s, (r, s) => {
                if (r) throw new a(r.message);
                (s || []).forEach((r) => {
                  q(this, eY, 'f').log(r);
                }),
                  this.exit(0);
              }),
              this[e_](h, !d, !!i, !1)
            );
          }
          if (
            (q(this, eV, 'f') ||
              (g
                ? (q(this, eR, 'f') && P(!0),
                  (o = !0),
                  this.showHelp('log'),
                  this.exit(0))
                : D &&
                  (q(this, eR, 'f') && P(!0),
                  (o = !0),
                  q(this, tt, 'f').showVersion('log'),
                  this.exit(0))),
            !o &&
              q(this, eJ, 'f').skipValidation.length > 0 &&
              (o = Object.keys(h).some(
                (r) =>
                  q(this, eJ, 'f').skipValidation.indexOf(r) >= 0 &&
                  !0 === h[r],
              )),
            !o)
          ) {
            if (y.error) throw new a(y.error.message);
            if (!b) {
              let r = this[ev](f, {}, y.error);
              i || (p = S(h, this, q(this, eU, 'f').getMiddleware(), !0)),
                (p = this[el](r, null != p ? p : h)),
                c(p) &&
                  !i &&
                  (p = p.then(() =>
                    S(h, this, q(this, eU, 'f').getMiddleware(), !1),
                  ));
            }
          }
        } catch (r) {
          if (!(r instanceof a)) throw r;
          q(this, tt, 'f').fail(r.message, r);
        }
        return this[e_](null != p ? p : h, d, !!i, !0);
      }
      [ev](r, s, i, u) {
        let l = { ...this.getDemandedOptions() };
        return (p) => {
          if (i) throw new a(i.message);
          q(this, ti, 'f').nonOptionCount(p),
            q(this, ti, 'f').requiredArguments(p, l);
          let o = !1;
          q(this, e5, 'f') && (o = q(this, ti, 'f').unknownCommands(p)),
            q(this, e4, 'f') && !o
              ? q(this, ti, 'f').unknownArguments(p, r, s, !!u)
              : q(this, te, 'f') &&
                q(this, ti, 'f').unknownArguments(p, r, {}, !1, !1),
            q(this, ti, 'f').limitedChoices(p),
            q(this, ti, 'f').implications(p),
            q(this, ti, 'f').conflicting(p);
        };
      }
      [ew]() {
        C(this, eV, !0, 'f');
      }
      [eE](r) {
        if ('string' == typeof r) q(this, eJ, 'f').key[r] = !0;
        else for (let s of r) q(this, eJ, 'f').key[s] = !0;
      }
    }
    var eC = $lAS8A$fs.readFileSync,
      eF = $lAS8A$util.inspect,
      eS = $lAS8A$path.resolve,
      ek = parcelRequire('dO3sI'),
      eO = parcelRequire('fSvkZ'),
      eA = {
        assert: {
          notStrictEqual: $lAS8A$assert.notStrictEqual,
          strictEqual: $lAS8A$assert.strictEqual,
        },
        cliui: parcelRequire('e8c2m'),
        findUp: parcelRequire('bPjAF'),
        getEnv: (r) => process.env[r],
        getCallerFile: parcelRequire('6K3QD'),
        getProcessArgvBin: w,
        inspect: eF,
        mainFilename: ((ta = void (tn = void 0)), process.cwd()),
        Parser: eO,
        path: $lAS8A$path,
        process: {
          argv: () => process.argv,
          cwd: process.cwd,
          emitWarning: (r, s) => process.emitWarning(r, s),
          execPath: () => process.execPath,
          exit: (r) => {
            process.exit(r);
          },
          nextTick: process.nextTick,
          stdColumns:
            void 0 !== process.stdout.columns ? process.stdout.columns : null,
        },
        readFileSync: eC,
        require: void 0,
        requireDirectory: parcelRequire('fAYck'),
        stringWidth: parcelRequire('e3oci'),
        y18n: ek({ directory: eS(i, '../locales'), updateFiles: !1 }),
      };
    let ej = (
      null === (tu = null == process ? void 0 : process.env) || void 0 === tu
        ? void 0
        : tu.YARGS_MIN_NODE_VERSION
    )
      ? Number(process.env.YARGS_MIN_NODE_VERSION)
      : 12;
    if (
      process &&
      process.version &&
      Number(process.version.match(/v([^.]+)/)[1]) < ej
    )
      throw Error(
        `yargs supports a minimum Node.js version of ${ej}. Read our version support policy: https://github.com/yargs/yargs#supported-nodejs-versions`,
      );
    var eM,
      eP,
      eB,
      eN,
      eL,
      eT,
      ez,
      e$,
      eI,
      eR,
      eW,
      eU,
      eG,
      eV,
      eH,
      eK,
      eY,
      eZ,
      eJ,
      eQ,
      eX,
      e0,
      e1,
      e3,
      e8,
      e6,
      e7,
      e9,
      e4,
      e5,
      te,
      tt,
      tr,
      ts,
      ti,
      tn,
      ta,
      tu,
      tl,
      eO = parcelRequire('fSvkZ'),
      tp = {
        applyExtends: p,
        cjsPlatformShim: eA,
        Yargs:
          ((tl = eA),
          (r = [], s = tl.process.cwd(), i) => {
            let a = new eq(r, s, i, tl);
            return (
              Object.defineProperty(a, 'argv', {
                get: () => a.parse(),
                enumerable: !0,
              }),
              a.help(),
              a.version(),
              a
            );
          }),
        argsert: y,
        isPromise: c,
        objFilter: x,
        parseCommand: d,
        Parser: eO,
        processArgv: E,
        YError: a,
      };
    r.exports = tp;
  }),
  parcelRegister('dO3sI', function (r, s) {
    let i;
    $parcel$export(r.exports, 'y18n', () => u);
    class a {
      constructor(r) {
        // configurable options.
        (r = r || {}),
          (this.directory = r.directory || './locales'),
          (this.updateFiles =
            'boolean' != typeof r.updateFiles || r.updateFiles),
          (this.locale = r.locale || 'en'),
          (this.fallbackToLanguage =
            'boolean' != typeof r.fallbackToLanguage || r.fallbackToLanguage), // internal stuff.
          (this.cache = Object.create(null)),
          (this.writeQueue = []);
      }
      __(...r) {
        if ('string' != typeof arguments[0])
          return this._taggedLiteral(arguments[0], ...arguments);
        let s = r.shift(),
          a = function () {};
        return (
          'function' == typeof r[r.length - 1] && (a = r.pop()),
          (a = a || function () {}),
          this.cache[this.locale] || this._readLocaleFile(),
          !this.cache[this.locale][s] && this.updateFiles
            ? ((this.cache[this.locale][s] = s), // include the current directory and locale,
              // since these values could change before the
              // write is performed.
              this._enqueueWrite({
                directory: this.directory,
                locale: this.locale,
                cb: a,
              }))
            : a(),
          i.format.apply(i.format, [this.cache[this.locale][s] || s].concat(r))
        );
      }
      __n() {
        let r = Array.prototype.slice.call(arguments),
          s = r.shift(),
          a = r.shift(),
          u = r.shift(),
          l = function () {};
        'function' == typeof r[r.length - 1] && (l = r.pop()),
          this.cache[this.locale] || this._readLocaleFile();
        let p = 1 === u ? s : a;
        if (this.cache[this.locale][s]) {
          let r = this.cache[this.locale][s];
          p = r[1 === u ? 'one' : 'other'];
        }
        !this.cache[this.locale][s] && this.updateFiles
          ? ((this.cache[this.locale][s] = { one: s, other: a }), // include the current directory and locale,
            // since these values could change before the
            // write is performed.
            this._enqueueWrite({
              directory: this.directory,
              locale: this.locale,
              cb: l,
            }))
          : l(); // if a %d placeholder is provided, add quantity
        // to the arguments expanded by util.format.
        let o = [p];
        return (
          ~p.indexOf('%d') && o.push(u), i.format.apply(i.format, o.concat(r))
        );
      }
      setLocale(r) {
        this.locale = r;
      }
      getLocale() {
        return this.locale;
      }
      updateLocale(r) {
        for (let s in (this.cache[this.locale] || this._readLocaleFile(), r))
          Object.prototype.hasOwnProperty.call(r, s) &&
            (this.cache[this.locale][s] = r[s]);
      }
      _taggedLiteral(r, ...s) {
        let i = '';
        return (
          r.forEach(function (r, a) {
            let u = s[a + 1];
            (i += r), void 0 !== u && (i += '%s');
          }),
          this.__.apply(this, [i].concat([].slice.call(s, 1)))
        );
      }
      _enqueueWrite(r) {
        this.writeQueue.push(r),
          1 === this.writeQueue.length && this._processWriteQueue();
      }
      _processWriteQueue() {
        let r = this,
          s = this.writeQueue[0],
          a = s.directory,
          u = s.locale,
          l = s.cb,
          p = this._resolveLocaleFile(a, u),
          o = JSON.stringify(this.cache[u], null, 2);
        i.fs.writeFile(p, o, 'utf-8', function (s) {
          r.writeQueue.shift(),
            r.writeQueue.length > 0 && r._processWriteQueue(),
            l(s);
        });
      }
      _readLocaleFile() {
        let r = {},
          s = this._resolveLocaleFile(this.directory, this.locale);
        try {
          // When using a bundler such as webpack, readFileSync may not be defined:
          i.fs.readFileSync && (r = JSON.parse(i.fs.readFileSync(s, 'utf-8')));
        } catch (i) {
          if (
            (i instanceof SyntaxError && (i.message = 'syntax error in ' + s),
            'ENOENT' === i.code)
          )
            r = {};
          else throw i;
        }
        this.cache[this.locale] = r;
      }
      _resolveLocaleFile(r, s) {
        let a = i.resolve(r, './', s + '.json');
        if (
          this.fallbackToLanguage &&
          !this._fileExistsSync(a) &&
          ~s.lastIndexOf('_')
        ) {
          // attempt fallback to language only
          let u = i.resolve(r, './', s.split('_')[0] + '.json');
          this._fileExistsSync(u) && (a = u);
        }
        return a;
      }
      _fileExistsSync(r) {
        return i.exists(r);
      }
    }
    function u(r, s) {
      i = s;
      let u = new a(r);
      return {
        __: u.__.bind(u),
        __n: u.__n.bind(u),
        setLocale: u.setLocale.bind(u),
        getLocale: u.getLocale.bind(u),
        updateLocale: u.updateLocale.bind(u),
        locale: u.locale,
      };
    }
  }),
  parcelRegister('fSvkZ', function (r, s) {
    $parcel$defineInteropFlag(r.exports),
      $parcel$export(r.exports, 'default', () => f);
    /**
     * @fileoverview Main entrypoint for libraries using yargs-parser in Node.js
     * CJS and ESM environments.
     *
     * @license
     * Copyright (c) 2016, Contributors
     * SPDX-License-Identifier: ISC
     */ var i,
      a,
      u,
      l = parcelRequire('fHyZx'),
      p = parcelRequire('5Dq1N'); // See https://github.com/yargs/yargs-parser#supported-nodejs-versions for our
    // version support policy. The YARGS_MIN_NODE_VERSION is used for testing only.
    let o =
        process && process.env && process.env.YARGS_MIN_NODE_VERSION
          ? Number(process.env.YARGS_MIN_NODE_VERSION)
          : 12,
      d =
        null !==
          (a =
            null === (i = null == process ? void 0 : process.versions) ||
            void 0 === i
              ? void 0
              : i.node) && void 0 !== a
          ? a
          : null === (u = null == process ? void 0 : process.version) ||
            void 0 === u
          ? void 0
          : u.slice(1);
    if (d) {
      let r = Number(d.match(/^([^.]+)/)[1]);
      if (r < o)
        throw Error(
          `yargs parser supports a minimum Node.js version of ${o}. Read our version support policy: https://github.com/yargs/yargs-parser#supported-nodejs-versions`,
        );
    } // Creates a yargs-parser instance using Node.js standard libraries:
    let m = process ? process.env : {},
      y = new p.YargsParser({
        cwd: process.cwd,
        env: () => m,
        format: $lAS8A$util.format,
        normalize: $lAS8A$path.normalize,
        resolve: $lAS8A$path.resolve, // TODO: figure  out a  way to combine ESM and CJS coverage, such  that
        // we can exercise all the lines below:
        require: (r) => require(r),
      }),
      h = function (r, s) {
        let i = y.parse(r.slice(), s);
        return i.argv;
      };
    (h.detailed = function (r, s) {
      return y.parse(r.slice(), s);
    }),
      (h.camelCase = l.camelCase),
      (h.decamelize = l.decamelize),
      (h.looksLikeNumber = l.looksLikeNumber);
    var f = h;
  }),
  parcelRegister('fHyZx', function (r, s) {
    /**
     * @license
     * Copyright (c) 2016, Contributors
     * SPDX-License-Identifier: ISC
     */ function i(r) {
      // Handle the case where an argument is provided as camel case, e.g., fooBar.
      // by ensuring that the string isn't already mixed case:
      let s = r !== r.toLowerCase() && r !== r.toUpperCase();
      if (
        (s || (r = r.toLowerCase()),
        -1 === r.indexOf('-') && -1 === r.indexOf('_'))
      )
        return r;
      {
        let s = '',
          i = !1,
          a = r.match(/^-+/);
        for (let u = a ? a[0].length : 0; u < r.length; u++) {
          let a = r.charAt(u);
          i && ((i = !1), (a = a.toUpperCase())),
            0 !== u && ('-' === a || '_' === a)
              ? (i = !0)
              : '-' !== a && '_' !== a && (s += a);
        }
        return s;
      }
    }
    function a(r, s) {
      let i = r.toLowerCase();
      s = s || '-';
      let a = '';
      for (let u = 0; u < r.length; u++) {
        let l = i.charAt(u),
          p = r.charAt(u);
        l !== p && u > 0 ? (a += `${s}${i.charAt(u)}`) : (a += p);
      }
      return a;
    }
    function u(r) {
      return (
        null != r &&
        (!!('number' == typeof r || /^0x[0-9a-f]+$/i.test(r)) ||
          (!/^0[^.]/.test(r) &&
            /^[-]?(?:\d+(?:\.\d*)?|\.\d+)(e[-+]?\d+)?$/.test(r)))
      );
    }
    $parcel$export(r.exports, 'camelCase', () => i),
      $parcel$export(r.exports, 'decamelize', () => a),
      $parcel$export(r.exports, 'looksLikeNumber', () => u);
  }),
  parcelRegister('5Dq1N', function (r, s) {
    let i;
    $parcel$export(r.exports, 'YargsParser', () => p);
    /**
     * @license
     * Copyright (c) 2016, Contributors
     * SPDX-License-Identifier: ISC
     */ var a = parcelRequire('7Qeup'),
      u = parcelRequire('lEDpN'),
      l = parcelRequire('fHyZx');
    class p {
      constructor(r) {
        i = r;
      }
      parse(r, s) {
        let p = Object.assign(
            {
              alias: void 0,
              array: void 0,
              boolean: void 0,
              config: void 0,
              configObjects: void 0,
              configuration: void 0,
              coerce: void 0,
              count: void 0,
              default: void 0,
              envPrefix: void 0,
              narg: void 0,
              normalize: void 0,
              string: void 0,
              number: void 0,
              __: void 0,
              key: void 0,
            },
            s,
          ),
          h = (0, a.tokenizeArgString)(r),
          f = 'string' == typeof r,
          c = o(Object.assign(Object.create(null), p.alias)),
          g = Object.assign(
            {
              'boolean-negation': !0,
              'camel-case-expansion': !0,
              'combine-arrays': !1,
              'dot-notation': !0,
              'duplicate-arguments-array': !0,
              'flatten-duplicate-arrays': !0,
              'greedy-arrays': !0,
              'halt-at-non-option': !1,
              'nargs-eats-options': !1,
              'negation-prefix': 'no-',
              'parse-numbers': !0,
              'parse-positional-numbers': !0,
              'populate--': !1,
              'set-placeholder-key': !1,
              'short-option-groups': !0,
              'strip-aliased': !1,
              'strip-dashed': !1,
              'unknown-options-as-args': !1,
            },
            p.configuration,
          ),
          D = Object.assign(Object.create(null), p.default),
          b = p.configObjects || [],
          x = p.envPrefix,
          v = g['populate--'],
          w = v ? '--' : '_',
          E = Object.create(null),
          q = Object.create(null),
          C = p.__ || i.format,
          F = {
            aliases: Object.create(null),
            arrays: Object.create(null),
            bools: Object.create(null),
            strings: Object.create(null),
            numbers: Object.create(null),
            counts: Object.create(null),
            normalize: Object.create(null),
            configs: Object.create(null),
            nargs: Object.create(null),
            coercions: Object.create(null),
            keys: [],
          },
          S = /^-([0-9]+(\.[0-9]+)?|\.[0-9]+)$/,
          k = RegExp('^--' + g['negation-prefix'] + '(.+)');
        []
          .concat(p.array || [])
          .filter(Boolean)
          .forEach(function (r) {
            let s = 'object' == typeof r ? r.key : r,
              i = Object.keys(r)
                .map(function (r) {
                  let s = {
                    boolean: 'bools',
                    string: 'strings',
                    number: 'numbers',
                  };
                  return s[r];
                })
                .filter(Boolean)
                .pop();
            i && (F[i][s] = !0), (F.arrays[s] = !0), F.keys.push(s);
          }),
          []
            .concat(p.boolean || [])
            .filter(Boolean)
            .forEach(function (r) {
              (F.bools[r] = !0), F.keys.push(r);
            }),
          []
            .concat(p.string || [])
            .filter(Boolean)
            .forEach(function (r) {
              (F.strings[r] = !0), F.keys.push(r);
            }),
          []
            .concat(p.number || [])
            .filter(Boolean)
            .forEach(function (r) {
              (F.numbers[r] = !0), F.keys.push(r);
            }),
          []
            .concat(p.count || [])
            .filter(Boolean)
            .forEach(function (r) {
              (F.counts[r] = !0), F.keys.push(r);
            }),
          []
            .concat(p.normalize || [])
            .filter(Boolean)
            .forEach(function (r) {
              (F.normalize[r] = !0), F.keys.push(r);
            }),
          'object' == typeof p.narg &&
            Object.entries(p.narg).forEach(([r, s]) => {
              'number' == typeof s && ((F.nargs[r] = s), F.keys.push(r));
            }),
          'object' == typeof p.coerce &&
            Object.entries(p.coerce).forEach(([r, s]) => {
              'function' == typeof s && ((F.coercions[r] = s), F.keys.push(r));
            }),
          void 0 !== p.config &&
            (Array.isArray(p.config) || 'string' == typeof p.config
              ? []
                  .concat(p.config)
                  .filter(Boolean)
                  .forEach(function (r) {
                    F.configs[r] = !0;
                  })
              : 'object' == typeof p.config &&
                Object.entries(p.config).forEach(([r, s]) => {
                  ('boolean' == typeof s || 'function' == typeof s) &&
                    (F.configs[r] = s);
                })), // create a lookup table that takes into account all
          // combinations of aliases: {f: ['foo'], foo: ['f']}
          Z(p.key, c, p.default, F.arrays), // apply default values to all aliases.
          Object.keys(D).forEach(function (r) {
            (F.aliases[r] || []).forEach(function (s) {
              D[s] = D[r];
            });
          });
        let O = null;
        eu();
        let A = [],
          j = Object.assign(Object.create(null), { _: [] }),
          M = {};
        for (let r = 0; r < h.length; r++) {
          let s, i, a, u, l, p;
          let o = h[r],
            d = o.replace(/^-{3,}/, '---'); // any unknown option (except for end-of-options, "--")
          if ('--' !== o && /^-/.test(o) && et(o)) P(o);
          else if (d.match(/^---+(=|$)/)) {
            // options without key name are invalid.
            P(o);
            continue; // -- separated by =
          } else if (
            o.match(/^--.+=/) ||
            (!g['short-option-groups'] && o.match(/^-.+=/))
          )
            // arrays format = '--f=a b c'
            null !== // Using [\s\S] instead of . because js doesn't support the
              // 'dotall' regex modifier. See:
              // http://stackoverflow.com/a/1068308/13216
              (u = o.match(/^--?([^=]+)=([\s\S]*)$/)) &&
              Array.isArray(u) &&
              u.length >= 3 &&
              (J(u[1], F.arrays)
                ? (r = N(r, u[1], h, u[2]))
                : !1 !== J(u[1], F.nargs)
                ? (r = B(r, u[1], h, u[2]))
                : L(u[1], u[2], !0));
          else if (o.match(k) && g['boolean-negation'])
            null !== (u = o.match(k)) &&
              Array.isArray(u) &&
              u.length >= 2 &&
              L((i = u[1]), !!J(i, F.arrays) && [!1]);
          else if (
            o.match(/^--.+/) ||
            (!g['short-option-groups'] && o.match(/^-[^-]+/))
          )
            null !== (u = o.match(/^--?(.+)/)) &&
              Array.isArray(u) &&
              u.length >= 2 &&
              (J((i = u[1]), F.arrays)
                ? (r = N(r, i, h))
                : !1 !== J(i, F.nargs) // should be truthy even if: flags.nargs[key] === 0
                ? (r = B(r, i, h))
                : void 0 !== (l = h[r + 1]) &&
                  (!l.match(/^-/) || l.match(S)) &&
                  !J(i, F.bools) &&
                  !J(i, F.counts)
                ? (L(i, l), r++)
                : /^(true|false)$/.test(l)
                ? (L(i, l), r++)
                : L(i, es(i)));
          else if (o.match(/^-.\..+=/))
            null !== (u = o.match(/^-([^=]+)=([\s\S]*)$/)) &&
              Array.isArray(u) &&
              u.length >= 3 &&
              L(u[1], u[2]);
          else if (o.match(/^-.\..+/) && !o.match(S))
            (l = h[r + 1]),
              null !== (u = o.match(/^-(.\..+)/)) &&
                Array.isArray(u) &&
                u.length >= 2 &&
                ((i = u[1]),
                void 0 === l || l.match(/^-/) || J(i, F.bools) || J(i, F.counts)
                  ? L(i, es(i))
                  : (L(i, l), r++));
          else if (o.match(/^-[^-]+/) && !o.match(S)) {
            (a = o.slice(1, -1).split('')), (s = !1);
            for (let u = 0; u < a.length; u++) {
              if (((l = o.slice(u + 2)), a[u + 1] && '=' === a[u + 1])) {
                (p = o.slice(u + 3)),
                  J((i = a[u]), F.arrays)
                    ? (r = N(r, i, h, p))
                    : !1 !== J(i, F.nargs)
                    ? (r = B(r, i, h, p))
                    : L(i, p),
                  (s = !0);
                break;
              }
              if ('-' === l) {
                L(a[u], l);
                continue;
              } // current letter is an alphabetic character and next value is a number
              if (
                (/[A-Za-z]/.test(a[u]) &&
                  /^-?\d+(\.\d*)?(e-?\d+)?$/.test(l) &&
                  !1 === J(l, F.bools)) ||
                (a[u + 1] && a[u + 1].match(/\W/))
              ) {
                L(a[u], l), (s = !0);
                break;
              }
              L(a[u], es(a[u]));
            }
            (i = o.slice(-1)[0]),
              !s &&
                '-' !== i &&
                (J(i, F.arrays)
                  ? (r = N(r, i, h))
                  : !1 !== J(i, F.nargs) // should be truthy even if: flags.nargs[key] === 0
                  ? (r = B(r, i, h))
                  : void 0 !== (l = h[r + 1]) &&
                    (!/^(-|--)[^-]/.test(l) || l.match(S)) &&
                    !J(i, F.bools) &&
                    !J(i, F.counts)
                  ? (L(i, l), r++)
                  : /^(true|false)$/.test(l)
                  ? (L(i, l), r++)
                  : L(i, es(i)));
          } else if (
            o.match(/^-[0-9]$/) &&
            o.match(S) &&
            J(o.slice(1), F.bools)
          )
            L(
              // single-digit boolean alias, e.g: xargs -0
              (i = o.slice(1)),
              es(i),
            );
          else if ('--' === o) {
            A = h.slice(r + 1);
            break;
          } else if (g['halt-at-non-option']) {
            A = h.slice(r);
            break;
          } else P(o);
        } // Push argument into positional array, applying numeric coercion:
        function P(r) {
          let s = $('_', r);
          ('string' == typeof s || 'number' == typeof s) && j._.push(s);
        } // how many arguments should we consume, based
        // on the nargs option?
        function B(r, s, i, a) {
          let u;
          let l = J(s, F.nargs);
          if (
            0 === // NaN has a special meaning for the array type, indicating that one or
            // more values are expected.
            (l = 'number' != typeof l || isNaN(l) ? 1 : l)
          )
            return (
              ea(a) || (O = Error(C('Argument unexpected for: %s', s))),
              L(s, es(s)),
              r
            );
          let p = ea(a) ? 0 : 1;
          if (g['nargs-eats-options'])
            i.length - (r + 1) + p < l &&
              (O = Error(C('Not enough arguments following: %s', s))),
              (p = l);
          else {
            // nargs will not consume flag arguments, e.g., -abc, --foo,
            // and terminates when one is observed.
            for (
              u = r + 1;
              u < i.length &&
              (!i[u].match(/^-[^0-9]/) || i[u].match(S) || et(i[u]));
              u++
            )
              p++;
            p < l && (O = Error(C('Not enough arguments following: %s', s)));
          }
          let o = Math.min(p, l);
          for (!ea(a) && o > 0 && (L(s, a), o--), u = r + 1; u < o + r + 1; u++)
            L(s, i[u]);
          return r + o;
        } // if an option is an array, eat all non-hyphenated arguments
        // following it... YUM!
        // e.g., --foo apple banana cat becomes ["apple", "banana", "cat"]
        function N(r, s, i, a) {
          let u = [],
            l = a || i[r + 1],
            p = J(s, F.nargs);
          if (J(s, F.bools) && !/^(true|false)$/.test(l)) u.push(!0);
          else if (ea(l) || (ea(a) && /^-/.test(l) && !S.test(l) && !et(l))) {
            if (void 0 !== D[s]) {
              let r = D[s];
              u = Array.isArray(r) ? r : [r];
            }
          } else {
            // value in --option=value is eaten as is
            ea(a) || u.push(z(s, a, !0));
            for (
              let a = r + 1;
              a < i.length &&
              (g['greedy-arrays'] || !(u.length > 0)) &&
              (!p || 'number' != typeof p || !(u.length >= p)) &&
              ((l = i[a]), !/^-/.test(l) || S.test(l) || et(l));
              a++
            )
              (r = a), u.push(z(s, l, f));
          }
          return (
            'number' == typeof p &&
              ((p && u.length < p) || (isNaN(p) && 0 === u.length)) &&
              (O = Error(C('Not enough arguments following: %s', s))),
            L(s, u),
            r
          );
        }
        function L(r, s, a = f) {
          if (/-/.test(r) && g['camel-case-expansion']) {
            let s = r
              .split('.')
              .map(function (r) {
                return (0, l.camelCase)(r);
              })
              .join('.');
            T(r, s);
          }
          let u = z(r, s, a),
            p = r.split('.'); // Set normalize getter and setter when key is in 'normalize' but isn't an array
          if (
            (Y(j, p, u),
            F.aliases[r] &&
              F.aliases[r].forEach(function (r) {
                let s = r.split('.');
                Y(j, s, u);
              }),
            p.length > 1 &&
              g['dot-notation'] &&
              (F.aliases[p[0]] || []).forEach(function (s) {
                let i = s.split('.'),
                  a = [].concat(p);
                a.shift(),
                  (i = i.concat(a)),
                  (F.aliases[r] || []).includes(i.join('.')) || Y(j, i, u);
              }),
            J(r, F.normalize) && !J(r, F.arrays))
          ) {
            let a = [r].concat(F.aliases[r] || []);
            a.forEach(function (r) {
              Object.defineProperty(M, r, {
                enumerable: !0,
                get: () => s,
                set(r) {
                  s = 'string' == typeof r ? i.normalize(r) : r;
                },
              });
            });
          }
        }
        function T(r, s) {
          (F.aliases[r] && F.aliases[r].length) ||
            ((F.aliases[r] = [s]), (E[s] = !0)),
            (F.aliases[s] && F.aliases[s].length) || T(s, r);
        }
        function z(r, s, a) {
          a && (s = y(s)),
            (J(r, F.bools) || J(r, F.counts)) &&
              'string' == typeof s &&
              (s = 'true' === s);
          let u = Array.isArray(s)
            ? s.map(function (s) {
                return $(r, s);
              })
            : $(r, s);
          return (
            J(r, F.counts) && (ea(u) || 'boolean' == typeof u) && (u = d()),
            J(r, F.normalize) &&
              J(r, F.arrays) &&
              (u = Array.isArray(s)
                ? s.map((r) => i.normalize(r))
                : i.normalize(s)),
            u
          );
        }
        function $(r, s) {
          if (!g['parse-positional-numbers'] && '_' === r) return s;
          if (!J(r, F.strings) && !J(r, F.bools) && !Array.isArray(s)) {
            let i =
              (0, l.looksLikeNumber)(s) &&
              g['parse-numbers'] &&
              Number.isSafeInteger(Math.floor(parseFloat(`${s}`)));
            (i || (!ea(s) && J(r, F.numbers))) && (s = Number(s));
          }
          return s;
        } // set args from config.json file, this should be
        // applied last so that defaults can be applied.
        function I(r) {
          let s = Object.create(null); // expand defaults/aliases, in-case any happen to reference
          // the config.json file.
          H(s, F.aliases, D),
            Object.keys(F.configs).forEach(function (a) {
              let u = r[a] || s[a];
              if (u)
                try {
                  let r = null,
                    s = i.resolve(i.cwd(), u),
                    l = F.configs[a];
                  if ('function' == typeof l) {
                    try {
                      r = l(s);
                    } catch (s) {
                      r = s;
                    }
                    if (r instanceof Error) {
                      O = r;
                      return;
                    }
                  } else r = i.require(s);
                  R(r);
                } catch (s) {
                  // Deno will receive a PermissionDenied error if an attempt is
                  // made to load config without the --allow-read flag:
                  'PermissionDenied' === s.name
                    ? (O = s)
                    : r[a] && (O = Error(C('Invalid JSON config file: %s', u)));
                }
            });
        } // set args from config object.
        // it recursively checks nested objects.
        function R(r, s) {
          Object.keys(r).forEach(function (i) {
            let a = r[i],
              u = s ? s + '.' + i : i; // if the value is an inner object and we have dot-notation
            // enabled, treat inner objects in config the same as
            // heavily nested dot notations (foo.bar.apple).
            'object' == typeof a &&
            null !== a &&
            !Array.isArray(a) &&
            g['dot-notation']
              ? R(a, u)
              : (!K(j, u.split('.')) ||
                  (J(u, F.arrays) && g['combine-arrays'])) &&
                L(u, a);
          });
        } // set all config objects passed in opts
        function W() {
          void 0 !== b &&
            b.forEach(function (r) {
              R(r);
            });
        }
        function U(r, s) {
          if (void 0 === x) return;
          let a = 'string' == typeof x ? x : '',
            u = i.env();
          Object.keys(u).forEach(function (i) {
            if ('' === a || 0 === i.lastIndexOf(a, 0)) {
              // get array of nested keys and convert them to camel case
              let p = i.split('__').map(function (r, s) {
                return (
                  0 === s && (r = r.substring(a.length)), (0, l.camelCase)(r)
                );
              });
              ((s && F.configs[p.join('.')]) || !s) &&
                !K(r, p) &&
                L(p.join('.'), u[i]);
            }
          });
        }
        function G(r) {
          let s;
          let i = new Set();
          Object.keys(r).forEach(function (a) {
            if (!i.has(a) && 'function' == typeof (s = J(a, F.coercions)))
              try {
                let u = $(a, s(r[a]));
                [].concat(F.aliases[a] || [], a).forEach((s) => {
                  i.add(s), (r[s] = u);
                });
              } catch (r) {
                O = r;
              }
          });
        }
        function V(r) {
          return (
            F.keys.forEach((s) => {
              // don't set placeholder keys for dot notation options 'foo.bar'.
              ~s.indexOf('.') || void 0 !== r[s] || (r[s] = void 0);
            }),
            r
          );
        }
        function H(r, s, i, a = !1) {
          Object.keys(i).forEach(function (u) {
            K(r, u.split('.')) ||
              (Y(r, u.split('.'), i[u]),
              a && (q[u] = !0),
              (s[u] || []).forEach(function (s) {
                K(r, s.split('.')) || Y(r, s.split('.'), i[u]);
              }));
          });
        }
        function K(r, s) {
          let i = r;
          g['dot-notation'] || (s = [s.join('.')]),
            s.slice(0, -1).forEach(function (r) {
              i = i[r] || {};
            });
          let a = s[s.length - 1];
          return 'object' == typeof i && a in i;
        }
        function Y(r, s, i) {
          let a = r;
          g['dot-notation'] || (s = [s.join('.')]),
            s.slice(0, -1).forEach(function (r) {
              // TODO(bcoe): in the next major version of yargs, switch to
              // Object.create(null) for dot notation:
              (r = m(r)),
                'object' == typeof a && void 0 === a[r] && (a[r] = {}),
                'object' != typeof a[r] || Array.isArray(a[r])
                  ? (Array.isArray(a[r]) ? a[r].push({}) : (a[r] = [a[r], {}]), // we want to update the empty object at the end of the o[key] array, so set o to that object
                    (a = a[r][a[r].length - 1]))
                  : (a = a[r]);
            }); // TODO(bcoe): in the next major version of yargs, switch to
          // Object.create(null) for dot notation:
          let u = m(s[s.length - 1]),
            l = J(s.join('.'), F.arrays),
            p = Array.isArray(i),
            o = g['duplicate-arguments-array'];
          !o &&
            J(u, F.nargs) &&
            ((o = !0),
            ((!ea(a[u]) && 1 === F.nargs[u]) ||
              (Array.isArray(a[u]) && a[u].length === F.nargs[u])) &&
              (a[u] = void 0)),
            i === d()
              ? (a[u] = d(a[u]))
              : Array.isArray(a[u])
              ? o && l && p
                ? (a[u] = g['flatten-duplicate-arrays']
                    ? a[u].concat(i)
                    : (Array.isArray(a[u][0]) ? a[u] : [a[u]]).concat([i]))
                : o || !!l != !!p
                ? (a[u] = a[u].concat([i]))
                : (a[u] = i)
              : void 0 === a[u] && l
              ? (a[u] = p ? i : [i])
              : o && !(void 0 === a[u] || J(u, F.counts) || J(u, F.bools))
              ? (a[u] = [a[u], i])
              : (a[u] = i);
        } // extend the aliases list with inferred aliases.
        function Z(...r) {
          r.forEach(function (r) {
            Object.keys(r || {}).forEach(function (r) {
              // short-circuit if we've already added a key
              // to the aliases array, for example it might
              // exist in both 'opts.default' and 'opts.key'.
              F.aliases[r] ||
                ((F.aliases[r] = [].concat(c[r] || [])), // For "--option-name", also set argv.optionName
                F.aliases[r].concat(r).forEach(function (s) {
                  if (/-/.test(s) && g['camel-case-expansion']) {
                    let i = (0, l.camelCase)(s);
                    i !== r &&
                      -1 === F.aliases[r].indexOf(i) &&
                      (F.aliases[r].push(i), (E[i] = !0));
                  }
                }), // For "--optionName", also set argv['option-name']
                F.aliases[r].concat(r).forEach(function (s) {
                  if (
                    s.length > 1 &&
                    /[A-Z]/.test(s) &&
                    g['camel-case-expansion']
                  ) {
                    let i = (0, l.decamelize)(s, '-');
                    i !== r &&
                      -1 === F.aliases[r].indexOf(i) &&
                      (F.aliases[r].push(i), (E[i] = !0));
                  }
                }),
                F.aliases[r].forEach(function (s) {
                  F.aliases[s] = [r].concat(
                    F.aliases[r].filter(function (r) {
                      return s !== r;
                    }),
                  );
                }));
            });
          });
        }
        function J(r, s) {
          let i = [].concat(F.aliases[r] || [], r),
            a = Object.keys(s),
            u = i.find((r) => a.includes(r));
          return !!u && s[u];
        }
        function Q(r) {
          let s = Object.keys(F),
            i = [].concat(s.map((r) => F[r]));
          return i.some(function (s) {
            return Array.isArray(s) ? s.includes(r) : s[r];
          });
        }
        function X(r, ...s) {
          let i = [].concat(...s);
          return i.some(function (s) {
            let i = r.match(s);
            return i && Q(i[1]);
          });
        } // based on a simplified version of the short flag group parsing logic
        function ee(r) {
          let s; // if this is a negative number, or doesn't start with a single hyphen, it's not a short flag group
          if (r.match(S) || !r.match(/^-[^-]+/)) return !1;
          let i = !0,
            a = r.slice(1).split('');
          for (let u = 0; u < a.length; u++) {
            if (((s = r.slice(u + 2)), !Q(a[u]))) {
              i = !1;
              break;
            }
            if (
              (a[u + 1] && '=' === a[u + 1]) ||
              '-' === s ||
              (/[A-Za-z]/.test(a[u]) && /^-?\d+(\.\d*)?(e-?\d+)?$/.test(s)) ||
              (a[u + 1] && a[u + 1].match(/\W/))
            )
              break;
          }
          return i;
        }
        function et(r) {
          return g['unknown-options-as-args'] && er(r);
        }
        function er(r) {
          // ignore negative numbers
          if ((r = r.replace(/^-{3,}/, '--')).match(S) || ee(r)) return !1; // e.g. '--count=2'
          let s = /^-+([^=]+?)=[\s\S]*$/,
            i = /^-+([^=]+?)$/,
            a = /^-+([^=]+?)-$/,
            u = /^-+([^=]+?\d+)$/,
            l = /^-+([^=]+?)\W+.*$/; // check the different types of flag styles, including negatedBoolean, a pattern defined near the start of the parse method
          return !X(r, s, k, i, a, u, l);
        } // make a best effort to pick a default value
        // for an option based on name and type.
        function es(r) {
          return !J(r, F.bools) && !J(r, F.counts) && `${r}` in D
            ? D[r]
            : ei(en(r));
        } // return a default value, given the type of a flag.,
        function ei(r) {
          let s = {
            [u.DefaultValuesForTypeKey.BOOLEAN]: !0,
            [u.DefaultValuesForTypeKey.STRING]: '',
            [u.DefaultValuesForTypeKey.NUMBER]: void 0,
            [u.DefaultValuesForTypeKey.ARRAY]: [],
          };
          return s[r];
        } // given a flag, enforce a default type.
        function en(r) {
          let s = u.DefaultValuesForTypeKey.BOOLEAN;
          return (
            J(r, F.strings)
              ? (s = u.DefaultValuesForTypeKey.STRING)
              : J(r, F.numbers)
              ? (s = u.DefaultValuesForTypeKey.NUMBER)
              : J(r, F.bools)
              ? (s = u.DefaultValuesForTypeKey.BOOLEAN)
              : J(r, F.arrays) && (s = u.DefaultValuesForTypeKey.ARRAY),
            s
          );
        }
        function ea(r) {
          return void 0 === r;
        } // check user configuration settings for inconsistencies
        function eu() {
          // count keys should not be set as array/narg
          Object.keys(F.counts).find((r) =>
            J(r, F.arrays)
              ? ((O = Error(
                  C(
                    'Invalid configuration: %s, opts.count excludes opts.array.',
                    r,
                  ),
                )),
                !0)
              : !!J(r, F.nargs) &&
                ((O = Error(
                  C(
                    'Invalid configuration: %s, opts.count excludes opts.narg.',
                    r,
                  ),
                )),
                !0),
          );
        }
        return (
          // order of precedence:
          // 1. command line arg
          // 2. value from env var
          // 3. value from config file
          // 4. value from config objects
          // 5. configured default value
          U(j, !0),
          U(j, !1),
          I(j),
          W(),
          H(j, F.aliases, D, !0),
          G(j),
          g['set-placeholder-key'] && V(j), // for any counts either not in args or without an explicit default, set to 0
          Object.keys(F.counts).forEach(function (r) {
            K(j, r.split('.')) || L(r, 0);
          }),
          v && A.length && (j[w] = []),
          A.forEach(function (r) {
            j[w].push(r);
          }),
          g['camel-case-expansion'] &&
            g['strip-dashed'] &&
            Object.keys(j)
              .filter((r) => '--' !== r && r.includes('-'))
              .forEach((r) => {
                delete j[r];
              }),
          g['strip-aliased'] &&
            [].concat(...Object.keys(c).map((r) => c[r])).forEach((r) => {
              g['camel-case-expansion'] &&
                r.includes('-') &&
                delete j[
                  r
                    .split('.')
                    .map((r) => l.camelCase(r))
                    .join('.')
                ],
                delete j[r];
            }),
          {
            aliases: Object.assign({}, F.aliases),
            argv: Object.assign(M, j),
            configuration: g,
            defaulted: Object.assign({}, q),
            error: O,
            newAliases: Object.assign({}, E),
          }
        );
      }
    } // if any aliases reference each other, we should
    // merge them together.
    function o(r) {
      let s = [],
        i = Object.create(null),
        a = !0; // combine arrays until zero changes are
      // made in an iteration.
      for (
        // turn alias lookup hash {key: ['alias1', 'alias2']} into
        // a simple array ['key', 'alias1', 'alias2']
        Object.keys(r).forEach(function (i) {
          s.push([].concat(r[i], i));
        });
        a;

      ) {
        a = !1;
        for (let r = 0; r < s.length; r++)
          for (let i = r + 1; i < s.length; i++) {
            let u = s[r].filter(function (r) {
              return -1 !== s[i].indexOf(r);
            });
            if (u.length) {
              (s[r] = s[r].concat(s[i])), s.splice(i, 1), (a = !0);
              break;
            }
          }
      }
      return (
        // map arrays back to the hash-lookup (de-dupe while
        // we're at it).
        s.forEach(function (r) {
          r = r.filter(function (r, s, i) {
            return i.indexOf(r) === s;
          });
          let s = r.pop();
          void 0 !== s && 'string' == typeof s && (i[s] = r);
        }),
        i
      );
    } // this function should only be called when a count is given as an arg
    // it is NOT called to set a default value
    // thus we can start the count at 1 instead of 0
    function d(r) {
      return void 0 !== r ? r + 1 : 1;
    } // TODO(bcoe): in the next major version of yargs, switch to
    // Object.create(null) for dot notation:
    function m(r) {
      return '__proto__' === r ? '___proto___' : r;
    }
    function y(r) {
      return 'string' == typeof r &&
        ("'" === r[0] || '"' === r[0]) &&
        r[r.length - 1] === r[0]
        ? r.substring(1, r.length - 1)
        : r;
    }
  }),
  parcelRegister('7Qeup', function (r, s) {
    $parcel$export(r.exports, 'tokenizeArgString', () => i);
    /**
     * @license
     * Copyright (c) 2016, Contributors
     * SPDX-License-Identifier: ISC
     */ // take an un-split argv string and tokenize it.
    function i(r) {
      if (Array.isArray(r))
        return r.map((r) => ('string' != typeof r ? r + '' : r));
      r = r.trim();
      let s = 0,
        i = null,
        a = null,
        u = null,
        l = [];
      for (let p = 0; p < r.length; p++) {
        // split on spaces unless we're in quotes.
        if (((i = a), ' ' === (a = r.charAt(p)) && !u)) {
          ' ' !== i && s++;
          continue;
        }
        a === u ? (u = null) : ("'" !== a && '"' !== a) || u || (u = a),
          l[s] || (l[s] = ''),
          (l[s] += a);
      }
      return l;
    }
  }),
  parcelRegister('lEDpN', function (r, s) {
    var i;
    $parcel$export(r.exports, 'DefaultValuesForTypeKey', () => i),
      (function (r) {
        (r.BOOLEAN = 'boolean'),
          (r.STRING = 'string'),
          (r.NUMBER = 'number'),
          (r.ARRAY = 'array');
      })(i || (i = {}));
  }),
  parcelRegister('e8c2m', function (r, s) {
    $parcel$defineInteropFlag(r.exports),
      $parcel$export(r.exports, 'default', () => u); // Bootstrap cliui with CommonJS dependencies:
    var i = parcelRequire('2H5wG'),
      a = parcelRequire('bmaTr');
    function u(r) {
      return (0,
      i.cliui)(r, { stringWidth: (r) => [...r].length, stripAnsi: a.stripAnsi, wrap: a.wrap });
    }
  }),
  parcelRegister('2H5wG', function (r, s) {
    let i;
    $parcel$export(r.exports, 'cliui', () => g);
    let a = { right: f, center: c },
      u = 0,
      l = 1,
      p = 2,
      o = 3;
    class d {
      constructor(r) {
        var s;
        (this.width = r.width),
          (this.wrap = null === (s = r.wrap) || void 0 === s || s),
          (this.rows = []);
      }
      span(...r) {
        let s = this.div(...r);
        s.span = !0;
      }
      resetOutput() {
        this.rows = [];
      }
      div(...r) {
        if (
          (0 === r.length && this.div(''),
          this.wrap &&
            this.shouldApplyLayoutDSL(...r) &&
            'string' == typeof r[0])
        )
          return this.applyLayoutDSL(r[0]);
        let s = r.map((r) =>
          'string' == typeof r ? this.colFromString(r) : r,
        );
        return this.rows.push(s), s;
      }
      shouldApplyLayoutDSL(...r) {
        return 1 === r.length && 'string' == typeof r[0] && /[\t\n]/.test(r[0]);
      }
      applyLayoutDSL(r) {
        let s = r.split('\n').map((r) => r.split('	')),
          a = 0;
        return (
          // simple heuristic for layout, make sure the
          // second column lines up along the left-hand.
          // don't allow the first column to take up more
          // than 50% of the screen.
          s.forEach((r) => {
            r.length > 1 &&
              i.stringWidth(r[0]) > a &&
              (a = Math.min(Math.floor(0.5 * this.width), i.stringWidth(r[0])));
          }), // generate a table:
          //  replacing ' ' with padding calculations.
          //  using the algorithmically generated width.
          s.forEach((r) => {
            this.div(
              ...r.map((s, i) => ({
                text: s.trim(),
                padding: this.measurePadding(s),
                width: 0 === i && r.length > 1 ? a : void 0,
              })),
            );
          }),
          this.rows[this.rows.length - 1]
        );
      }
      colFromString(r) {
        return { text: r, padding: this.measurePadding(r) };
      }
      measurePadding(r) {
        // measure padding without ansi escape codes
        let s = i.stripAnsi(r);
        return [0, s.match(/\s*$/)[0].length, 0, s.match(/^\s*/)[0].length];
      }
      toString() {
        let r = []; // don't display any lines with the
        // hidden flag set.
        return (
          this.rows.forEach((s) => {
            this.rowToString(s, r);
          }),
          r
            .filter((r) => !r.hidden)
            .map((r) => r.text)
            .join('\n')
        );
      }
      rowToString(r, s) {
        return (
          this.rasterize(r).forEach((u, p) => {
            let d = '';
            u.forEach((u, y) => {
              let { width: h } = r[y],
                f = this.negatePadding(r[y]),
                c = u; // the width with padding.
              // align the string within its column.
              if (
                (f > i.stringWidth(u) &&
                  (c += ' '.repeat(f - i.stringWidth(u))),
                r[y].align && 'left' !== r[y].align && this.wrap)
              ) {
                let s = a[r[y].align];
                (c = s(c, f)),
                  i.stringWidth(c) < f &&
                    (c += ' '.repeat((h || 0) - i.stringWidth(c) - 1));
              } // apply border and padding to string.
              let g = r[y].padding || [0, 0, 0, 0];
              g[o] && (d += ' '.repeat(g[o])),
                (d += m(r[y], c, '| ') + c + m(r[y], c, ' |')),
                g[l] && (d += ' '.repeat(g[l])),
                0 === p &&
                  s.length > 0 &&
                  (d = this.renderInline(d, s[s.length - 1]));
            }), // remove trailing whitespace.
              s.push({ text: d.replace(/ +$/, ''), span: r.span });
          }),
          s
        );
      } // if the full 'source' can render in
      // the target line, do so.
      renderInline(r, s) {
        let a = r.match(/^ */),
          u = a ? a[0].length : 0,
          l = s.text,
          p = i.stringWidth(l.trimRight());
        return s.span
          ? this.wrap
            ? u < p
              ? r
              : ((s.hidden = !0),
                l.trimRight() + ' '.repeat(u - p) + r.trimLeft())
            : ((s.hidden = !0), l + r)
          : r;
      }
      rasterize(r) {
        let s;
        let a = [],
          l = this.columnWidths(r);
        return (
          // word wrap all columns, and create
          // a data-structure that is easy to rasterize.
          r.forEach((r, o) => {
            // leave room for left and right padding.
            (r.width = l[o]),
              (s = this.wrap
                ? i
                    .wrap(r.text, this.negatePadding(r), { hard: !0 })
                    .split('\n')
                : r.text.split('\n')),
              r.border &&
                (s.unshift('.' + '-'.repeat(this.negatePadding(r) + 2) + '.'),
                s.push("'" + '-'.repeat(this.negatePadding(r) + 2) + "'")),
              r.padding &&
                (s.unshift(...Array(r.padding[u] || 0).fill('')),
                s.push(...Array(r.padding[p] || 0).fill(''))),
              s.forEach((r, s) => {
                a[s] || a.push([]);
                let i = a[s];
                for (let r = 0; r < o; r++) void 0 === i[r] && i.push('');
                i.push(r);
              });
          }),
          a
        );
      }
      negatePadding(r) {
        let s = r.width || 0;
        return (
          r.padding && (s -= (r.padding[o] || 0) + (r.padding[l] || 0)),
          r.border && (s -= 4),
          s
        );
      }
      columnWidths(r) {
        if (!this.wrap) return r.map((r) => r.width || i.stringWidth(r.text));
        let s = r.length,
          a = this.width,
          u = r.map((r) => {
            if (r.width) return s--, (a -= r.width), r.width;
          }),
          l = s ? Math.floor(a / s) : 0;
        return u.map((s, i) => (void 0 === s ? Math.max(l, y(r[i])) : s));
      }
    }
    function m(r, s, i) {
      return r.border
        ? /[.']-+[.']/.test(s)
          ? ''
          : 0 !== s.trim().length
          ? i
          : '  '
        : '';
    } // calculates the minimum width of
    // a column, based on padding preferences.
    function y(r) {
      let s = r.padding || [],
        i = 1 + (s[o] || 0) + (s[l] || 0);
      return r.border ? i + 4 : i;
    }
    function h() {
      return /* istanbul ignore next: depends on terminal */ 'object' ==
        typeof process &&
        process.stdout &&
        process.stdout.columns
        ? process.stdout.columns
        : 80;
    }
    function f(r, s) {
      r = r.trim();
      let a = i.stringWidth(r);
      return a < s ? ' '.repeat(s - a) + r : r;
    }
    function c(r, s) {
      r = r.trim();
      let a = i.stringWidth(r);
      return /* istanbul ignore next */ a >= s
        ? r
        : ' '.repeat((s - a) >> 1) + r;
    }
    function g(r, s) {
      return (
        (i = s),
        new d({
          width: (null == r ? void 0 : r.width) || h(),
          wrap: null == r ? void 0 : r.wrap,
        })
      );
    }
  }),
  parcelRegister('bmaTr', function (r, s) {
    $parcel$export(r.exports, 'stripAnsi', () => a),
      $parcel$export(r.exports, 'wrap', () => u); // Minimal replacement for ansi string helpers "wrap-ansi" and "strip-ansi".
    // to facilitate ESM and Deno modules.
    // TODO: look at porting https://www.npmjs.com/package/wrap-ansi to ESM.
    // The npm application
    // Copyright (c) npm, Inc. and Contributors
    // Licensed on the terms of The Artistic License 2.0
    // See: https://github.com/npm/cli/blob/4c65cd952bc8627811735bea76b9b110cc4fc80e/lib/utils/ansi-trim.js
    let i = RegExp(
      '\x1b(?:\\[(?:\\d+[ABCDEFGJKSTm]|\\d+;\\d+[Hfm]|\\d+;\\d+;\\d+m|6n|s|u|\\?25[lh])|\\w)',
      'g',
    );
    function a(r) {
      return r.replace(i, '');
    }
    function u(r, s) {
      let [u, l] = r.match(i) || ['', ''];
      r = a(r);
      let p = '';
      for (let i = 0; i < r.length; i++)
        0 !== i && i % s == 0 && (p += '\n'), (p += r.charAt(i));
      return u && l && (p = `${u}${p}${l}`), p;
    }
  }),
  parcelRegister('bPjAF', function (r, s) {
    function i(r, s) {
      let i,
        a = (0, $lAS8A$path.resolve)('.', r);
      for (
        (0, $lAS8A$fs.statSync)(a).isDirectory() ||
        (a = (0, $lAS8A$path.dirname)(a));
        ;

      ) {
        if ((i = s(a, (0, $lAS8A$fs.readdirSync)(a))))
          return (0, $lAS8A$path.resolve)(a, i);
        if (((a = (0, $lAS8A$path.dirname)((i = a))), i === a)) break;
      }
    }
    $parcel$defineInteropFlag(r.exports),
      $parcel$export(r.exports, 'default', () => i);
  }),
  parcelRegister('6K3QD', function (r, s) {
    // Call this function in a another function to find out the file from
    // which that function was called from. (Inspects the v8 stack trace)
    //
    // Inspired by http://stackoverflow.com/questions/13227489
    r.exports = function (r) {
      if ((void 0 === r && (r = 2), r >= Error.stackTraceLimit))
        throw TypeError(
          'getCallerFile(position) requires position be less then Error.stackTraceLimit but position was: `' +
            r +
            '` and Error.stackTraceLimit was: `' +
            Error.stackTraceLimit +
            '`',
        );
      var s = Error.prepareStackTrace;
      Error.prepareStackTrace = function (r, s) {
        return s;
      };
      var i = Error().stack;
      if (((Error.prepareStackTrace = s), null !== i && 'object' == typeof i))
        // stack[1] holds where this function was called
        // stack[2] holds the file we're interested in
        return i[r] ? i[r].getFileName() : void 0;
    };
  }),
  parcelRegister('fAYck', function (r, s) {
    var i = $lAS8A$path.join,
      a = $lAS8A$path.resolve,
      u = $lAS8A$path.dirname,
      l = {
        extensions: ['js', 'json', 'coffee'],
        recurse: !0,
        rename: function (r) {
          return r;
        },
        visit: function (r) {
          return r;
        },
      };
    function p(r, s, i) {
      return (
        RegExp('\\.(' + i.extensions.join('|') + ')$', 'i').test(s) && // if options.include is a RegExp, evaluate it and make sure the path passes
        !(i.include && i.include instanceof RegExp && !i.include.test(r)) && // if options.include is a function, evaluate it and make sure the path passes
        !(i.include && 'function' == typeof i.include && !i.include(r, s)) && // if options.exclude is a RegExp, evaluate it and make sure the path doesn't pass
        !(i.exclude && i.exclude instanceof RegExp && i.exclude.test(r)) && // if options.exclude is a function, evaluate it and make sure the path doesn't pass
        !(i.exclude && 'function' == typeof i.exclude && i.exclude(r, s))
      );
    }
    function o(r, s, d) {
      var m = {};
      for (var y in (s && !d && 'string' != typeof s && ((d = s), (s = null)), // default options
      (d = d || {}),
      l))
        void 0 === d[y] && (d[y] = l[y]);
      return (
        // if no path was passed in, assume the equivelant of __dirname from caller
        // otherwise, resolve path relative to the equivalent of __dirname
        (s = s ? a(u(r.filename), s) : u(r.filename)), // get the path of each file in specified directory, append to current tree node, recurse
        $lAS8A$fs.readdirSync(s).forEach(function (a) {
          var u,
            l,
            y,
            h = i(s, a);
          $lAS8A$fs.statSync(h).isDirectory() && d.recurse
            ? Object.keys(
                // this node is a directory; recurse
                (u = o(r, h, d)),
              ).length && (m[d.rename(a, h, a)] = u)
            : h !== r.filename &&
              p(h, a, d) && // hash node key shouldn't include file extension
              ((l = a.substring(0, a.lastIndexOf('.'))),
              (y = r.require(h)),
              (m[d.rename(l, h, a)] = d.visit(y, h, a) || y));
        }),
        m
      );
    }
    (r.exports = o), (r.exports.defaults = l);
  }),
  parcelRegister('e3oci', function (r, s) {
    var i = parcelRequire('cIG6g'),
      a = parcelRequire('4nojV'),
      u = parcelRequire('4svCq');
    let l = (r) => {
      if ('string' != typeof r || 0 === r.length || 0 === (r = i(r)).length)
        return 0;
      r = r.replace(u(), '  ');
      let s = 0;
      for (let i = 0; i < r.length; i++) {
        let u = r.codePointAt(i); // Ignore control characters
        u <= 31 ||
          (u >= 127 && u <= 159) ||
          (u >= 768 && u <= 879) ||
          (u > 65535 && i++, (s += a(u) ? 2 : 1));
      }
      return s;
    };
    (r.exports = l), // TODO: remove this in the next major version
      (r.exports.default = l);
  }),
  parcelRegister('cIG6g', function (r, s) {
    var i = parcelRequire('bc82j');
    r.exports = (r) => ('string' == typeof r ? r.replace(i(), '') : r);
  }),
  parcelRegister('bc82j', function (r, s) {
    r.exports = ({ onlyFirst: r = !1 } = {}) => {
      let s =
        '[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)|(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-ntqry=><~]))';
      return new RegExp(s, r ? void 0 : 'g');
    };
  }),
  parcelRegister('4nojV', function (r, s) {
    let i = (r) =>
      !Number.isNaN(r) &&
      r >= 4352 &&
      (r <= 4447 || // Hangul Jamo
        9001 === r || // LEFT-POINTING ANGLE BRACKET
        9002 === r || // RIGHT-POINTING ANGLE BRACKET
        // CJK Radicals Supplement .. Enclosed CJK Letters and Months
        (11904 <= r && r <= 12871 && 12351 !== r) || // Enclosed CJK Letters and Months .. CJK Unified Ideographs Extension A
        (12880 <= r && r <= 19903) || // CJK Unified Ideographs .. Yi Radicals
        (19968 <= r && r <= 42182) || // Hangul Jamo Extended-A
        (43360 <= r && r <= 43388) || // Hangul Syllables
        (44032 <= r && r <= 55203) || // CJK Compatibility Ideographs
        (63744 <= r && r <= 64255) || // Vertical Forms
        (65040 <= r && r <= 65049) || // CJK Compatibility Forms .. Small Form Variants
        (65072 <= r && r <= 65131) || // Halfwidth and Fullwidth Forms
        (65281 <= r && r <= 65376) ||
        (65504 <= r && r <= 65510) || // Kana Supplement
        (110592 <= r && r <= 110593) || // Enclosed Ideographic Supplement
        (127488 <= r && r <= 127569) || // CJK Unified Ideographs Extension B .. Tertiary Ideographic Plane
        (131072 <= r && r <= 262141));
    (r.exports = i), (r.exports.default = i);
  }),
  parcelRegister('4svCq', function (r, s) {
    r.exports = function () {
      // https://mths.be/emoji
      return /\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73)\uDB40\uDC7F|\uD83D\uDC68(?:\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68\uD83C\uDFFB|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFE])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D[\uDC66\uDC67])|[\u2695\u2696\u2708]\uFE0F|\uD83D[\uDC66\uDC67]|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|(?:\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708])\uFE0F|\uD83C\uDFFB\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C[\uDFFB-\uDFFF])|(?:\uD83E\uDDD1\uD83C\uDFFB\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)\uD83C\uDFFB|\uD83E\uDDD1(?:\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1)|(?:\uD83E\uDDD1\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D(?:\uD83D[\uDC68\uDC69]))(?:\uD83C[\uDFFB-\uDFFE])|(?:\uD83E\uDDD1\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB\uDFFC])|\uD83D\uDC69(?:\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFD-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFB\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFC-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD]))|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|(?:\uD83E\uDDD1\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB-\uDFFD])|\uD83D\uDC69\u200D\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])|(?:(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)\uFE0F|\uD83D\uDC6F|\uD83E[\uDD3C\uDDDE\uDDDF])\u200D[\u2640\u2642]|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|\u200D[\u2640\u2642])|\uD83C\uDFF4\u200D\u2620)\uFE0F|\uD83D\uDC69\u200D\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|\uD83D\uDC15\u200D\uD83E\uDDBA|\uD83D\uDC69\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC67|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDF6\uD83C\uDDE6|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC6B-\uDC6D\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDB5\uDDB6\uDDBB\uDDD2-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDED5\uDEEB\uDEEC\uDEF4-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDED5\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])\uFE0F|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDC8F\uDC91\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1F\uDD26\uDD30-\uDD39\uDD3C-\uDD3E\uDDB5\uDDB6\uDDB8\uDDB9\uDDBB\uDDCD-\uDDCF\uDDD1-\uDDDD])/g;
    };
  });
const $255fb41b132aa566$export$6f4ae1207c703045 = parcelRequire('4vrNm')(
    process.argv.slice(2),
  ),
  $5882dae597e6a3e6$export$e506a1d27d1eaa20 = {
    maxConcurrentOpenIssues: 1,
    mutationsToTestInOneRun: 5,
  }; // module.exports = { argv };
var $2ff1e7ce012dea94$exports = {};
Object.defineProperty($2ff1e7ce012dea94$exports, '__esModule', { value: !0 }),
  ($2ff1e7ce012dea94$exports.makeValidator =
    $2ff1e7ce012dea94$exports.makeExactValidator =
      void 0);
var $d6FMZ = parcelRequire('d6FMZ');
$d6FMZ.__exportStar(parcelRequire('NgcaU'), $2ff1e7ce012dea94$exports),
  $d6FMZ.__exportStar(parcelRequire('2uUOe'), $2ff1e7ce012dea94$exports),
  $d6FMZ.__exportStar(parcelRequire('2EPDb'), $2ff1e7ce012dea94$exports),
  $d6FMZ.__exportStar(parcelRequire('kXeZK'), $2ff1e7ce012dea94$exports),
  $d6FMZ.__exportStar(parcelRequire('jFlhF'), $2ff1e7ce012dea94$exports),
  $d6FMZ.__exportStar(parcelRequire('cFG7F'), $2ff1e7ce012dea94$exports);
var $dPRJz = parcelRequire('dPRJz');
Object.defineProperty($2ff1e7ce012dea94$exports, 'makeExactValidator', {
  enumerable: !0,
  get: function () {
    return $dPRJz.makeExactValidator;
  },
}),
  Object.defineProperty($2ff1e7ce012dea94$exports, 'makeValidator', {
    enumerable: !0,
    get: function () {
      return $dPRJz.makeValidator;
    },
  });
const $6f0a9769018b6b38$export$a7b6bc01c63cdfc3 = (0,
  $2ff1e7ce012dea94$exports.cleanEnv)(process.env, {
    CREATE_ISSUES: (0, $2ff1e7ce012dea94$exports.bool)({ default: !1 }),
    SAVE_UNMATCHED: (0, $2ff1e7ce012dea94$exports.bool)({ default: !1 }),
    FILE_GLOB: (0, $2ff1e7ce012dea94$exports.str)({
      default: '**/test/!(*.test)+(.js|.ts)',
    }),
  }),
  $e9e004a6c8c18eec$var$mutationFile =
    process.env.MUTATION_FILE || 'mutations.json',
  $e9e004a6c8c18eec$export$f441c743ab9c3137 = (r) => {
    $parcel$interopDefault($lAS8A$nodefs).writeFileSync(
      $e9e004a6c8c18eec$var$mutationFile,
      JSON.stringify(r, null, 2),
    );
  },
  $e9e004a6c8c18eec$export$9c1a4d5435a29982 = () => {
    let r = $parcel$interopDefault($lAS8A$nodepath).resolve(
      process.cwd(),
      $e9e004a6c8c18eec$var$mutationFile,
    );
    return (
      console.log('mutationsPath', r),
      $parcel$interopDefault($lAS8A$nodefs).existsSync(r)
        ? JSON.parse(
            $parcel$interopDefault($lAS8A$nodefs).readFileSync(r, 'utf8'),
          )
        : {}
    );
  },
  $fc6ee8671cb7f178$export$b443de428723626 = (r, { sha: s, repoUrl: i }) =>
    `Mutation location: "${r.fileName}:${r.line}"

${s && i ? `${i}/blob/${s}/${r.fileName}#L${r.line}-L${r.line + 5}` : ''}

Original statement: 
\`\`\`
${r.text}
\`\`\`

Mutated code:
\`\`\`
${r.mutatedStatement}
\`\`\`
`.replaceAll('"', "'");
class $ecc1242f72bc1b12$export$4f22f74eddb7716a {
  list = async () => {
    throw Error('method not implemented');
  };
  close = async () => {
    throw Error('method not implemented');
  };
  create = async () => {
    throw Error('method not implemented');
  };
  update = async () => {
    throw Error('method not implemented');
  };
}
class $a011d9334cfe1916$export$9d95ff2f76dfd3e2 extends $ecc1242f72bc1b12$export$4f22f74eddb7716a {
  list = async () => {
    let r = $e9e004a6c8c18eec$export$9c1a4d5435a29982();
    return Object.values(r)
      .filter(({ issueCreated: r }) => !!r)
      .map(({ issueCreated: r }) => r);
  };
  close = async (r) => {
    console.log('closing dummy issue', r);
  };
  create = async (r) => {
    console.log('creating issue for', r);
    let s = `Dummy issue ${r.id}`;
    return s.replaceAll('\n', '');
  };
  update = async (r, s) => {
    console.log(
      'updating dummy issue',
      s,
      'with',
      $fc6ee8671cb7f178$export$b443de428723626(r, {}),
    );
  };
}
const $843443657aee08fb$export$9087f1a05b437404 = async (r) =>
    new Promise((s) => {
      console.log('execute', r);
      let i = 6e4;
      (0, $lAS8A$nodechild_process.exec)(r, { timeout: Number(i) }, (r, i) => {
        if (r) {
          console.debug(`error: ${r.message}`), // console.debug(stderr)
            s(!1);
          return;
        } // console.debug(`stdout: ${stdout}`);
        console.log('script executed succesfully'), s(i);
      });
    }),
  $3f1f167695743145$var$repoUrl =
    'https://github.com/' + process.env.GITHUB_REPOSITORY,
  $3f1f167695743145$var$sha = process.env.GITHUB_SHA;
class $3f1f167695743145$export$d33938e6c96be8b7 extends $ecc1242f72bc1b12$export$4f22f74eddb7716a {
  list = async () => {
    let r = await $843443657aee08fb$export$9087f1a05b437404(
      'gh issue list --state open',
    ); // todo: return objects here instead of just strings
    return r.split('\n').filter((r) => r.includes('Mutation survived'));
  };
  close = async (r) => {
    // todo: add comment to explain why the issue was closed
    await $843443657aee08fb$export$9087f1a05b437404(`gh issue close ${r}`);
  };
  create = async (r) => {
    console.log('creating issue for', r);
    let s = $fc6ee8671cb7f178$export$b443de428723626(r, {
        repoUrl: $3f1f167695743145$var$repoUrl,
        sha: $3f1f167695743145$var$sha,
      }),
      i = '.tmp-issue-body';
    $parcel$interopDefault($lAS8A$nodefs).writeFileSync(i, s);
    let a = await $843443657aee08fb$export$9087f1a05b437404(
      `gh issue create --title "Mutation survived in ${r.fileName} (${r.id})" --body-file "${i}" --assignee gvdp`,
    );
    return (
      $parcel$interopDefault($lAS8A$nodefs).rmSync(i), a.replaceAll('\n', '')
    );
  };
  update = async (r, s) => {
    let i = $fc6ee8671cb7f178$export$b443de428723626(r, {
        repoUrl: $3f1f167695743145$var$repoUrl,
        sha: $3f1f167695743145$var$sha,
      }),
      a = '.tmp-issue-body';
    $parcel$interopDefault($lAS8A$nodefs).writeFileSync(a, i),
      await $843443657aee08fb$export$9087f1a05b437404(
        `gh issue edit ${s} --body-file ${a}`,
      ),
      $parcel$interopDefault($lAS8A$nodefs).rmSync(a);
  };
}
const $0ef1f2f3baecd7c3$export$6bb76d6eba7e258c = () =>
    $6f0a9769018b6b38$export$a7b6bc01c63cdfc3.CREATE_ISSUES
      ? new $3f1f167695743145$export$d33938e6c96be8b7()
      : new $a011d9334cfe1916$export$9d95ff2f76dfd3e2(),
  $3c760160715c7dbd$var$closeObsoleteIssues = async (r) => {
    let s = $0ef1f2f3baecd7c3$export$6bb76d6eba7e258c(),
      i = await s.list();
    /* eslint-disable no-await-in-loop */ for (let a of (console.log(
      'existingIssues',
      i,
    ),
    i)) {
      let i = Object.keys(r).some((r) => a.includes(r));
      console.log(a, i);
      let u = a.split('	')[0];
      i ||
        (console.log(
          'issue has key which does not exist as mutation, deleting',
        ),
        await s.close(u)); // Todo: remove these from mutations json too?
    }
    /* eslint-enable no-await-in-loop */ return r;
  },
  $3c760160715c7dbd$var$closeIssuesWithKilledMutations = async (r) => {
    let s = $0ef1f2f3baecd7c3$export$6bb76d6eba7e258c();
    /* eslint-disable no-await-in-loop */ for (let i of Object.values(r).filter(
      ({ issueCreated: r, mutationSurvived: s }) => !!r && !s,
    )) {
      console.log('mutation was killed, closing related issue', i),
        console.log('client', s);
      let r = `${i.issueCreated}`.includes('\n')
        ? i.issueCreated.replaceAll('\n', '').split('/').pop()
        : i.issueCreated;
      await s.close(r), delete i.issueCreated;
    }
    /* eslint-enable no-await-in-loop */ return r;
  },
  $3c760160715c7dbd$var$updateExistingIssueBodies = async (r) => {
    let s = $0ef1f2f3baecd7c3$export$6bb76d6eba7e258c(),
      i = await s.list();
    /* eslint-disable no-await-in-loop */ for (let a of (console.log(
      'existingIssues',
      i,
    ),
    i)) {
      let i = a.split('	')[0],
        u = Object.keys(r).find((r) => a.includes(r));
      console.log(`issue ${i} exists for mutation`, r[u]), // todo: add issueCreated property here with correct link
        (r[u].issueCreated = i),
        console.log('updating issue with latest form of body'),
        await s.update(r[u], i);
    }
    /* eslint-enable no-await-in-loop */ return r;
  },
  $3c760160715c7dbd$export$3c85b955ff043bc2 = async function (r) {
    return $3c760160715c7dbd$var$closeObsoleteIssues(
      (r = await $3c760160715c7dbd$var$closeIssuesWithKilledMutations(r)),
    );
  },
  $3c760160715c7dbd$export$771976587873f9a3 = async (r) => (
    (r = await $3c760160715c7dbd$export$3c85b955ff043bc2(r)),
    (r = await $3c760160715c7dbd$var$updateExistingIssueBodies(r)),
    (r = await $3c760160715c7dbd$var$createIssuesForSurvivingMutations(r))
  ),
  $3c760160715c7dbd$var$createIssuesForSurvivingMutations = async (r) => {
    let s = $0ef1f2f3baecd7c3$export$6bb76d6eba7e258c();
    console.log('processing mutation results, creating issues if needed');
    let i = await s.list(),
      a = 0;
    for (let u of Object.values(r).filter(({ mutationSurvived: r }) => r)) {
      if (
        (console.log(
          'checking for max limit',
          i.length + a,
          '>=',
          $5882dae597e6a3e6$export$e506a1d27d1eaa20.maxConcurrentOpenIssues,
        ),
        i.length + a >=
          $5882dae597e6a3e6$export$e506a1d27d1eaa20.maxConcurrentOpenIssues)
      ) {
        console.log('max number of issues created, exiting');
        break;
      }
      if (u.issueCreated) {
        console.log('issue', u.issueCreated, 'already exists');
        continue;
      }
      let l = await s.create(u);
      if (((r[u.id] = { ...u, issueCreated: l }), l))
        a++, console.log('created issue', l);
      else throw Error('Creating issue failed');
    }
    /* eslint-enable no-await-in-loop */ return r;
  };
var $ujPjD = parcelRequire('ujPjD'),
  $6c37920ac612d144$exports = {};
try {
  $6c37920ac612d144$exports = $6c37920ac612d144$import$94967be42bd1940a;
} catch (error1) {
  if ('MODULE_NOT_FOUND' !== error1.code) throw error1;
  try {
    $6c37920ac612d144$exports = $6c37920ac612d144$import$4a13f97f882ae4c7;
  } catch (error2) {
    if ('MODULE_NOT_FOUND' !== error2.code) throw error2;
    throw error1;
  }
}
try {
  $6c37920ac612d144$exports.nodeTypeInfo = parcelRequire('lJ98e');
} catch (_) {}
var $1ff909ba7d7c401e$exports = {};
try {
  $1ff909ba7d7c401e$exports = $1ff909ba7d7c401e$import$97a5678ac35ee7f;
} catch (error1) {
  if ('MODULE_NOT_FOUND' !== error1.code) throw error1;
  try {
    $1ff909ba7d7c401e$exports = $1ff909ba7d7c401e$import$ac842e76896a3a20;
  } catch (error2) {
    if ('MODULE_NOT_FOUND' !== error2.code) throw error2;
    throw error1;
  }
}
try {
  ($1ff909ba7d7c401e$exports.typescript.nodeTypeInfo = parcelRequire('6oIfz')),
    ($1ff909ba7d7c401e$exports.tsx.nodeTypeInfo = parcelRequire('aQMjn'));
} catch (_) {}
var $a4e150a2e58d0435$exports = {},
  $1ccc9e6c62835c92$exports = {};
function $1ccc9e6c62835c92$var$balanced(r, s, i) {
  r instanceof RegExp && (r = $1ccc9e6c62835c92$var$maybeMatch(r, i)),
    s instanceof RegExp && (s = $1ccc9e6c62835c92$var$maybeMatch(s, i));
  var a = $1ccc9e6c62835c92$var$range(r, s, i);
  return (
    a && {
      start: a[0],
      end: a[1],
      pre: i.slice(0, a[0]),
      body: i.slice(a[0] + r.length, a[1]),
      post: i.slice(a[1] + s.length),
    }
  );
}
function $1ccc9e6c62835c92$var$maybeMatch(r, s) {
  var i = s.match(r);
  return i ? i[0] : null;
}
function $1ccc9e6c62835c92$var$range(r, s, i) {
  var a,
    u,
    l,
    p,
    o,
    d = i.indexOf(r),
    m = i.indexOf(s, d + 1),
    y = d;
  if (d >= 0 && m > 0) {
    if (r === s) return [d, m];
    for (a = [], l = i.length; y >= 0 && !o; )
      y == d
        ? (a.push(y), (d = i.indexOf(r, y + 1)))
        : 1 == a.length
        ? (o = [a.pop(), m])
        : ((u = a.pop()) < l && ((l = u), (p = m)), (m = i.indexOf(s, y + 1))),
        (y = d < m && d >= 0 ? d : m);
    a.length && (o = [l, p]);
  }
  return o;
}
($1ccc9e6c62835c92$exports = $1ccc9e6c62835c92$var$balanced),
  ($1ccc9e6c62835c92$var$balanced.range = $1ccc9e6c62835c92$var$range),
  ($a4e150a2e58d0435$exports = $a4e150a2e58d0435$var$expandTop);
var $a4e150a2e58d0435$var$escSlash = '\x00SLASH' + Math.random() + '\x00',
  $a4e150a2e58d0435$var$escOpen = '\x00OPEN' + Math.random() + '\x00',
  $a4e150a2e58d0435$var$escClose = '\x00CLOSE' + Math.random() + '\x00',
  $a4e150a2e58d0435$var$escComma = '\x00COMMA' + Math.random() + '\x00',
  $a4e150a2e58d0435$var$escPeriod = '\x00PERIOD' + Math.random() + '\x00';
function $a4e150a2e58d0435$var$numeric(r) {
  return parseInt(r, 10) == r ? parseInt(r, 10) : r.charCodeAt(0);
}
function $a4e150a2e58d0435$var$escapeBraces(r) {
  return r
    .split('\\\\')
    .join($a4e150a2e58d0435$var$escSlash)
    .split('\\{')
    .join($a4e150a2e58d0435$var$escOpen)
    .split('\\}')
    .join($a4e150a2e58d0435$var$escClose)
    .split('\\,')
    .join($a4e150a2e58d0435$var$escComma)
    .split('\\.')
    .join($a4e150a2e58d0435$var$escPeriod);
}
function $a4e150a2e58d0435$var$unescapeBraces(r) {
  return r
    .split($a4e150a2e58d0435$var$escSlash)
    .join('\\')
    .split($a4e150a2e58d0435$var$escOpen)
    .join('{')
    .split($a4e150a2e58d0435$var$escClose)
    .join('}')
    .split($a4e150a2e58d0435$var$escComma)
    .join(',')
    .split($a4e150a2e58d0435$var$escPeriod)
    .join('.');
} // Basically just str.split(","), but handling cases
// where we have nested braced sections, which should be
// treated as individual members, like {a,{b,c},d}
function $a4e150a2e58d0435$var$parseCommaParts(r) {
  if (!r) return [''];
  var s = [],
    i = $1ccc9e6c62835c92$exports('{', '}', r);
  if (!i) return r.split(',');
  var a = i.pre,
    u = i.body,
    l = i.post,
    p = a.split(',');
  p[p.length - 1] += '{' + u + '}';
  var o = $a4e150a2e58d0435$var$parseCommaParts(l);
  return (
    l.length && ((p[p.length - 1] += o.shift()), p.push.apply(p, o)),
    s.push.apply(s, p),
    s
  );
}
function $a4e150a2e58d0435$var$expandTop(r) {
  return r
    ? ('{}' === r.substr(0, 2) && (r = '\\{\\}' + r.substr(2)),
      $a4e150a2e58d0435$var$expand(
        $a4e150a2e58d0435$var$escapeBraces(r),
        !0,
      ).map($a4e150a2e58d0435$var$unescapeBraces))
    : [];
}
function $a4e150a2e58d0435$var$embrace(r) {
  return '{' + r + '}';
}
function $a4e150a2e58d0435$var$isPadded(r) {
  return /^-?0\d/.test(r);
}
function $a4e150a2e58d0435$var$lte(r, s) {
  return r <= s;
}
function $a4e150a2e58d0435$var$gte(r, s) {
  return r >= s;
}
function $a4e150a2e58d0435$var$expand(r, s) {
  var i = [],
    a = $1ccc9e6c62835c92$exports('{', '}', r);
  if (!a) return [r]; // no need to expand pre, since it is guaranteed to be free of brace-sets
  var u = a.pre,
    l = a.post.length ? $a4e150a2e58d0435$var$expand(a.post, !1) : [''];
  if (/\$$/.test(a.pre))
    for (var p = 0; p < l.length; p++) {
      var o = u + '{' + a.body + '}' + l[p];
      i.push(o);
    }
  else {
    var d = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(a.body),
      m = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(a.body),
      y = d || m,
      h = a.body.indexOf(',') >= 0;
    if (!y && !h)
      return (
        // {a},b}
        a.post.match(/,.*\}/)
          ? $a4e150a2e58d0435$var$expand(
              (r =
                a.pre + '{' + a.body + $a4e150a2e58d0435$var$escClose + a.post),
            )
          : [r]
      );
    if (y) f = a.body.split(/\.\./);
    else if (
      1 === (f = $a4e150a2e58d0435$var$parseCommaParts(a.body)).length &&
      1 === // x{{a,b}}y ==> x{a}y x{b}y
        (f = $a4e150a2e58d0435$var$expand(f[0], !1).map(
          $a4e150a2e58d0435$var$embrace,
        )).length
    )
      return l.map(function (r) {
        return a.pre + f[0] + r;
      });
    if (y) {
      var f,
        c,
        g,
        D = $a4e150a2e58d0435$var$numeric(f[0]),
        b = $a4e150a2e58d0435$var$numeric(f[1]),
        x = Math.max(f[0].length, f[1].length),
        v = 3 == f.length ? Math.abs($a4e150a2e58d0435$var$numeric(f[2])) : 1,
        w = $a4e150a2e58d0435$var$lte;
      b < D && ((v *= -1), (w = $a4e150a2e58d0435$var$gte));
      var E = f.some($a4e150a2e58d0435$var$isPadded);
      c = [];
      for (var q = D; w(q, b); q += v) {
        if (m) '\\' === (g = String.fromCharCode(q)) && (g = '');
        else if (((g = String(q)), E)) {
          var C = x - g.length;
          if (C > 0) {
            var F = Array(C + 1).join('0');
            g = q < 0 ? '-' + F + g.slice(1) : F + g;
          }
        }
        c.push(g);
      }
    } else {
      c = [];
      for (var S = 0; S < f.length; S++)
        c.push.apply(c, $a4e150a2e58d0435$var$expand(f[S], !1));
    }
    for (var S = 0; S < c.length; S++)
      for (var p = 0; p < l.length; p++) {
        var o = u + c[S] + l[p];
        (!s || y || o) && i.push(o);
      }
  }
  return i;
}
const $b7d2acb1d73fcfed$var$MAX_PATTERN_LENGTH = 65536,
  $b7d2acb1d73fcfed$export$fd15c38a89c33022 = (r) => {
    if ('string' != typeof r) throw TypeError('invalid pattern');
    if (r.length > $b7d2acb1d73fcfed$var$MAX_PATTERN_LENGTH)
      throw TypeError('pattern is too long');
  },
  $b599bb745ce670d5$var$posixClasses = {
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
  $b599bb745ce670d5$var$braceEscape = (r) => r.replace(/[[\]\\-]/g, '\\$&'),
  $b599bb745ce670d5$var$regexpEscape = (r) =>
    r.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'),
  $b599bb745ce670d5$var$rangesToString = (r) => r.join(''),
  $b599bb745ce670d5$export$542081d93172af = (r, s) => {
    let i = s;
    /* c8 ignore start */ if ('[' !== r.charAt(i))
      throw Error('not in a brace expression');
    /* c8 ignore stop */ let a = [],
      u = [],
      l = i + 1,
      p = !1,
      o = !1,
      d = !1,
      m = !1,
      y = i,
      h = '';
    e: for (; l < r.length; ) {
      let s = r.charAt(l);
      if (('!' === s || '^' === s) && l === i + 1) {
        (m = !0), l++;
        continue;
      }
      if (']' === s && p && !d) {
        y = l + 1;
        break;
      }
      if (((p = !0), '\\' === s && !d)) {
        (d = !0), l++;
        continue;
      }
      if ('[' === s && !d) {
        // either a posix class, a collation equivalent, or just a [
        for (let [s, [p, d, m]] of Object.entries(
          $b599bb745ce670d5$var$posixClasses,
        ))
          if (r.startsWith(s, l)) {
            // invalid, [a-[] is fine, but not [a-[:alpha]]
            if (h) return ['$.', !1, r.length - i, !0];
            (l += s.length), m ? u.push(p) : a.push(p), (o = o || d);
            continue e;
          }
      }
      if (
        // now it's just a normal character, effectively
        ((d = !1), h)
      ) {
        s > h
          ? a.push(
              $b599bb745ce670d5$var$braceEscape(h) +
                '-' +
                $b599bb745ce670d5$var$braceEscape(s),
            )
          : s === h && a.push($b599bb745ce670d5$var$braceEscape(s)),
          (h = ''),
          l++;
        continue;
      } // now might be the start of a range.
      // can be either c-d or c-] or c<more...>] or c] at this point
      if (r.startsWith('-]', l + 1)) {
        a.push($b599bb745ce670d5$var$braceEscape(s + '-')), (l += 2);
        continue;
      }
      if (r.startsWith('-', l + 1)) {
        (h = s), (l += 2);
        continue;
      } // not the start of a range, just a single character
      a.push($b599bb745ce670d5$var$braceEscape(s)), l++;
    }
    if (y < l)
      // but might still be valid as a literal match.
      return ['', !1, 0, !1]; // if we got no ranges and no negates, then we have a range that
    // cannot possibly match anything, and that poisons the whole glob
    if (!a.length && !u.length) return ['$.', !1, r.length - i, !0]; // if we got one positive range, and it's a single character, then that's
    // not actually a magic pattern, it's just that one literal character.
    // we should not treat that as "magic", we should just return the literal
    // character. [_] is a perfectly valid way to escape glob magic chars.
    if (0 === u.length && 1 === a.length && /^\\?.$/.test(a[0]) && !m) {
      let r = 2 === a[0].length ? a[0].slice(-1) : a[0];
      return [$b599bb745ce670d5$var$regexpEscape(r), !1, y - i, !1];
    }
    let f =
        '[' + (m ? '^' : '') + $b599bb745ce670d5$var$rangesToString(a) + ']',
      c = '[' + (m ? '' : '^') + $b599bb745ce670d5$var$rangesToString(u) + ']',
      g = a.length && u.length ? '(' + f + '|' + c + ')' : a.length ? f : c;
    return [g, o, y - i, !0];
  },
  $66d0fd54a52323e4$export$e8bacd2802a88316 = (
    r,
    { windowsPathsNoEscape: s = !1 } = {},
  ) =>
    s
      ? r.replace(/\[([^\/\\])\]/g, '$1')
      : r
          .replace(/((?!\\).|^)\[([^\/\\])\]/g, '$1$2')
          .replace(/\\([^\/])/g, '$1'),
  $b8e27f7a13af296b$var$types = new Set(['!', '?', '+', '*', '@']),
  $b8e27f7a13af296b$var$isExtglobType = (r) =>
    $b8e27f7a13af296b$var$types.has(r),
  $b8e27f7a13af296b$var$startNoTraversal = '(?!\\.\\.?(?:$|/))',
  $b8e27f7a13af296b$var$startNoDot = '(?!\\.)',
  $b8e27f7a13af296b$var$addPatternStart = new Set(['[', '.']),
  $b8e27f7a13af296b$var$justDots = new Set(['..', '.']),
  $b8e27f7a13af296b$var$reSpecials = new Set('().*{}+?[]^$\\!'),
  $b8e27f7a13af296b$var$regExpEscape = (r) =>
    r.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'),
  $b8e27f7a13af296b$var$qmark = '[^/]',
  $b8e27f7a13af296b$var$star = $b8e27f7a13af296b$var$qmark + '*?',
  $b8e27f7a13af296b$var$starNoEmpty = $b8e27f7a13af296b$var$qmark + '+?';
class $b8e27f7a13af296b$export$f65a2bad84928952 {
  type;
  #e;
  #t;
  #r = !1;
  #s = [];
  #i;
  #n;
  #a;
  #u = !1;
  #l;
  #p; // set to true if it's an extglob with no children
  // (which really means one child of '')
  #o = !1;
  constructor(r, s, i = {}) {
    (this.type = r),
      r && (this.#t = !0),
      (this.#i = s),
      (this.#e = this.#i ? this.#i.#e : this),
      (this.#l = this.#e === this ? i : this.#e.#l),
      (this.#a = this.#e === this ? [] : this.#e.#a),
      '!' !== r || this.#e.#u || this.#a.push(this),
      (this.#n = this.#i ? this.#i.#s.length : 0);
  }
  get hasMagic() {
    /* c8 ignore start */ if (void 0 !== this.#t) return this.#t;
    /* c8 ignore stop */ for (let r of this.#s)
      if ('string' != typeof r && (r.type || r.hasMagic)) return (this.#t = !0); // note: will be undefined until we generate the regexp src and find out
    return this.#t;
  } // reconstructs the pattern
  toString() {
    return void 0 !== this.#p
      ? this.#p
      : this.type
      ? (this.#p =
          this.type + '(' + this.#s.map((r) => String(r)).join('|') + ')')
      : (this.#p = this.#s.map((r) => String(r)).join(''));
  }
  #d() {
    let r;
    /* c8 ignore start */ if (this !== this.#e)
      throw Error('should only call on root');
    if (this.#u) return this;
    for (
      /* c8 ignore stop */ // call toString() once to fill this out
      this.toString(), this.#u = !0;
      (r = this.#a.pop());

    ) {
      if ('!' !== r.type) continue; // walk up the tree, appending everthing that comes AFTER parentIndex
      let s = r,
        i = s.#i;
      for (; i; ) {
        for (let a = s.#n + 1; !i.type && a < i.#s.length; a++)
          for (let s of r.#s) {
            /* c8 ignore start */ if ('string' == typeof s)
              throw Error('string part in extglob AST??');
            /* c8 ignore stop */ s.copyIn(i.#s[a]);
          }
        i = (s = i).#i;
      }
    }
    return this;
  }
  push(...r) {
    for (let s of r)
      if ('' !== s) {
        /* c8 ignore start */ if (
          'string' != typeof s &&
          !(
            s instanceof $b8e27f7a13af296b$export$f65a2bad84928952 &&
            s.#i === this
          )
        )
          throw Error('invalid part: ' + s);
        /* c8 ignore stop */ this.#s.push(s);
      }
  }
  toJSON() {
    let r =
      null === this.type
        ? this.#s.slice().map((r) => ('string' == typeof r ? r : r.toJSON()))
        : [this.type, ...this.#s.map((r) => r.toJSON())];
    return (
      this.isStart() && !this.type && r.unshift([]),
      this.isEnd() &&
        (this === this.#e || (this.#e.#u && this.#i?.type === '!')) &&
        r.push({}),
      r
    );
  }
  isStart() {
    if (this.#e === this) return !0; // if (this.type) return !!this.#parent?.isStart()
    if (!this.#i?.isStart()) return !1;
    if (0 === this.#n) return !0; // if everything AHEAD of this is a negation, then it's still the "start"
    let r = this.#i;
    for (let s = 0; s < this.#n; s++) {
      let i = r.#s[s];
      if (
        !(
          i instanceof $b8e27f7a13af296b$export$f65a2bad84928952 &&
          '!' === i.type
        )
      )
        return !1;
    }
    return !0;
  }
  isEnd() {
    if (this.#e === this || this.#i?.type === '!') return !0;
    if (!this.#i?.isEnd()) return !1;
    if (!this.type) return this.#i?.isEnd(); // if not root, it'll always have a parent
    /* c8 ignore start */ let r = this.#i ? this.#i.#s.length : 0;
    /* c8 ignore stop */ return this.#n === r - 1;
  }
  copyIn(r) {
    'string' == typeof r ? this.push(r) : this.push(r.clone(this));
  }
  clone(r) {
    let s = new $b8e27f7a13af296b$export$f65a2bad84928952(this.type, r);
    for (let r of this.#s) s.copyIn(r);
    return s;
  }
  static #m(r, s, i, a) {
    let u = !1,
      l = !1,
      p = -1,
      o = !1;
    if (null === s.type) {
      // outside of a extglob, append until we find a start
      let d = i,
        m = '';
      for (; d < r.length; ) {
        let i = r.charAt(d++); // still accumulate escapes at this point, but we do ignore
        // starts that are escaped
        if (u || '\\' === i) {
          (u = !u), (m += i);
          continue;
        }
        if (l) {
          d === p + 1
            ? ('^' === i || '!' === i) && (o = !0)
            : ']' !== i || (d === p + 2 && o) || (l = !1),
            (m += i);
          continue;
        }
        if ('[' === i) {
          (l = !0), (p = d), (o = !1), (m += i);
          continue;
        }
        if (
          !a.noext &&
          $b8e27f7a13af296b$var$isExtglobType(i) &&
          '(' === r.charAt(d)
        ) {
          s.push(m), (m = '');
          let u = new $b8e27f7a13af296b$export$f65a2bad84928952(i, s);
          (d = $b8e27f7a13af296b$export$f65a2bad84928952.#m(r, u, d, a)),
            s.push(u);
          continue;
        }
        m += i;
      }
      return s.push(m), d;
    } // some kind of extglob, pos is at the (
    // find the next | or )
    let d = i + 1,
      m = new $b8e27f7a13af296b$export$f65a2bad84928952(null, s),
      y = [],
      h = '';
    for (; d < r.length; ) {
      let i = r.charAt(d++); // still accumulate escapes at this point, but we do ignore
      // starts that are escaped
      if (u || '\\' === i) {
        (u = !u), (h += i);
        continue;
      }
      if (l) {
        d === p + 1
          ? ('^' === i || '!' === i) && (o = !0)
          : ']' !== i || (d === p + 2 && o) || (l = !1),
          (h += i);
        continue;
      }
      if ('[' === i) {
        (l = !0), (p = d), (o = !1), (h += i);
        continue;
      }
      if ($b8e27f7a13af296b$var$isExtglobType(i) && '(' === r.charAt(d)) {
        m.push(h), (h = '');
        let s = new $b8e27f7a13af296b$export$f65a2bad84928952(i, m);
        m.push(s),
          (d = $b8e27f7a13af296b$export$f65a2bad84928952.#m(r, s, d, a));
        continue;
      }
      if ('|' === i) {
        m.push(h),
          (h = ''),
          y.push(m),
          (m = new $b8e27f7a13af296b$export$f65a2bad84928952(null, s));
        continue;
      }
      if (')' === i)
        return (
          '' === h && 0 === s.#s.length && (s.#o = !0),
          m.push(h),
          (h = ''),
          s.push(...y, m),
          d
        );
      h += i;
    }
    return (
      // unfinished extglob
      // if we got here, it was a malformed extglob! not an extglob, but
      // maybe something else in there.
      (s.type = null), (s.#t = void 0), (s.#s = [r.substring(i - 1)]), d
    );
  }
  static fromGlob(r, s = {}) {
    let i = new $b8e27f7a13af296b$export$f65a2bad84928952(null, void 0, s);
    return $b8e27f7a13af296b$export$f65a2bad84928952.#m(r, i, 0, s), i;
  } // returns the regular expression if there's magic, or the unescaped
  // string if not.
  toMMPattern() {
    // should only be called on root
    /* c8 ignore start */ if (this !== this.#e) return this.#e.toMMPattern();
    /* c8 ignore stop */ let r = this.toString(),
      [s, i, a, u] = this.toRegExpSource(),
      l =
        a ||
        this.#t ||
        (this.#l.nocase &&
          !this.#l.nocaseMagicOnly &&
          r.toUpperCase() !== r.toLowerCase());
    if (!l) return i;
    let p = (this.#l.nocase ? 'i' : '') + (u ? 'u' : '');
    return Object.assign(RegExp(`^${s}$`, p), { _src: s, _glob: r });
  } // returns the string match, the regexp source, whether there's magic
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
    if ((this.#e === this && this.#d(), !this.type)) {
      let r = this.isStart() && this.isEnd(),
        s = this.#s
          .map((s) => {
            let [i, a, u, l] =
              'string' == typeof s
                ? $b8e27f7a13af296b$export$f65a2bad84928952.#y(s, this.#t, r)
                : s.toRegExpSource();
            return (this.#t = this.#t || u), (this.#r = this.#r || l), i;
          })
          .join(''),
        i = '';
      if (this.isStart() && 'string' == typeof this.#s[0]) {
        // this is the string that will match the start of the pattern,
        // so we need to protect against dots and such.
        // '.' and '..' cannot match unless the pattern is that exactly,
        // even if it starts with . or dot:true is set.
        let r =
          1 === this.#s.length &&
          $b8e27f7a13af296b$var$justDots.has(this.#s[0]);
        if (!r) {
          let r = $b8e27f7a13af296b$var$addPatternStart,
            a =
              (this.#l.dot && r.has(s.charAt(0))) || // the pattern starts with \., and then [ or .
              (s.startsWith('\\.') && r.has(s.charAt(2))) || // the pattern starts with \.\., and then [ or .
              (s.startsWith('\\.\\.') && r.has(s.charAt(4))),
            u = !this.#l.dot && r.has(s.charAt(0));
          i = a
            ? $b8e27f7a13af296b$var$startNoTraversal
            : u
            ? $b8e27f7a13af296b$var$startNoDot
            : '';
        }
      } // append the "end of path portion" pattern to negation tails
      let a = '';
      this.isEnd() && this.#e.#u && this.#i?.type === '!' && (a = '(?:$|\\/)');
      let u = i + s + a;
      return [
        u,
        $66d0fd54a52323e4$export$e8bacd2802a88316(s),
        (this.#t = !!this.#t),
        this.#r,
      ];
    } // some kind of extglob
    let r = '!' === this.type ? '(?:(?!(?:' : '(?:',
      s = this.#s
        .map((r) => {
          // extglob ASTs should only contain parent ASTs
          /* c8 ignore start */ if ('string' == typeof r)
            throw Error('string type in extglob ast??'); /* c8 ignore stop */ // can ignore hasMagic, because extglobs are already always magic
          let [s, i, a, u] = r.toRegExpSource();
          return (this.#r = this.#r || u), s;
        })
        .filter((r) => !(this.isStart() && this.isEnd()) || !!r)
        .join('|');
    if (this.isStart() && this.isEnd() && !s && '!' !== this.type) {
      // invalid extglob, has to at least be *something* present, if it's
      // the entire path portion.
      let r = this.toString();
      return (
        (this.#s = [r]),
        (this.type = null),
        (this.#t = void 0),
        [r, $66d0fd54a52323e4$export$e8bacd2802a88316(this.toString()), !1, !1]
      );
    } // an empty !() is exactly equivalent to a starNoEmpty
    let i = '';
    if ('!' === this.type && this.#o)
      i =
        (this.isStart() && !this.#l.dot
          ? $b8e27f7a13af296b$var$startNoDot
          : '') + $b8e27f7a13af296b$var$starNoEmpty;
    else {
      let a =
        '!' === this.type
          ? '))' +
            (this.isStart() && !this.#l.dot
              ? $b8e27f7a13af296b$var$startNoDot
              : '') +
            $b8e27f7a13af296b$var$star +
            ')'
          : '@' === this.type
          ? ')'
          : `)${this.type}`;
      i = r + s + a;
    }
    return [
      i,
      $66d0fd54a52323e4$export$e8bacd2802a88316(s),
      (this.#t = !!this.#t),
      this.#r,
    ];
  }
  static #y(r, s, i = !1) {
    let a = !1,
      u = '',
      l = !1;
    for (let p = 0; p < r.length; p++) {
      let o = r.charAt(p);
      if (a) {
        (a = !1),
          (u += ($b8e27f7a13af296b$var$reSpecials.has(o) ? '\\' : '') + o);
        continue;
      }
      if ('\\' === o) {
        p === r.length - 1 ? (u += '\\\\') : (a = !0);
        continue;
      }
      if ('[' === o) {
        let [i, a, o, d] = $b599bb745ce670d5$export$542081d93172af(r, p);
        if (o) {
          (u += i), (l = l || a), (p += o - 1), (s = s || d);
          continue;
        }
      }
      if ('*' === o) {
        i && '*' === r
          ? (u += $b8e27f7a13af296b$var$starNoEmpty)
          : (u += $b8e27f7a13af296b$var$star),
          (s = !0);
        continue;
      }
      if ('?' === o) {
        (u += $b8e27f7a13af296b$var$qmark), (s = !0);
        continue;
      }
      u += $b8e27f7a13af296b$var$regExpEscape(o);
    }
    return [u, $66d0fd54a52323e4$export$e8bacd2802a88316(r), !!s, l];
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
 */ const $e5347651fcac73e1$export$4e7f196112fea3c5 = (
    r,
    { windowsPathsNoEscape: s = !1 } = {},
  ) =>
    s ? r.replace(/[?*()[\]]/g, '[$&]') : r.replace(/[?*()[\]\\]/g, '\\$&'),
  $9504914e0907baa9$export$262af1bf5171b3a1 = (
    r,
    s,
    i = {}, // shortcut: comments match nothing.
  ) => (
    $b7d2acb1d73fcfed$export$fd15c38a89c33022(s),
    (!!i.nocomment || '#' !== s.charAt(0)) &&
      new $9504914e0907baa9$export$cdceb28afdae3ea9(s, i).match(r)
  ),
  $9504914e0907baa9$var$starDotExtRE = /^\*+([^+@!?\*\[\(]*)$/,
  $9504914e0907baa9$var$starDotExtTest = (r) => (s) =>
    !s.startsWith('.') && s.endsWith(r),
  $9504914e0907baa9$var$starDotExtTestDot = (r) => (s) => s.endsWith(r),
  $9504914e0907baa9$var$starDotExtTestNocase = (r) => (
    (r = r.toLowerCase()),
    (s) => !s.startsWith('.') && s.toLowerCase().endsWith(r)
  ),
  $9504914e0907baa9$var$starDotExtTestNocaseDot = (r) => (
    (r = r.toLowerCase()), (s) => s.toLowerCase().endsWith(r)
  ),
  $9504914e0907baa9$var$starDotStarRE = /^\*+\.\*+$/,
  $9504914e0907baa9$var$starDotStarTest = (r) =>
    !r.startsWith('.') && r.includes('.'),
  $9504914e0907baa9$var$starDotStarTestDot = (r) =>
    '.' !== r && '..' !== r && r.includes('.'),
  $9504914e0907baa9$var$dotStarRE = /^\.\*+$/,
  $9504914e0907baa9$var$dotStarTest = (r) =>
    '.' !== r && '..' !== r && r.startsWith('.'),
  $9504914e0907baa9$var$starRE = /^\*+$/,
  $9504914e0907baa9$var$starTest = (r) => 0 !== r.length && !r.startsWith('.'),
  $9504914e0907baa9$var$starTestDot = (r) =>
    0 !== r.length && '.' !== r && '..' !== r,
  $9504914e0907baa9$var$qmarksRE = /^\?+([^+@!?\*\[\(]*)?$/,
  $9504914e0907baa9$var$qmarksTestNocase = ([r, s = '']) => {
    let i = $9504914e0907baa9$var$qmarksTestNoExt([r]);
    return s
      ? ((s = s.toLowerCase()), (r) => i(r) && r.toLowerCase().endsWith(s))
      : i;
  },
  $9504914e0907baa9$var$qmarksTestNocaseDot = ([r, s = '']) => {
    let i = $9504914e0907baa9$var$qmarksTestNoExtDot([r]);
    return s
      ? ((s = s.toLowerCase()), (r) => i(r) && r.toLowerCase().endsWith(s))
      : i;
  },
  $9504914e0907baa9$var$qmarksTestDot = ([r, s = '']) => {
    let i = $9504914e0907baa9$var$qmarksTestNoExtDot([r]);
    return s ? (r) => i(r) && r.endsWith(s) : i;
  },
  $9504914e0907baa9$var$qmarksTest = ([r, s = '']) => {
    let i = $9504914e0907baa9$var$qmarksTestNoExt([r]);
    return s ? (r) => i(r) && r.endsWith(s) : i;
  },
  $9504914e0907baa9$var$qmarksTestNoExt = ([r]) => {
    let s = r.length;
    return (r) => r.length === s && !r.startsWith('.');
  },
  $9504914e0907baa9$var$qmarksTestNoExtDot = ([r]) => {
    let s = r.length;
    return (r) => r.length === s && '.' !== r && '..' !== r;
  },
  $9504914e0907baa9$var$defaultPlatform =
    'object' == typeof process && process
      ? ('object' == typeof process.env &&
          process.env &&
          process.env.__MINIMATCH_TESTING_PLATFORM__) ||
        process.platform
      : 'posix',
  $9504914e0907baa9$var$path = { win32: { sep: '\\' }, posix: { sep: '/' } },
  $9504914e0907baa9$export$5aee1a5bd9743d8f =
    'win32' === $9504914e0907baa9$var$defaultPlatform
      ? $9504914e0907baa9$var$path.win32.sep
      : $9504914e0907baa9$var$path.posix.sep;
$9504914e0907baa9$export$262af1bf5171b3a1.sep =
  $9504914e0907baa9$export$5aee1a5bd9743d8f;
const $9504914e0907baa9$export$6c01ffe652e570ac = Symbol('globstar **');
$9504914e0907baa9$export$262af1bf5171b3a1.GLOBSTAR =
  $9504914e0907baa9$export$6c01ffe652e570ac; // any single thing other than /
// don't need to escape / when using new RegExp()
const $9504914e0907baa9$var$qmark = '[^/]',
  $9504914e0907baa9$var$star = $9504914e0907baa9$var$qmark + '*?',
  $9504914e0907baa9$var$twoStarDot = '(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?',
  $9504914e0907baa9$var$twoStarNoDot = '(?:(?!(?:\\/|^)\\.).)*?',
  $9504914e0907baa9$export$3dea766d36a8935f =
    (r, s = {}) =>
    (i) =>
      $9504914e0907baa9$export$262af1bf5171b3a1(i, r, s);
$9504914e0907baa9$export$262af1bf5171b3a1.filter =
  $9504914e0907baa9$export$3dea766d36a8935f;
const $9504914e0907baa9$var$ext = (r, s = {}) => Object.assign({}, r, s),
  $9504914e0907baa9$export$ebe90cb607ad99e = (r) => {
    if (!r || 'object' != typeof r || !Object.keys(r).length)
      return $9504914e0907baa9$export$262af1bf5171b3a1;
    let s = $9504914e0907baa9$export$262af1bf5171b3a1,
      i = (i, a, u = {}) => s(i, a, $9504914e0907baa9$var$ext(r, u));
    return Object.assign(i, {
      Minimatch: class extends s.Minimatch {
        constructor(s, i = {}) {
          super(s, $9504914e0907baa9$var$ext(r, i));
        }
        static defaults(i) {
          return s.defaults($9504914e0907baa9$var$ext(r, i)).Minimatch;
        }
      },
      AST: class extends s.AST {
        /* c8 ignore start */ constructor(s, i, a = {}) {
          super(s, i, $9504914e0907baa9$var$ext(r, a));
        }
        /* c8 ignore stop */ static fromGlob(i, a = {}) {
          return s.AST.fromGlob(i, $9504914e0907baa9$var$ext(r, a));
        }
      },
      unescape: (i, a = {}) => s.unescape(i, $9504914e0907baa9$var$ext(r, a)),
      escape: (i, a = {}) => s.escape(i, $9504914e0907baa9$var$ext(r, a)),
      filter: (i, a = {}) => s.filter(i, $9504914e0907baa9$var$ext(r, a)),
      defaults: (i) => s.defaults($9504914e0907baa9$var$ext(r, i)),
      makeRe: (i, a = {}) => s.makeRe(i, $9504914e0907baa9$var$ext(r, a)),
      braceExpand: (i, a = {}) =>
        s.braceExpand(i, $9504914e0907baa9$var$ext(r, a)),
      match: (i, a, u = {}) => s.match(i, a, $9504914e0907baa9$var$ext(r, u)),
      sep: s.sep,
      GLOBSTAR: $9504914e0907baa9$export$6c01ffe652e570ac,
    });
  };
$9504914e0907baa9$export$262af1bf5171b3a1.defaults =
  $9504914e0907baa9$export$ebe90cb607ad99e;
const $9504914e0907baa9$export$3dcea0790d30fa81 = (
  r,
  s = {}, // Thanks to Yeting Li <https://github.com/yetingli> for
) =>
  // improving this regexp to avoid a ReDOS vulnerability.
  ($b7d2acb1d73fcfed$export$fd15c38a89c33022(r),
  s.nobrace || !/\{(?:(?!\{).)*\}/.test(r))
    ? [r]
    : /*@__PURE__*/ $parcel$interopDefault($a4e150a2e58d0435$exports)(r);
$9504914e0907baa9$export$262af1bf5171b3a1.braceExpand =
  $9504914e0907baa9$export$3dcea0790d30fa81;
const $9504914e0907baa9$export$db5325c3ebfcff08 = (r, s = {}) =>
  new $9504914e0907baa9$export$cdceb28afdae3ea9(r, s).makeRe();
$9504914e0907baa9$export$262af1bf5171b3a1.makeRe =
  $9504914e0907baa9$export$db5325c3ebfcff08;
const $9504914e0907baa9$export$4659b591c19bdf3d = (r, s, i = {}) => {
  let a = new $9504914e0907baa9$export$cdceb28afdae3ea9(s, i);
  return (
    (r = r.filter((r) => a.match(r))),
    a.options.nonull && !r.length && r.push(s),
    r
  );
};
$9504914e0907baa9$export$262af1bf5171b3a1.match =
  $9504914e0907baa9$export$4659b591c19bdf3d; // replace stuff like \* with *
const $9504914e0907baa9$var$globMagic = /[?*]|[+@!]\(.*?\)|\[|\]/,
  $9504914e0907baa9$var$regExpEscape = (r) =>
    r.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
class $9504914e0907baa9$export$cdceb28afdae3ea9 {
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
  constructor(r, s = {}) {
    $b7d2acb1d73fcfed$export$fd15c38a89c33022(r),
      (s = s || {}),
      (this.options = s),
      (this.pattern = r),
      (this.platform = s.platform || $9504914e0907baa9$var$defaultPlatform),
      (this.isWindows = 'win32' === this.platform),
      (this.windowsPathsNoEscape =
        !!s.windowsPathsNoEscape || !1 === s.allowWindowsEscape),
      this.windowsPathsNoEscape &&
        (this.pattern = this.pattern.replace(/\\/g, '/')),
      (this.preserveMultipleSlashes = !!s.preserveMultipleSlashes),
      (this.regexp = null),
      (this.negate = !1),
      (this.nonegate = !!s.nonegate),
      (this.comment = !1),
      (this.empty = !1),
      (this.partial = !!s.partial),
      (this.nocase = !!this.options.nocase),
      (this.windowsNoMagicRoot =
        void 0 !== s.windowsNoMagicRoot
          ? s.windowsNoMagicRoot
          : !!(this.isWindows && this.nocase)),
      (this.globSet = []),
      (this.globParts = []),
      (this.set = []), // make the set of regexps etc.
      this.make();
  }
  hasMagic() {
    if (this.options.magicalBraces && this.set.length > 1) return !0;
    for (let r of this.set)
      for (let s of r) if ('string' != typeof s) return !0;
    return !1;
  }
  debug(...r) {}
  make() {
    let r = this.pattern,
      s = this.options; // empty patterns and comments match nothing.
    if (!s.nocomment && '#' === r.charAt(0)) {
      this.comment = !0;
      return;
    }
    if (!r) {
      this.empty = !0;
      return;
    } // step 1: figure out negation, etc.
    this.parseNegate(), // step 2: expand braces
      (this.globSet = [...new Set(this.braceExpand())]),
      s.debug && (this.debug = (...r) => console.error(...r)),
      this.debug(this.pattern, this.globSet); // step 3: now we have a set, so turn each one into a series of
    // path-portion matching patterns.
    // These will be regexps, except in the case of "**", which is
    // set to the GLOBSTAR object for globstar behavior,
    // and will not contain any / characters
    //
    // First, we preprocess to make the glob pattern sets a bit simpler
    // and deduped.  There are some perf-killing patterns that can cause
    // problems with a glob walk, but we can simplify them down a bit.
    let i = this.globSet.map((r) => this.slashSplit(r));
    (this.globParts = this.preprocess(i)),
      this.debug(this.pattern, this.globParts); // glob --> regexps
    let a = this.globParts.map((r, s, i) => {
      if (this.isWindows && this.windowsNoMagicRoot) {
        // check if it's a drive or unc path.
        let s =
            '' === r[0] &&
            '' === r[1] &&
            ('?' === r[2] || !$9504914e0907baa9$var$globMagic.test(r[2])) &&
            !$9504914e0907baa9$var$globMagic.test(r[3]),
          i = /^[a-z]:/i.test(r[0]);
        if (s)
          return [...r.slice(0, 4), ...r.slice(4).map((r) => this.parse(r))];
        if (i) return [r[0], ...r.slice(1).map((r) => this.parse(r))];
      }
      return r.map((r) => this.parse(r));
    }); // do not treat the ? in UNC paths as magic
    if (
      (this.debug(this.pattern, a), // filter out everything that didn't compile properly.
      (this.set = a.filter((r) => -1 === r.indexOf(!1))),
      this.isWindows)
    )
      for (let r = 0; r < this.set.length; r++) {
        let s = this.set[r];
        '' === s[0] &&
          '' === s[1] &&
          '?' === this.globParts[r][2] &&
          'string' == typeof s[3] &&
          /^[a-z]:$/i.test(s[3]) &&
          (s[2] = '?');
      }
    this.debug(this.pattern, this.set);
  } // various transforms to equivalent pattern sets that are
  // faster to process in a filesystem walk.  The goal is to
  // eliminate what we can, and push all ** patterns as far
  // to the right as possible, even if it increases the number
  // of patterns that we have to process.
  preprocess(r) {
    // if we're not in globstar mode, then turn all ** into *
    if (this.options.noglobstar)
      for (let s = 0; s < r.length; s++)
        for (let i = 0; i < r[s].length; i++)
          '**' === r[s][i] && (r[s][i] = '*');
    let { optimizationLevel: s = 1 } = this.options;
    return (
      s >= 2 // aggressive optimization for the purpose of fs walking
        ? ((r = this.firstPhasePreProcess(r)),
          (r = this.secondPhasePreProcess(r)))
        : (r =
            s >= 1
              ? this.levelOneOptimize(r)
              : this.adjascentGlobstarOptimize(r)),
      r
    );
  } // just get rid of adjascent ** portions
  adjascentGlobstarOptimize(r) {
    return r.map((r) => {
      let s = -1;
      for (; -1 !== (s = r.indexOf('**', s + 1)); ) {
        let i = s;
        for (; '**' === r[i + 1]; ) i++;
        i !== s && r.splice(s, i - s);
      }
      return r;
    });
  } // get rid of adjascent ** and resolve .. portions
  levelOneOptimize(r) {
    return r.map((r) =>
      0 ===
      (r = r.reduce((r, s) => {
        let i = r[r.length - 1];
        return (
          ('**' === s && '**' === i) ||
            ('..' === s && i && '..' !== i && '.' !== i && '**' !== i
              ? r.pop()
              : r.push(s)),
          r
        );
      }, [])).length
        ? ['']
        : r,
    );
  }
  levelTwoFileOptimize(r) {
    Array.isArray(r) || (r = this.slashSplit(r));
    let s = !1;
    do {
      // <pre>/<e>/<rest> -> <pre>/<rest>
      if (((s = !1), !this.preserveMultipleSlashes)) {
        for (let i = 1; i < r.length - 1; i++) {
          let a = r[i]; // don't squeeze out UNC patterns
          (1 !== i || '' !== a || '' !== r[0]) &&
            ('.' === a || '' === a) &&
            ((s = !0), r.splice(i, 1), i--);
        }
        '.' === r[0] &&
          2 === r.length &&
          ('.' === r[1] || '' === r[1]) &&
          ((s = !0), r.pop());
      } // <pre>/<p>/../<rest> -> <pre>/<rest>
      let i = 0;
      for (; -1 !== (i = r.indexOf('..', i + 1)); ) {
        let a = r[i - 1];
        a &&
          '.' !== a &&
          '..' !== a &&
          '**' !== a &&
          ((s = !0), r.splice(i - 1, 2), (i -= 2));
      }
    } while (s);
    return 0 === r.length ? [''] : r;
  } // First phase: single-pattern processing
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
  firstPhasePreProcess(r) {
    let s = !1;
    do
      // <pre>/**/../<p>/<p>/<rest> -> {<pre>/../<p>/<p>/<rest>,<pre>/**/<p>/<p>/<rest>}
      for (let i of ((s = !1), r)) {
        let a = -1;
        for (; -1 !== (a = i.indexOf('**', a + 1)); ) {
          let u = a;
          for (; '**' === i[u + 1]; ) u++;
          u > a && i.splice(a + 1, u - a);
          let l = i[a + 1],
            p = i[a + 2],
            o = i[a + 3];
          if (
            '..' !== l ||
            !p ||
            '.' === p ||
            '..' === p ||
            !o ||
            '.' === o ||
            '..' === o
          )
            continue;
          (s = !0), // edit parts in place, and push the new one
            i.splice(a, 1);
          let d = i.slice(0);
          (d[a] = '**'), r.push(d), a--;
        } // <pre>/<e>/<rest> -> <pre>/<rest>
        if (!this.preserveMultipleSlashes) {
          for (let r = 1; r < i.length - 1; r++) {
            let a = i[r]; // don't squeeze out UNC patterns
            (1 !== r || '' !== a || '' !== i[0]) &&
              ('.' === a || '' === a) &&
              ((s = !0), i.splice(r, 1), r--);
          }
          '.' === i[0] &&
            2 === i.length &&
            ('.' === i[1] || '' === i[1]) &&
            ((s = !0), i.pop());
        } // <pre>/<p>/../<rest> -> <pre>/<rest>
        let u = 0;
        for (; -1 !== (u = i.indexOf('..', u + 1)); ) {
          let r = i[u - 1];
          if (r && '.' !== r && '..' !== r && '**' !== r) {
            s = !0;
            let r = 1 === u && '**' === i[u + 1],
              a = r ? ['.'] : [];
            i.splice(u - 1, 2, ...a), 0 === i.length && i.push(''), (u -= 2);
          }
        }
      }
    while (s);
    return r;
  } // second phase: multi-pattern dedupes
  // {<pre>/*/<rest>,<pre>/<p>/<rest>} -> <pre>/*/<rest>
  // {<pre>/<rest>,<pre>/<rest>} -> <pre>/<rest>
  // {<pre>/**/<rest>,<pre>/<rest>} -> <pre>/**/<rest>
  //
  // {<pre>/**/<rest>,<pre>/**/<p>/<rest>} -> <pre>/**/<rest>
  // ^-- not valid because ** doens't follow symlinks
  secondPhasePreProcess(r) {
    for (let s = 0; s < r.length - 1; s++)
      for (let i = s + 1; i < r.length; i++) {
        let a = this.partsMatch(r[s], r[i], !this.preserveMultipleSlashes);
        a && ((r[s] = a), (r[i] = []));
      }
    return r.filter((r) => r.length);
  }
  partsMatch(r, s, i = !1) {
    let a = 0,
      u = 0,
      l = [],
      p = '';
    for (; a < r.length && u < s.length; )
      if (r[a] === s[u]) l.push('b' === p ? s[u] : r[a]), a++, u++;
      else if (i && '**' === r[a] && s[u] === r[a + 1]) l.push(r[a]), a++;
      else if (i && '**' === s[u] && r[a] === s[u + 1]) l.push(s[u]), u++;
      else if (
        '*' === r[a] &&
        s[u] &&
        (this.options.dot || !s[u].startsWith('.')) &&
        '**' !== s[u]
      ) {
        if ('b' === p) return !1;
        (p = 'a'), l.push(r[a]), a++, u++;
      } else {
        if (
          '*' !== s[u] ||
          !r[a] ||
          (!this.options.dot && r[a].startsWith('.')) ||
          '**' === r[a] ||
          'a' === p
        )
          return !1;
        (p = 'b'), l.push(s[u]), a++, u++;
      } // if we fall out of the loop, it means they two are identical
    // as long as their lengths match
    return r.length === s.length && l;
  }
  parseNegate() {
    if (this.nonegate) return;
    let r = this.pattern,
      s = !1,
      i = 0;
    for (let a = 0; a < r.length && '!' === r.charAt(a); a++) (s = !s), i++;
    i && (this.pattern = r.slice(i)), (this.negate = s);
  } // set partial to true to test if, for example,
  // "/a/b" matches the start of "/*/b/*/d"
  // Partial means, if you run out of file before you run
  // out of pattern, then that's fine, as long as all
  // the parts match.
  matchOne(r, s, i = !1) {
    let a = this.options; // a UNC pattern like //?/c:/* can match a path like c:/x
    // and vice versa
    if (this.isWindows) {
      let i =
          '' === r[0] &&
          '' === r[1] &&
          '?' === r[2] &&
          'string' == typeof r[3] &&
          /^[a-z]:$/i.test(r[3]),
        a =
          '' === s[0] &&
          '' === s[1] &&
          '?' === s[2] &&
          'string' == typeof s[3] &&
          /^[a-z]:$/i.test(s[3]);
      if (i && a) {
        let i = r[3],
          a = s[3];
        i.toLowerCase() === a.toLowerCase() && (r[3] = a);
      } else if (a && 'string' == typeof r[0]) {
        let i = s[3],
          a = r[0];
        i.toLowerCase() === a.toLowerCase() && ((s[3] = a), (s = s.slice(3)));
      } else if (i && 'string' == typeof s[0]) {
        let i = r[3];
        i.toLowerCase() === s[0].toLowerCase() &&
          ((s[0] = i), (r = r.slice(3)));
      }
    } // resolve and reduce . and .. portions in the file as well.
    // dont' need to do the second phase, because it's only one string[]
    let { optimizationLevel: u = 1 } = this.options;
    u >= 2 && (r = this.levelTwoFileOptimize(r)),
      this.debug('matchOne', this, { file: r, pattern: s }),
      this.debug('matchOne', r.length, s.length);
    for (
      var l = 0, p = 0, o = r.length, d = s.length;
      l < o && p < d;
      l++, p++
    ) {
      let u;
      this.debug('matchOne loop');
      var m = s[p],
        y = r[l]; // should be impossible.
      // some invalid regexp stuff in the set.
      /* c8 ignore start */ if ((this.debug(s, m, y), !1 === m)) return !1;
      /* c8 ignore stop */ if (
        m === $9504914e0907baa9$export$6c01ffe652e570ac
      ) {
        this.debug('GLOBSTAR', [s, m, y]); // "**"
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
        var h = l,
          f = p + 1;
        if (f === d) {
          // a ** at the end will just swallow the rest.
          // We have found a match.
          // however, it will not swallow /.x, unless
          // options.dot is set.
          // . and .. are *never* matched by **, for explosively
          // exponential reasons.
          for (this.debug('** at the end'); l < o; l++)
            if (
              '.' === r[l] ||
              '..' === r[l] ||
              (!a.dot && '.' === r[l].charAt(0))
            )
              return !1;
          return !0;
        } // ok, let's see if we can swallow whatever we can.
        for (; h < o; ) {
          var c = r[h]; // XXX remove this slice.  Just pass the start index.
          if (
            (this.debug('\nglobstar while', r, h, s, f, c),
            this.matchOne(r.slice(h), s.slice(f), i))
          )
            // found a match.
            return this.debug('globstar found match!', h, o, c), !0; // can't swallow "." or ".." ever.
          // can only swallow ".foo" when explicitly asked.
          if ('.' === c || '..' === c || (!a.dot && '.' === c.charAt(0))) {
            this.debug('dot detected!', r, h, s, f);
            break;
          } // ** swallows a segment, and continue.
          this.debug('globstar swallow a segment, and continue'), h++;
        } // no match was found.
        // However, in partial mode, we can't say this is necessarily over.
        /* c8 ignore start */ if (
          i && // ran out of file
          (this.debug('\n>>> no match, partial?', r, h, s, f), h === o)
        )
          return !0;
        /* c8 ignore stop */ return !1;
      }
      if (
        ('string' == typeof m
          ? ((u = y === m), this.debug('string match', m, y, u))
          : ((u = m.test(y)), this.debug('pattern match', m, y, u)),
        !u)
      )
        return !1;
    } // Note: ending in / means that we'll get a final ""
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
    if (l === o && p === d)
      // an exact hit!
      return !0;
    if (l === o)
      // this is ok if we're doing the match as part of
      // a glob fs traversal.
      return i;
    if (p === d)
      // this is only acceptable if we're on the very last
      // empty segment of a file with a trailing slash.
      // a/* should match a/b/
      return l === o - 1 && '' === r[l];
    throw Error('wtf?'); /* c8 ignore stop */
  }
  braceExpand() {
    return $9504914e0907baa9$export$3dcea0790d30fa81(
      this.pattern,
      this.options,
    );
  }
  parse(r) {
    let s;
    $b7d2acb1d73fcfed$export$fd15c38a89c33022(r);
    let i = this.options; // shortcuts
    if ('**' === r) return $9504914e0907baa9$export$6c01ffe652e570ac;
    if ('' === r) return '';
    let a = null;
    (s = r.match($9504914e0907baa9$var$starRE))
      ? (a = i.dot
          ? $9504914e0907baa9$var$starTestDot
          : $9504914e0907baa9$var$starTest)
      : (s = r.match($9504914e0907baa9$var$starDotExtRE))
      ? (a = (
          i.nocase
            ? i.dot
              ? $9504914e0907baa9$var$starDotExtTestNocaseDot
              : $9504914e0907baa9$var$starDotExtTestNocase
            : i.dot
            ? $9504914e0907baa9$var$starDotExtTestDot
            : $9504914e0907baa9$var$starDotExtTest
        )(s[1]))
      : (s = r.match($9504914e0907baa9$var$qmarksRE))
      ? (a = (
          i.nocase
            ? i.dot
              ? $9504914e0907baa9$var$qmarksTestNocaseDot
              : $9504914e0907baa9$var$qmarksTestNocase
            : i.dot
            ? $9504914e0907baa9$var$qmarksTestDot
            : $9504914e0907baa9$var$qmarksTest
        )(s))
      : (s = r.match($9504914e0907baa9$var$starDotStarRE))
      ? (a = i.dot
          ? $9504914e0907baa9$var$starDotStarTestDot
          : $9504914e0907baa9$var$starDotStarTest)
      : (s = r.match($9504914e0907baa9$var$dotStarRE)) &&
        (a = $9504914e0907baa9$var$dotStarTest);
    let u = $b8e27f7a13af296b$export$f65a2bad84928952
      .fromGlob(r, this.options)
      .toMMPattern();
    return a ? Object.assign(u, { test: a }) : u;
  }
  makeRe() {
    if (this.regexp || !1 === this.regexp) return this.regexp; // at this point, this.set is a 2d array of partial
    // pattern strings, or "**".
    //
    // It's better to use .match().  This function shouldn't
    // be used, really, but it's pretty convenient sometimes,
    // when you just want to work with a regex.
    let r = this.set;
    if (!r.length) return (this.regexp = !1), this.regexp;
    let s = this.options,
      i = s.noglobstar
        ? $9504914e0907baa9$var$star
        : s.dot
        ? $9504914e0907baa9$var$twoStarDot
        : $9504914e0907baa9$var$twoStarNoDot,
      a = new Set(s.nocase ? ['i'] : []),
      u = r
        .map((r) => {
          let s = r.map((r) => {
            if (r instanceof RegExp) for (let s of r.flags.split('')) a.add(s);
            return 'string' == typeof r
              ? $9504914e0907baa9$var$regExpEscape(r)
              : r === $9504914e0907baa9$export$6c01ffe652e570ac
              ? $9504914e0907baa9$export$6c01ffe652e570ac
              : r._src;
          });
          return (
            s.forEach((r, a) => {
              let u = s[a + 1],
                l = s[a - 1];
              r === $9504914e0907baa9$export$6c01ffe652e570ac &&
                l !== $9504914e0907baa9$export$6c01ffe652e570ac &&
                (void 0 === l
                  ? void 0 !== u &&
                    u !== $9504914e0907baa9$export$6c01ffe652e570ac
                    ? (s[a + 1] = '(?:\\/|' + i + '\\/)?' + u)
                    : (s[a] = i)
                  : void 0 === u
                  ? (s[a - 1] = l + '(?:\\/|' + i + ')?')
                  : u !== $9504914e0907baa9$export$6c01ffe652e570ac &&
                    ((s[a - 1] = l + '(?:\\/|\\/' + i + '\\/)' + u),
                    (s[a + 1] = $9504914e0907baa9$export$6c01ffe652e570ac)));
            }),
            s
              .filter((r) => r !== $9504914e0907baa9$export$6c01ffe652e570ac)
              .join('/')
          );
        })
        .join('|'),
      [l, p] = r.length > 1 ? ['(?:', ')'] : ['', '']; // must match entire pattern
    // ending in a * or ** will make it less strict.
    (u = '^' + l + u + p + '$'), this.negate && (u = '^(?!' + u + ').+$');
    try {
      this.regexp = new RegExp(u, [...a].join('')); /* c8 ignore start */
    } catch (r) {
      // should be impossible
      this.regexp = !1;
    }
    /* c8 ignore stop */ return this.regexp;
  }
  slashSplit(r) {
    return (
      // if p starts with // on windows, we preserve that
      // so that UNC paths aren't broken.  Otherwise, any number of
      // / characters are coalesced into one, unless
      // preserveMultipleSlashes is set to true.
      this.preserveMultipleSlashes
        ? r.split('/')
        : this.isWindows && /^\/\/[^\/]+/.test(r)
        ? ['', ...r.split(/\/+/)]
        : r.split(/\/+/)
    );
  }
  match(r, s = this.partial) {
    // short-circuit in the case of busted things.
    // comments, etc.
    if ((this.debug('match', r, this.pattern), this.comment)) return !1;
    if (this.empty) return '' === r;
    if ('/' === r && s) return !0;
    let i = this.options;
    this.isWindows && (r = r.split('\\').join('/')); // treat the test path as a set of pathparts.
    let a = this.slashSplit(r);
    this.debug(this.pattern, 'split', a); // just ONE of the pattern sets in this.set needs to match
    // in order for it to be valid.  If negating, then just one
    // match means that we have failed.
    // Either way, return on the first hit.
    let u = this.set;
    this.debug(this.pattern, 'set', u); // Find the basename of the path by looking for the last non-empty segment
    let l = a[a.length - 1];
    if (!l) for (let r = a.length - 2; !l && r >= 0; r--) l = a[r];
    for (let r = 0; r < u.length; r++) {
      let p = u[r],
        o = a;
      i.matchBase && 1 === p.length && (o = [l]);
      let d = this.matchOne(o, p, s);
      if (d) {
        if (i.flipNegate) return !0;
        return !this.negate;
      }
    }
    return (
      // didn't get any hits.  this is success if it's a negative
      // pattern, failure otherwise.
      !i.flipNegate && this.negate
    );
  }
  static defaults(r) {
    return $9504914e0907baa9$export$262af1bf5171b3a1.defaults(r).Minimatch;
  }
}
/* c8 ignore stop */ ($9504914e0907baa9$export$262af1bf5171b3a1.AST =
  $b8e27f7a13af296b$export$f65a2bad84928952),
  ($9504914e0907baa9$export$262af1bf5171b3a1.Minimatch =
    $9504914e0907baa9$export$cdceb28afdae3ea9),
  ($9504914e0907baa9$export$262af1bf5171b3a1.escape =
    $e5347651fcac73e1$export$4e7f196112fea3c5),
  ($9504914e0907baa9$export$262af1bf5171b3a1.unescape =
    $66d0fd54a52323e4$export$e8bacd2802a88316);
/**
 * @module LRUCache
 */ const $0ba643acd0b443bc$var$perf =
    'object' == typeof performance &&
    performance &&
    'function' == typeof performance.now
      ? performance
      : Date,
  $0ba643acd0b443bc$var$warned = new Set(),
  $0ba643acd0b443bc$var$PROCESS =
    'object' == typeof process && process ? process : {},
  $0ba643acd0b443bc$var$emitWarning = (r, s, i, a) => {
    'function' == typeof $0ba643acd0b443bc$var$PROCESS.emitWarning
      ? $0ba643acd0b443bc$var$PROCESS.emitWarning(r, s, i, a)
      : console.error(`[${i}] ${s}: ${r}`);
  };
let $0ba643acd0b443bc$var$AC = globalThis.AbortController,
  $0ba643acd0b443bc$var$AS = globalThis.AbortSignal;
/* c8 ignore start */ if (void 0 === $0ba643acd0b443bc$var$AC) {
  //@ts-ignore
  ($0ba643acd0b443bc$var$AS = class {
    onabort;
    _onabort = [];
    reason;
    aborted = !1;
    addEventListener(r, s) {
      this._onabort.push(s);
    }
  }), //@ts-ignore
    ($0ba643acd0b443bc$var$AC = class {
      constructor() {
        warnACPolyfill();
      }
      signal = new $0ba643acd0b443bc$var$AS();
      abort(r) {
        if (!this.signal.aborted) {
          //@ts-ignore
          for (let s of ((this.signal.reason = //@ts-ignore
            r), //@ts-ignore
          (this.signal.aborted = !0),
          this.signal._onabort))
            s(r);
          this.signal.onabort?.(r);
        }
      }
    });
  let printACPolyfillWarning =
      $0ba643acd0b443bc$var$PROCESS.env?.LRU_CACHE_IGNORE_AC_WARNING !== '1',
    warnACPolyfill = () => {
      printACPolyfillWarning &&
        ((printACPolyfillWarning = !1),
        $0ba643acd0b443bc$var$emitWarning(
          'AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.',
          'NO_ABORT_CONTROLLER',
          'ENOTSUP',
          warnACPolyfill,
        ));
    };
}
/* c8 ignore stop */ const $0ba643acd0b443bc$var$shouldWarn = (r) =>
  !$0ba643acd0b443bc$var$warned.has(r);
Symbol('type');
const $0ba643acd0b443bc$var$isPosInt = (r) =>
    r && r === Math.floor(r) && r > 0 && isFinite(r),
  $0ba643acd0b443bc$var$getUintArray = (r) =>
    $0ba643acd0b443bc$var$isPosInt(r)
      ? r <= 256
        ? Uint8Array
        : r <= 65536
        ? Uint16Array
        : r <= 4294967296
        ? Uint32Array
        : r <= Number.MAX_SAFE_INTEGER
        ? $0ba643acd0b443bc$var$ZeroArray
        : null
      : null;
/* c8 ignore stop */ class $0ba643acd0b443bc$var$ZeroArray extends Array {
  constructor(r) {
    super(r), this.fill(0);
  }
}
class $0ba643acd0b443bc$var$Stack {
  heap;
  length; // private constructor
  static #h = !1;
  static create(r) {
    let s = $0ba643acd0b443bc$var$getUintArray(r);
    if (!s) return [];
    $0ba643acd0b443bc$var$Stack.#h = !0;
    let i = new $0ba643acd0b443bc$var$Stack(r, s);
    return ($0ba643acd0b443bc$var$Stack.#h = !1), i;
  }
  constructor(r, s) {
    /* c8 ignore start */ if (!$0ba643acd0b443bc$var$Stack.#h)
      throw TypeError('instantiate Stack using Stack.create(n)');
    /* c8 ignore stop */ (this.heap = new s(r)), (this.length = 0);
  }
  push(r) {
    this.heap[this.length++] = r;
  }
  pop() {
    return this.heap[--this.length];
  }
}
class $0ba643acd0b443bc$export$182500e6725aad9a {
  // properties coming in from the options of these, only max and maxSize
  // really *need* to be protected. The rest can be modified, as they just
  // set defaults for various methods.
  #f;
  #c;
  #g;
  #_;
  #D;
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
   */ ignoreFetchAbort; // computed properties
  #b;
  #x;
  #v;
  #w;
  #E;
  #q;
  #C;
  #F;
  #S;
  #k;
  #O;
  #A;
  #j;
  #M;
  #P;
  #B;
  #N;
  /**
   * Do not call this method unless you need to inspect the
   * inner workings of the cache.  If anything returned by this
   * object is modified in any way, strange breakage may occur.
   *
   * These fields are private for a reason!
   *
   * @internal
   */ static unsafeExposeInternals(r) {
    return {
      // properties
      starts: r.#j,
      ttls: r.#M,
      sizes: r.#A,
      keyMap: r.#v,
      keyList: r.#w,
      valList: r.#E,
      next: r.#q,
      prev: r.#C,
      get head() {
        return r.#F;
      },
      get tail() {
        return r.#S;
      },
      free: r.#k, // methods
      isBackgroundFetch: (s) => r.#L(s),
      backgroundFetch: (s, i, a, u) => r.#T(s, i, a, u),
      moveToTail: (s) => r.#z(s),
      indexes: (s) => r.#$(s),
      rindexes: (s) => r.#I(s),
      isStale: (s) => r.#R(s),
    };
  } // Protected read-only members
  /**
   * {@link LRUCache.OptionsBase.max} (read-only)
   */ get max() {
    return this.#f;
  }
  /**
   * {@link LRUCache.OptionsBase.maxSize} (read-only)
   */ get maxSize() {
    return this.#c;
  }
  /**
   * The total computed size of items in the cache (read-only)
   */ get calculatedSize() {
    return this.#x;
  }
  /**
   * The number of items stored in the cache (read-only)
   */ get size() {
    return this.#b;
  }
  /**
   * {@link LRUCache.OptionsBase.fetchMethod} (read-only)
   */ get fetchMethod() {
    return this.#D;
  }
  /**
   * {@link LRUCache.OptionsBase.dispose} (read-only)
   */ get dispose() {
    return this.#g;
  }
  /**
   * {@link LRUCache.OptionsBase.disposeAfter} (read-only)
   */ get disposeAfter() {
    return this.#_;
  }
  constructor(r) {
    let {
      max: s = 0,
      ttl: i,
      ttlResolution: a = 1,
      ttlAutopurge: u,
      updateAgeOnGet: l,
      updateAgeOnHas: p,
      allowStale: o,
      dispose: d,
      disposeAfter: m,
      noDisposeOnSet: y,
      noUpdateTTL: h,
      maxSize: f = 0,
      maxEntrySize: c = 0,
      sizeCalculation: g,
      fetchMethod: D,
      noDeleteOnFetchRejection: b,
      noDeleteOnStaleGet: x,
      allowStaleOnFetchRejection: v,
      allowStaleOnFetchAbort: w,
      ignoreFetchAbort: E,
    } = r;
    if (0 !== s && !$0ba643acd0b443bc$var$isPosInt(s))
      throw TypeError('max option must be a nonnegative integer');
    let q = s ? $0ba643acd0b443bc$var$getUintArray(s) : Array;
    if (!q) throw Error('invalid max value: ' + s);
    if (
      ((this.#f = s),
      (this.#c = f),
      (this.maxEntrySize = c || this.#c),
      (this.sizeCalculation = g),
      this.sizeCalculation)
    ) {
      if (!this.#c && !this.maxEntrySize)
        throw TypeError(
          'cannot set sizeCalculation without setting maxSize or maxEntrySize',
        );
      if ('function' != typeof this.sizeCalculation)
        throw TypeError('sizeCalculation set to non-function');
    }
    if (void 0 !== D && 'function' != typeof D)
      throw TypeError('fetchMethod must be a function if specified'); // NB: maxEntrySize is set to maxSize if it's set
    if (
      ((this.#D = D),
      (this.#B = !!D),
      (this.#v = new Map()),
      (this.#w = Array(s).fill(void 0)),
      (this.#E = Array(s).fill(void 0)),
      (this.#q = new q(s)),
      (this.#C = new q(s)),
      (this.#F = 0),
      (this.#S = 0),
      (this.#k = $0ba643acd0b443bc$var$Stack.create(s)),
      (this.#b = 0),
      (this.#x = 0),
      'function' == typeof d && (this.#g = d),
      'function' == typeof m
        ? ((this.#_ = m), (this.#O = []))
        : ((this.#_ = void 0), (this.#O = void 0)),
      (this.#P = !!this.#g),
      (this.#N = !!this.#_),
      (this.noDisposeOnSet = !!y),
      (this.noUpdateTTL = !!h),
      (this.noDeleteOnFetchRejection = !!b),
      (this.allowStaleOnFetchRejection = !!v),
      (this.allowStaleOnFetchAbort = !!w),
      (this.ignoreFetchAbort = !!E),
      0 !== this.maxEntrySize)
    ) {
      if (0 !== this.#c && !$0ba643acd0b443bc$var$isPosInt(this.#c))
        throw TypeError('maxSize must be a positive integer if specified');
      if (!$0ba643acd0b443bc$var$isPosInt(this.maxEntrySize))
        throw TypeError('maxEntrySize must be a positive integer if specified');
      this.#W();
    }
    if (
      ((this.allowStale = !!o),
      (this.noDeleteOnStaleGet = !!x),
      (this.updateAgeOnGet = !!l),
      (this.updateAgeOnHas = !!p),
      (this.ttlResolution =
        $0ba643acd0b443bc$var$isPosInt(a) || 0 === a ? a : 1),
      (this.ttlAutopurge = !!u),
      (this.ttl = i || 0),
      this.ttl)
    ) {
      if (!$0ba643acd0b443bc$var$isPosInt(this.ttl))
        throw TypeError('ttl must be a positive integer if specified');
      this.#U();
    } // do not allow completely unbounded caches
    if (0 === this.#f && 0 === this.ttl && 0 === this.#c)
      throw TypeError('At least one of max, maxSize, or ttl is required');
    if (!this.ttlAutopurge && !this.#f && !this.#c) {
      let r = 'LRU_CACHE_UNBOUNDED';
      if ($0ba643acd0b443bc$var$shouldWarn(r)) {
        $0ba643acd0b443bc$var$warned.add(r);
        let s =
          'TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.';
        $0ba643acd0b443bc$var$emitWarning(
          s,
          'UnboundedCacheWarning',
          r,
          $0ba643acd0b443bc$export$182500e6725aad9a,
        );
      }
    }
  }
  /**
   * Return the remaining TTL time for a given entry key
   */ getRemainingTTL(r) {
    return this.#v.has(r) ? 1 / 0 : 0;
  }
  #U() {
    let r = new $0ba643acd0b443bc$var$ZeroArray(this.#f),
      s = new $0ba643acd0b443bc$var$ZeroArray(this.#f);
    (this.#M = r),
      (this.#j = s),
      (this.#G = (i, a, u = $0ba643acd0b443bc$var$perf.now()) => {
        if (
          ((s[i] = 0 !== a ? u : 0), (r[i] = a), 0 !== a && this.ttlAutopurge)
        ) {
          let r = setTimeout(() => {
            this.#R(i) && this.delete(this.#w[i]);
          }, a + 1); // unref() not supported on all platforms
          /* c8 ignore start */ r.unref && r.unref(); /* c8 ignore stop */
        }
      }),
      (this.#V = (i) => {
        s[i] = 0 !== r[i] ? $0ba643acd0b443bc$var$perf.now() : 0;
      }),
      (this.#H = (u, l) => {
        if (r[l]) {
          let p = r[l],
            o = s[l];
          (u.ttl = p),
            (u.start = o),
            (u.now = i || a()),
            (u.remainingTTL = u.now + p - o);
        }
      }); // debounce calls to perf.now() to 1s so we're not hitting
    // that costly call repeatedly.
    let i = 0,
      a = () => {
        let r = $0ba643acd0b443bc$var$perf.now();
        if (this.ttlResolution > 0) {
          i = r;
          let s = setTimeout(() => (i = 0), this.ttlResolution); // not available on all platforms
          /* c8 ignore start */ s.unref && s.unref(); /* c8 ignore stop */
        }
        return r;
      };
    (this.getRemainingTTL = (u) => {
      let l = this.#v.get(u);
      return void 0 === l
        ? 0
        : 0 === r[l] || 0 === s[l]
        ? 1 / 0
        : s[l] + r[l] - (i || a());
    }),
      (this.#R = (u) => 0 !== r[u] && 0 !== s[u] && (i || a()) - s[u] > r[u]);
  } // conditionally set private methods related to TTL
  #V = () => {};
  #H = () => {};
  #G = () => {};
  /* c8 ignore stop */ #R = () => !1;
  #W() {
    let r = new $0ba643acd0b443bc$var$ZeroArray(this.#f);
    (this.#x = 0),
      (this.#A = r),
      (this.#K = (s) => {
        (this.#x -= r[s]), (r[s] = 0);
      }),
      (this.#Y = (r, s, i, a) => {
        // provisionally accept background fetches.
        // actual value size will be checked when they return.
        if (this.#L(s)) return 0;
        if (!$0ba643acd0b443bc$var$isPosInt(i)) {
          if (a) {
            if ('function' != typeof a)
              throw TypeError('sizeCalculation must be a function');
            if (!$0ba643acd0b443bc$var$isPosInt((i = a(s, r))))
              throw TypeError(
                'sizeCalculation return invalid (expect positive integer)',
              );
          } else
            throw TypeError(
              'invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.',
            );
        }
        return i;
      }),
      (this.#Z = (s, i, a) => {
        if (((r[s] = i), this.#c)) {
          let i = this.#c - r[s];
          for (; this.#x > i; ) this.#J(!0);
        }
        (this.#x += r[s]),
          a && ((a.entrySize = i), (a.totalCalculatedSize = this.#x));
      });
  }
  #K = (r) => {};
  #Z = (r, s, i) => {};
  #Y = (r, s, i, a) => {
    if (i || a)
      throw TypeError(
        'cannot set size without setting maxSize or maxEntrySize on cache',
      );
    return 0;
  };
  *#$({ allowStale: r = this.allowStale } = {}) {
    if (this.#b)
      for (
        let s = this.#S;
        this.#Q(s) && ((r || !this.#R(s)) && (yield s), s !== this.#F);

      )
        s = this.#C[s];
  }
  *#I({ allowStale: r = this.allowStale } = {}) {
    if (this.#b)
      for (
        let s = this.#F;
        this.#Q(s) && ((r || !this.#R(s)) && (yield s), s !== this.#S);

      )
        s = this.#q[s];
  }
  #Q(r) {
    return void 0 !== r && this.#v.get(this.#w[r]) === r;
  }
  /**
   * Return a generator yielding `[key, value]` pairs,
   * in order from most recently used to least recently used.
   */ *entries() {
    for (let r of this.#$())
      void 0 === this.#E[r] ||
        void 0 === this.#w[r] ||
        this.#L(this.#E[r]) ||
        (yield [this.#w[r], this.#E[r]]);
  }
  /**
   * Inverse order version of {@link LRUCache.entries}
   *
   * Return a generator yielding `[key, value]` pairs,
   * in order from least recently used to most recently used.
   */ *rentries() {
    for (let r of this.#I())
      void 0 === this.#E[r] ||
        void 0 === this.#w[r] ||
        this.#L(this.#E[r]) ||
        (yield [this.#w[r], this.#E[r]]);
  }
  /**
   * Return a generator yielding the keys in the cache,
   * in order from most recently used to least recently used.
   */ *keys() {
    for (let r of this.#$()) {
      let s = this.#w[r];
      void 0 === s || this.#L(this.#E[r]) || (yield s);
    }
  }
  /**
   * Inverse order version of {@link LRUCache.keys}
   *
   * Return a generator yielding the keys in the cache,
   * in order from least recently used to most recently used.
   */ *rkeys() {
    for (let r of this.#I()) {
      let s = this.#w[r];
      void 0 === s || this.#L(this.#E[r]) || (yield s);
    }
  }
  /**
   * Return a generator yielding the values in the cache,
   * in order from most recently used to least recently used.
   */ *values() {
    for (let r of this.#$()) {
      let s = this.#E[r];
      void 0 === s || this.#L(this.#E[r]) || (yield this.#E[r]);
    }
  }
  /**
   * Inverse order version of {@link LRUCache.values}
   *
   * Return a generator yielding the values in the cache,
   * in order from least recently used to most recently used.
   */ *rvalues() {
    for (let r of this.#I()) {
      let s = this.#E[r];
      void 0 === s || this.#L(this.#E[r]) || (yield this.#E[r]);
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
   */ find(r, s = {}) {
    for (let i of this.#$()) {
      let a = this.#E[i],
        u = this.#L(a) ? a.__staleWhileFetching : a;
      if (void 0 !== u && r(u, this.#w[i], this))
        return this.get(this.#w[i], s);
    }
  }
  /**
   * Call the supplied function on each item in the cache, in order from
   * most recently used to least recently used.  fn is called as
   * fn(value, key, cache).  Does not update age or recenty of use.
   * Does not iterate over stale values.
   */ forEach(r, s = this) {
    for (let i of this.#$()) {
      let a = this.#E[i],
        u = this.#L(a) ? a.__staleWhileFetching : a;
      void 0 !== u && r.call(s, u, this.#w[i], this);
    }
  }
  /**
   * The same as {@link LRUCache.forEach} but items are iterated over in
   * reverse order.  (ie, less recently used items are iterated over first.)
   */ rforEach(r, s = this) {
    for (let i of this.#I()) {
      let a = this.#E[i],
        u = this.#L(a) ? a.__staleWhileFetching : a;
      void 0 !== u && r.call(s, u, this.#w[i], this);
    }
  }
  /**
   * Delete any stale entries. Returns true if anything was removed,
   * false otherwise.
   */ purgeStale() {
    let r = !1;
    for (let s of this.#I({ allowStale: !0 }))
      this.#R(s) && (this.delete(this.#w[s]), (r = !0));
    return r;
  }
  /**
   * Return an array of [key, {@link LRUCache.Entry}] tuples which can be
   * passed to cache.load()
   */ dump() {
    let r = [];
    for (let s of this.#$({ allowStale: !0 })) {
      let i = this.#w[s],
        a = this.#E[s],
        u = this.#L(a) ? a.__staleWhileFetching : a;
      if (void 0 === u || void 0 === i) continue;
      let l = { value: u };
      if (this.#M && this.#j) {
        l.ttl = this.#M[s]; // always dump the start relative to a portable timestamp
        // it's ok for this to be a bit slow, it's a rare operation.
        let r = $0ba643acd0b443bc$var$perf.now() - this.#j[s];
        l.start = Math.floor(Date.now() - r);
      }
      this.#A && (l.size = this.#A[s]), r.unshift([i, l]);
    }
    return r;
  }
  /**
   * Reset the cache and load in the items in entries in the order listed.
   * Note that the shape of the resulting cache may be different if the
   * same options are not used in both caches.
   */ load(r) {
    for (let [s, i] of (this.clear(), r)) {
      if (i.start) {
        // entry.start is a portable timestamp, but we may be using
        // node's performance.now(), so calculate the offset, so that
        // we get the intended remaining TTL, no matter how long it's
        // been on ice.
        //
        // it's ok for this to be a bit slow, it's a rare operation.
        let r = Date.now() - i.start;
        i.start = $0ba643acd0b443bc$var$perf.now() - r;
      }
      this.set(s, i.value, i);
    }
  }
  /**
   * Add a value to the cache.
   *
   * Note: if `undefined` is specified as a value, this is an alias for
   * {@link LRUCache#delete}
   */ set(r, s, i = {}) {
    if (void 0 === s) return this.delete(r), this;
    let {
        ttl: a = this.ttl,
        start: u,
        noDisposeOnSet: l = this.noDisposeOnSet,
        sizeCalculation: p = this.sizeCalculation,
        status: o,
      } = i,
      { noUpdateTTL: d = this.noUpdateTTL } = i,
      m = this.#Y(r, s, i.size || 0, p); // if the item doesn't fit, don't do anything
    // NB: maxEntrySize set to maxSize by default
    if (this.maxEntrySize && m > this.maxEntrySize)
      return (
        o && ((o.set = 'miss'), (o.maxEntrySizeExceeded = !0)), // have to delete, in case something is there already.
        this.delete(r),
        this
      );
    let y = 0 === this.#b ? void 0 : this.#v.get(r);
    if (void 0 === y)
      // addition
      (y =
        0 === this.#b
          ? this.#S
          : 0 !== this.#k.length
          ? this.#k.pop()
          : this.#b === this.#f
          ? this.#J(!1)
          : this.#b),
        (this.#w[y] = r),
        (this.#E[y] = s),
        this.#v.set(r, y),
        (this.#q[this.#S] = y),
        (this.#C[y] = this.#S),
        (this.#S = y),
        this.#b++,
        this.#Z(y, m, o),
        o && (o.set = 'add'),
        (d = !1);
    else {
      // update
      this.#z(y);
      let i = this.#E[y];
      if (s !== i) {
        if (
          (this.#B && this.#L(i)
            ? i.__abortController.abort(Error('replaced'))
            : !l &&
              (this.#P && this.#g?.(i, r, 'set'),
              this.#N && this.#O?.push([i, r, 'set'])),
          this.#K(y),
          this.#Z(y, m, o),
          (this.#E[y] = s),
          o)
        ) {
          o.set = 'replace';
          let r = i && this.#L(i) ? i.__staleWhileFetching : i;
          void 0 !== r && (o.oldValue = r);
        }
      } else o && (o.set = 'update');
    }
    if (
      (0 === a || this.#M || this.#U(),
      this.#M && (d || this.#G(y, a, u), o && this.#H(o, y)),
      !l && this.#N && this.#O)
    ) {
      let r;
      let s = this.#O;
      for (; (r = s?.shift()); ) this.#_?.(...r);
    }
    return this;
  }
  /**
   * Evict the least recently used item, returning its value or
   * `undefined` if cache is empty.
   */ pop() {
    try {
      for (; this.#b; ) {
        let r = this.#E[this.#F];
        if ((this.#J(!0), this.#L(r))) {
          if (r.__staleWhileFetching) return r.__staleWhileFetching;
        } else if (void 0 !== r) return r;
      }
    } finally {
      if (this.#N && this.#O) {
        let r;
        let s = this.#O;
        for (; (r = s?.shift()); ) this.#_?.(...r);
      }
    }
  }
  #J(r) {
    let s = this.#F,
      i = this.#w[s],
      a = this.#E[s];
    return (
      this.#B && this.#L(a)
        ? a.__abortController.abort(Error('evicted'))
        : (this.#P || this.#N) &&
          (this.#P && this.#g?.(a, i, 'evict'),
          this.#N && this.#O?.push([a, i, 'evict'])),
      this.#K(s),
      r && ((this.#w[s] = void 0), (this.#E[s] = void 0), this.#k.push(s)),
      1 === this.#b
        ? ((this.#F = this.#S = 0), (this.#k.length = 0))
        : (this.#F = this.#q[s]),
      this.#v.delete(i),
      this.#b--,
      s
    );
  }
  /**
   * Check if a key is in the cache, without updating the recency of use.
   * Will return false if the item is stale, even though it is technically
   * in the cache.
   *
   * Will not update item age unless
   * {@link LRUCache.OptionsBase.updateAgeOnHas} is set.
   */ has(r, s = {}) {
    let { updateAgeOnHas: i = this.updateAgeOnHas, status: a } = s,
      u = this.#v.get(r);
    if (void 0 !== u) {
      let r = this.#E[u];
      if (this.#L(r) && void 0 === r.__staleWhileFetching) return !1;
      if (!this.#R(u))
        return i && this.#V(u), a && ((a.has = 'hit'), this.#H(a, u)), !0;
      a && ((a.has = 'stale'), this.#H(a, u));
    } else a && (a.has = 'miss');
    return !1;
  }
  /**
   * Like {@link LRUCache#get} but doesn't update recency or delete stale
   * items.
   *
   * Returns `undefined` if the item is stale, unless
   * {@link LRUCache.OptionsBase.allowStale} is set.
   */ peek(r, s = {}) {
    let { allowStale: i = this.allowStale } = s,
      a = this.#v.get(r);
    if (void 0 !== a && (i || !this.#R(a))) {
      let r = this.#E[a]; // either stale and allowed, or forcing a refresh of non-stale value
      return this.#L(r) ? r.__staleWhileFetching : r;
    }
  }
  #T(r, s, i, a) {
    let u = void 0 === s ? void 0 : this.#E[s];
    if (this.#L(u)) return u;
    let l = new $0ba643acd0b443bc$var$AC(),
      { signal: p } = i; // when/if our AC signals, then stop listening to theirs.
    p?.addEventListener('abort', () => l.abort(p.reason), { signal: l.signal });
    let o = { signal: l.signal, options: i, context: a },
      d = (a, u = !1) => {
        let { aborted: p } = l.signal,
          d = i.ignoreFetchAbort && void 0 !== a;
        if (
          (i.status &&
            (p && !u
              ? ((i.status.fetchAborted = !0),
                (i.status.fetchError = l.signal.reason),
                d && (i.status.fetchAbortIgnored = !0))
              : (i.status.fetchResolved = !0)),
          p && !d && !u)
        )
          return y(l.signal.reason); // either we didn't abort, and are still here, or we did, and ignored
        let m = f;
        return (
          this.#E[s] === f &&
            (void 0 === a
              ? m.__staleWhileFetching
                ? (this.#E[s] = m.__staleWhileFetching)
                : this.delete(r)
              : (i.status && (i.status.fetchUpdated = !0),
                this.set(r, a, o.options))),
          a
        );
      },
      m = (r) => (
        i.status && ((i.status.fetchRejected = !0), (i.status.fetchError = r)),
        y(r)
      ),
      y = (a) => {
        let { aborted: u } = l.signal,
          p = u && i.allowStaleOnFetchAbort,
          o = p || i.allowStaleOnFetchRejection,
          d = o || i.noDeleteOnFetchRejection,
          m = f;
        if (this.#E[s] === f) {
          // if we allow stale on fetch rejections, then we need to ensure that
          // the stale value is not removed from the cache when the fetch fails.
          let i = !d || void 0 === m.__staleWhileFetching;
          i
            ? this.delete(r)
            : p || // since we are done with the promise at this point.
              // leave it untouched if we're still waiting for an
              // aborted background fetch that hasn't yet returned.
              (this.#E[s] = m.__staleWhileFetching);
        }
        if (o)
          return (
            i.status &&
              void 0 !== m.__staleWhileFetching &&
              (i.status.returnedStale = !0),
            m.__staleWhileFetching
          );
        if (m.__returned === m) throw a;
      },
      h = (s, a) => {
        let p = this.#D?.(r, u, o);
        p && p instanceof Promise && p.then((r) => s(r), a), // ignored, we go until we finish, regardless.
          // defer check until we are actually aborting,
          // so fetchMethod can override.
          l.signal.addEventListener('abort', () => {
            (!i.ignoreFetchAbort || i.allowStaleOnFetchAbort) &&
              (s(), i.allowStaleOnFetchAbort && (s = (r) => d(r, !0)));
          });
      };
    i.status && (i.status.fetchDispatched = !0);
    let f = new Promise(h).then(d, m),
      c = Object.assign(f, {
        __abortController: l,
        __staleWhileFetching: u,
        __returned: void 0,
      });
    return (
      void 0 === s // internal, don't expose status.
        ? (this.set(r, c, { ...o.options, status: void 0 }),
          (s = this.#v.get(r)))
        : (this.#E[s] = c),
      c
    );
  }
  #L(r) {
    if (!this.#B) return !1;
    let s = r;
    return (
      !!s &&
      s instanceof Promise &&
      s.hasOwnProperty('__staleWhileFetching') &&
      s.__abortController instanceof $0ba643acd0b443bc$var$AC
    );
  }
  async fetch(r, s = {}) {
    let {
      allowStale: i = this.allowStale,
      updateAgeOnGet: a = this.updateAgeOnGet,
      noDeleteOnStaleGet: u = this.noDeleteOnStaleGet,
      ttl: l = this.ttl,
      noDisposeOnSet: p = this.noDisposeOnSet,
      size: o = 0,
      sizeCalculation: d = this.sizeCalculation,
      noUpdateTTL: m = this.noUpdateTTL,
      noDeleteOnFetchRejection: y = this.noDeleteOnFetchRejection,
      allowStaleOnFetchRejection: h = this.allowStaleOnFetchRejection,
      ignoreFetchAbort: f = this.ignoreFetchAbort,
      allowStaleOnFetchAbort: c = this.allowStaleOnFetchAbort,
      context: g,
      forceRefresh: D = !1,
      status: b,
      signal: x,
    } = s;
    if (!this.#B)
      return (
        b && (b.fetch = 'get'),
        this.get(r, {
          allowStale: i,
          updateAgeOnGet: a,
          noDeleteOnStaleGet: u,
          status: b,
        })
      );
    let v = {
        allowStale: i,
        updateAgeOnGet: a,
        noDeleteOnStaleGet: u,
        ttl: l,
        noDisposeOnSet: p,
        size: o,
        sizeCalculation: d,
        noUpdateTTL: m,
        noDeleteOnFetchRejection: y,
        allowStaleOnFetchRejection: h,
        allowStaleOnFetchAbort: c,
        ignoreFetchAbort: f,
        status: b,
        signal: x,
      },
      w = this.#v.get(r);
    if (void 0 === w) {
      b && (b.fetch = 'miss');
      let s = this.#T(r, w, v, g);
      return (s.__returned = s);
    }
    {
      // in cache, maybe already fetching
      let s = this.#E[w];
      if (this.#L(s)) {
        let r = i && void 0 !== s.__staleWhileFetching;
        return (
          b && ((b.fetch = 'inflight'), r && (b.returnedStale = !0)),
          r ? s.__staleWhileFetching : (s.__returned = s)
        );
      } // if we force a refresh, that means do NOT serve the cached value,
      // unless we are already in the process of refreshing the cache.
      let u = this.#R(w);
      if (!D && !u)
        return (
          b && (b.fetch = 'hit'),
          this.#z(w),
          a && this.#V(w),
          b && this.#H(b, w),
          s
        ); // ok, it is stale or a forced refresh, and not already fetching.
      // refresh the cache.
      let l = this.#T(r, w, v, g),
        p = void 0 !== l.__staleWhileFetching,
        o = p && i;
      return (
        b &&
          ((b.fetch = u ? 'stale' : 'refresh'),
          o && u && (b.returnedStale = !0)),
        o ? l.__staleWhileFetching : (l.__returned = l)
      );
    }
  }
  /**
   * Return a value from the cache. Will update the recency of the cache
   * entry found.
   *
   * If the key is not found, get() will return `undefined`.
   */ get(r, s = {}) {
    let {
        allowStale: i = this.allowStale,
        updateAgeOnGet: a = this.updateAgeOnGet,
        noDeleteOnStaleGet: u = this.noDeleteOnStaleGet,
        status: l,
      } = s,
      p = this.#v.get(r);
    if (void 0 !== p) {
      let s = this.#E[p],
        o = this.#L(s);
      return (l && this.#H(l, p), this.#R(p)) // delete only if not an in-flight background fetch
        ? (l && (l.get = 'stale'), o)
          ? (l &&
              i &&
              void 0 !== s.__staleWhileFetching &&
              (l.returnedStale = !0),
            i ? s.__staleWhileFetching : void 0)
          : (u || this.delete(r),
            l && i && (l.returnedStale = !0),
            i ? s : void 0) // if we're currently fetching it, we don't actually have it yet
        : // it's not stale, which means this isn't a staleWhileRefetching.
        // If it's not stale, and fetching, AND has a __staleWhileFetching
        // value, then that means the user fetched with {forceRefresh:true},
        // so it's safe to return that value.
        (l && (l.get = 'hit'), o)
        ? s.__staleWhileFetching
        : (this.#z(p), a && this.#V(p), s);
    }
    l && (l.get = 'miss');
  }
  #X(r, s) {
    (this.#C[s] = r), (this.#q[r] = s);
  }
  #z(r) {
    // if tail already, nothing to do
    // if head, move head to next[index]
    // else
    //   move next[prev[index]] to next[index] (head has no prev)
    //   move prev[next[index]] to prev[index]
    // prev[index] = tail
    // next[tail] = index
    // tail = index
    r !== this.#S &&
      (r === this.#F ? (this.#F = this.#q[r]) : this.#X(this.#C[r], this.#q[r]),
      this.#X(this.#S, r),
      (this.#S = r));
  }
  /**
   * Deletes a key out of the cache.
   * Returns true if the key was deleted, false otherwise.
   */ delete(r) {
    let s = !1;
    if (0 !== this.#b) {
      let i = this.#v.get(r);
      if (void 0 !== i) {
        if (((s = !0), 1 === this.#b)) this.clear();
        else {
          this.#K(i);
          let s = this.#E[i];
          this.#L(s)
            ? s.__abortController.abort(Error('deleted'))
            : (this.#P || this.#N) &&
              (this.#P && this.#g?.(s, r, 'delete'),
              this.#N && this.#O?.push([s, r, 'delete'])),
            this.#v.delete(r),
            (this.#w[i] = void 0),
            (this.#E[i] = void 0),
            i === this.#S
              ? (this.#S = this.#C[i])
              : i === this.#F
              ? (this.#F = this.#q[i])
              : ((this.#q[this.#C[i]] = this.#q[i]),
                (this.#C[this.#q[i]] = this.#C[i])),
            this.#b--,
            this.#k.push(i);
        }
      }
    }
    if (this.#N && this.#O?.length) {
      let r;
      let s = this.#O;
      for (; (r = s?.shift()); ) this.#_?.(...r);
    }
    return s;
  }
  /**
   * Clear the cache entirely, throwing away all values.
   */ clear() {
    for (let r of this.#I({ allowStale: !0 })) {
      let s = this.#E[r];
      if (this.#L(s)) s.__abortController.abort(Error('deleted'));
      else {
        let i = this.#w[r];
        this.#P && this.#g?.(s, i, 'delete'),
          this.#N && this.#O?.push([s, i, 'delete']);
      }
    }
    if (
      (this.#v.clear(),
      this.#E.fill(void 0),
      this.#w.fill(void 0),
      this.#M && this.#j && (this.#M.fill(0), this.#j.fill(0)),
      this.#A && this.#A.fill(0),
      (this.#F = 0),
      (this.#S = 0),
      (this.#k.length = 0),
      (this.#x = 0),
      (this.#b = 0),
      this.#N && this.#O)
    ) {
      let r;
      let s = this.#O;
      for (; (r = s?.shift()); ) this.#_?.(...r);
    }
  }
}
const $778896a249522b2c$var$proc =
    'object' == typeof process && process
      ? process
      : { stdout: null, stderr: null },
  $778896a249522b2c$var$SD = $parcel$interopDefault(
    $lAS8A$string_decoder,
  ).StringDecoder,
  $778896a249522b2c$var$EOF = Symbol('EOF'),
  $778896a249522b2c$var$MAYBE_EMIT_END = Symbol('maybeEmitEnd'),
  $778896a249522b2c$var$EMITTED_END = Symbol('emittedEnd'),
  $778896a249522b2c$var$EMITTING_END = Symbol('emittingEnd'),
  $778896a249522b2c$var$EMITTED_ERROR = Symbol('emittedError'),
  $778896a249522b2c$var$CLOSED = Symbol('closed'),
  $778896a249522b2c$var$READ = Symbol('read'),
  $778896a249522b2c$var$FLUSH = Symbol('flush'),
  $778896a249522b2c$var$FLUSHCHUNK = Symbol('flushChunk'),
  $778896a249522b2c$var$ENCODING = Symbol('encoding'),
  $778896a249522b2c$var$DECODER = Symbol('decoder'),
  $778896a249522b2c$var$FLOWING = Symbol('flowing'),
  $778896a249522b2c$var$PAUSED = Symbol('paused'),
  $778896a249522b2c$var$RESUME = Symbol('resume'),
  $778896a249522b2c$var$BUFFER = Symbol('buffer'),
  $778896a249522b2c$var$PIPES = Symbol('pipes'),
  $778896a249522b2c$var$BUFFERLENGTH = Symbol('bufferLength'),
  $778896a249522b2c$var$BUFFERPUSH = Symbol('bufferPush'),
  $778896a249522b2c$var$BUFFERSHIFT = Symbol('bufferShift'),
  $778896a249522b2c$var$OBJECTMODE = Symbol('objectMode'),
  $778896a249522b2c$var$DESTROYED = Symbol('destroyed'),
  $778896a249522b2c$var$ERROR = Symbol('error'),
  $778896a249522b2c$var$EMITDATA = Symbol('emitData'),
  $778896a249522b2c$var$EMITEND = Symbol('emitEnd'),
  $778896a249522b2c$var$EMITEND2 = Symbol('emitEnd2'),
  $778896a249522b2c$var$ASYNC = Symbol('async'),
  $778896a249522b2c$var$ABORT = Symbol('abort'),
  $778896a249522b2c$var$ABORTED = Symbol('aborted'),
  $778896a249522b2c$var$SIGNAL = Symbol('signal'),
  $778896a249522b2c$var$defer = (r) => Promise.resolve().then(r),
  $778896a249522b2c$var$doIter =
    '1' !== $parcel$global._MP_NO_ITERATOR_SYMBOLS_,
  $778896a249522b2c$var$ASYNCITERATOR =
    ($778896a249522b2c$var$doIter && Symbol.asyncIterator) ||
    Symbol('asyncIterator not implemented'),
  $778896a249522b2c$var$ITERATOR =
    ($778896a249522b2c$var$doIter && Symbol.iterator) ||
    Symbol('iterator not implemented'),
  $778896a249522b2c$var$isEndish = (r) =>
    'end' === r || 'finish' === r || 'prefinish' === r,
  $778896a249522b2c$var$isArrayBuffer = (r) =>
    r instanceof ArrayBuffer ||
    ('object' == typeof r &&
      r.constructor &&
      'ArrayBuffer' === r.constructor.name &&
      r.byteLength >= 0),
  $778896a249522b2c$var$isArrayBufferView = (r) =>
    !Buffer.isBuffer(r) && ArrayBuffer.isView(r);
class $778896a249522b2c$var$Pipe {
  constructor(r, s, i) {
    (this.src = r),
      (this.dest = s),
      (this.opts = i),
      (this.ondrain = () => r[$778896a249522b2c$var$RESUME]()),
      s.on('drain', this.ondrain);
  }
  unpipe() {
    this.dest.removeListener('drain', this.ondrain);
  } // istanbul ignore next - only here for the prototype
  proxyErrors() {}
  end() {
    this.unpipe(), this.opts.end && this.dest.end();
  }
}
class $778896a249522b2c$var$PipeProxyErrors extends $778896a249522b2c$var$Pipe {
  unpipe() {
    this.src.removeListener('error', this.proxyErrors), super.unpipe();
  }
  constructor(r, s, i) {
    super(r, s, i),
      (this.proxyErrors = (r) => s.emit('error', r)),
      r.on('error', this.proxyErrors);
  }
}
class $778896a249522b2c$export$b58754842f4821b1 extends $parcel$interopDefault(
  $lAS8A$stream,
) {
  constructor(r) {
    super(),
      (this[$778896a249522b2c$var$FLOWING] = !1), // whether we're explicitly paused
      (this[$778896a249522b2c$var$PAUSED] = !1),
      (this[$778896a249522b2c$var$PIPES] = []),
      (this[$778896a249522b2c$var$BUFFER] = []),
      (this[$778896a249522b2c$var$OBJECTMODE] = (r && r.objectMode) || !1),
      this[$778896a249522b2c$var$OBJECTMODE]
        ? (this[$778896a249522b2c$var$ENCODING] = null)
        : (this[$778896a249522b2c$var$ENCODING] = (r && r.encoding) || null),
      'buffer' === this[$778896a249522b2c$var$ENCODING] &&
        (this[$778896a249522b2c$var$ENCODING] = null),
      (this[$778896a249522b2c$var$ASYNC] = (r && !!r.async) || !1),
      (this[$778896a249522b2c$var$DECODER] = this[
        $778896a249522b2c$var$ENCODING
      ]
        ? new $778896a249522b2c$var$SD(this[$778896a249522b2c$var$ENCODING])
        : null),
      (this[$778896a249522b2c$var$EOF] = !1),
      (this[$778896a249522b2c$var$EMITTED_END] = !1),
      (this[$778896a249522b2c$var$EMITTING_END] = !1),
      (this[$778896a249522b2c$var$CLOSED] = !1),
      (this[$778896a249522b2c$var$EMITTED_ERROR] = null),
      (this.writable = !0),
      (this.readable = !0),
      (this[$778896a249522b2c$var$BUFFERLENGTH] = 0),
      (this[$778896a249522b2c$var$DESTROYED] = !1),
      r &&
        !0 === r.debugExposeBuffer &&
        Object.defineProperty(this, 'buffer', {
          get: () => this[$778896a249522b2c$var$BUFFER],
        }),
      r &&
        !0 === r.debugExposePipes &&
        Object.defineProperty(this, 'pipes', {
          get: () => this[$778896a249522b2c$var$PIPES],
        }),
      (this[$778896a249522b2c$var$SIGNAL] = r && r.signal),
      (this[$778896a249522b2c$var$ABORTED] = !1),
      this[$778896a249522b2c$var$SIGNAL] &&
        (this[$778896a249522b2c$var$SIGNAL].addEventListener('abort', () =>
          this[$778896a249522b2c$var$ABORT](),
        ),
        this[$778896a249522b2c$var$SIGNAL].aborted &&
          this[$778896a249522b2c$var$ABORT]());
  }
  get bufferLength() {
    return this[$778896a249522b2c$var$BUFFERLENGTH];
  }
  get encoding() {
    return this[$778896a249522b2c$var$ENCODING];
  }
  set encoding(r) {
    if (this[$778896a249522b2c$var$OBJECTMODE])
      throw Error('cannot set encoding in objectMode');
    if (
      this[$778896a249522b2c$var$ENCODING] &&
      r !== this[$778896a249522b2c$var$ENCODING] &&
      ((this[$778896a249522b2c$var$DECODER] &&
        this[$778896a249522b2c$var$DECODER].lastNeed) ||
        this[$778896a249522b2c$var$BUFFERLENGTH])
    )
      throw Error('cannot change encoding');
    this[$778896a249522b2c$var$ENCODING] !== r &&
      ((this[$778896a249522b2c$var$DECODER] = r
        ? new $778896a249522b2c$var$SD(r)
        : null),
      this[$778896a249522b2c$var$BUFFER].length &&
        (this[$778896a249522b2c$var$BUFFER] = this[
          $778896a249522b2c$var$BUFFER
        ].map((r) => this[$778896a249522b2c$var$DECODER].write(r)))),
      (this[$778896a249522b2c$var$ENCODING] = r);
  }
  setEncoding(r) {
    this.encoding = r;
  }
  get objectMode() {
    return this[$778896a249522b2c$var$OBJECTMODE];
  }
  set objectMode(r) {
    this[$778896a249522b2c$var$OBJECTMODE] =
      this[$778896a249522b2c$var$OBJECTMODE] || !!r;
  }
  get async() {
    return this[$778896a249522b2c$var$ASYNC];
  }
  set async(r) {
    this[$778896a249522b2c$var$ASYNC] =
      this[$778896a249522b2c$var$ASYNC] || !!r;
  } // drop everything and get out of the flow completely
  [$778896a249522b2c$var$ABORT]() {
    (this[$778896a249522b2c$var$ABORTED] = !0),
      this.emit('abort', this[$778896a249522b2c$var$SIGNAL].reason),
      this.destroy(this[$778896a249522b2c$var$SIGNAL].reason);
  }
  get aborted() {
    return this[$778896a249522b2c$var$ABORTED];
  }
  set aborted(r) {}
  write(r, s, i) {
    if (this[$778896a249522b2c$var$ABORTED]) return !1;
    if (this[$778896a249522b2c$var$EOF]) throw Error('write after end');
    if (this[$778896a249522b2c$var$DESTROYED])
      return (
        this.emit(
          'error',
          Object.assign(
            Error('Cannot call write after a stream was destroyed'),
            { code: 'ERR_STREAM_DESTROYED' },
          ),
        ),
        !0
      );
    'function' == typeof s && ((i = s), (s = 'utf8')), s || (s = 'utf8');
    let a = this[$778896a249522b2c$var$ASYNC]
      ? $778896a249522b2c$var$defer
      : (r) => r();
    return (
      (this[$778896a249522b2c$var$OBJECTMODE] ||
        Buffer.isBuffer(r) ||
        ($778896a249522b2c$var$isArrayBufferView(r)
          ? (r = Buffer.from(r.buffer, r.byteOffset, r.byteLength))
          : $778896a249522b2c$var$isArrayBuffer(r)
          ? (r = Buffer.from(r))
          : 'string' == typeof r || (this.objectMode = !0)),
      this[$778896a249522b2c$var$OBJECTMODE])
        ? (this.flowing &&
            0 !== this[$778896a249522b2c$var$BUFFERLENGTH] &&
            this[$778896a249522b2c$var$FLUSH](!0),
          this.flowing
            ? this.emit('data', r)
            : this[$778896a249522b2c$var$BUFFERPUSH](r))
        : r.length &&
          ('string' == typeof r &&
            (s !== this[$778896a249522b2c$var$ENCODING] ||
              this[$778896a249522b2c$var$DECODER].lastNeed) &&
            (r = Buffer.from(r, s)),
          Buffer.isBuffer(r) &&
            this[$778896a249522b2c$var$ENCODING] &&
            (r = this[$778896a249522b2c$var$DECODER].write(r)),
          this.flowing &&
            0 !== this[$778896a249522b2c$var$BUFFERLENGTH] &&
            this[$778896a249522b2c$var$FLUSH](!0),
          this.flowing
            ? this.emit('data', r)
            : this[$778896a249522b2c$var$BUFFERPUSH](r)),
      0 !== this[$778896a249522b2c$var$BUFFERLENGTH] && this.emit('readable'),
      i && a(i),
      this.flowing
    );
  }
  read(r) {
    if (this[$778896a249522b2c$var$DESTROYED]) return null;
    if (
      0 === this[$778896a249522b2c$var$BUFFERLENGTH] ||
      0 === r ||
      r > this[$778896a249522b2c$var$BUFFERLENGTH]
    )
      return this[$778896a249522b2c$var$MAYBE_EMIT_END](), null;
    this[$778896a249522b2c$var$OBJECTMODE] && (r = null),
      this[$778896a249522b2c$var$BUFFER].length > 1 &&
        !this[$778896a249522b2c$var$OBJECTMODE] &&
        (this.encoding
          ? (this[$778896a249522b2c$var$BUFFER] = [
              this[$778896a249522b2c$var$BUFFER].join(''),
            ])
          : (this[$778896a249522b2c$var$BUFFER] = [
              Buffer.concat(
                this[$778896a249522b2c$var$BUFFER],
                this[$778896a249522b2c$var$BUFFERLENGTH],
              ),
            ]));
    let s = this[$778896a249522b2c$var$READ](
      r || null,
      this[$778896a249522b2c$var$BUFFER][0],
    );
    return this[$778896a249522b2c$var$MAYBE_EMIT_END](), s;
  }
  [$778896a249522b2c$var$READ](r, s) {
    return (
      r === s.length || null === r
        ? this[$778896a249522b2c$var$BUFFERSHIFT]()
        : ((this[$778896a249522b2c$var$BUFFER][0] = s.slice(r)),
          (s = s.slice(0, r)),
          (this[$778896a249522b2c$var$BUFFERLENGTH] -= r)),
      this.emit('data', s),
      this[$778896a249522b2c$var$BUFFER].length ||
        this[$778896a249522b2c$var$EOF] ||
        this.emit('drain'),
      s
    );
  }
  end(r, s, i) {
    return (
      'function' == typeof r && ((i = r), (r = null)),
      'function' == typeof s && ((i = s), (s = 'utf8')),
      r && this.write(r, s),
      i && this.once('end', i),
      (this[$778896a249522b2c$var$EOF] = !0),
      (this.writable = !1),
      (this.flowing || !this[$778896a249522b2c$var$PAUSED]) &&
        this[$778896a249522b2c$var$MAYBE_EMIT_END](),
      this
    );
  } // don't let the internal resume be overwritten
  [$778896a249522b2c$var$RESUME]() {
    this[$778896a249522b2c$var$DESTROYED] ||
      ((this[$778896a249522b2c$var$PAUSED] = !1),
      (this[$778896a249522b2c$var$FLOWING] = !0),
      this.emit('resume'),
      this[$778896a249522b2c$var$BUFFER].length
        ? this[$778896a249522b2c$var$FLUSH]()
        : this[$778896a249522b2c$var$EOF]
        ? this[$778896a249522b2c$var$MAYBE_EMIT_END]()
        : this.emit('drain'));
  }
  resume() {
    return this[$778896a249522b2c$var$RESUME]();
  }
  pause() {
    (this[$778896a249522b2c$var$FLOWING] = !1),
      (this[$778896a249522b2c$var$PAUSED] = !0);
  }
  get destroyed() {
    return this[$778896a249522b2c$var$DESTROYED];
  }
  get flowing() {
    return this[$778896a249522b2c$var$FLOWING];
  }
  get paused() {
    return this[$778896a249522b2c$var$PAUSED];
  }
  [$778896a249522b2c$var$BUFFERPUSH](r) {
    this[$778896a249522b2c$var$OBJECTMODE]
      ? (this[$778896a249522b2c$var$BUFFERLENGTH] += 1)
      : (this[$778896a249522b2c$var$BUFFERLENGTH] += r.length),
      this[$778896a249522b2c$var$BUFFER].push(r);
  }
  [$778896a249522b2c$var$BUFFERSHIFT]() {
    return (
      this[$778896a249522b2c$var$OBJECTMODE]
        ? (this[$778896a249522b2c$var$BUFFERLENGTH] -= 1)
        : (this[$778896a249522b2c$var$BUFFERLENGTH] -=
            this[$778896a249522b2c$var$BUFFER][0].length),
      this[$778896a249522b2c$var$BUFFER].shift()
    );
  }
  [$778896a249522b2c$var$FLUSH](r) {
    do;
    while (
      this[$778896a249522b2c$var$FLUSHCHUNK](
        this[$778896a249522b2c$var$BUFFERSHIFT](),
      ) &&
      this[$778896a249522b2c$var$BUFFER].length
    );
    r ||
      this[$778896a249522b2c$var$BUFFER].length ||
      this[$778896a249522b2c$var$EOF] ||
      this.emit('drain');
  }
  [$778896a249522b2c$var$FLUSHCHUNK](r) {
    return this.emit('data', r), this.flowing;
  }
  pipe(r, s) {
    if (this[$778896a249522b2c$var$DESTROYED]) return;
    let i = this[$778896a249522b2c$var$EMITTED_END];
    return (
      (s = s || {}),
      r === $778896a249522b2c$var$proc.stdout ||
      r === $778896a249522b2c$var$proc.stderr
        ? (s.end = !1)
        : (s.end = !1 !== s.end),
      (s.proxyErrors = !!s.proxyErrors),
      i
        ? s.end && r.end()
        : (this[$778896a249522b2c$var$PIPES].push(
            s.proxyErrors
              ? new $778896a249522b2c$var$PipeProxyErrors(this, r, s)
              : new $778896a249522b2c$var$Pipe(this, r, s),
          ),
          this[$778896a249522b2c$var$ASYNC]
            ? $778896a249522b2c$var$defer(() =>
                this[$778896a249522b2c$var$RESUME](),
              )
            : this[$778896a249522b2c$var$RESUME]()),
      r
    );
  }
  unpipe(r) {
    let s = this[$778896a249522b2c$var$PIPES].find((s) => s.dest === r);
    s &&
      (this[$778896a249522b2c$var$PIPES].splice(
        this[$778896a249522b2c$var$PIPES].indexOf(s),
        1,
      ),
      s.unpipe());
  }
  addListener(r, s) {
    return this.on(r, s);
  }
  on(r, s) {
    let i = super.on(r, s);
    return (
      'data' !== r || this[$778896a249522b2c$var$PIPES].length || this.flowing
        ? 'readable' === r && 0 !== this[$778896a249522b2c$var$BUFFERLENGTH]
          ? super.emit('readable')
          : $778896a249522b2c$var$isEndish(r) &&
            this[$778896a249522b2c$var$EMITTED_END]
          ? (super.emit(r), this.removeAllListeners(r))
          : 'error' === r &&
            this[$778896a249522b2c$var$EMITTED_ERROR] &&
            (this[$778896a249522b2c$var$ASYNC]
              ? $778896a249522b2c$var$defer(() =>
                  s.call(this, this[$778896a249522b2c$var$EMITTED_ERROR]),
                )
              : s.call(this, this[$778896a249522b2c$var$EMITTED_ERROR]))
        : this[$778896a249522b2c$var$RESUME](),
      i
    );
  }
  get emittedEnd() {
    return this[$778896a249522b2c$var$EMITTED_END];
  }
  [$778896a249522b2c$var$MAYBE_EMIT_END]() {
    this[$778896a249522b2c$var$EMITTING_END] ||
      this[$778896a249522b2c$var$EMITTED_END] ||
      this[$778896a249522b2c$var$DESTROYED] ||
      0 !== this[$778896a249522b2c$var$BUFFER].length ||
      !this[$778896a249522b2c$var$EOF] ||
      ((this[$778896a249522b2c$var$EMITTING_END] = !0),
      this.emit('end'),
      this.emit('prefinish'),
      this.emit('finish'),
      this[$778896a249522b2c$var$CLOSED] && this.emit('close'),
      (this[$778896a249522b2c$var$EMITTING_END] = !1));
  }
  emit(r, s, ...i) {
    // error and close are only events allowed after calling destroy()
    if (
      'error' !== r &&
      'close' !== r &&
      r !== $778896a249522b2c$var$DESTROYED &&
      this[$778896a249522b2c$var$DESTROYED]
    )
      return;
    if ('data' === r)
      return (
        (!!this[$778896a249522b2c$var$OBJECTMODE] || !!s) &&
        (this[$778896a249522b2c$var$ASYNC]
          ? $778896a249522b2c$var$defer(() =>
              this[$778896a249522b2c$var$EMITDATA](s),
            )
          : this[$778896a249522b2c$var$EMITDATA](s))
      );
    if ('end' === r) return this[$778896a249522b2c$var$EMITEND]();
    if ('close' === r) {
      // don't emit close before 'end' and 'finish'
      if (
        ((this[$778896a249522b2c$var$CLOSED] = !0),
        !this[$778896a249522b2c$var$EMITTED_END] &&
          !this[$778896a249522b2c$var$DESTROYED])
      )
        return;
      let r = super.emit('close');
      return this.removeAllListeners('close'), r;
    }
    if ('error' === r) {
      (this[$778896a249522b2c$var$EMITTED_ERROR] = s),
        super.emit($778896a249522b2c$var$ERROR, s);
      let r =
        (!this[$778896a249522b2c$var$SIGNAL] ||
          !!this.listeners('error').length) &&
        super.emit('error', s);
      return this[$778896a249522b2c$var$MAYBE_EMIT_END](), r;
    }
    if ('resume' === r) {
      let r = super.emit('resume');
      return this[$778896a249522b2c$var$MAYBE_EMIT_END](), r;
    }
    if ('finish' === r || 'prefinish' === r) {
      let s = super.emit(r);
      return this.removeAllListeners(r), s;
    } // Some other unknown event
    let a = super.emit(r, s, ...i);
    return this[$778896a249522b2c$var$MAYBE_EMIT_END](), a;
  }
  [$778896a249522b2c$var$EMITDATA](r) {
    for (let s of this[$778896a249522b2c$var$PIPES])
      !1 === s.dest.write(r) && this.pause();
    let s = super.emit('data', r);
    return this[$778896a249522b2c$var$MAYBE_EMIT_END](), s;
  }
  [$778896a249522b2c$var$EMITEND]() {
    this[$778896a249522b2c$var$EMITTED_END] ||
      ((this[$778896a249522b2c$var$EMITTED_END] = !0),
      (this.readable = !1),
      this[$778896a249522b2c$var$ASYNC]
        ? $778896a249522b2c$var$defer(() =>
            this[$778896a249522b2c$var$EMITEND2](),
          )
        : this[$778896a249522b2c$var$EMITEND2]());
  }
  [$778896a249522b2c$var$EMITEND2]() {
    if (this[$778896a249522b2c$var$DECODER]) {
      let r = this[$778896a249522b2c$var$DECODER].end();
      if (r) {
        for (let s of this[$778896a249522b2c$var$PIPES]) s.dest.write(r);
        super.emit('data', r);
      }
    }
    for (let r of this[$778896a249522b2c$var$PIPES]) r.end();
    let r = super.emit('end');
    return this.removeAllListeners('end'), r;
  } // const all = await stream.collect()
  collect() {
    let r = [];
    this[$778896a249522b2c$var$OBJECTMODE] || (r.dataLength = 0); // set the promise first, in case an error is raised
    // by triggering the flow here.
    let s = this.promise();
    return (
      this.on('data', (s) => {
        r.push(s),
          this[$778896a249522b2c$var$OBJECTMODE] || (r.dataLength += s.length);
      }),
      s.then(() => r)
    );
  } // const data = await stream.concat()
  concat() {
    return this[$778896a249522b2c$var$OBJECTMODE]
      ? Promise.reject(Error('cannot concat in objectMode'))
      : this.collect().then((r) =>
          this[$778896a249522b2c$var$OBJECTMODE]
            ? Promise.reject(Error('cannot concat in objectMode'))
            : this[$778896a249522b2c$var$ENCODING]
            ? r.join('')
            : Buffer.concat(r, r.dataLength),
        );
  } // stream.promise().then(() => done, er => emitted error)
  promise() {
    return new Promise((r, s) => {
      this.on($778896a249522b2c$var$DESTROYED, () =>
        s(Error('stream destroyed')),
      ),
        this.on('error', (r) => s(r)),
        this.on('end', () => r());
    });
  } // for await (let chunk of stream)
  [$778896a249522b2c$var$ASYNCITERATOR]() {
    let r = !1,
      s = () => (this.pause(), (r = !0), Promise.resolve({ done: !0 })),
      i = () => {
        if (r) return s();
        let i = this.read();
        if (null !== i) return Promise.resolve({ done: !1, value: i });
        if (this[$778896a249522b2c$var$EOF]) return s();
        let a = null,
          u = null,
          l = (r) => {
            this.removeListener('data', p),
              this.removeListener('end', o),
              this.removeListener($778896a249522b2c$var$DESTROYED, d),
              s(),
              u(r);
          },
          p = (r) => {
            this.removeListener('error', l),
              this.removeListener('end', o),
              this.removeListener($778896a249522b2c$var$DESTROYED, d),
              this.pause(),
              a({ value: r, done: !!this[$778896a249522b2c$var$EOF] });
          },
          o = () => {
            this.removeListener('error', l),
              this.removeListener('data', p),
              this.removeListener($778896a249522b2c$var$DESTROYED, d),
              s(),
              a({ done: !0 });
          },
          d = () => l(Error('stream destroyed'));
        return new Promise((r, s) => {
          (u = s),
            (a = r),
            this.once($778896a249522b2c$var$DESTROYED, d),
            this.once('error', l),
            this.once('end', o),
            this.once('data', p);
        });
      };
    return {
      next: i,
      throw: s,
      return: s,
      [$778896a249522b2c$var$ASYNCITERATOR]() {
        return this;
      },
    };
  } // for (let chunk of stream)
  [$778896a249522b2c$var$ITERATOR]() {
    let r = !1,
      s = () => (
        this.pause(),
        this.removeListener($778896a249522b2c$var$ERROR, s),
        this.removeListener($778896a249522b2c$var$DESTROYED, s),
        this.removeListener('end', s),
        (r = !0),
        { done: !0 }
      ),
      i = () => {
        if (r) return s();
        let i = this.read();
        return null === i ? s() : { value: i };
      };
    return (
      this.once('end', s),
      this.once($778896a249522b2c$var$ERROR, s),
      this.once($778896a249522b2c$var$DESTROYED, s),
      {
        next: i,
        throw: s,
        return: s,
        [$778896a249522b2c$var$ITERATOR]() {
          return this;
        },
      }
    );
  }
  destroy(r) {
    return (
      this[$778896a249522b2c$var$DESTROYED] ||
        ((this[$778896a249522b2c$var$DESTROYED] = !0), // throw away all buffered data, it's never coming out
        (this[$778896a249522b2c$var$BUFFER].length = 0),
        (this[$778896a249522b2c$var$BUFFERLENGTH] = 0),
        'function' != typeof this.close ||
          this[$778896a249522b2c$var$CLOSED] ||
          this.close()),
      r ? this.emit('error', r) : this.emit($778896a249522b2c$var$DESTROYED),
      this
    );
  }
  static isStream(r) {
    return (
      !!r &&
      (r instanceof $778896a249522b2c$export$b58754842f4821b1 ||
        r instanceof $parcel$interopDefault($lAS8A$stream) ||
        (r instanceof $parcel$interopDefault($lAS8A$events) && // readable
          ('function' == typeof r.pipe || // writable
            ('function' == typeof r.write && 'function' == typeof r.end))))
    );
  }
}
const $8d9d6d4e26577f88$var$realpathSync = $lAS8A$fs.realpathSync.native,
  $8d9d6d4e26577f88$var$defaultFS = {
    lstatSync: $lAS8A$fs.lstatSync,
    readdir: $lAS8A$fs.readdir,
    readdirSync: $lAS8A$fs.readdirSync,
    readlinkSync: $lAS8A$fs.readlinkSync,
    realpathSync: $8d9d6d4e26577f88$var$realpathSync,
    promises: {
      lstat: $lAS8A$fspromises.lstat,
      readdir: $lAS8A$fspromises.readdir,
      readlink: $lAS8A$fspromises.readlink,
      realpath: $lAS8A$fspromises.realpath,
    },
  },
  $8d9d6d4e26577f88$var$fsFromOption = (r) =>
    r && r !== $8d9d6d4e26577f88$var$defaultFS && r !== $lAS8A$fs
      ? {
          ...$8d9d6d4e26577f88$var$defaultFS,
          ...r,
          promises: {
            ...$8d9d6d4e26577f88$var$defaultFS.promises,
            ...(r.promises || {}),
          },
        }
      : $8d9d6d4e26577f88$var$defaultFS,
  $8d9d6d4e26577f88$var$uncDriveRegexp = /^\\\\\?\\([a-z]:)\\?$/i,
  $8d9d6d4e26577f88$var$uncToDrive = (r) =>
    r
      .replace(/\//g, '\\')
      .replace($8d9d6d4e26577f88$var$uncDriveRegexp, '$1\\'),
  $8d9d6d4e26577f88$var$eitherSep = /[\\\/]/,
  $8d9d6d4e26577f88$var$UNKNOWN = 0,
  $8d9d6d4e26577f88$var$IFIFO = 1,
  $8d9d6d4e26577f88$var$IFCHR = 2,
  $8d9d6d4e26577f88$var$IFDIR = 4,
  $8d9d6d4e26577f88$var$IFBLK = 6,
  $8d9d6d4e26577f88$var$IFREG = 8,
  $8d9d6d4e26577f88$var$IFLNK = 10,
  $8d9d6d4e26577f88$var$IFSOCK = 12,
  $8d9d6d4e26577f88$var$IFMT = 15,
  $8d9d6d4e26577f88$var$IFMT_UNKNOWN = ~$8d9d6d4e26577f88$var$IFMT,
  $8d9d6d4e26577f88$var$READDIR_CALLED = 16,
  $8d9d6d4e26577f88$var$LSTAT_CALLED = 32,
  $8d9d6d4e26577f88$var$ENOTDIR = 64,
  $8d9d6d4e26577f88$var$ENOENT = 128,
  $8d9d6d4e26577f88$var$ENOREADLINK = 256,
  $8d9d6d4e26577f88$var$ENOREALPATH = 512,
  $8d9d6d4e26577f88$var$ENOCHILD =
    $8d9d6d4e26577f88$var$ENOTDIR |
    $8d9d6d4e26577f88$var$ENOENT |
    $8d9d6d4e26577f88$var$ENOREALPATH,
  $8d9d6d4e26577f88$var$TYPEMASK = 1023,
  $8d9d6d4e26577f88$var$entToType = (r) =>
    r.isFile()
      ? $8d9d6d4e26577f88$var$IFREG
      : r.isDirectory()
      ? $8d9d6d4e26577f88$var$IFDIR
      : r.isSymbolicLink()
      ? $8d9d6d4e26577f88$var$IFLNK
      : r.isCharacterDevice()
      ? $8d9d6d4e26577f88$var$IFCHR
      : r.isBlockDevice()
      ? $8d9d6d4e26577f88$var$IFBLK
      : r.isSocket()
      ? $8d9d6d4e26577f88$var$IFSOCK
      : r.isFIFO()
      ? $8d9d6d4e26577f88$var$IFIFO
      : $8d9d6d4e26577f88$var$UNKNOWN,
  $8d9d6d4e26577f88$var$normalizeCache = new Map(),
  $8d9d6d4e26577f88$var$normalize = (r) => {
    let s = $8d9d6d4e26577f88$var$normalizeCache.get(r);
    if (s) return s;
    let i = r.normalize('NFKD');
    return $8d9d6d4e26577f88$var$normalizeCache.set(r, i), i;
  },
  $8d9d6d4e26577f88$var$normalizeNocaseCache = new Map(),
  $8d9d6d4e26577f88$var$normalizeNocase = (r) => {
    let s = $8d9d6d4e26577f88$var$normalizeNocaseCache.get(r);
    if (s) return s;
    let i = $8d9d6d4e26577f88$var$normalize(r.toLowerCase());
    return $8d9d6d4e26577f88$var$normalizeNocaseCache.set(r, i), i;
  };
class $8d9d6d4e26577f88$export$f7b701b00235eba8 extends $0ba643acd0b443bc$export$182500e6725aad9a {
  constructor() {
    super({ max: 256 });
  }
}
class $8d9d6d4e26577f88$export$b3c20b4c0ffb92d extends $0ba643acd0b443bc$export$182500e6725aad9a {
  constructor(r = 16384) {
    super({
      maxSize: r, // parent + children
      sizeCalculation: (r) => r.length + 1,
    });
  }
}
class $8d9d6d4e26577f88$export$c621ee89e184566e {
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
   */ nocase; // potential default fs override
  #ee; // Stats fields
  #et;
  get dev() {
    return this.#et;
  }
  #er;
  get mode() {
    return this.#er;
  }
  #es;
  get nlink() {
    return this.#es;
  }
  #ei;
  get uid() {
    return this.#ei;
  }
  #en;
  get gid() {
    return this.#en;
  }
  #ea;
  get rdev() {
    return this.#ea;
  }
  #eu;
  get blksize() {
    return this.#eu;
  }
  #el;
  get ino() {
    return this.#el;
  }
  #b;
  get size() {
    return this.#b;
  }
  #ep;
  get blocks() {
    return this.#ep;
  }
  #eo;
  get atimeMs() {
    return this.#eo;
  }
  #ed;
  get mtimeMs() {
    return this.#ed;
  }
  #em;
  get ctimeMs() {
    return this.#em;
  }
  #ey;
  get birthtimeMs() {
    return this.#ey;
  }
  #eh;
  get atime() {
    return this.#eh;
  }
  #ef;
  get mtime() {
    return this.#ef;
  }
  #ec;
  get ctime() {
    return this.#ec;
  }
  #eg;
  get birthtime() {
    return this.#eg;
  }
  #e_;
  #eD;
  #eb;
  #ex;
  #ev;
  #ew;
  #eE;
  #eq;
  #eC;
  #eF;
  /**
   * Do not create new Path objects directly.  They should always be accessed
   * via the PathScurry class or other methods on the Path class.
   *
   * @internal
   */ constructor(r, s = $8d9d6d4e26577f88$var$UNKNOWN, i, a, u, l, p) {
    (this.name = r),
      (this.#e_ = u
        ? $8d9d6d4e26577f88$var$normalizeNocase(r)
        : $8d9d6d4e26577f88$var$normalize(r)),
      (this.#eE = s & $8d9d6d4e26577f88$var$TYPEMASK),
      (this.nocase = u),
      (this.roots = a),
      (this.root = i || this),
      (this.#eq = l),
      (this.#eb = p.fullpath),
      (this.#ev = p.relative),
      (this.#ew = p.relativePosix),
      (this.parent = p.parent),
      this.parent
        ? (this.#ee = this.parent.#ee)
        : (this.#ee = $8d9d6d4e26577f88$var$fsFromOption(p.fs));
  }
  /**
   * Returns the depth of the Path object from its root.
   *
   * For example, a path at `/foo/bar` would have a depth of 2.
   */ depth() {
    return void 0 !== this.#eD
      ? this.#eD
      : this.parent
      ? (this.#eD = this.parent.depth() + 1)
      : (this.#eD = 0);
  }
  /**
   * @internal
   */ childrenCache() {
    return this.#eq;
  }
  /**
   * Get the Path object referenced by the string path, resolved from this Path
   */ resolve(r) {
    if (!r) return this;
    let s = this.getRootString(r),
      i = r.substring(s.length),
      a = i.split(this.splitSep),
      u = s ? this.getRoot(s).#eS(a) : this.#eS(a);
    return u;
  }
  #eS(r) {
    let s = this;
    for (let i of r) s = s.child(i);
    return s;
  }
  /**
   * Returns the cached children Path objects, if still available.  If they
   * have fallen out of the cache, then returns an empty array, and resets the
   * READDIR_CALLED bit, so that future calls to readdir() will require an fs
   * lookup.
   *
   * @internal
   */ children() {
    let r = this.#eq.get(this);
    if (r) return r;
    let s = Object.assign([], { provisional: 0 });
    return (
      this.#eq.set(this, s),
      (this.#eE &= ~$8d9d6d4e26577f88$var$READDIR_CALLED),
      s
    );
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
   */ child(r, s) {
    if ('' === r || '.' === r) return this;
    if ('..' === r) return this.parent || this; // find the child
    let i = this.children(),
      a = this.nocase
        ? $8d9d6d4e26577f88$var$normalizeNocase(r)
        : $8d9d6d4e26577f88$var$normalize(r);
    for (let r of i) if (r.#e_ === a) return r; // didn't find it, create provisional child, since it might not
    // actually exist.  If we know the parent isn't a dir, then
    // in fact it CAN'T exist.
    let u = this.parent ? this.sep : '',
      l = this.#eb ? this.#eb + u + r : void 0,
      p = this.newChild(r, $8d9d6d4e26577f88$var$UNKNOWN, {
        ...s,
        parent: this,
        fullpath: l,
      });
    return (
      this.canReaddir() || (p.#eE |= $8d9d6d4e26577f88$var$ENOENT), // don't have to update provisional, because if we have real children,
      // then provisional is set to children.length, otherwise a lower number
      i.push(p),
      p
    );
  }
  /**
   * The relative path from the cwd. If it does not share an ancestor with
   * the cwd, then this ends up being equivalent to the fullpath()
   */ relative() {
    if (void 0 !== this.#ev) return this.#ev;
    let r = this.name,
      s = this.parent;
    if (!s) return (this.#ev = this.name);
    let i = s.relative(),
      a = i + (i && s.parent ? this.sep : '') + r;
    return (this.#ev = a);
  }
  /**
   * The relative path from the cwd, using / as the path separator.
   * If it does not share an ancestor with
   * the cwd, then this ends up being equivalent to the fullpathPosix()
   * On posix systems, this is identical to relative().
   */ relativePosix() {
    if ('/' === this.sep) return this.relative();
    if (void 0 !== this.#ew) return this.#ew;
    let r = this.name,
      s = this.parent;
    if (!s) return (this.#ew = this.fullpathPosix());
    let i = s.relativePosix(),
      a = i + (i && s.parent ? '/' : '') + r;
    return (this.#ew = a);
  }
  /**
   * The fully resolved path string for this Path entry
   */ fullpath() {
    if (void 0 !== this.#eb) return this.#eb;
    let r = this.name,
      s = this.parent;
    if (!s) return (this.#eb = this.name);
    let i = s.fullpath(),
      a = i + (s.parent ? this.sep : '') + r;
    return (this.#eb = a);
  }
  /**
   * On platforms other than windows, this is identical to fullpath.
   *
   * On windows, this is overridden to return the forward-slash form of the
   * full UNC path.
   */ fullpathPosix() {
    if (void 0 !== this.#ex) return this.#ex;
    if ('/' === this.sep) return (this.#ex = this.fullpath());
    if (!this.parent) {
      let r = this.fullpath().replace(/\\/g, '/');
      return /^[a-z]:\//i.test(r) ? (this.#ex = `//?/${r}`) : (this.#ex = r);
    }
    let r = this.parent,
      s = r.fullpathPosix(),
      i = s + (s && r.parent ? '/' : '') + this.name;
    return (this.#ex = i);
  }
  /**
   * Is the Path of an unknown type?
   *
   * Note that we might know *something* about it if there has been a previous
   * filesystem operation, for example that it does not exist, or is not a
   * link, or whether it has child entries.
   */ isUnknown() {
    return (
      (this.#eE & $8d9d6d4e26577f88$var$IFMT) === $8d9d6d4e26577f88$var$UNKNOWN
    );
  }
  /**
   * Is the Path a regular file?
   */ isFile() {
    return (
      (this.#eE & $8d9d6d4e26577f88$var$IFMT) === $8d9d6d4e26577f88$var$IFREG
    );
  }
  /**
   * Is the Path a directory?
   */ isDirectory() {
    return (
      (this.#eE & $8d9d6d4e26577f88$var$IFMT) === $8d9d6d4e26577f88$var$IFDIR
    );
  }
  /**
   * Is the path a character device?
   */ isCharacterDevice() {
    return (
      (this.#eE & $8d9d6d4e26577f88$var$IFMT) === $8d9d6d4e26577f88$var$IFCHR
    );
  }
  /**
   * Is the path a block device?
   */ isBlockDevice() {
    return (
      (this.#eE & $8d9d6d4e26577f88$var$IFMT) === $8d9d6d4e26577f88$var$IFBLK
    );
  }
  /**
   * Is the path a FIFO pipe?
   */ isFIFO() {
    return (
      (this.#eE & $8d9d6d4e26577f88$var$IFMT) === $8d9d6d4e26577f88$var$IFIFO
    );
  }
  /**
   * Is the path a socket?
   */ isSocket() {
    return (
      (this.#eE & $8d9d6d4e26577f88$var$IFMT) === $8d9d6d4e26577f88$var$IFSOCK
    );
  }
  /**
   * Is the path a symbolic link?
   */ isSymbolicLink() {
    return (
      (this.#eE & $8d9d6d4e26577f88$var$IFLNK) === $8d9d6d4e26577f88$var$IFLNK
    );
  }
  /**
   * Return the entry if it has been subject of a successful lstat, or
   * undefined otherwise.
   *
   * Does not read the filesystem, so an undefined result *could* simply
   * mean that we haven't called lstat on it.
   */ lstatCached() {
    return this.#eE & $8d9d6d4e26577f88$var$LSTAT_CALLED ? this : void 0;
  }
  /**
   * Return the cached link target if the entry has been the subject of a
   * successful readlink, or undefined otherwise.
   *
   * Does not read the filesystem, so an undefined result *could* just mean we
   * don't have any cached data. Only use it if you are very sure that a
   * readlink() has been called at some point.
   */ readlinkCached() {
    return this.#eC;
  }
  /**
   * Returns the cached realpath target if the entry has been the subject
   * of a successful realpath, or undefined otherwise.
   *
   * Does not read the filesystem, so an undefined result *could* just mean we
   * don't have any cached data. Only use it if you are very sure that a
   * realpath() has been called at some point.
   */ realpathCached() {
    return this.#eF;
  }
  /**
   * Returns the cached child Path entries array if the entry has been the
   * subject of a successful readdir(), or [] otherwise.
   *
   * Does not read the filesystem, so an empty array *could* just mean we
   * don't have any cached data. Only use it if you are very sure that a
   * readdir() has been called recently enough to still be valid.
   */ readdirCached() {
    let r = this.children();
    return r.slice(0, r.provisional);
  }
  /**
   * Return true if it's worth trying to readlink.  Ie, we don't (yet) have
   * any indication that readlink will definitely fail.
   *
   * Returns false if the path is known to not be a symlink, if a previous
   * readlink failed, or if the entry does not exist.
   */ canReadlink() {
    if (this.#eC) return !0;
    if (!this.parent) return !1; // cases where it cannot possibly succeed
    let r = this.#eE & $8d9d6d4e26577f88$var$IFMT;
    return !(
      (r !== $8d9d6d4e26577f88$var$UNKNOWN &&
        r !== $8d9d6d4e26577f88$var$IFLNK) ||
      this.#eE & $8d9d6d4e26577f88$var$ENOREADLINK ||
      this.#eE & $8d9d6d4e26577f88$var$ENOENT
    );
  }
  /**
   * Return true if readdir has previously been successfully called on this
   * path, indicating that cachedReaddir() is likely valid.
   */ calledReaddir() {
    return !!(this.#eE & $8d9d6d4e26577f88$var$READDIR_CALLED);
  }
  /**
   * Returns true if the path is known to not exist. That is, a previous lstat
   * or readdir failed to verify its existence when that would have been
   * expected, or a parent entry was marked either enoent or enotdir.
   */ isENOENT() {
    return !!(this.#eE & $8d9d6d4e26577f88$var$ENOENT);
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
   */ isNamed(r) {
    return this.nocase
      ? this.#e_ === $8d9d6d4e26577f88$var$normalizeNocase(r)
      : this.#e_ === $8d9d6d4e26577f88$var$normalize(r);
  }
  /**
   * Return the Path object corresponding to the target of a symbolic link.
   *
   * If the Path is not a symbolic link, or if the readlink call fails for any
   * reason, `undefined` is returned.
   *
   * Result is cached, and thus may be outdated if the filesystem is mutated.
   */ async readlink() {
    let r = this.#eC;
    if (r) return r;
    if (this.canReadlink() && this.parent)
      /* c8 ignore stop */ try {
        let r = await this.#ee.promises.readlink(this.fullpath()),
          s = this.parent.resolve(r);
        if (s) return (this.#eC = s);
      } catch (r) {
        this.#ek(r.code);
        return;
      }
  }
  /**
   * Synchronous {@link PathBase.readlink}
   */ readlinkSync() {
    let r = this.#eC;
    if (r) return r;
    if (this.canReadlink() && this.parent)
      /* c8 ignore stop */ try {
        let r = this.#ee.readlinkSync(this.fullpath()),
          s = this.parent.resolve(r);
        if (s) return (this.#eC = s);
      } catch (r) {
        this.#ek(r.code);
        return;
      }
  }
  #eO(r) {
    // succeeded, mark readdir called bit
    this.#eE |= $8d9d6d4e26577f88$var$READDIR_CALLED; // mark all remaining provisional children as ENOENT
    for (let s = r.provisional; s < r.length; s++) r[s].#eA();
  }
  #eA() {
    // mark as UNKNOWN and ENOENT
    this.#eE & $8d9d6d4e26577f88$var$ENOENT ||
      ((this.#eE =
        (this.#eE | $8d9d6d4e26577f88$var$ENOENT) &
        $8d9d6d4e26577f88$var$IFMT_UNKNOWN),
      this.#ej());
  }
  #ej() {
    // all children are provisional and do not exist
    let r = this.children();
    for (let s of ((r.provisional = 0), r)) s.#eA();
  }
  #eM() {
    (this.#eE |= $8d9d6d4e26577f88$var$ENOREALPATH), this.#eP();
  } // save the information when we know the entry is not a dir
  #eP() {
    // entry is not a directory, so any children can't exist.
    // this *should* be impossible, since any children created
    // after it's been marked ENOTDIR should be marked ENOENT,
    // so it won't even get to this point.
    /* c8 ignore start */ if (this.#eE & $8d9d6d4e26577f88$var$ENOTDIR) return;
    /* c8 ignore stop */ let r = this.#eE;
    (r & $8d9d6d4e26577f88$var$IFMT) === $8d9d6d4e26577f88$var$IFDIR &&
      (r &= $8d9d6d4e26577f88$var$IFMT_UNKNOWN),
      (this.#eE = r | $8d9d6d4e26577f88$var$ENOTDIR),
      this.#ej();
  }
  #eB(r = '') {
    // markENOTDIR and markENOENT also set provisional=0
    'ENOTDIR' === r || 'EPERM' === r
      ? this.#eP()
      : 'ENOENT' === r
      ? this.#eA()
      : (this.children().provisional = 0);
  }
  #eN(r = '') {
    // Windows just raises ENOENT in this case, disable for win CI
    /* c8 ignore start */ if ('ENOTDIR' === r) {
      // already know it has a parent by this point
      let r = this.parent;
      r.#eP();
    } else 'ENOENT' === r && /* c8 ignore stop */ this.#eA();
  }
  #ek(r = '') {
    let s = this.#eE;
    (s |= $8d9d6d4e26577f88$var$ENOREADLINK),
      'ENOENT' === r && (s |= $8d9d6d4e26577f88$var$ENOENT),
      ('EINVAL' === r || 'UNKNOWN' === r) && // all IFMT bits.
        (s &= $8d9d6d4e26577f88$var$IFMT_UNKNOWN),
      (this.#eE = s),
      'ENOTDIR' === r && this.parent && this.parent.#eP(); /* c8 ignore stop */
  }
  #eL(r, s) {
    return this.#eT(r, s) || this.#ez(r, s);
  }
  #ez(r, s) {
    // alloc new entry at head, so it's never provisional
    let i = $8d9d6d4e26577f88$var$entToType(r),
      a = this.newChild(r.name, i, { parent: this }),
      u = a.#eE & $8d9d6d4e26577f88$var$IFMT;
    return (
      u !== $8d9d6d4e26577f88$var$IFDIR &&
        u !== $8d9d6d4e26577f88$var$IFLNK &&
        u !== $8d9d6d4e26577f88$var$UNKNOWN &&
        (a.#eE |= $8d9d6d4e26577f88$var$ENOTDIR),
      s.unshift(a),
      s.provisional++,
      a
    );
  }
  #eT(r, s) {
    for (let i = s.provisional; i < s.length; i++) {
      let a = s[i],
        u = this.nocase
          ? $8d9d6d4e26577f88$var$normalizeNocase(r.name)
          : $8d9d6d4e26577f88$var$normalize(r.name);
      if (u === a.#e_) return this.#e$(r, a, i, s);
    }
  }
  #e$(r, s, i, a) {
    let u = s.name;
    return (
      // retain any other flags, but set ifmt from dirent
      (s.#eE =
        (s.#eE & $8d9d6d4e26577f88$var$IFMT_UNKNOWN) |
        $8d9d6d4e26577f88$var$entToType(r)),
      u !== r.name && (s.name = r.name),
      i !== a.provisional &&
        (i === a.length - 1 ? a.pop() : a.splice(i, 1), a.unshift(s)),
      a.provisional++,
      s
    );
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
    if ((this.#eE & $8d9d6d4e26577f88$var$ENOENT) == 0)
      try {
        return this.#eI(await this.#ee.promises.lstat(this.fullpath())), this;
      } catch (r) {
        this.#eN(r.code);
      }
  }
  /**
   * synchronous {@link PathBase.lstat}
   */ lstatSync() {
    if ((this.#eE & $8d9d6d4e26577f88$var$ENOENT) == 0)
      try {
        return this.#eI(this.#ee.lstatSync(this.fullpath())), this;
      } catch (r) {
        this.#eN(r.code);
      }
  }
  #eI(r) {
    let {
      atime: s,
      atimeMs: i,
      birthtime: a,
      birthtimeMs: u,
      blksize: l,
      blocks: p,
      ctime: o,
      ctimeMs: d,
      dev: m,
      gid: y,
      ino: h,
      mode: f,
      mtime: c,
      mtimeMs: g,
      nlink: D,
      rdev: b,
      size: x,
      uid: v,
    } = r;
    (this.#eh = s),
      (this.#eo = i),
      (this.#eg = a),
      (this.#ey = u),
      (this.#eu = l),
      (this.#ep = p),
      (this.#ec = o),
      (this.#em = d),
      (this.#et = m),
      (this.#en = y),
      (this.#el = h),
      (this.#er = f),
      (this.#ef = c),
      (this.#ed = g),
      (this.#es = D),
      (this.#ea = b),
      (this.#b = x),
      (this.#ei = v);
    let w = $8d9d6d4e26577f88$var$entToType(r); // retain any other flags, but set the ifmt
    (this.#eE =
      (this.#eE & $8d9d6d4e26577f88$var$IFMT_UNKNOWN) |
      w |
      $8d9d6d4e26577f88$var$LSTAT_CALLED),
      w !== $8d9d6d4e26577f88$var$UNKNOWN &&
        w !== $8d9d6d4e26577f88$var$IFDIR &&
        w !== $8d9d6d4e26577f88$var$IFLNK &&
        (this.#eE |= $8d9d6d4e26577f88$var$ENOTDIR);
  }
  #eR = [];
  #eW = !1;
  #eU(r) {
    this.#eW = !1;
    let s = this.#eR.slice();
    (this.#eR.length = 0), s.forEach((s) => s(null, r));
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
   */ readdirCB(r, s = !1) {
    if (!this.canReaddir()) {
      s ? r(null, []) : queueMicrotask(() => r(null, []));
      return;
    }
    let i = this.children();
    if (this.calledReaddir()) {
      let a = i.slice(0, i.provisional);
      s ? r(null, a) : queueMicrotask(() => r(null, a));
      return;
    }
    if (
      // don't have to worry about zalgo at this point.
      (this.#eR.push(r), this.#eW)
    )
      return;
    this.#eW = !0; // else read the directory, fill up children
    // de-provisionalize any provisional children.
    let a = this.fullpath();
    this.#ee.readdir(a, { withFileTypes: !0 }, (r, s) => {
      if (r) this.#eB(r.code), (i.provisional = 0);
      else {
        // if we didn't get an error, we always get entries.
        //@ts-ignore
        for (let r of s) this.#eL(r, i);
        this.#eO(i);
      }
      this.#eU(i.slice(0, i.provisional));
    });
  }
  #eG;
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
    let r = this.children();
    if (this.calledReaddir()) return r.slice(0, r.provisional); // else read the directory, fill up children
    // de-provisionalize any provisional children.
    let s = this.fullpath();
    if (this.#eG) await this.#eG;
    else {
      /* c8 ignore start */ let i = () => {};
      /* c8 ignore stop */ this.#eG = new Promise((r) => (i = r));
      try {
        for (let i of await this.#ee.promises.readdir(s, { withFileTypes: !0 }))
          this.#eL(i, r);
        this.#eO(r);
      } catch (s) {
        this.#eB(s.code), (r.provisional = 0);
      }
      (this.#eG = void 0), i();
    }
    return r.slice(0, r.provisional);
  }
  /**
   * synchronous {@link PathBase.readdir}
   */ readdirSync() {
    if (!this.canReaddir()) return [];
    let r = this.children();
    if (this.calledReaddir()) return r.slice(0, r.provisional); // else read the directory, fill up children
    // de-provisionalize any provisional children.
    let s = this.fullpath();
    try {
      for (let i of this.#ee.readdirSync(s, { withFileTypes: !0 }))
        this.#eL(i, r);
      this.#eO(r);
    } catch (s) {
      this.#eB(s.code), (r.provisional = 0);
    }
    return r.slice(0, r.provisional);
  }
  canReaddir() {
    if (this.#eE & $8d9d6d4e26577f88$var$ENOCHILD) return !1;
    let r = $8d9d6d4e26577f88$var$IFMT & this.#eE;
    return (
      r === $8d9d6d4e26577f88$var$UNKNOWN ||
      r === $8d9d6d4e26577f88$var$IFDIR ||
      r === $8d9d6d4e26577f88$var$IFLNK
    );
  }
  shouldWalk(r, s) {
    return (
      (this.#eE & $8d9d6d4e26577f88$var$IFDIR) ===
        $8d9d6d4e26577f88$var$IFDIR &&
      !(this.#eE & $8d9d6d4e26577f88$var$ENOCHILD) &&
      !r.has(this) &&
      (!s || s(this))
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
    if (this.#eF) return this.#eF;
    if (
      !(
        ($8d9d6d4e26577f88$var$ENOREALPATH |
          $8d9d6d4e26577f88$var$ENOREADLINK |
          $8d9d6d4e26577f88$var$ENOENT) &
        this.#eE
      )
    )
      try {
        let r = await this.#ee.promises.realpath(this.fullpath());
        return (this.#eF = this.resolve(r));
      } catch (r) {
        this.#eM();
      }
  }
  /**
   * Synchronous {@link realpath}
   */ realpathSync() {
    if (this.#eF) return this.#eF;
    if (
      !(
        ($8d9d6d4e26577f88$var$ENOREALPATH |
          $8d9d6d4e26577f88$var$ENOREADLINK |
          $8d9d6d4e26577f88$var$ENOENT) &
        this.#eE
      )
    )
      try {
        let r = this.#ee.realpathSync(this.fullpath());
        return (this.#eF = this.resolve(r));
      } catch (r) {
        this.#eM();
      }
  }
}
class $8d9d6d4e26577f88$export$2c925c1f0fc8307d extends $8d9d6d4e26577f88$export$c621ee89e184566e {
  /**
   * Separator for generating path strings.
   */ sep = '\\';
  /**
   * Separator for parsing path strings.
   */ splitSep = $8d9d6d4e26577f88$var$eitherSep;
  /**
   * Do not create new Path objects directly.  They should always be accessed
   * via the PathScurry class or other methods on the Path class.
   *
   * @internal
   */ constructor(r, s = $8d9d6d4e26577f88$var$UNKNOWN, i, a, u, l, p) {
    super(r, s, i, a, u, l, p);
  }
  /**
   * @internal
   */ newChild(r, s = $8d9d6d4e26577f88$var$UNKNOWN, i = {}) {
    return new $8d9d6d4e26577f88$export$2c925c1f0fc8307d(
      r,
      s,
      this.root,
      this.roots,
      this.nocase,
      this.childrenCache(),
      i,
    );
  }
  /**
   * @internal
   */ getRootString(r) {
    return (0, $lAS8A$path.win32).parse(r).root;
  }
  /**
   * @internal
   */ getRoot(r) {
    if (
      (r = $8d9d6d4e26577f88$var$uncToDrive(r.toUpperCase())) === this.root.name
    )
      return this.root; // ok, not that one, check if it matches another we know about
    for (let [s, i] of Object.entries(this.roots))
      if (this.sameRoot(r, s)) return (this.roots[r] = i); // otherwise, have to create a new one.
    return (this.roots[r] = new $8d9d6d4e26577f88$export$a0220c82ee548576(
      r,
      this,
    ).root);
  }
  /**
   * @internal
   */ sameRoot(r, s = this.root.name) {
    return (
      // windows can (rarely) have case-sensitive filesystem, but
      // UNC and drive letters are always case-insensitive, and canonically
      // represented uppercase.
      (r = r
        .toUpperCase()
        .replace(/\//g, '\\')
        .replace($8d9d6d4e26577f88$var$uncDriveRegexp, '$1\\')) === s
    );
  }
}
class $8d9d6d4e26577f88$export$bc4289a1f512bf0 extends $8d9d6d4e26577f88$export$c621ee89e184566e {
  /**
   * separator for parsing path strings
   */ splitSep = '/';
  /**
   * separator for generating path strings
   */ sep = '/';
  /**
   * Do not create new Path objects directly.  They should always be accessed
   * via the PathScurry class or other methods on the Path class.
   *
   * @internal
   */ constructor(r, s = $8d9d6d4e26577f88$var$UNKNOWN, i, a, u, l, p) {
    super(r, s, i, a, u, l, p);
  }
  /**
   * @internal
   */ getRootString(r) {
    return r.startsWith('/') ? '/' : '';
  }
  /**
   * @internal
   */ getRoot(r) {
    return this.root;
  }
  /**
   * @internal
   */ newChild(r, s = $8d9d6d4e26577f88$var$UNKNOWN, i = {}) {
    return new $8d9d6d4e26577f88$export$bc4289a1f512bf0(
      r,
      s,
      this.root,
      this.roots,
      this.nocase,
      this.childrenCache(),
      i,
    );
  }
}
class $8d9d6d4e26577f88$export$8fbe38ce532e888d {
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
  #eV;
  #eH;
  #eq;
  /**
   * Perform path comparisons case-insensitively.
   *
   * Defaults true on Darwin and Windows systems, false elsewhere.
   */ nocase;
  #ee;
  /**
   * This class should not be instantiated directly.
   *
   * Use PathScurryWin32, PathScurryDarwin, PathScurryPosix, or PathScurry
   *
   * @internal
   */ constructor(
    r = process.cwd(),
    s,
    i,
    {
      nocase: a,
      childrenCacheSize: u = 16384,
      fs: l = $8d9d6d4e26577f88$var$defaultFS,
    } = {},
  ) {
    (this.#ee = $8d9d6d4e26577f88$var$fsFromOption(l)),
      (r instanceof URL || r.startsWith('file://')) &&
        (r = (0, $lAS8A$url.fileURLToPath)(r)); // resolve and split root, and then add to the store.
    // this is the only time we call path.resolve()
    let p = s.resolve(r);
    (this.roots = Object.create(null)),
      (this.rootPath = this.parseRootPath(p)),
      (this.#eV = new $8d9d6d4e26577f88$export$f7b701b00235eba8()),
      (this.#eH = new $8d9d6d4e26577f88$export$f7b701b00235eba8()),
      (this.#eq = new $8d9d6d4e26577f88$export$b3c20b4c0ffb92d(u));
    let o = p.substring(this.rootPath.length).split(i);
    /* c8 ignore start */ if ((1 !== o.length || o[0] || o.pop(), void 0 === a))
      throw TypeError('must provide nocase setting to PathScurryBase ctor');
    /* c8 ignore stop */ (this.nocase = a),
      (this.root = this.newRoot(this.#ee)),
      (this.roots[this.rootPath] = this.root);
    let d = this.root,
      m = o.length - 1,
      y = s.sep,
      h = this.rootPath,
      f = !1;
    for (let r of o) {
      let s = m--;
      (d = d.child(r, {
        relative: Array(s).fill('..').join(y),
        relativePosix: Array(s).fill('..').join('/'),
        fullpath: (h += (f ? '' : y) + r),
      })),
        (f = !0);
    }
    this.cwd = d;
  }
  /**
   * Get the depth of a provided path, string, or the cwd
   */ depth(r = this.cwd) {
    return 'string' == typeof r && (r = this.cwd.resolve(r)), r.depth();
  }
  /**
   * Return the cache of child entries.  Exposed so subclasses can create
   * child Path objects in a platform-specific way.
   *
   * @internal
   */ childrenCache() {
    return this.#eq;
  }
  /**
   * Resolve one or more path strings to a resolved string
   *
   * Same interface as require('path').resolve.
   *
   * Much faster than path.resolve() when called multiple times for the same
   * path, because the resolved Path objects are cached.  Much slower
   * otherwise.
   */ resolve(...r) {
    // first figure out the minimum number of paths we have to test
    // we always start at cwd, but any absolutes will bump the start
    let s = '';
    for (let i = r.length - 1; i >= 0; i--) {
      let a = r[i];
      if (a && '.' !== a && ((s = s ? `${a}/${s}` : a), this.isAbsolute(a)))
        break;
    }
    let i = this.#eV.get(s);
    if (void 0 !== i) return i;
    let a = this.cwd.resolve(s).fullpath();
    return this.#eV.set(s, a), a;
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
   */ resolvePosix(...r) {
    // first figure out the minimum number of paths we have to test
    // we always start at cwd, but any absolutes will bump the start
    let s = '';
    for (let i = r.length - 1; i >= 0; i--) {
      let a = r[i];
      if (a && '.' !== a && ((s = s ? `${a}/${s}` : a), this.isAbsolute(a)))
        break;
    }
    let i = this.#eH.get(s);
    if (void 0 !== i) return i;
    let a = this.cwd.resolve(s).fullpathPosix();
    return this.#eH.set(s, a), a;
  }
  /**
   * find the relative path from the cwd to the supplied path string or entry
   */ relative(r = this.cwd) {
    return 'string' == typeof r && (r = this.cwd.resolve(r)), r.relative();
  }
  /**
   * find the relative path from the cwd to the supplied path string or
   * entry, using / as the path delimiter, even on Windows.
   */ relativePosix(r = this.cwd) {
    return 'string' == typeof r && (r = this.cwd.resolve(r)), r.relativePosix();
  }
  /**
   * Return the basename for the provided string or Path object
   */ basename(r = this.cwd) {
    return 'string' == typeof r && (r = this.cwd.resolve(r)), r.name;
  }
  /**
   * Return the dirname for the provided string or Path object
   */ dirname(r = this.cwd) {
    return (
      'string' == typeof r && (r = this.cwd.resolve(r)),
      (r.parent || r).fullpath()
    );
  }
  async readdir(r = this.cwd, s = { withFileTypes: !0 }) {
    'string' == typeof r
      ? (r = this.cwd.resolve(r))
      : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
        ((s = r), (r = this.cwd));
    let { withFileTypes: i } = s;
    if (!r.canReaddir()) return [];
    {
      let s = await r.readdir();
      return i ? s : s.map((r) => r.name);
    }
  }
  readdirSync(r = this.cwd, s = { withFileTypes: !0 }) {
    'string' == typeof r
      ? (r = this.cwd.resolve(r))
      : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
        ((s = r), (r = this.cwd));
    let { withFileTypes: i = !0 } = s;
    return r.canReaddir()
      ? i
        ? r.readdirSync()
        : r.readdirSync().map((r) => r.name)
      : [];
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
   */ async lstat(r = this.cwd) {
    return 'string' == typeof r && (r = this.cwd.resolve(r)), r.lstat();
  }
  /**
   * synchronous {@link PathScurryBase.lstat}
   */ lstatSync(r = this.cwd) {
    return 'string' == typeof r && (r = this.cwd.resolve(r)), r.lstatSync();
  }
  async readlink(r = this.cwd, { withFileTypes: s } = { withFileTypes: !1 }) {
    'string' == typeof r
      ? (r = this.cwd.resolve(r))
      : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
        ((s = r.withFileTypes), (r = this.cwd));
    let i = await r.readlink();
    return s ? i : i?.fullpath();
  }
  readlinkSync(r = this.cwd, { withFileTypes: s } = { withFileTypes: !1 }) {
    'string' == typeof r
      ? (r = this.cwd.resolve(r))
      : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
        ((s = r.withFileTypes), (r = this.cwd));
    let i = r.readlinkSync();
    return s ? i : i?.fullpath();
  }
  async realpath(r = this.cwd, { withFileTypes: s } = { withFileTypes: !1 }) {
    'string' == typeof r
      ? (r = this.cwd.resolve(r))
      : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
        ((s = r.withFileTypes), (r = this.cwd));
    let i = await r.realpath();
    return s ? i : i?.fullpath();
  }
  realpathSync(r = this.cwd, { withFileTypes: s } = { withFileTypes: !1 }) {
    'string' == typeof r
      ? (r = this.cwd.resolve(r))
      : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
        ((s = r.withFileTypes), (r = this.cwd));
    let i = r.realpathSync();
    return s ? i : i?.fullpath();
  }
  async walk(r = this.cwd, s = {}) {
    'string' == typeof r
      ? (r = this.cwd.resolve(r))
      : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
        ((s = r), (r = this.cwd));
    let { withFileTypes: i = !0, follow: a = !1, filter: u, walkFilter: l } = s,
      p = [];
    (!u || u(r)) && p.push(i ? r : r.fullpath());
    let o = new Set(),
      d = (r, s) => {
        o.add(r),
          r.readdirCB((r, m) => {
            /* c8 ignore start */ if (r) return s(r);
            /* c8 ignore stop */ let y = m.length;
            if (!y) return s();
            let h = () => {
              0 == --y && s();
            };
            for (let r of m)
              (!u || u(r)) && p.push(i ? r : r.fullpath()),
                a && r.isSymbolicLink()
                  ? r
                      .realpath()
                      .then((r) => (r?.isUnknown() ? r.lstat() : r))
                      .then((r) => (r?.shouldWalk(o, l) ? d(r, h) : h()))
                  : r.shouldWalk(o, l)
                  ? d(r, h)
                  : h();
          }, !0);
      },
      m = r;
    return new Promise((r, s) => {
      d(m, (i) => {
        /* c8 ignore start */ if (i) return s(i);
        /* c8 ignore stop */ r(p);
      });
    });
  }
  walkSync(r = this.cwd, s = {}) {
    'string' == typeof r
      ? (r = this.cwd.resolve(r))
      : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
        ((s = r), (r = this.cwd));
    let { withFileTypes: i = !0, follow: a = !1, filter: u, walkFilter: l } = s,
      p = [];
    (!u || u(r)) && p.push(i ? r : r.fullpath());
    let o = new Set([r]);
    for (let r of o) {
      let s = r.readdirSync();
      for (let r of s) {
        (!u || u(r)) && p.push(i ? r : r.fullpath());
        let s = r;
        if (r.isSymbolicLink()) {
          if (!(a && (s = r.realpathSync()))) continue;
          s.isUnknown() && s.lstatSync();
        }
        s.shouldWalk(o, l) && o.add(s);
      }
    }
    return p;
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
  iterate(r = this.cwd, s = {}) {
    return (
      'string' == typeof r
        ? (r = this.cwd.resolve(r))
        : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
          ((s = r), (r = this.cwd)),
      this.stream(r, s)[Symbol.asyncIterator]()
    );
  }
  /**
   * Iterating over a PathScurry performs a synchronous walk.
   *
   * Alias for {@link PathScurryBase.iterateSync}
   */ [Symbol.iterator]() {
    return this.iterateSync();
  }
  *iterateSync(r = this.cwd, s = {}) {
    'string' == typeof r
      ? (r = this.cwd.resolve(r))
      : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
        ((s = r), (r = this.cwd));
    let { withFileTypes: i = !0, follow: a = !1, filter: u, walkFilter: l } = s;
    (!u || u(r)) && (yield i ? r : r.fullpath());
    let p = new Set([r]);
    for (let r of p) {
      let s = r.readdirSync();
      for (let r of s) {
        (!u || u(r)) && (yield i ? r : r.fullpath());
        let s = r;
        if (r.isSymbolicLink()) {
          if (!(a && (s = r.realpathSync()))) continue;
          s.isUnknown() && s.lstatSync();
        }
        s.shouldWalk(p, l) && p.add(s);
      }
    }
  }
  stream(r = this.cwd, s = {}) {
    'string' == typeof r
      ? (r = this.cwd.resolve(r))
      : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
        ((s = r), (r = this.cwd));
    let { withFileTypes: i = !0, follow: a = !1, filter: u, walkFilter: l } = s,
      p = new $778896a249522b2c$export$b58754842f4821b1({ objectMode: !0 });
    (!u || u(r)) && p.write(i ? r : r.fullpath());
    let o = new Set(),
      d = [r],
      m = 0,
      y = () => {
        let r = !1;
        for (; !r; ) {
          let s = d.shift();
          if (!s) {
            0 === m && p.end();
            return;
          }
          m++, o.add(s);
          let h = (s, c, g = !1) => {
              /* c8 ignore start */ if (s) return p.emit('error', s);
              /* c8 ignore stop */ if (a && !g) {
                let r = [];
                for (let s of c)
                  s.isSymbolicLink() &&
                    r.push(
                      s
                        .realpath()
                        .then((r) => (r?.isUnknown() ? r.lstat() : r)),
                    );
                if (r.length) {
                  Promise.all(r).then(() => h(null, c, !0));
                  return;
                }
              }
              for (let s of c)
                s && (!u || u(s)) && !p.write(i ? s : s.fullpath()) && (r = !0);
              for (let r of (m--, c)) {
                let s = r.realpathCached() || r;
                s.shouldWalk(o, l) && d.push(s);
              }
              r && !p.flowing ? p.once('drain', y) : f || y();
            },
            f = !0;
          s.readdirCB(h, !0), (f = !1);
        }
      };
    return y(), p;
  }
  streamSync(r = this.cwd, s = {}) {
    'string' == typeof r
      ? (r = this.cwd.resolve(r))
      : r instanceof $8d9d6d4e26577f88$export$c621ee89e184566e ||
        ((s = r), (r = this.cwd));
    let { withFileTypes: i = !0, follow: a = !1, filter: u, walkFilter: l } = s,
      p = new $778896a249522b2c$export$b58754842f4821b1({ objectMode: !0 }),
      o = new Set();
    (!u || u(r)) && p.write(i ? r : r.fullpath());
    let d = [r],
      m = 0,
      y = () => {
        let r = !1;
        for (; !r; ) {
          let s = d.shift();
          if (!s) {
            0 === m && p.end();
            return;
          }
          m++, o.add(s);
          let y = s.readdirSync();
          for (let s of y)
            (!u || u(s)) && !p.write(i ? s : s.fullpath()) && (r = !0);
          for (let r of (m--, y)) {
            let s = r;
            if (r.isSymbolicLink()) {
              if (!(a && (s = r.realpathSync()))) continue;
              s.isUnknown() && s.lstatSync();
            }
            s.shouldWalk(o, l) && d.push(s);
          }
        }
        r && !p.flowing && p.once('drain', y);
      };
    return y(), p;
  }
}
class $8d9d6d4e26577f88$export$a0220c82ee548576 extends $8d9d6d4e26577f88$export$8fbe38ce532e888d {
  /**
   * separator for generating path strings
   */ sep = '\\';
  constructor(r = process.cwd(), s = {}) {
    let { nocase: i = !0 } = s;
    super(r, $lAS8A$path.win32, '\\', { ...s, nocase: i }), (this.nocase = i);
    for (let r = this.cwd; r; r = r.parent) r.nocase = this.nocase;
  }
  /**
   * @internal
   */ parseRootPath(r) {
    // if the path starts with a single separator, it's not a UNC, and we'll
    // just get separator as the root, and driveFromUNC will return \
    // In that case, mount \ on the root from the cwd.
    return (0, $lAS8A$path.win32).parse(r).root.toUpperCase();
  }
  /**
   * @internal
   */ newRoot(r) {
    return new $8d9d6d4e26577f88$export$2c925c1f0fc8307d(
      this.rootPath,
      $8d9d6d4e26577f88$var$IFDIR,
      void 0,
      this.roots,
      this.nocase,
      this.childrenCache(),
      { fs: r },
    );
  }
  /**
   * Return true if the provided path string is an absolute path
   */ isAbsolute(r) {
    return r.startsWith('/') || r.startsWith('\\') || /^[a-z]:(\/|\\)/i.test(r);
  }
}
class $8d9d6d4e26577f88$export$89019861ba1f0ca0 extends $8d9d6d4e26577f88$export$8fbe38ce532e888d {
  /**
   * separator for generating path strings
   */ sep = '/';
  constructor(r = process.cwd(), s = {}) {
    let { nocase: i = !1 } = s;
    super(r, $lAS8A$path.posix, '/', { ...s, nocase: i }), (this.nocase = i);
  }
  /**
   * @internal
   */ parseRootPath(r) {
    return '/';
  }
  /**
   * @internal
   */ newRoot(r) {
    return new $8d9d6d4e26577f88$export$bc4289a1f512bf0(
      this.rootPath,
      $8d9d6d4e26577f88$var$IFDIR,
      void 0,
      this.roots,
      this.nocase,
      this.childrenCache(),
      { fs: r },
    );
  }
  /**
   * Return true if the provided path string is an absolute path
   */ isAbsolute(r) {
    return r.startsWith('/');
  }
}
class $8d9d6d4e26577f88$export$533a18f6e39f5257 extends $8d9d6d4e26577f88$export$89019861ba1f0ca0 {
  constructor(r = process.cwd(), s = {}) {
    let { nocase: i = !0 } = s;
    super(r, { ...s, nocase: i });
  }
}
process.platform;
const $8d9d6d4e26577f88$export$da03c98b1969becc =
    'win32' === process.platform
      ? $8d9d6d4e26577f88$export$a0220c82ee548576
      : 'darwin' === process.platform
      ? $8d9d6d4e26577f88$export$533a18f6e39f5257
      : $8d9d6d4e26577f88$export$89019861ba1f0ca0,
  $ce10647fc4eff56d$var$isPatternList = (r) => r.length >= 1,
  $ce10647fc4eff56d$var$isGlobList = (r) => r.length >= 1;
class $ce10647fc4eff56d$export$47606a6ae3eaed8e {
  #eK;
  #eY;
  #eZ;
  length;
  #eJ;
  #eQ;
  #eX;
  #e0;
  #e1;
  #e2;
  #e3 = !0;
  constructor(r, s, i, a) {
    if (!$ce10647fc4eff56d$var$isPatternList(r))
      throw TypeError('empty pattern list');
    if (!$ce10647fc4eff56d$var$isGlobList(s))
      throw TypeError('empty glob list');
    if (s.length !== r.length)
      throw TypeError('mismatched pattern list and glob list lengths');
    if (((this.length = r.length), i < 0 || i >= this.length))
      throw TypeError('index out of range'); // normalize root entries of absolute patterns on initial creation.
    if (
      ((this.#eK = r),
      (this.#eY = s),
      (this.#eZ = i),
      (this.#eJ = a),
      0 === this.#eZ)
    ) {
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
        let [r, s, i, a, ...u] = this.#eK,
          [l, p, o, d, ...m] = this.#eY;
        '' === u[0] && // ends in /
          (u.shift(), m.shift());
        let y = [r, s, i, a, ''].join('/'),
          h = [l, p, o, d, ''].join('/');
        (this.#eK = [y, ...u]),
          (this.#eY = [h, ...m]),
          (this.length = this.#eK.length);
      } else if (this.isDrive() || this.isAbsolute()) {
        let [r, ...s] = this.#eK,
          [i, ...a] = this.#eY;
        '' === s[0] && // ends in /
          (s.shift(), a.shift());
        let u = r + '/',
          l = i + '/';
        (this.#eK = [u, ...s]),
          (this.#eY = [l, ...a]),
          (this.length = this.#eK.length);
      }
    }
  }
  /**
   * The first entry in the parsed list of patterns
   */ pattern() {
    return this.#eK[this.#eZ];
  }
  /**
   * true of if pattern() returns a string
   */ isString() {
    return 'string' == typeof this.#eK[this.#eZ];
  }
  /**
   * true of if pattern() returns GLOBSTAR
   */ isGlobstar() {
    return this.#eK[this.#eZ] === $9504914e0907baa9$export$6c01ffe652e570ac;
  }
  /**
   * true if pattern() returns a regexp
   */ isRegExp() {
    return this.#eK[this.#eZ] instanceof RegExp;
  }
  /**
   * The /-joined set of glob parts that make up this pattern
   */ globString() {
    return (this.#eX =
      this.#eX ||
      (0 === this.#eZ
        ? this.isAbsolute()
          ? this.#eY[0] + this.#eY.slice(1).join('/')
          : this.#eY.join('/')
        : this.#eY.slice(this.#eZ).join('/')));
  }
  /**
   * true if there are more pattern parts after this one
   */ hasMore() {
    return this.length > this.#eZ + 1;
  }
  /**
   * The rest of the pattern after this part, or null if this is the end
   */ rest() {
    return void 0 !== this.#eQ
      ? this.#eQ
      : this.hasMore()
      ? ((this.#eQ = new $ce10647fc4eff56d$export$47606a6ae3eaed8e(
          this.#eK,
          this.#eY,
          this.#eZ + 1,
          this.#eJ,
        )),
        (this.#eQ.#e2 = this.#e2),
        (this.#eQ.#e1 = this.#e1),
        (this.#eQ.#e0 = this.#e0),
        this.#eQ)
      : (this.#eQ = null);
  }
  /**
   * true if the pattern represents a //unc/path/ on windows
   */ isUNC() {
    let r = this.#eK;
    return void 0 !== this.#e1
      ? this.#e1
      : (this.#e1 =
          'win32' === this.#eJ &&
          0 === this.#eZ &&
          '' === r[0] &&
          '' === r[1] &&
          'string' == typeof r[2] &&
          !!r[2] &&
          'string' == typeof r[3] &&
          !!r[3]);
  } // pattern like C:/...
  // split = ['C:', ...]
  // XXX: would be nice to handle patterns like `c:*` to test the cwd
  // in c: for *, but I don't know of a way to even figure out what that
  // cwd is without actually chdir'ing into it?
  /**
   * True if the pattern starts with a drive letter on Windows
   */ isDrive() {
    let r = this.#eK;
    return void 0 !== this.#e0
      ? this.#e0
      : (this.#e0 =
          'win32' === this.#eJ &&
          0 === this.#eZ &&
          this.length > 1 &&
          'string' == typeof r[0] &&
          /^[a-z]:$/i.test(r[0]));
  } // pattern = '/' or '/...' or '/x/...'
  // split = ['', ''] or ['', ...] or ['', 'x', ...]
  // Drive and UNC both considered absolute on windows
  /**
   * True if the pattern is rooted on an absolute path
   */ isAbsolute() {
    let r = this.#eK;
    return void 0 !== this.#e2
      ? this.#e2
      : (this.#e2 =
          ('' === r[0] && r.length > 1) || this.isDrive() || this.isUNC());
  }
  /**
   * consume the root of the pattern, and return it
   */ root() {
    let r = this.#eK[0];
    return 'string' == typeof r && this.isAbsolute() && 0 === this.#eZ ? r : '';
  }
  /**
   * Check to see if the current globstar pattern is allowed to follow
   * a symbolic link.
   */ checkFollowGlobstar() {
    return !(0 === this.#eZ || !this.isGlobstar() || !this.#e3);
  }
  /**
   * Mark that the current globstar pattern is following a symbolic link
   */ markFollowGlobstar() {
    return (
      !!(0 !== this.#eZ && this.isGlobstar()) &&
      !!this.#e3 &&
      ((this.#e3 = !1), !0)
    );
  }
}
const $d87721876557517a$var$proc =
    'object' == typeof process && process
      ? process
      : { stdout: null, stderr: null },
  $d87721876557517a$var$SD = $parcel$interopDefault(
    $lAS8A$string_decoder,
  ).StringDecoder,
  $d87721876557517a$var$EOF = Symbol('EOF'),
  $d87721876557517a$var$MAYBE_EMIT_END = Symbol('maybeEmitEnd'),
  $d87721876557517a$var$EMITTED_END = Symbol('emittedEnd'),
  $d87721876557517a$var$EMITTING_END = Symbol('emittingEnd'),
  $d87721876557517a$var$EMITTED_ERROR = Symbol('emittedError'),
  $d87721876557517a$var$CLOSED = Symbol('closed'),
  $d87721876557517a$var$READ = Symbol('read'),
  $d87721876557517a$var$FLUSH = Symbol('flush'),
  $d87721876557517a$var$FLUSHCHUNK = Symbol('flushChunk'),
  $d87721876557517a$var$ENCODING = Symbol('encoding'),
  $d87721876557517a$var$DECODER = Symbol('decoder'),
  $d87721876557517a$var$FLOWING = Symbol('flowing'),
  $d87721876557517a$var$PAUSED = Symbol('paused'),
  $d87721876557517a$var$RESUME = Symbol('resume'),
  $d87721876557517a$var$BUFFER = Symbol('buffer'),
  $d87721876557517a$var$PIPES = Symbol('pipes'),
  $d87721876557517a$var$BUFFERLENGTH = Symbol('bufferLength'),
  $d87721876557517a$var$BUFFERPUSH = Symbol('bufferPush'),
  $d87721876557517a$var$BUFFERSHIFT = Symbol('bufferShift'),
  $d87721876557517a$var$OBJECTMODE = Symbol('objectMode'),
  $d87721876557517a$var$DESTROYED = Symbol('destroyed'),
  $d87721876557517a$var$ERROR = Symbol('error'),
  $d87721876557517a$var$EMITDATA = Symbol('emitData'),
  $d87721876557517a$var$EMITEND = Symbol('emitEnd'),
  $d87721876557517a$var$EMITEND2 = Symbol('emitEnd2'),
  $d87721876557517a$var$ASYNC = Symbol('async'),
  $d87721876557517a$var$ABORT = Symbol('abort'),
  $d87721876557517a$var$ABORTED = Symbol('aborted'),
  $d87721876557517a$var$SIGNAL = Symbol('signal'),
  $d87721876557517a$var$defer = (r) => Promise.resolve().then(r),
  $d87721876557517a$var$doIter =
    '1' !== $parcel$global._MP_NO_ITERATOR_SYMBOLS_,
  $d87721876557517a$var$ASYNCITERATOR =
    ($d87721876557517a$var$doIter && Symbol.asyncIterator) ||
    Symbol('asyncIterator not implemented'),
  $d87721876557517a$var$ITERATOR =
    ($d87721876557517a$var$doIter && Symbol.iterator) ||
    Symbol('iterator not implemented'),
  $d87721876557517a$var$isEndish = (r) =>
    'end' === r || 'finish' === r || 'prefinish' === r,
  $d87721876557517a$var$isArrayBuffer = (r) =>
    r instanceof ArrayBuffer ||
    ('object' == typeof r &&
      r.constructor &&
      'ArrayBuffer' === r.constructor.name &&
      r.byteLength >= 0),
  $d87721876557517a$var$isArrayBufferView = (r) =>
    !Buffer.isBuffer(r) && ArrayBuffer.isView(r);
class $d87721876557517a$var$Pipe {
  constructor(r, s, i) {
    (this.src = r),
      (this.dest = s),
      (this.opts = i),
      (this.ondrain = () => r[$d87721876557517a$var$RESUME]()),
      s.on('drain', this.ondrain);
  }
  unpipe() {
    this.dest.removeListener('drain', this.ondrain);
  } // istanbul ignore next - only here for the prototype
  proxyErrors() {}
  end() {
    this.unpipe(), this.opts.end && this.dest.end();
  }
}
class $d87721876557517a$var$PipeProxyErrors extends $d87721876557517a$var$Pipe {
  unpipe() {
    this.src.removeListener('error', this.proxyErrors), super.unpipe();
  }
  constructor(r, s, i) {
    super(r, s, i),
      (this.proxyErrors = (r) => s.emit('error', r)),
      r.on('error', this.proxyErrors);
  }
}
class $d87721876557517a$var$Minipass extends $parcel$interopDefault(
  $lAS8A$stream,
) {
  constructor(r) {
    super(),
      (this[$d87721876557517a$var$FLOWING] = !1), // whether we're explicitly paused
      (this[$d87721876557517a$var$PAUSED] = !1),
      (this[$d87721876557517a$var$PIPES] = []),
      (this[$d87721876557517a$var$BUFFER] = []),
      (this[$d87721876557517a$var$OBJECTMODE] = (r && r.objectMode) || !1),
      this[$d87721876557517a$var$OBJECTMODE]
        ? (this[$d87721876557517a$var$ENCODING] = null)
        : (this[$d87721876557517a$var$ENCODING] = (r && r.encoding) || null),
      'buffer' === this[$d87721876557517a$var$ENCODING] &&
        (this[$d87721876557517a$var$ENCODING] = null),
      (this[$d87721876557517a$var$ASYNC] = (r && !!r.async) || !1),
      (this[$d87721876557517a$var$DECODER] = this[
        $d87721876557517a$var$ENCODING
      ]
        ? new $d87721876557517a$var$SD(this[$d87721876557517a$var$ENCODING])
        : null),
      (this[$d87721876557517a$var$EOF] = !1),
      (this[$d87721876557517a$var$EMITTED_END] = !1),
      (this[$d87721876557517a$var$EMITTING_END] = !1),
      (this[$d87721876557517a$var$CLOSED] = !1),
      (this[$d87721876557517a$var$EMITTED_ERROR] = null),
      (this.writable = !0),
      (this.readable = !0),
      (this[$d87721876557517a$var$BUFFERLENGTH] = 0),
      (this[$d87721876557517a$var$DESTROYED] = !1),
      r &&
        !0 === r.debugExposeBuffer &&
        Object.defineProperty(this, 'buffer', {
          get: () => this[$d87721876557517a$var$BUFFER],
        }),
      r &&
        !0 === r.debugExposePipes &&
        Object.defineProperty(this, 'pipes', {
          get: () => this[$d87721876557517a$var$PIPES],
        }),
      (this[$d87721876557517a$var$SIGNAL] = r && r.signal),
      (this[$d87721876557517a$var$ABORTED] = !1),
      this[$d87721876557517a$var$SIGNAL] &&
        (this[$d87721876557517a$var$SIGNAL].addEventListener('abort', () =>
          this[$d87721876557517a$var$ABORT](),
        ),
        this[$d87721876557517a$var$SIGNAL].aborted &&
          this[$d87721876557517a$var$ABORT]());
  }
  get bufferLength() {
    return this[$d87721876557517a$var$BUFFERLENGTH];
  }
  get encoding() {
    return this[$d87721876557517a$var$ENCODING];
  }
  set encoding(r) {
    if (this[$d87721876557517a$var$OBJECTMODE])
      throw Error('cannot set encoding in objectMode');
    if (
      this[$d87721876557517a$var$ENCODING] &&
      r !== this[$d87721876557517a$var$ENCODING] &&
      ((this[$d87721876557517a$var$DECODER] &&
        this[$d87721876557517a$var$DECODER].lastNeed) ||
        this[$d87721876557517a$var$BUFFERLENGTH])
    )
      throw Error('cannot change encoding');
    this[$d87721876557517a$var$ENCODING] !== r &&
      ((this[$d87721876557517a$var$DECODER] = r
        ? new $d87721876557517a$var$SD(r)
        : null),
      this[$d87721876557517a$var$BUFFER].length &&
        (this[$d87721876557517a$var$BUFFER] = this[
          $d87721876557517a$var$BUFFER
        ].map((r) => this[$d87721876557517a$var$DECODER].write(r)))),
      (this[$d87721876557517a$var$ENCODING] = r);
  }
  setEncoding(r) {
    this.encoding = r;
  }
  get objectMode() {
    return this[$d87721876557517a$var$OBJECTMODE];
  }
  set objectMode(r) {
    this[$d87721876557517a$var$OBJECTMODE] =
      this[$d87721876557517a$var$OBJECTMODE] || !!r;
  }
  get async() {
    return this[$d87721876557517a$var$ASYNC];
  }
  set async(r) {
    this[$d87721876557517a$var$ASYNC] =
      this[$d87721876557517a$var$ASYNC] || !!r;
  } // drop everything and get out of the flow completely
  [$d87721876557517a$var$ABORT]() {
    (this[$d87721876557517a$var$ABORTED] = !0),
      this.emit('abort', this[$d87721876557517a$var$SIGNAL].reason),
      this.destroy(this[$d87721876557517a$var$SIGNAL].reason);
  }
  get aborted() {
    return this[$d87721876557517a$var$ABORTED];
  }
  set aborted(r) {}
  write(r, s, i) {
    if (this[$d87721876557517a$var$ABORTED]) return !1;
    if (this[$d87721876557517a$var$EOF]) throw Error('write after end');
    if (this[$d87721876557517a$var$DESTROYED])
      return (
        this.emit(
          'error',
          Object.assign(
            Error('Cannot call write after a stream was destroyed'),
            { code: 'ERR_STREAM_DESTROYED' },
          ),
        ),
        !0
      );
    'function' == typeof s && ((i = s), (s = 'utf8')), s || (s = 'utf8');
    let a = this[$d87721876557517a$var$ASYNC]
      ? $d87721876557517a$var$defer
      : (r) => r();
    return (
      (this[$d87721876557517a$var$OBJECTMODE] ||
        Buffer.isBuffer(r) ||
        ($d87721876557517a$var$isArrayBufferView(r)
          ? (r = Buffer.from(r.buffer, r.byteOffset, r.byteLength))
          : $d87721876557517a$var$isArrayBuffer(r)
          ? (r = Buffer.from(r))
          : 'string' == typeof r || (this.objectMode = !0)),
      this[$d87721876557517a$var$OBJECTMODE])
        ? (this.flowing &&
            0 !== this[$d87721876557517a$var$BUFFERLENGTH] &&
            this[$d87721876557517a$var$FLUSH](!0),
          this.flowing
            ? this.emit('data', r)
            : this[$d87721876557517a$var$BUFFERPUSH](r))
        : r.length &&
          ('string' == typeof r &&
            (s !== this[$d87721876557517a$var$ENCODING] ||
              this[$d87721876557517a$var$DECODER].lastNeed) &&
            (r = Buffer.from(r, s)),
          Buffer.isBuffer(r) &&
            this[$d87721876557517a$var$ENCODING] &&
            (r = this[$d87721876557517a$var$DECODER].write(r)),
          this.flowing &&
            0 !== this[$d87721876557517a$var$BUFFERLENGTH] &&
            this[$d87721876557517a$var$FLUSH](!0),
          this.flowing
            ? this.emit('data', r)
            : this[$d87721876557517a$var$BUFFERPUSH](r)),
      0 !== this[$d87721876557517a$var$BUFFERLENGTH] && this.emit('readable'),
      i && a(i),
      this.flowing
    );
  }
  read(r) {
    if (this[$d87721876557517a$var$DESTROYED]) return null;
    if (
      0 === this[$d87721876557517a$var$BUFFERLENGTH] ||
      0 === r ||
      r > this[$d87721876557517a$var$BUFFERLENGTH]
    )
      return this[$d87721876557517a$var$MAYBE_EMIT_END](), null;
    this[$d87721876557517a$var$OBJECTMODE] && (r = null),
      this[$d87721876557517a$var$BUFFER].length > 1 &&
        !this[$d87721876557517a$var$OBJECTMODE] &&
        (this.encoding
          ? (this[$d87721876557517a$var$BUFFER] = [
              this[$d87721876557517a$var$BUFFER].join(''),
            ])
          : (this[$d87721876557517a$var$BUFFER] = [
              Buffer.concat(
                this[$d87721876557517a$var$BUFFER],
                this[$d87721876557517a$var$BUFFERLENGTH],
              ),
            ]));
    let s = this[$d87721876557517a$var$READ](
      r || null,
      this[$d87721876557517a$var$BUFFER][0],
    );
    return this[$d87721876557517a$var$MAYBE_EMIT_END](), s;
  }
  [$d87721876557517a$var$READ](r, s) {
    return (
      r === s.length || null === r
        ? this[$d87721876557517a$var$BUFFERSHIFT]()
        : ((this[$d87721876557517a$var$BUFFER][0] = s.slice(r)),
          (s = s.slice(0, r)),
          (this[$d87721876557517a$var$BUFFERLENGTH] -= r)),
      this.emit('data', s),
      this[$d87721876557517a$var$BUFFER].length ||
        this[$d87721876557517a$var$EOF] ||
        this.emit('drain'),
      s
    );
  }
  end(r, s, i) {
    return (
      'function' == typeof r && ((i = r), (r = null)),
      'function' == typeof s && ((i = s), (s = 'utf8')),
      r && this.write(r, s),
      i && this.once('end', i),
      (this[$d87721876557517a$var$EOF] = !0),
      (this.writable = !1),
      (this.flowing || !this[$d87721876557517a$var$PAUSED]) &&
        this[$d87721876557517a$var$MAYBE_EMIT_END](),
      this
    );
  } // don't let the internal resume be overwritten
  [$d87721876557517a$var$RESUME]() {
    this[$d87721876557517a$var$DESTROYED] ||
      ((this[$d87721876557517a$var$PAUSED] = !1),
      (this[$d87721876557517a$var$FLOWING] = !0),
      this.emit('resume'),
      this[$d87721876557517a$var$BUFFER].length
        ? this[$d87721876557517a$var$FLUSH]()
        : this[$d87721876557517a$var$EOF]
        ? this[$d87721876557517a$var$MAYBE_EMIT_END]()
        : this.emit('drain'));
  }
  resume() {
    return this[$d87721876557517a$var$RESUME]();
  }
  pause() {
    (this[$d87721876557517a$var$FLOWING] = !1),
      (this[$d87721876557517a$var$PAUSED] = !0);
  }
  get destroyed() {
    return this[$d87721876557517a$var$DESTROYED];
  }
  get flowing() {
    return this[$d87721876557517a$var$FLOWING];
  }
  get paused() {
    return this[$d87721876557517a$var$PAUSED];
  }
  [$d87721876557517a$var$BUFFERPUSH](r) {
    this[$d87721876557517a$var$OBJECTMODE]
      ? (this[$d87721876557517a$var$BUFFERLENGTH] += 1)
      : (this[$d87721876557517a$var$BUFFERLENGTH] += r.length),
      this[$d87721876557517a$var$BUFFER].push(r);
  }
  [$d87721876557517a$var$BUFFERSHIFT]() {
    return (
      this[$d87721876557517a$var$OBJECTMODE]
        ? (this[$d87721876557517a$var$BUFFERLENGTH] -= 1)
        : (this[$d87721876557517a$var$BUFFERLENGTH] -=
            this[$d87721876557517a$var$BUFFER][0].length),
      this[$d87721876557517a$var$BUFFER].shift()
    );
  }
  [$d87721876557517a$var$FLUSH](r) {
    do;
    while (
      this[$d87721876557517a$var$FLUSHCHUNK](
        this[$d87721876557517a$var$BUFFERSHIFT](),
      ) &&
      this[$d87721876557517a$var$BUFFER].length
    );
    r ||
      this[$d87721876557517a$var$BUFFER].length ||
      this[$d87721876557517a$var$EOF] ||
      this.emit('drain');
  }
  [$d87721876557517a$var$FLUSHCHUNK](r) {
    return this.emit('data', r), this.flowing;
  }
  pipe(r, s) {
    if (this[$d87721876557517a$var$DESTROYED]) return;
    let i = this[$d87721876557517a$var$EMITTED_END];
    return (
      (s = s || {}),
      r === $d87721876557517a$var$proc.stdout ||
      r === $d87721876557517a$var$proc.stderr
        ? (s.end = !1)
        : (s.end = !1 !== s.end),
      (s.proxyErrors = !!s.proxyErrors),
      i
        ? s.end && r.end()
        : (this[$d87721876557517a$var$PIPES].push(
            s.proxyErrors
              ? new $d87721876557517a$var$PipeProxyErrors(this, r, s)
              : new $d87721876557517a$var$Pipe(this, r, s),
          ),
          this[$d87721876557517a$var$ASYNC]
            ? $d87721876557517a$var$defer(() =>
                this[$d87721876557517a$var$RESUME](),
              )
            : this[$d87721876557517a$var$RESUME]()),
      r
    );
  }
  unpipe(r) {
    let s = this[$d87721876557517a$var$PIPES].find((s) => s.dest === r);
    s &&
      (this[$d87721876557517a$var$PIPES].splice(
        this[$d87721876557517a$var$PIPES].indexOf(s),
        1,
      ),
      s.unpipe());
  }
  addListener(r, s) {
    return this.on(r, s);
  }
  on(r, s) {
    let i = super.on(r, s);
    return (
      'data' !== r || this[$d87721876557517a$var$PIPES].length || this.flowing
        ? 'readable' === r && 0 !== this[$d87721876557517a$var$BUFFERLENGTH]
          ? super.emit('readable')
          : $d87721876557517a$var$isEndish(r) &&
            this[$d87721876557517a$var$EMITTED_END]
          ? (super.emit(r), this.removeAllListeners(r))
          : 'error' === r &&
            this[$d87721876557517a$var$EMITTED_ERROR] &&
            (this[$d87721876557517a$var$ASYNC]
              ? $d87721876557517a$var$defer(() =>
                  s.call(this, this[$d87721876557517a$var$EMITTED_ERROR]),
                )
              : s.call(this, this[$d87721876557517a$var$EMITTED_ERROR]))
        : this[$d87721876557517a$var$RESUME](),
      i
    );
  }
  get emittedEnd() {
    return this[$d87721876557517a$var$EMITTED_END];
  }
  [$d87721876557517a$var$MAYBE_EMIT_END]() {
    this[$d87721876557517a$var$EMITTING_END] ||
      this[$d87721876557517a$var$EMITTED_END] ||
      this[$d87721876557517a$var$DESTROYED] ||
      0 !== this[$d87721876557517a$var$BUFFER].length ||
      !this[$d87721876557517a$var$EOF] ||
      ((this[$d87721876557517a$var$EMITTING_END] = !0),
      this.emit('end'),
      this.emit('prefinish'),
      this.emit('finish'),
      this[$d87721876557517a$var$CLOSED] && this.emit('close'),
      (this[$d87721876557517a$var$EMITTING_END] = !1));
  }
  emit(r, s, ...i) {
    // error and close are only events allowed after calling destroy()
    if (
      'error' !== r &&
      'close' !== r &&
      r !== $d87721876557517a$var$DESTROYED &&
      this[$d87721876557517a$var$DESTROYED]
    )
      return;
    if ('data' === r)
      return (
        (!!this[$d87721876557517a$var$OBJECTMODE] || !!s) &&
        (this[$d87721876557517a$var$ASYNC]
          ? $d87721876557517a$var$defer(() =>
              this[$d87721876557517a$var$EMITDATA](s),
            )
          : this[$d87721876557517a$var$EMITDATA](s))
      );
    if ('end' === r) return this[$d87721876557517a$var$EMITEND]();
    if ('close' === r) {
      // don't emit close before 'end' and 'finish'
      if (
        ((this[$d87721876557517a$var$CLOSED] = !0),
        !this[$d87721876557517a$var$EMITTED_END] &&
          !this[$d87721876557517a$var$DESTROYED])
      )
        return;
      let r = super.emit('close');
      return this.removeAllListeners('close'), r;
    }
    if ('error' === r) {
      (this[$d87721876557517a$var$EMITTED_ERROR] = s),
        super.emit($d87721876557517a$var$ERROR, s);
      let r =
        (!this[$d87721876557517a$var$SIGNAL] ||
          !!this.listeners('error').length) &&
        super.emit('error', s);
      return this[$d87721876557517a$var$MAYBE_EMIT_END](), r;
    }
    if ('resume' === r) {
      let r = super.emit('resume');
      return this[$d87721876557517a$var$MAYBE_EMIT_END](), r;
    }
    if ('finish' === r || 'prefinish' === r) {
      let s = super.emit(r);
      return this.removeAllListeners(r), s;
    } // Some other unknown event
    let a = super.emit(r, s, ...i);
    return this[$d87721876557517a$var$MAYBE_EMIT_END](), a;
  }
  [$d87721876557517a$var$EMITDATA](r) {
    for (let s of this[$d87721876557517a$var$PIPES])
      !1 === s.dest.write(r) && this.pause();
    let s = super.emit('data', r);
    return this[$d87721876557517a$var$MAYBE_EMIT_END](), s;
  }
  [$d87721876557517a$var$EMITEND]() {
    this[$d87721876557517a$var$EMITTED_END] ||
      ((this[$d87721876557517a$var$EMITTED_END] = !0),
      (this.readable = !1),
      this[$d87721876557517a$var$ASYNC]
        ? $d87721876557517a$var$defer(() =>
            this[$d87721876557517a$var$EMITEND2](),
          )
        : this[$d87721876557517a$var$EMITEND2]());
  }
  [$d87721876557517a$var$EMITEND2]() {
    if (this[$d87721876557517a$var$DECODER]) {
      let r = this[$d87721876557517a$var$DECODER].end();
      if (r) {
        for (let s of this[$d87721876557517a$var$PIPES]) s.dest.write(r);
        super.emit('data', r);
      }
    }
    for (let r of this[$d87721876557517a$var$PIPES]) r.end();
    let r = super.emit('end');
    return this.removeAllListeners('end'), r;
  } // const all = await stream.collect()
  collect() {
    let r = [];
    this[$d87721876557517a$var$OBJECTMODE] || (r.dataLength = 0); // set the promise first, in case an error is raised
    // by triggering the flow here.
    let s = this.promise();
    return (
      this.on('data', (s) => {
        r.push(s),
          this[$d87721876557517a$var$OBJECTMODE] || (r.dataLength += s.length);
      }),
      s.then(() => r)
    );
  } // const data = await stream.concat()
  concat() {
    return this[$d87721876557517a$var$OBJECTMODE]
      ? Promise.reject(Error('cannot concat in objectMode'))
      : this.collect().then((r) =>
          this[$d87721876557517a$var$OBJECTMODE]
            ? Promise.reject(Error('cannot concat in objectMode'))
            : this[$d87721876557517a$var$ENCODING]
            ? r.join('')
            : Buffer.concat(r, r.dataLength),
        );
  } // stream.promise().then(() => done, er => emitted error)
  promise() {
    return new Promise((r, s) => {
      this.on($d87721876557517a$var$DESTROYED, () =>
        s(Error('stream destroyed')),
      ),
        this.on('error', (r) => s(r)),
        this.on('end', () => r());
    });
  } // for await (let chunk of stream)
  [$d87721876557517a$var$ASYNCITERATOR]() {
    let r = !1,
      s = () => (this.pause(), (r = !0), Promise.resolve({ done: !0 })),
      i = () => {
        if (r) return s();
        let i = this.read();
        if (null !== i) return Promise.resolve({ done: !1, value: i });
        if (this[$d87721876557517a$var$EOF]) return s();
        let a = null,
          u = null,
          l = (r) => {
            this.removeListener('data', p),
              this.removeListener('end', o),
              this.removeListener($d87721876557517a$var$DESTROYED, d),
              s(),
              u(r);
          },
          p = (r) => {
            this.removeListener('error', l),
              this.removeListener('end', o),
              this.removeListener($d87721876557517a$var$DESTROYED, d),
              this.pause(),
              a({ value: r, done: !!this[$d87721876557517a$var$EOF] });
          },
          o = () => {
            this.removeListener('error', l),
              this.removeListener('data', p),
              this.removeListener($d87721876557517a$var$DESTROYED, d),
              s(),
              a({ done: !0 });
          },
          d = () => l(Error('stream destroyed'));
        return new Promise((r, s) => {
          (u = s),
            (a = r),
            this.once($d87721876557517a$var$DESTROYED, d),
            this.once('error', l),
            this.once('end', o),
            this.once('data', p);
        });
      };
    return {
      next: i,
      throw: s,
      return: s,
      [$d87721876557517a$var$ASYNCITERATOR]() {
        return this;
      },
    };
  } // for (let chunk of stream)
  [$d87721876557517a$var$ITERATOR]() {
    let r = !1,
      s = () => (
        this.pause(),
        this.removeListener($d87721876557517a$var$ERROR, s),
        this.removeListener($d87721876557517a$var$DESTROYED, s),
        this.removeListener('end', s),
        (r = !0),
        { done: !0 }
      ),
      i = () => {
        if (r) return s();
        let i = this.read();
        return null === i ? s() : { value: i };
      };
    return (
      this.once('end', s),
      this.once($d87721876557517a$var$ERROR, s),
      this.once($d87721876557517a$var$DESTROYED, s),
      {
        next: i,
        throw: s,
        return: s,
        [$d87721876557517a$var$ITERATOR]() {
          return this;
        },
      }
    );
  }
  destroy(r) {
    return (
      this[$d87721876557517a$var$DESTROYED] ||
        ((this[$d87721876557517a$var$DESTROYED] = !0), // throw away all buffered data, it's never coming out
        (this[$d87721876557517a$var$BUFFER].length = 0),
        (this[$d87721876557517a$var$BUFFERLENGTH] = 0),
        'function' != typeof this.close ||
          this[$d87721876557517a$var$CLOSED] ||
          this.close()),
      r ? this.emit('error', r) : this.emit($d87721876557517a$var$DESTROYED),
      this
    );
  }
  static isStream(r) {
    return (
      !!r &&
      (r instanceof $d87721876557517a$var$Minipass ||
        r instanceof $parcel$interopDefault($lAS8A$stream) ||
        (r instanceof $parcel$interopDefault($lAS8A$events) && // readable
          ('function' == typeof r.pipe || // writable
            ('function' == typeof r.write && 'function' == typeof r.end))))
    );
  }
}
var $d87721876557517a$export$2e2bcd8739ae039 = $d87721876557517a$var$Minipass; // give it a pattern, and it'll be able to tell you if
// a given path should be ignored.
// Ignoring a path ignores its children if the pattern ends in /**
// Ignores are always parsed in dot:true mode
const $e1867f6d0c8f1059$var$defaultPlatform =
  'object' == typeof process && process && 'string' == typeof process.platform
    ? process.platform
    : 'linux';
class $e1867f6d0c8f1059$export$e92c65af050aed9a {
  relative;
  relativeChildren;
  absolute;
  absoluteChildren;
  constructor(
    r,
    {
      nobrace: s,
      nocase: i,
      noext: a,
      noglobstar: u,
      platform: l = $e1867f6d0c8f1059$var$defaultPlatform,
    },
  ) {
    (this.relative = []),
      (this.absolute = []),
      (this.relativeChildren = []),
      (this.absoluteChildren = []);
    let p = {
      dot: !0,
      nobrace: s,
      nocase: i,
      noext: a,
      noglobstar: u,
      optimizationLevel: 2,
      platform: l,
      nocomment: !0,
      nonegate: !0,
    }; // this is a little weird, but it gives us a clean set of optimized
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
    for (let s of r) {
      let r = new $9504914e0907baa9$export$cdceb28afdae3ea9(s, p);
      for (let s = 0; s < r.set.length; s++) {
        let i = r.set[s],
          a = r.globParts[s],
          u = new $ce10647fc4eff56d$export$47606a6ae3eaed8e(i, a, 0, l),
          o = new $9504914e0907baa9$export$cdceb28afdae3ea9(u.globString(), p),
          d = '**' === a[a.length - 1],
          m = u.isAbsolute();
        m ? this.absolute.push(o) : this.relative.push(o),
          d &&
            (m ? this.absoluteChildren.push(o) : this.relativeChildren.push(o));
      }
    }
  }
  ignored(r) {
    let s = r.fullpath(),
      i = `${s}/`,
      a = r.relative() || '.',
      u = `${a}/`;
    for (let r of this.relative) if (r.match(a) || r.match(u)) return !0;
    for (let r of this.absolute) if (r.match(s) || r.match(i)) return !0;
    return !1;
  }
  childrenIgnored(r) {
    let s = r.fullpath() + '/',
      i = (r.relative() || '.') + '/';
    for (let r of this.relativeChildren) if (r.match(i)) return !0;
    for (let r of this.absoluteChildren) r.match(s);
    return !1;
  }
} // synchronous utility for filtering entries and calculating subwalks
class $91e271eec0b2b97a$export$af10a44c2e3b6171 {
  store;
  constructor(r = new Map()) {
    this.store = r;
  }
  copy() {
    return new $91e271eec0b2b97a$export$af10a44c2e3b6171(new Map(this.store));
  }
  hasWalked(r, s) {
    return this.store.get(r.fullpath())?.has(s.globString());
  }
  storeWalked(r, s) {
    let i = r.fullpath(),
      a = this.store.get(i);
    a ? a.add(s.globString()) : this.store.set(i, new Set([s.globString()]));
  }
}
class $91e271eec0b2b97a$export$2d29a491d0f5def0 {
  store = new Map();
  add(r, s, i) {
    let a = (s ? 2 : 0) | (i ? 1 : 0),
      u = this.store.get(r);
    this.store.set(r, void 0 === u ? a : a & u);
  } // match, absolute, ifdir
  entries() {
    return [...this.store.entries()].map(([r, s]) => [r, !!(2 & s), !!(1 & s)]);
  }
}
class $91e271eec0b2b97a$export$c32232ab2dd0a665 {
  store = new Map();
  add(r, s) {
    if (!r.canReaddir()) return;
    let i = this.store.get(r);
    i
      ? i.find((r) => r.globString() === s.globString()) || i.push(s)
      : this.store.set(r, [s]);
  }
  get(r) {
    let s = this.store.get(r);
    /* c8 ignore start */ if (!s)
      throw Error('attempting to walk unknown path');
    /* c8 ignore stop */ return s;
  }
  entries() {
    return this.keys().map((r) => [r, this.store.get(r)]);
  }
  keys() {
    return [...this.store.keys()].filter((r) => r.canReaddir());
  }
}
class $91e271eec0b2b97a$export$c30cd198d731db19 {
  hasWalkedCache;
  matches = new $91e271eec0b2b97a$export$2d29a491d0f5def0();
  subwalks = new $91e271eec0b2b97a$export$c32232ab2dd0a665();
  patterns;
  follow;
  dot;
  opts;
  constructor(r, s) {
    (this.opts = r),
      (this.follow = !!r.follow),
      (this.dot = !!r.dot),
      (this.hasWalkedCache = s
        ? s.copy()
        : new $91e271eec0b2b97a$export$af10a44c2e3b6171());
  }
  processPatterns(r, s) {
    this.patterns = s;
    let i = s.map((s) => [r, s]); // map of paths to the magic-starting subwalks they need to walk
    // first item in patterns is the filter
    for (let [r, s] of i) {
      let i, a;
      this.hasWalkedCache.storeWalked(r, s);
      let u = s.root(),
        l = s.isAbsolute() && !1 !== this.opts.absolute; // start absolute patterns at root
      if (u) {
        r = r.resolve(
          '/' === u && void 0 !== this.opts.root ? this.opts.root : u,
        );
        let i = s.rest();
        if (i) s = i;
        else {
          this.matches.add(r, !0, !1);
          continue;
        }
      }
      if (r.isENOENT()) continue;
      let p = !1;
      for (; 'string' == typeof (i = s.pattern()) && (a = s.rest()); ) {
        let u = r.resolve(i); // we can be reasonably sure that .. is a readable dir
        if (u.isUnknown() && '..' !== i) break;
        (r = u), (s = a), (p = !0);
      }
      if (((i = s.pattern()), (a = s.rest()), p)) {
        if (this.hasWalkedCache.hasWalked(r, s)) continue;
        this.hasWalkedCache.storeWalked(r, s);
      } // now we have either a final string for a known entry,
      // more strings for an unknown entry,
      // or a pattern starting with magic, mounted on t.
      if ('string' == typeof i) {
        // must be final entry
        if (a) this.subwalks.add(r, s);
        else {
          let s = '..' === i || '' === i || '.' === i;
          this.matches.add(r.resolve(i), l, s);
        }
        continue;
      }
      if (i === $9504914e0907baa9$export$6c01ffe652e570ac) {
        // if no rest, match and subwalk pattern
        // if rest, process rest and subwalk pattern
        // if it's a symlink, but we didn't get here by way of a
        // globstar match (meaning it's the first time THIS globstar
        // has traversed a symlink), then we follow it. Otherwise, stop.
        (!r.isSymbolicLink() || this.follow || s.checkFollowGlobstar()) &&
          this.subwalks.add(r, s);
        let i = a?.pattern(),
          u = a?.rest();
        if (a && (('' !== i && '.' !== i) || u)) {
          if ('..' === i) {
            // this would mean you're matching **/.. at the fs root,
            // and no thanks, I'm not gonna test that specific case.
            /* c8 ignore start */ let s = r.parent || r;
            /* c8 ignore stop */ u
              ? this.hasWalkedCache.hasWalked(s, u) || this.subwalks.add(s, u)
              : this.matches.add(s, l, !0);
          }
        } // but ending in ** will match files as well.
        else this.matches.add(r, l, '' === i || '.' === i);
      } else i instanceof RegExp && this.subwalks.add(r, s);
    }
    return this;
  }
  subwalkTargets() {
    return this.subwalks.keys();
  }
  child() {
    return new $91e271eec0b2b97a$export$c30cd198d731db19(
      this.opts,
      this.hasWalkedCache,
    );
  } // return a new Processor containing the subwalks for each
  // child entry, and a set of matches, and
  // a hasWalkedCache that's a copy of this one
  // then we're going to call
  filterEntries(r, s) {
    let i = this.subwalks.get(r),
      a = this.child();
    for (let r of s)
      for (let s of i) {
        let i = s.isAbsolute(),
          u = s.pattern(),
          l = s.rest();
        u === $9504914e0907baa9$export$6c01ffe652e570ac
          ? a.testGlobstar(r, s, l, i)
          : u instanceof RegExp
          ? a.testRegExp(r, u, l, i)
          : a.testString(r, u, l, i);
      }
    return a;
  }
  testGlobstar(r, s, i, a) {
    // if the NEXT thing matches this entry, then also add
    // the rest.
    if (
      ((this.dot || !r.name.startsWith('.')) &&
        (s.hasMore() || this.matches.add(r, a, !1),
        r.canReaddir() &&
          (this.follow || !r.isSymbolicLink()
            ? this.subwalks.add(r, s)
            : r.isSymbolicLink() &&
              (i && s.checkFollowGlobstar()
                ? this.subwalks.add(r, i)
                : s.markFollowGlobstar() && this.subwalks.add(r, s)))),
      i)
    ) {
      let s = i.pattern();
      if (
        'string' == typeof s && // dots and empty were handled already
        '..' !== s &&
        '' !== s &&
        '.' !== s
      )
        this.testString(r, s, i.rest(), a);
      else if ('..' === s) {
        /* c8 ignore start */ let s = r.parent || r;
        /* c8 ignore stop */ this.subwalks.add(s, i);
      } else s instanceof RegExp && this.testRegExp(r, s, i.rest(), a);
    }
  }
  testRegExp(r, s, i, a) {
    s.test(r.name) &&
      (i ? this.subwalks.add(r, i) : this.matches.add(r, a, !1));
  }
  testString(r, s, i, a) {
    // should never happen?
    r.isNamed(s) && (i ? this.subwalks.add(r, i) : this.matches.add(r, a, !1));
  }
}
const $a93fa06e601c6481$var$makeIgnore = (r, s) =>
  'string' == typeof r
    ? new $e1867f6d0c8f1059$export$e92c65af050aed9a([r], s)
    : Array.isArray(r)
    ? new $e1867f6d0c8f1059$export$e92c65af050aed9a(r, s)
    : r;
class $a93fa06e601c6481$export$3165cefe45946982 {
  path;
  patterns;
  opts;
  seen = new Set();
  paused = !1;
  aborted = !1;
  #e8 = [];
  #e6;
  #e7;
  signal;
  maxDepth;
  constructor(r, s, i) {
    (this.patterns = r),
      (this.path = s),
      (this.opts = i),
      (this.#e7 = 'win32' === i.platform ? '\\' : '/'),
      i.ignore && (this.#e6 = $a93fa06e601c6481$var$makeIgnore(i.ignore, i)), // ignore, always set with maxDepth, but it's optional on the
      // GlobOptions type
      /* c8 ignore start */ (this.maxDepth = i.maxDepth || 1 / 0),
      i.signal &&
        ((this.signal = i.signal),
        this.signal.addEventListener('abort', () => {
          this.#e8.length = 0;
        }));
  }
  #e9(r) {
    return this.seen.has(r) || !!this.#e6?.ignored?.(r);
  }
  #e4(r) {
    return !!this.#e6?.childrenIgnored?.(r);
  } // backpressure mechanism
  pause() {
    this.paused = !0;
  }
  resume() {
    let r;
    /* c8 ignore start */ if (!this.signal?.aborted)
      for (
        /* c8 ignore stop */ this.paused = !1;
        !this.paused && (r = this.#e8.shift());

      )
        r();
  }
  onResume(r) {
    this.signal?.aborted ||
      (this.paused ? /* c8 ignore stop */ this.#e8.push(r) : r());
  } // do the requisite realpath/stat checking, and return the path
  // to add or undefined to filter it out.
  async matchCheck(r, s) {
    let i;
    if (s && this.opts.nodir) return;
    if (this.opts.realpath) {
      if (!(i = r.realpathCached() || (await r.realpath()))) return;
      r = i;
    }
    let a = r.isUnknown() || this.opts.stat;
    return this.matchCheckTest(a ? await r.lstat() : r, s);
  }
  matchCheckTest(r, s) {
    return r &&
      (this.maxDepth === 1 / 0 || r.depth() <= this.maxDepth) &&
      (!s || r.canReaddir()) &&
      (!this.opts.nodir || !r.isDirectory()) &&
      !this.#e9(r)
      ? r
      : void 0;
  }
  matchCheckSync(r, s) {
    let i;
    if (s && this.opts.nodir) return;
    if (this.opts.realpath) {
      if (!(i = r.realpathCached() || r.realpathSync())) return;
      r = i;
    }
    let a = r.isUnknown() || this.opts.stat;
    return this.matchCheckTest(a ? r.lstatSync() : r, s);
  }
  matchFinish(r, s) {
    if (this.#e9(r)) return;
    let i = void 0 === this.opts.absolute ? s : this.opts.absolute;
    this.seen.add(r);
    let a = this.opts.mark && r.isDirectory() ? this.#e7 : ''; // ok, we have what we need!
    if (this.opts.withFileTypes) this.matchEmit(r);
    else if (i) this.matchEmit(r.fullpath() + a);
    else {
      let s = r.relative(),
        i =
          this.opts.dotRelative && !s.startsWith('..' + this.#e7)
            ? '.' + this.#e7
            : '';
      this.matchEmit(!s && a ? '.' + a : i + s + a);
    }
  }
  async match(r, s, i) {
    let a = await this.matchCheck(r, i);
    a && this.matchFinish(a, s);
  }
  matchSync(r, s, i) {
    let a = this.matchCheckSync(r, i);
    a && this.matchFinish(a, s);
  }
  walkCB(r, s, i) {
    this.signal?.aborted && i(),
      /* c8 ignore stop */ this.walkCB2(
        r,
        s,
        new $91e271eec0b2b97a$export$c30cd198d731db19(this.opts),
        i,
      );
  }
  walkCB2(r, s, i, a) {
    if (this.#e4(r)) return a();
    if ((this.signal?.aborted && a(), this.paused)) {
      this.onResume(() => this.walkCB2(r, s, i, a));
      return;
    }
    i.processPatterns(r, s); // done processing.  all of the above is sync, can be abstracted out.
    // subwalks is a map of paths to the entry filters they need
    // matches is a map of paths to [absolute, ifDir] tuples.
    let u = 1,
      l = () => {
        0 == --u && a();
      };
    for (let [r, s, a] of i.matches.entries())
      this.#e9(r) || (u++, this.match(r, s, a).then(() => l()));
    for (let r of i.subwalkTargets()) {
      if (this.maxDepth !== 1 / 0 && r.depth() >= this.maxDepth) continue;
      u++;
      let s = r.readdirCached();
      r.calledReaddir()
        ? this.walkCB3(r, s, i, l)
        : r.readdirCB((s, a) => this.walkCB3(r, a, i, l), !0);
    }
    l();
  }
  walkCB3(r, s, i, a) {
    i = i.filterEntries(r, s);
    let u = 1,
      l = () => {
        0 == --u && a();
      };
    for (let [r, s, a] of i.matches.entries())
      this.#e9(r) || (u++, this.match(r, s, a).then(() => l()));
    for (let [r, s] of i.subwalks.entries())
      u++, this.walkCB2(r, s, i.child(), l);
    l();
  }
  walkCBSync(r, s, i) {
    this.signal?.aborted && i(),
      /* c8 ignore stop */ this.walkCB2Sync(
        r,
        s,
        new $91e271eec0b2b97a$export$c30cd198d731db19(this.opts),
        i,
      );
  }
  walkCB2Sync(r, s, i, a) {
    if (this.#e4(r)) return a();
    if ((this.signal?.aborted && a(), this.paused)) {
      this.onResume(() => this.walkCB2Sync(r, s, i, a));
      return;
    }
    i.processPatterns(r, s); // done processing.  all of the above is sync, can be abstracted out.
    // subwalks is a map of paths to the entry filters they need
    // matches is a map of paths to [absolute, ifDir] tuples.
    let u = 1,
      l = () => {
        0 == --u && a();
      };
    for (let [r, s, a] of i.matches.entries())
      this.#e9(r) || this.matchSync(r, s, a);
    for (let r of i.subwalkTargets()) {
      if (this.maxDepth !== 1 / 0 && r.depth() >= this.maxDepth) continue;
      u++;
      let s = r.readdirSync();
      this.walkCB3Sync(r, s, i, l);
    }
    l();
  }
  walkCB3Sync(r, s, i, a) {
    i = i.filterEntries(r, s);
    let u = 1,
      l = () => {
        0 == --u && a();
      };
    for (let [r, s, a] of i.matches.entries())
      this.#e9(r) || this.matchSync(r, s, a);
    for (let [r, s] of i.subwalks.entries())
      u++, this.walkCB2Sync(r, s, i.child(), l);
    l();
  }
}
class $a93fa06e601c6481$export$d7e1bc779906c157 extends $a93fa06e601c6481$export$3165cefe45946982 {
  matches;
  constructor(r, s, i) {
    super(r, s, i), (this.matches = new Set());
  }
  matchEmit(r) {
    this.matches.add(r);
  }
  async walk() {
    if (this.signal?.aborted) throw this.signal.reason;
    return (
      this.path.isUnknown() && (await this.path.lstat()),
      await new Promise((r, s) => {
        this.walkCB(this.path, this.patterns, () => {
          this.signal?.aborted ? s(this.signal.reason) : r(this.matches);
        });
      }),
      this.matches
    );
  }
  walkSync() {
    if (this.signal?.aborted) throw this.signal.reason;
    return (
      this.path.isUnknown() && this.path.lstatSync(), // nothing for the callback to do, because this never pauses
      this.walkCBSync(this.path, this.patterns, () => {
        if (this.signal?.aborted) throw this.signal.reason;
      }),
      this.matches
    );
  }
}
class $a93fa06e601c6481$export$1a663810fc090d93 extends $a93fa06e601c6481$export$3165cefe45946982 {
  results;
  constructor(r, s, i) {
    super(r, s, i),
      (this.results = new $d87721876557517a$export$2e2bcd8739ae039({
        signal: this.signal,
        objectMode: !0,
      })),
      this.results.on('drain', () => this.resume()),
      this.results.on('resume', () => this.resume());
  }
  matchEmit(r) {
    this.results.write(r), this.results.flowing || this.pause();
  }
  stream() {
    let r = this.path;
    return (
      r.isUnknown()
        ? r.lstat().then(() => {
            this.walkCB(r, this.patterns, () => this.results.end());
          })
        : this.walkCB(r, this.patterns, () => this.results.end()),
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
} // if no process global, just call it linux.
// so we default to case-sensitive, / separators
const $0efca4ff6b5a35b1$var$defaultPlatform =
  'object' == typeof process && process && 'string' == typeof process.platform
    ? process.platform
    : 'linux';
class $0efca4ff6b5a35b1$export$e1c4d8357a9b5598 {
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
   */ constructor(r, s) {
    if (
      ((this.withFileTypes = !!s.withFileTypes),
      (this.signal = s.signal),
      (this.follow = !!s.follow),
      (this.dot = !!s.dot),
      (this.dotRelative = !!s.dotRelative),
      (this.nodir = !!s.nodir),
      (this.mark = !!s.mark),
      s.cwd
        ? (s.cwd instanceof URL || s.cwd.startsWith('file://')) &&
          (s.cwd = (0, $lAS8A$url.fileURLToPath)(s.cwd))
        : (this.cwd = ''),
      (this.cwd = s.cwd || ''),
      (this.root = s.root),
      (this.magicalBraces = !!s.magicalBraces),
      (this.nobrace = !!s.nobrace),
      (this.noext = !!s.noext),
      (this.realpath = !!s.realpath),
      (this.absolute = s.absolute),
      (this.noglobstar = !!s.noglobstar),
      (this.matchBase = !!s.matchBase),
      (this.maxDepth = 'number' == typeof s.maxDepth ? s.maxDepth : 1 / 0),
      (this.stat = !!s.stat),
      (this.ignore = s.ignore),
      this.withFileTypes && void 0 !== this.absolute)
    )
      throw Error('cannot set absolute and withFileTypes:true');
    if (
      ('string' == typeof r && (r = [r]),
      (this.windowsPathsNoEscape =
        !!s.windowsPathsNoEscape || !1 === s.allowWindowsEscape),
      this.windowsPathsNoEscape && (r = r.map((r) => r.replace(/\\/g, '/'))),
      this.matchBase)
    ) {
      if (s.noglobstar) throw TypeError('base matching requires globstar');
      r = r.map((r) => (r.includes('/') ? r : `./**/${r}`));
    }
    if (
      ((this.pattern = r),
      (this.platform = s.platform || $0efca4ff6b5a35b1$var$defaultPlatform),
      (this.opts = { ...s, platform: this.platform }),
      s.scurry)
    ) {
      if (
        ((this.scurry = s.scurry),
        void 0 !== s.nocase && s.nocase !== s.scurry.nocase)
      )
        throw Error('nocase option contradicts provided scurry option');
    } else {
      let r =
        'win32' === s.platform
          ? $8d9d6d4e26577f88$export$a0220c82ee548576
          : 'darwin' === s.platform
          ? $8d9d6d4e26577f88$export$533a18f6e39f5257
          : s.platform
          ? $8d9d6d4e26577f88$export$89019861ba1f0ca0
          : $8d9d6d4e26577f88$export$da03c98b1969becc;
      this.scurry = new r(this.cwd, { nocase: s.nocase, fs: s.fs });
    }
    this.nocase = this.scurry.nocase;
    let i = {
        // default nocase based on platform
        ...s,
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
        (r) => new $9504914e0907baa9$export$cdceb28afdae3ea9(r, i),
      ),
      [u, l] = a.reduce(
        (r, s) => (r[0].push(...s.set), r[1].push(...s.globParts), r),
        [[], []],
      );
    this.patterns = u.map(
      (r, s) =>
        new $ce10647fc4eff56d$export$47606a6ae3eaed8e(
          r,
          l[s],
          0,
          this.platform,
        ),
    );
  }
  async walk() {
    // Walkers always return array of Path objects, so we just have to
    // coerce them into the right shape.  It will have already called
    // realpath() if the option was set to do so, so we know that's cached.
    // start out knowing the cwd, at least
    return [
      ...(await new $a93fa06e601c6481$export$d7e1bc779906c157(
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
      ...new $a93fa06e601c6481$export$d7e1bc779906c157(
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
    return new $a93fa06e601c6481$export$1a663810fc090d93(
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
    return new $a93fa06e601c6481$export$1a663810fc090d93(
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
const $1c00887b01a426ca$export$5827b259f9bc75ad = (r, s = {}) => {
  for (let i of (Array.isArray(r) || (r = [r]), r))
    if (new $9504914e0907baa9$export$cdceb28afdae3ea9(i, s).hasMagic())
      return !0;
  return !1;
};
function $bb20e35d6fff9371$export$1cd6fcc327dcced6(r, s = {}) {
  return new $0efca4ff6b5a35b1$export$e1c4d8357a9b5598(r, s).streamSync();
}
function $bb20e35d6fff9371$export$35a98d5687b39067(r, s = {}) {
  return new $0efca4ff6b5a35b1$export$e1c4d8357a9b5598(r, s).stream();
}
function $bb20e35d6fff9371$export$42275ba87174c828(r, s = {}) {
  return new $0efca4ff6b5a35b1$export$e1c4d8357a9b5598(r, s).walkSync();
}
async function $bb20e35d6fff9371$export$442f1a04865e4790(r, s = {}) {
  return new $0efca4ff6b5a35b1$export$e1c4d8357a9b5598(r, s).walk();
}
function $bb20e35d6fff9371$export$8a4b1ec4aab5a609(r, s = {}) {
  return new $0efca4ff6b5a35b1$export$e1c4d8357a9b5598(r, s).iterateSync();
}
function $bb20e35d6fff9371$export$92a34a48fc0f2337(r, s = {}) {
  return new $0efca4ff6b5a35b1$export$e1c4d8357a9b5598(r, s).iterate();
}
const $bb20e35d6fff9371$export$13dba9b86051d7d8 =
    $bb20e35d6fff9371$export$1cd6fcc327dcced6,
  $bb20e35d6fff9371$export$4938110305e6185f = Object.assign(
    $bb20e35d6fff9371$export$35a98d5687b39067,
    { sync: $bb20e35d6fff9371$export$1cd6fcc327dcced6 },
  ),
  $bb20e35d6fff9371$export$65bf8fd3304d501a =
    $bb20e35d6fff9371$export$8a4b1ec4aab5a609,
  $bb20e35d6fff9371$export$c1a059043cc9c119 = Object.assign(
    $bb20e35d6fff9371$export$92a34a48fc0f2337,
    { sync: $bb20e35d6fff9371$export$8a4b1ec4aab5a609 },
  ),
  $bb20e35d6fff9371$export$92d6409d68f0739a = Object.assign(
    $bb20e35d6fff9371$export$42275ba87174c828,
    {
      stream: $bb20e35d6fff9371$export$1cd6fcc327dcced6,
      iterate: $bb20e35d6fff9371$export$8a4b1ec4aab5a609,
    },
  );
var /* c8 ignore stop */ $bb20e35d6fff9371$export$2e2bcd8739ae039 =
    Object.assign($bb20e35d6fff9371$export$442f1a04865e4790, {
      glob: $bb20e35d6fff9371$export$442f1a04865e4790,
      globSync: $bb20e35d6fff9371$export$42275ba87174c828,
      sync: $bb20e35d6fff9371$export$92d6409d68f0739a,
      globStream: $bb20e35d6fff9371$export$35a98d5687b39067,
      stream: $bb20e35d6fff9371$export$4938110305e6185f,
      globStreamSync: $bb20e35d6fff9371$export$1cd6fcc327dcced6,
      streamSync: $bb20e35d6fff9371$export$13dba9b86051d7d8,
      globIterate: $bb20e35d6fff9371$export$92a34a48fc0f2337,
      iterate: $bb20e35d6fff9371$export$c1a059043cc9c119,
      globIterateSync: $bb20e35d6fff9371$export$8a4b1ec4aab5a609,
      iterateSync: $bb20e35d6fff9371$export$65bf8fd3304d501a,
      Glob: $0efca4ff6b5a35b1$export$e1c4d8357a9b5598,
      hasMagic: $1c00887b01a426ca$export$5827b259f9bc75ad,
      escape: $e5347651fcac73e1$export$4e7f196112fea3c5,
      unescape: $66d0fd54a52323e4$export$e8bacd2802a88316,
    });
const $4d0a9ab86b8e6f75$export$f6d34475a0e8221d = async () => {
    let r = await $bb20e35d6fff9371$export$2e2bcd8739ae039(
      $6f0a9769018b6b38$export$a7b6bc01c63cdfc3.FILE_GLOB,
      { ignore: 'node_modules/**' },
    );
    return console.log('sourceFiles', r), r;
  },
  $4d0a9ab86b8e6f75$export$5f54b0fc788e33ee = (r) =>
    $parcel$interopDefault($lAS8A$nodefs).readFileSync(r, 'utf8'),
  $40b3014b023950ef$var$TEST_COMMAND =
    process.env.TEST_COMMAND || 'pnpm test:mutation',
  $40b3014b023950ef$var$parsersForFileExtension = {
    js: /*@__PURE__*/ $parcel$interopDefault($6c37920ac612d144$exports),
    ts: /*@__PURE__*/ $parcel$interopDefault($1ff909ba7d7c401e$exports)
      .typescript,
  },
  $40b3014b023950ef$var$getParserForFile = (r) => {
    let s = r.split('.')[r.split('.').length - 1],
      i = $40b3014b023950ef$var$parsersForFileExtension[s];
    if (!i) throw Error(`No parser available for .${s} file`);
    return i;
  },
  $40b3014b023950ef$export$94d46e3680b411b6 = (r, s) => {
    let i = new /*@__PURE__*/ ($parcel$interopDefault($ujPjD))();
    console.log('mutating', r),
      i.setLanguage($40b3014b023950ef$var$getParserForFile(r.fileName));
    let a = i.parse(s),
      u = a.rootNode.walk();
    u.reset(a.rootNode), u.gotoFirstChildForIndex(r.index);
    let l = $40b3014b023950ef$var$mutationTypes[r.type],
      p = u.nodeText,
      o = u.nodeText.replace(l.stringToReplace, l.replacement),
      d = s.replace(p, o);
    return { mutatedStatement: o, mutatedSourceCode: d, originalStatement: p };
  },
  $40b3014b023950ef$export$3de0d8a7e2a67195 = (r, s) => {
    console.log('identifyng mutations in', s);
    let i = new /*@__PURE__*/ ($parcel$interopDefault($ujPjD))();
    i.setLanguage($40b3014b023950ef$var$getParserForFile(s));
    let a = i.parse(r),
      u = [],
      l = a.walk();
    l.gotoFirstChild();
    let p = [];
    do {
      let r = Object.entries($40b3014b023950ef$var$mutationTypes).find(
        ([r, { nodeType: s, stringToReplace: i }]) =>
          l.currentNode.type === s && l.nodeText.includes(i),
      );
      if (r) {
        console.log('cursor.currentNode', l.currentNode.startPosition.row);
        let i = {
            type: r[0],
            text: l.nodeText,
            fileName: s,
            line: l.currentNode.startPosition.row,
            index: l.currentNode.startIndex, // todo: This is an index in the sourceTree, would also be good to have a lineNumber here
          },
          a = $40b3014b023950ef$var$getMutationHash(i);
        u.push({ id: a, ...i }), console.log('identified mutation', a, i);
      } //   'no mutation found for node',
      //   cursor.currentNode.type,
      //   cursor.nodeText,
      // );
      else p.push({ type: l.currentNode.type, text: l.nodeText });
      if (l.gotoFirstChild() || l.gotoNextSibling()) continue;
      do l.gotoParent();
      while (!l.currentNode.nextSibling && l.currentNode !== a.rootNode);
      l.gotoNextSibling();
    } while (l.currentNode !== a.rootNode);
    return (
      u.length > 0 && console.log('found', u.length, 'mutations'),
      { mutations: u, unMatchedNodes: p }
    );
  },
  $40b3014b023950ef$var$getMutationHash = (r) =>
    $parcel$interopDefault($lAS8A$nodecrypto)
      .createHash('md5')
      .update(`${r.index}-${r.fileName}-${r.type}-${r.text}`)
      .digest('hex'),
  $40b3014b023950ef$export$26c618fa7603baeb = async () => {
    console.log('verifying test suite execution');
    let r = await $843443657aee08fb$export$9087f1a05b437404(
      $40b3014b023950ef$var$TEST_COMMAND,
    );
    if (!r) throw Error('Test suite fails before starting mutations.');
  },
  $40b3014b023950ef$export$662128ae2b41f8c4 = async (r) => {
    console.log('running mutation', r);
    let { fileName: s } = r,
      i = $parcel$interopDefault($lAS8A$nodefs).readFileSync(s, 'utf8'),
      { mutatedStatement: a, mutatedSourceCode: u } =
        $40b3014b023950ef$export$94d46e3680b411b6(r, i);
    if (!u) return r;
    $parcel$interopDefault($lAS8A$nodefs).writeFileSync(s, u),
      console.log('running tests for mutation', r);
    let l = await $843443657aee08fb$export$9087f1a05b437404(
      $40b3014b023950ef$var$TEST_COMMAND,
    );
    return (console.log('testSucceeded', l),
    (r.mutationTested = !0),
    (r.mutatedStatement = a),
    $parcel$interopDefault($lAS8A$nodefs).writeFileSync(s, i),
    l)
      ? (console.log('test succeeded, added surviving mutation'),
        { ...r, mutationSurvived: !0 })
      : (console.log('some test failed, mutation was killed'),
        { ...r, mutationSurvived: !1 });
  },
  $40b3014b023950ef$var$mutationTypes = {
    'binary_===': {
      nodeType: 'binary_expression',
      stringToReplace: '===',
      replacement: '!==',
    },
    'binary_!==': {
      nodeType: 'binary_expression',
      stringToReplace: '!==',
      replacement: '===',
    },
  },
  $40b3014b023950ef$export$1283ae2e4f9683cc = (r) =>
    r.reduce((r, s) => {
      let i = $4d0a9ab86b8e6f75$export$5f54b0fc788e33ee(s),
        a = $40b3014b023950ef$export$3de0d8a7e2a67195(i, s),
        u = a.mutations.map((r) => ({ ...r, fileName: s })),
        l = Object.fromEntries(u.map((r) => [r.id, r]));
      return { ...r, ...l };
    }, {}),
  $40b3014b023950ef$export$8f1c8fedf5c76701 = (r) =>
    r.reduce((r, s) => {
      let i = $4d0a9ab86b8e6f75$export$5f54b0fc788e33ee(s),
        a = $40b3014b023950ef$export$3de0d8a7e2a67195(i, s);
      return (
        console.log('pushing to unmatched', r.length, a.unMatchedNodes.length),
        [...r, ...a.unMatchedNodes]
      );
    }, []),
  $ff701aaa9b40ad2e$export$561d21ed72838c55 = async (r) => {
    console.log('starting mutation process');
    let s = await $4d0a9ab86b8e6f75$export$f6d34475a0e8221d();
    if (0 === s.length) return console.log('no files to mutate'), {};
    let i = $40b3014b023950ef$export$1283ae2e4f9683cc(s);
    if ($6f0a9769018b6b38$export$a7b6bc01c63cdfc3.SAVE_UNMATCHED) {
      let r = $40b3014b023950ef$export$8f1c8fedf5c76701(s);
      $parcel$interopDefault($lAS8A$nodefs).writeFileSync(
        'unmatchedNodes.json',
        JSON.stringify(r, null, 2),
      );
    }
    console.log('merging old and new mutations');
    let a = Object.keys(r).reduce(
        (s, a) => ({ ...s, [a]: { ...r[a], ...i[a] } }),
        {},
      ),
      u = { ...i, ...a },
      l = Object.keys(r).filter((r) => !Object.keys(i).includes(r));
    for (let r of l) console.log('deleting mutation', r.fileName), delete u[r];
    return console.log('mutations found', u), u;
  },
  $ff701aaa9b40ad2e$export$58d13a3ed55d1ad9 = async (r) => {
    let s = Object.values(r).filter(({ issueCreated: r }) => !!r);
    for (let i of (console.log(
      'retesting mutations for existing issues',
      s.length,
    ),
    s)) {
      /* eslint-disable no-await-in-loop */ let s =
        await $40b3014b023950ef$export$662128ae2b41f8c4(i);
      r[`${s.id}`] = s; /* eslint-enable no-await-in-loop */
    }
    return r;
  },
  $ff701aaa9b40ad2e$export$2e248ed605318639 = async (r) => {
    let s = Object.values(r)
      .filter(({ mutationTested: r }) => !r)
      .slice(
        0,
        $5882dae597e6a3e6$export$e506a1d27d1eaa20.mutationsToTestInOneRun,
      );
    for (let i of s) {
      /* eslint-disable no-await-in-loop */ let s =
        await $40b3014b023950ef$export$662128ae2b41f8c4(i);
      r[`${s.id}`] = s; /* eslint-enable no-await-in-loop */
    }
    return r;
  };
$255fb41b132aa566$export$6f4ae1207c703045
  .command(
    'find-mutations',
    'find mutations and save in state',
    () => {},
    async () => {
      let r = $e9e004a6c8c18eec$export$9c1a4d5435a29982();
      $e9e004a6c8c18eec$export$f441c743ab9c3137(
        (r = await $ff701aaa9b40ad2e$export$561d21ed72838c55(r)),
      );
    },
  )
  .command(
    'run-mutations',
    'run test for every mutation',
    () => {},
    async () => {
      await $40b3014b023950ef$export$26c618fa7603baeb();
      let r = $e9e004a6c8c18eec$export$9c1a4d5435a29982();
      $e9e004a6c8c18eec$export$f441c743ab9c3137(
        (r = await $ff701aaa9b40ad2e$export$2e248ed605318639(r)),
      );
    },
  )
  .command(
    'retest-mutations',
    'run tests for mutations of created issues',
    () => {},
    async () => {
      await $40b3014b023950ef$export$26c618fa7603baeb();
      let r = $e9e004a6c8c18eec$export$9c1a4d5435a29982();
      $e9e004a6c8c18eec$export$f441c743ab9c3137(
        (r = await $ff701aaa9b40ad2e$export$58d13a3ed55d1ad9(r)),
      );
    },
  )
  .command(
    'update-issues',
    'update or create new issues according to the current mutation state',
    () => {},
    async () => {
      console.log('updating issues');
      let r = $e9e004a6c8c18eec$export$9c1a4d5435a29982();
      $e9e004a6c8c18eec$export$f441c743ab9c3137(
        (r = await $3c760160715c7dbd$export$771976587873f9a3(r)),
      );
    },
  )
  .command(
    'close-issues',
    'close issues which are no longer relevant',
    () => {},
    async () => {
      let r = $e9e004a6c8c18eec$export$9c1a4d5435a29982();
      $e9e004a6c8c18eec$export$f441c743ab9c3137(
        (r = await $3c760160715c7dbd$export$3c85b955ff043bc2(r)),
      );
    },
  )
  .command(
    'all',
    'do both at once',
    () => {},
    async () => {
      let r = $e9e004a6c8c18eec$export$9c1a4d5435a29982();
      if (
        !Object.values((r = await $ff701aaa9b40ad2e$export$561d21ed72838c55(r)))
      ) {
        console.log('no mutations, exiting');
        return;
      }
      (r = await $ff701aaa9b40ad2e$export$2e248ed605318639(r)),
        $e9e004a6c8c18eec$export$f441c743ab9c3137(
          (r = await $3c760160715c7dbd$export$771976587873f9a3(r)),
        );
    },
  )
  .demandCommand(1, 'You need at least one command before moving on')
  .strict()
  .parse(); //# sourceMappingURL=index.js.map

//# sourceMappingURL=index.js.map
