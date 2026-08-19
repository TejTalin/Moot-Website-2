import { d as e, f as t, m as n, r } from "./society-DQJz6JpX.js";
import { t as i } from "./react-dom-RrRAsHBp.js";
import { t as a } from "./arrow-right-CFE9ERmA.js";
import { c as o } from "./index-DxU98j-q.js";
import { t as s } from "./Reveal-LFh4NVq1.js";
import { t as c } from "./SectionHeading-BCfOEO2_.js";
var ee = o(`check`, [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]]),
  l = o(`circle-alert`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`line`, { x1: `12`, x2: `12`, y1: `8`, y2: `12`, key: `1pkeuh` }],
    [`line`, { x1: `12`, x2: `12.01`, y1: `16`, y2: `16`, key: `4dfq90` }],
  ]),
  u = o(`upload`, [
    [`path`, { d: `M12 3v12`, key: `1x0j5s` }],
    [`path`, { d: `m17 8-5-5-5 5`, key: `7q97r8` }],
    [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` }],
  ]),
  d;
(function (e) {
  e.assertEqual = (e) => {};
  function t(e) {}
  e.assertIs = t;
  function n(e) {
    throw Error();
  }
  ((e.assertNever = n),
    (e.arrayToEnum = (e) => {
      let t = {};
      for (let n of e) t[n] = n;
      return t;
    }),
    (e.getValidEnumValues = (t) => {
      let n = e.objectKeys(t).filter((e) => typeof t[t[e]] != `number`),
        r = {};
      for (let e of n) r[e] = t[e];
      return e.objectValues(r);
    }),
    (e.objectValues = (t) =>
      e.objectKeys(t).map(function (e) {
        return t[e];
      })),
    (e.objectKeys =
      typeof Object.keys == `function`
        ? (e) => Object.keys(e)
        : (e) => {
            let t = [];
            for (let n in e)
              Object.prototype.hasOwnProperty.call(e, n) && t.push(n);
            return t;
          }),
    (e.find = (e, t) => {
      for (let n of e) if (t(n)) return n;
    }),
    (e.isInteger =
      typeof Number.isInteger == `function`
        ? (e) => Number.isInteger(e)
        : (e) =>
            typeof e == `number` && Number.isFinite(e) && Math.floor(e) === e));
  function r(e, t = ` | `) {
    return e.map((e) => (typeof e == `string` ? `'${e}'` : e)).join(t);
  }
  ((e.joinValues = r),
    (e.jsonStringifyReplacer = (e, t) =>
      typeof t == `bigint` ? t.toString() : t));
})((d ||= {}));
var f;
(function (e) {
  e.mergeShapes = (e, t) => ({ ...e, ...t });
})((f ||= {}));
var p = d.arrayToEnum([
    `string`,
    `nan`,
    `number`,
    `integer`,
    `float`,
    `boolean`,
    `date`,
    `bigint`,
    `symbol`,
    `function`,
    `undefined`,
    `null`,
    `array`,
    `object`,
    `unknown`,
    `promise`,
    `void`,
    `never`,
    `map`,
    `set`,
  ]),
  m = (e) => {
    switch (typeof e) {
      case `undefined`:
        return p.undefined;
      case `string`:
        return p.string;
      case `number`:
        return Number.isNaN(e) ? p.nan : p.number;
      case `boolean`:
        return p.boolean;
      case `function`:
        return p.function;
      case `bigint`:
        return p.bigint;
      case `symbol`:
        return p.symbol;
      case `object`:
        return Array.isArray(e)
          ? p.array
          : e === null
            ? p.null
            : e.then &&
                typeof e.then == `function` &&
                e.catch &&
                typeof e.catch == `function`
              ? p.promise
              : typeof Map < `u` && e instanceof Map
                ? p.map
                : typeof Set < `u` && e instanceof Set
                  ? p.set
                  : typeof Date < `u` && e instanceof Date
                    ? p.date
                    : p.object;
      default:
        return p.unknown;
    }
  },
  h = d.arrayToEnum([
    `invalid_type`,
    `invalid_literal`,
    `custom`,
    `invalid_union`,
    `invalid_union_discriminator`,
    `invalid_enum_value`,
    `unrecognized_keys`,
    `invalid_arguments`,
    `invalid_return_type`,
    `invalid_date`,
    `invalid_string`,
    `too_small`,
    `too_big`,
    `invalid_intersection_types`,
    `not_multiple_of`,
    `not_finite`,
  ]),
  g = class e extends Error {
    get errors() {
      return this.issues;
    }
    constructor(e) {
      (super(),
        (this.issues = []),
        (this.addIssue = (e) => {
          this.issues = [...this.issues, e];
        }),
        (this.addIssues = (e = []) => {
          this.issues = [...this.issues, ...e];
        }));
      let t = new.target.prototype;
      (Object.setPrototypeOf
        ? Object.setPrototypeOf(this, t)
        : (this.__proto__ = t),
        (this.name = `ZodError`),
        (this.issues = e));
    }
    format(e) {
      let t =
          e ||
          function (e) {
            return e.message;
          },
        n = { _errors: [] },
        r = (e) => {
          for (let i of e.issues)
            if (i.code === `invalid_union`) i.unionErrors.map(r);
            else if (i.code === `invalid_return_type`) r(i.returnTypeError);
            else if (i.code === `invalid_arguments`) r(i.argumentsError);
            else if (i.path.length === 0) n._errors.push(t(i));
            else {
              let e = n,
                r = 0;
              for (; r < i.path.length;) {
                let n = i.path[r];
                (r === i.path.length - 1
                  ? ((e[n] = e[n] || { _errors: [] }), e[n]._errors.push(t(i)))
                  : (e[n] = e[n] || { _errors: [] }),
                  (e = e[n]),
                  r++);
              }
            }
        };
      return (r(this), n);
    }
    static assert(t) {
      if (!(t instanceof e)) throw Error(`Not a ZodError: ${t}`);
    }
    toString() {
      return this.message;
    }
    get message() {
      return JSON.stringify(this.issues, d.jsonStringifyReplacer, 2);
    }
    get isEmpty() {
      return this.issues.length === 0;
    }
    flatten(e = (e) => e.message) {
      let t = {},
        n = [];
      for (let r of this.issues)
        if (r.path.length > 0) {
          let n = r.path[0];
          ((t[n] = t[n] || []), t[n].push(e(r)));
        } else n.push(e(r));
      return { formErrors: n, fieldErrors: t };
    }
    get formErrors() {
      return this.flatten();
    }
  };
g.create = (e) => new g(e);
var _ = (e, t) => {
    let n;
    switch (e.code) {
      case h.invalid_type:
        n =
          e.received === p.undefined
            ? `Required`
            : `Expected ${e.expected}, received ${e.received}`;
        break;
      case h.invalid_literal:
        n = `Invalid literal value, expected ${JSON.stringify(e.expected, d.jsonStringifyReplacer)}`;
        break;
      case h.unrecognized_keys:
        n = `Unrecognized key(s) in object: ${d.joinValues(e.keys, `, `)}`;
        break;
      case h.invalid_union:
        n = `Invalid input`;
        break;
      case h.invalid_union_discriminator:
        n = `Invalid discriminator value. Expected ${d.joinValues(e.options)}`;
        break;
      case h.invalid_enum_value:
        n = `Invalid enum value. Expected ${d.joinValues(e.options)}, received '${e.received}'`;
        break;
      case h.invalid_arguments:
        n = `Invalid function arguments`;
        break;
      case h.invalid_return_type:
        n = `Invalid function return type`;
        break;
      case h.invalid_date:
        n = `Invalid date`;
        break;
      case h.invalid_string:
        typeof e.validation == `object`
          ? `includes` in e.validation
            ? ((n = `Invalid input: must include "${e.validation.includes}"`),
              typeof e.validation.position == `number` &&
                (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`))
            : `startsWith` in e.validation
              ? (n = `Invalid input: must start with "${e.validation.startsWith}"`)
              : `endsWith` in e.validation
                ? (n = `Invalid input: must end with "${e.validation.endsWith}"`)
                : d.assertNever(e.validation)
          : (n =
              e.validation === `regex` ? `Invalid` : `Invalid ${e.validation}`);
        break;
      case h.too_small:
        n =
          e.type === `array`
            ? `Array must contain ${e.exact ? `exactly` : e.inclusive ? `at least` : `more than`} ${e.minimum} element(s)`
            : e.type === `string`
              ? `String must contain ${e.exact ? `exactly` : e.inclusive ? `at least` : `over`} ${e.minimum} character(s)`
              : e.type === `number` || e.type === `bigint`
                ? `Number must be ${e.exact ? `exactly equal to ` : e.inclusive ? `greater than or equal to ` : `greater than `}${e.minimum}`
                : e.type === `date`
                  ? `Date must be ${e.exact ? `exactly equal to ` : e.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(e.minimum))}`
                  : `Invalid input`;
        break;
      case h.too_big:
        n =
          e.type === `array`
            ? `Array must contain ${e.exact ? `exactly` : e.inclusive ? `at most` : `less than`} ${e.maximum} element(s)`
            : e.type === `string`
              ? `String must contain ${e.exact ? `exactly` : e.inclusive ? `at most` : `under`} ${e.maximum} character(s)`
              : e.type === `number`
                ? `Number must be ${e.exact ? `exactly` : e.inclusive ? `less than or equal to` : `less than`} ${e.maximum}`
                : e.type === `bigint`
                  ? `BigInt must be ${e.exact ? `exactly` : e.inclusive ? `less than or equal to` : `less than`} ${e.maximum}`
                  : e.type === `date`
                    ? `Date must be ${e.exact ? `exactly` : e.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(e.maximum))}`
                    : `Invalid input`;
        break;
      case h.custom:
        n = `Invalid input`;
        break;
      case h.invalid_intersection_types:
        n = `Intersection results could not be merged`;
        break;
      case h.not_multiple_of:
        n = `Number must be a multiple of ${e.multipleOf}`;
        break;
      case h.not_finite:
        n = `Number must be finite`;
        break;
      default:
        ((n = t.defaultError), d.assertNever(e));
    }
    return { message: n };
  },
  te = _;
function ne() {
  return te;
}
var v = (e) => {
  let { data: t, path: n, errorMaps: r, issueData: i } = e,
    a = [...n, ...(i.path || [])],
    o = { ...i, path: a };
  if (i.message !== void 0) return { ...i, path: a, message: i.message };
  let s = ``,
    c = r
      .filter((e) => !!e)
      .slice()
      .reverse();
  for (let e of c) s = e(o, { data: t, defaultError: s }).message;
  return { ...i, path: a, message: s };
};
function y(e, t) {
  let n = ne(),
    r = v({
      issueData: t,
      data: e.data,
      path: e.path,
      errorMaps: [
        e.common.contextualErrorMap,
        e.schemaErrorMap,
        n,
        n === _ ? void 0 : _,
      ].filter((e) => !!e),
    });
  e.common.issues.push(r);
}
var b = class e {
    constructor() {
      this.value = `valid`;
    }
    dirty() {
      this.value === `valid` && (this.value = `dirty`);
    }
    abort() {
      this.value !== `aborted` && (this.value = `aborted`);
    }
    static mergeArray(e, t) {
      let n = [];
      for (let r of t) {
        if (r.status === `aborted`) return x;
        (r.status === `dirty` && e.dirty(), n.push(r.value));
      }
      return { status: e.value, value: n };
    }
    static async mergeObjectAsync(t, n) {
      let r = [];
      for (let e of n) {
        let t = await e.key,
          n = await e.value;
        r.push({ key: t, value: n });
      }
      return e.mergeObjectSync(t, r);
    }
    static mergeObjectSync(e, t) {
      let n = {};
      for (let r of t) {
        let { key: t, value: i } = r;
        if (t.status === `aborted` || i.status === `aborted`) return x;
        (t.status === `dirty` && e.dirty(),
          i.status === `dirty` && e.dirty(),
          t.value !== `__proto__` &&
            (i.value !== void 0 || r.alwaysSet) &&
            (n[t.value] = i.value));
      }
      return { status: e.value, value: n };
    }
  },
  x = Object.freeze({ status: `aborted` }),
  S = (e) => ({ status: `dirty`, value: e }),
  C = (e) => ({ status: `valid`, value: e }),
  re = (e) => e.status === `aborted`,
  w = (e) => e.status === `dirty`,
  T = (e) => e.status === `valid`,
  E = (e) => typeof Promise < `u` && e instanceof Promise,
  D;
(function (e) {
  ((e.errToObj = (e) => (typeof e == `string` ? { message: e } : e || {})),
    (e.toString = (e) => (typeof e == `string` ? e : e?.message)));
})((D ||= {}));
var O = class {
    constructor(e, t, n, r) {
      ((this._cachedPath = []),
        (this.parent = e),
        (this.data = t),
        (this._path = n),
        (this._key = r));
    }
    get path() {
      return (
        this._cachedPath.length ||
          (Array.isArray(this._key)
            ? this._cachedPath.push(...this._path, ...this._key)
            : this._cachedPath.push(...this._path, this._key)),
        this._cachedPath
      );
    }
  },
  k = (e, t) => {
    if (T(t)) return { success: !0, data: t.value };
    if (!e.common.issues.length)
      throw Error(`Validation failed but no issues detected.`);
    return {
      success: !1,
      get error() {
        if (this._error) return this._error;
        let t = new g(e.common.issues);
        return ((this._error = t), this._error);
      },
    };
  };
function A(e) {
  if (!e) return {};
  let {
    errorMap: t,
    invalid_type_error: n,
    required_error: r,
    description: i,
  } = e;
  if (t && (n || r))
    throw Error(
      `Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`,
    );
  return t
    ? { errorMap: t, description: i }
    : {
        errorMap: (t, i) => {
          let { message: a } = e;
          return t.code === `invalid_enum_value`
            ? { message: a ?? i.defaultError }
            : i.data === void 0
              ? { message: a ?? r ?? i.defaultError }
              : t.code === `invalid_type`
                ? { message: a ?? n ?? i.defaultError }
                : { message: i.defaultError };
        },
        description: i,
      };
}
var j = class {
    get description() {
      return this._def.description;
    }
    _getType(e) {
      return m(e.data);
    }
    _getOrReturnCtx(e, t) {
      return (
        t || {
          common: e.parent.common,
          data: e.data,
          parsedType: m(e.data),
          schemaErrorMap: this._def.errorMap,
          path: e.path,
          parent: e.parent,
        }
      );
    }
    _processInputParams(e) {
      return {
        status: new b(),
        ctx: {
          common: e.parent.common,
          data: e.data,
          parsedType: m(e.data),
          schemaErrorMap: this._def.errorMap,
          path: e.path,
          parent: e.parent,
        },
      };
    }
    _parseSync(e) {
      let t = this._parse(e);
      if (E(t)) throw Error(`Synchronous parse encountered promise.`);
      return t;
    }
    _parseAsync(e) {
      let t = this._parse(e);
      return Promise.resolve(t);
    }
    parse(e, t) {
      let n = this.safeParse(e, t);
      if (n.success) return n.data;
      throw n.error;
    }
    safeParse(e, t) {
      let n = {
        common: {
          issues: [],
          async: t?.async ?? !1,
          contextualErrorMap: t?.errorMap,
        },
        path: t?.path || [],
        schemaErrorMap: this._def.errorMap,
        parent: null,
        data: e,
        parsedType: m(e),
      };
      return k(n, this._parseSync({ data: e, path: n.path, parent: n }));
    }
    "~validate"(e) {
      let t = {
        common: { issues: [], async: !!this[`~standard`].async },
        path: [],
        schemaErrorMap: this._def.errorMap,
        parent: null,
        data: e,
        parsedType: m(e),
      };
      if (!this[`~standard`].async)
        try {
          let n = this._parseSync({ data: e, path: [], parent: t });
          return T(n) ? { value: n.value } : { issues: t.common.issues };
        } catch (e) {
          (e?.message?.toLowerCase()?.includes(`encountered`) &&
            (this[`~standard`].async = !0),
            (t.common = { issues: [], async: !0 }));
        }
      return this._parseAsync({ data: e, path: [], parent: t }).then((e) =>
        T(e) ? { value: e.value } : { issues: t.common.issues },
      );
    }
    async parseAsync(e, t) {
      let n = await this.safeParseAsync(e, t);
      if (n.success) return n.data;
      throw n.error;
    }
    async safeParseAsync(e, t) {
      let n = {
          common: { issues: [], contextualErrorMap: t?.errorMap, async: !0 },
          path: t?.path || [],
          schemaErrorMap: this._def.errorMap,
          parent: null,
          data: e,
          parsedType: m(e),
        },
        r = this._parse({ data: e, path: n.path, parent: n });
      return k(n, await (E(r) ? r : Promise.resolve(r)));
    }
    refine(e, t) {
      let n = (e) =>
        typeof t == `string` || t === void 0
          ? { message: t }
          : typeof t == `function`
            ? t(e)
            : t;
      return this._refinement((t, r) => {
        let i = e(t),
          a = () => r.addIssue({ code: h.custom, ...n(t) });
        return typeof Promise < `u` && i instanceof Promise
          ? i.then((e) => (e ? !0 : (a(), !1)))
          : i
            ? !0
            : (a(), !1);
      });
    }
    refinement(e, t) {
      return this._refinement((n, r) =>
        e(n) ? !0 : (r.addIssue(typeof t == `function` ? t(n, r) : t), !1),
      );
    }
    _refinement(e) {
      return new W({
        schema: this,
        typeName: q.ZodEffects,
        effect: { type: `refinement`, refinement: e },
      });
    }
    superRefine(e) {
      return this._refinement(e);
    }
    constructor(e) {
      ((this.spa = this.safeParseAsync),
        (this._def = e),
        (this.parse = this.parse.bind(this)),
        (this.safeParse = this.safeParse.bind(this)),
        (this.parseAsync = this.parseAsync.bind(this)),
        (this.safeParseAsync = this.safeParseAsync.bind(this)),
        (this.spa = this.spa.bind(this)),
        (this.refine = this.refine.bind(this)),
        (this.refinement = this.refinement.bind(this)),
        (this.superRefine = this.superRefine.bind(this)),
        (this.optional = this.optional.bind(this)),
        (this.nullable = this.nullable.bind(this)),
        (this.nullish = this.nullish.bind(this)),
        (this.array = this.array.bind(this)),
        (this.promise = this.promise.bind(this)),
        (this.or = this.or.bind(this)),
        (this.and = this.and.bind(this)),
        (this.transform = this.transform.bind(this)),
        (this.brand = this.brand.bind(this)),
        (this.default = this.default.bind(this)),
        (this.catch = this.catch.bind(this)),
        (this.describe = this.describe.bind(this)),
        (this.pipe = this.pipe.bind(this)),
        (this.readonly = this.readonly.bind(this)),
        (this.isNullable = this.isNullable.bind(this)),
        (this.isOptional = this.isOptional.bind(this)),
        (this[`~standard`] = {
          version: 1,
          vendor: `zod`,
          validate: (e) => this[`~validate`](e),
        }));
    }
    optional() {
      return G.create(this, this._def);
    }
    nullable() {
      return K.create(this, this._def);
    }
    nullish() {
      return this.nullable().optional();
    }
    array() {
      return Me.create(this);
    }
    promise() {
      return qe.create(this, this._def);
    }
    or(e) {
      return Pe.create([this, e], this._def);
    }
    and(e) {
      return Le.create(this, e, this._def);
    }
    transform(e) {
      return new W({
        ...A(this._def),
        schema: this,
        typeName: q.ZodEffects,
        effect: { type: `transform`, transform: e },
      });
    }
    default(e) {
      let t = typeof e == `function` ? e : () => e;
      return new Je({
        ...A(this._def),
        innerType: this,
        defaultValue: t,
        typeName: q.ZodDefault,
      });
    }
    brand() {
      return new Ze({ typeName: q.ZodBranded, type: this, ...A(this._def) });
    }
    catch(e) {
      let t = typeof e == `function` ? e : () => e;
      return new Ye({
        ...A(this._def),
        innerType: this,
        catchValue: t,
        typeName: q.ZodCatch,
      });
    }
    describe(e) {
      let t = this.constructor;
      return new t({ ...this._def, description: e });
    }
    pipe(e) {
      return Qe.create(this, e);
    }
    readonly() {
      return $e.create(this);
    }
    isOptional() {
      return this.safeParse(void 0).success;
    }
    isNullable() {
      return this.safeParse(null).success;
    }
  },
  M = /^c[^\s-]{8,}$/i,
  ie = /^[0-9a-z]+$/,
  ae = /^[0-9A-HJKMNP-TV-Z]{26}$/i,
  oe =
    /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
  se = /^[a-z0-9_-]{21}$/i,
  ce = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,
  le =
    /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
  ue =
    /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,
  de = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`,
  fe,
  N =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  pe =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
  me =
    /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,
  P =
    /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  F = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
  he = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
  ge = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`,
  _e = RegExp(`^${ge}$`);
function ve(e) {
  let t = `[0-5]\\d`;
  e.precision
    ? (t = `${t}\\.\\d{${e.precision}}`)
    : (e.precision ?? (t = `${t}(\\.\\d+)?`));
  let n = e.precision ? `+` : `?`;
  return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${n}`;
}
function ye(e) {
  return RegExp(`^${ve(e)}$`);
}
function be(e) {
  let t = `${ge}T${ve(e)}`,
    n = [];
  return (
    n.push(e.local ? `Z?` : `Z`),
    e.offset && n.push(`([+-]\\d{2}:?\\d{2})`),
    (t = `${t}(${n.join(`|`)})`),
    RegExp(`^${t}$`)
  );
}
function I(e, t) {
  return !!(
    ((t === `v4` || !t) && N.test(e)) ||
    ((t === `v6` || !t) && me.test(e))
  );
}
function xe(e, t) {
  if (!ce.test(e)) return !1;
  try {
    let [n] = e.split(`.`);
    if (!n) return !1;
    let r = n
        .replace(/-/g, `+`)
        .replace(/_/g, `/`)
        .padEnd(n.length + ((4 - (n.length % 4)) % 4), `=`),
      i = JSON.parse(atob(r));
    return !(
      typeof i != `object` ||
      !i ||
      (`typ` in i && i?.typ !== `JWT`) ||
      !i.alg ||
      (t && i.alg !== t)
    );
  } catch {
    return !1;
  }
}
function L(e, t) {
  return !!(
    ((t === `v4` || !t) && pe.test(e)) ||
    ((t === `v6` || !t) && P.test(e))
  );
}
var Se = class e extends j {
  _parse(e) {
    if (
      (this._def.coerce && (e.data = String(e.data)),
      this._getType(e) !== p.string)
    ) {
      let t = this._getOrReturnCtx(e);
      return (
        y(t, {
          code: h.invalid_type,
          expected: p.string,
          received: t.parsedType,
        }),
        x
      );
    }
    let t = new b(),
      n;
    for (let r of this._def.checks)
      if (r.kind === `min`)
        e.data.length < r.value &&
          ((n = this._getOrReturnCtx(e, n)),
          y(n, {
            code: h.too_small,
            minimum: r.value,
            type: `string`,
            inclusive: !0,
            exact: !1,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `max`)
        e.data.length > r.value &&
          ((n = this._getOrReturnCtx(e, n)),
          y(n, {
            code: h.too_big,
            maximum: r.value,
            type: `string`,
            inclusive: !0,
            exact: !1,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `length`) {
        let i = e.data.length > r.value,
          a = e.data.length < r.value;
        (i || a) &&
          ((n = this._getOrReturnCtx(e, n)),
          i
            ? y(n, {
                code: h.too_big,
                maximum: r.value,
                type: `string`,
                inclusive: !0,
                exact: !0,
                message: r.message,
              })
            : a &&
              y(n, {
                code: h.too_small,
                minimum: r.value,
                type: `string`,
                inclusive: !0,
                exact: !0,
                message: r.message,
              }),
          t.dirty());
      } else if (r.kind === `email`)
        ue.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          y(n, {
            validation: `email`,
            code: h.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `emoji`)
        ((fe ||= new RegExp(de, `u`)),
          fe.test(e.data) ||
            ((n = this._getOrReturnCtx(e, n)),
            y(n, {
              validation: `emoji`,
              code: h.invalid_string,
              message: r.message,
            }),
            t.dirty()));
      else if (r.kind === `uuid`)
        oe.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          y(n, {
            validation: `uuid`,
            code: h.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `nanoid`)
        se.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          y(n, {
            validation: `nanoid`,
            code: h.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `cuid`)
        M.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          y(n, {
            validation: `cuid`,
            code: h.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `cuid2`)
        ie.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          y(n, {
            validation: `cuid2`,
            code: h.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `ulid`)
        ae.test(e.data) ||
          ((n = this._getOrReturnCtx(e, n)),
          y(n, {
            validation: `ulid`,
            code: h.invalid_string,
            message: r.message,
          }),
          t.dirty());
      else if (r.kind === `url`)
        try {
          new URL(e.data);
        } catch {
          ((n = this._getOrReturnCtx(e, n)),
            y(n, {
              validation: `url`,
              code: h.invalid_string,
              message: r.message,
            }),
            t.dirty());
        }
      else
        r.kind === `regex`
          ? ((r.regex.lastIndex = 0),
            r.regex.test(e.data) ||
              ((n = this._getOrReturnCtx(e, n)),
              y(n, {
                validation: `regex`,
                code: h.invalid_string,
                message: r.message,
              }),
              t.dirty()))
          : r.kind === `trim`
            ? (e.data = e.data.trim())
            : r.kind === `includes`
              ? e.data.includes(r.value, r.position) ||
                ((n = this._getOrReturnCtx(e, n)),
                y(n, {
                  code: h.invalid_string,
                  validation: { includes: r.value, position: r.position },
                  message: r.message,
                }),
                t.dirty())
              : r.kind === `toLowerCase`
                ? (e.data = e.data.toLowerCase())
                : r.kind === `toUpperCase`
                  ? (e.data = e.data.toUpperCase())
                  : r.kind === `startsWith`
                    ? e.data.startsWith(r.value) ||
                      ((n = this._getOrReturnCtx(e, n)),
                      y(n, {
                        code: h.invalid_string,
                        validation: { startsWith: r.value },
                        message: r.message,
                      }),
                      t.dirty())
                    : r.kind === `endsWith`
                      ? e.data.endsWith(r.value) ||
                        ((n = this._getOrReturnCtx(e, n)),
                        y(n, {
                          code: h.invalid_string,
                          validation: { endsWith: r.value },
                          message: r.message,
                        }),
                        t.dirty())
                      : r.kind === `datetime`
                        ? be(r).test(e.data) ||
                          ((n = this._getOrReturnCtx(e, n)),
                          y(n, {
                            code: h.invalid_string,
                            validation: `datetime`,
                            message: r.message,
                          }),
                          t.dirty())
                        : r.kind === `date`
                          ? _e.test(e.data) ||
                            ((n = this._getOrReturnCtx(e, n)),
                            y(n, {
                              code: h.invalid_string,
                              validation: `date`,
                              message: r.message,
                            }),
                            t.dirty())
                          : r.kind === `time`
                            ? ye(r).test(e.data) ||
                              ((n = this._getOrReturnCtx(e, n)),
                              y(n, {
                                code: h.invalid_string,
                                validation: `time`,
                                message: r.message,
                              }),
                              t.dirty())
                            : r.kind === `duration`
                              ? le.test(e.data) ||
                                ((n = this._getOrReturnCtx(e, n)),
                                y(n, {
                                  validation: `duration`,
                                  code: h.invalid_string,
                                  message: r.message,
                                }),
                                t.dirty())
                              : r.kind === `ip`
                                ? I(e.data, r.version) ||
                                  ((n = this._getOrReturnCtx(e, n)),
                                  y(n, {
                                    validation: `ip`,
                                    code: h.invalid_string,
                                    message: r.message,
                                  }),
                                  t.dirty())
                                : r.kind === `jwt`
                                  ? xe(e.data, r.alg) ||
                                    ((n = this._getOrReturnCtx(e, n)),
                                    y(n, {
                                      validation: `jwt`,
                                      code: h.invalid_string,
                                      message: r.message,
                                    }),
                                    t.dirty())
                                  : r.kind === `cidr`
                                    ? L(e.data, r.version) ||
                                      ((n = this._getOrReturnCtx(e, n)),
                                      y(n, {
                                        validation: `cidr`,
                                        code: h.invalid_string,
                                        message: r.message,
                                      }),
                                      t.dirty())
                                    : r.kind === `base64`
                                      ? F.test(e.data) ||
                                        ((n = this._getOrReturnCtx(e, n)),
                                        y(n, {
                                          validation: `base64`,
                                          code: h.invalid_string,
                                          message: r.message,
                                        }),
                                        t.dirty())
                                      : r.kind === `base64url`
                                        ? he.test(e.data) ||
                                          ((n = this._getOrReturnCtx(e, n)),
                                          y(n, {
                                            validation: `base64url`,
                                            code: h.invalid_string,
                                            message: r.message,
                                          }),
                                          t.dirty())
                                        : d.assertNever(r);
    return { status: t.value, value: e.data };
  }
  _regex(e, t, n) {
    return this.refinement((t) => e.test(t), {
      validation: t,
      code: h.invalid_string,
      ...D.errToObj(n),
    });
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  email(e) {
    return this._addCheck({ kind: `email`, ...D.errToObj(e) });
  }
  url(e) {
    return this._addCheck({ kind: `url`, ...D.errToObj(e) });
  }
  emoji(e) {
    return this._addCheck({ kind: `emoji`, ...D.errToObj(e) });
  }
  uuid(e) {
    return this._addCheck({ kind: `uuid`, ...D.errToObj(e) });
  }
  nanoid(e) {
    return this._addCheck({ kind: `nanoid`, ...D.errToObj(e) });
  }
  cuid(e) {
    return this._addCheck({ kind: `cuid`, ...D.errToObj(e) });
  }
  cuid2(e) {
    return this._addCheck({ kind: `cuid2`, ...D.errToObj(e) });
  }
  ulid(e) {
    return this._addCheck({ kind: `ulid`, ...D.errToObj(e) });
  }
  base64(e) {
    return this._addCheck({ kind: `base64`, ...D.errToObj(e) });
  }
  base64url(e) {
    return this._addCheck({ kind: `base64url`, ...D.errToObj(e) });
  }
  jwt(e) {
    return this._addCheck({ kind: `jwt`, ...D.errToObj(e) });
  }
  ip(e) {
    return this._addCheck({ kind: `ip`, ...D.errToObj(e) });
  }
  cidr(e) {
    return this._addCheck({ kind: `cidr`, ...D.errToObj(e) });
  }
  datetime(e) {
    return typeof e == `string`
      ? this._addCheck({
          kind: `datetime`,
          precision: null,
          offset: !1,
          local: !1,
          message: e,
        })
      : this._addCheck({
          kind: `datetime`,
          precision: e?.precision === void 0 ? null : e?.precision,
          offset: e?.offset ?? !1,
          local: e?.local ?? !1,
          ...D.errToObj(e?.message),
        });
  }
  date(e) {
    return this._addCheck({ kind: `date`, message: e });
  }
  time(e) {
    return typeof e == `string`
      ? this._addCheck({ kind: `time`, precision: null, message: e })
      : this._addCheck({
          kind: `time`,
          precision: e?.precision === void 0 ? null : e?.precision,
          ...D.errToObj(e?.message),
        });
  }
  duration(e) {
    return this._addCheck({ kind: `duration`, ...D.errToObj(e) });
  }
  regex(e, t) {
    return this._addCheck({ kind: `regex`, regex: e, ...D.errToObj(t) });
  }
  includes(e, t) {
    return this._addCheck({
      kind: `includes`,
      value: e,
      position: t?.position,
      ...D.errToObj(t?.message),
    });
  }
  startsWith(e, t) {
    return this._addCheck({ kind: `startsWith`, value: e, ...D.errToObj(t) });
  }
  endsWith(e, t) {
    return this._addCheck({ kind: `endsWith`, value: e, ...D.errToObj(t) });
  }
  min(e, t) {
    return this._addCheck({ kind: `min`, value: e, ...D.errToObj(t) });
  }
  max(e, t) {
    return this._addCheck({ kind: `max`, value: e, ...D.errToObj(t) });
  }
  length(e, t) {
    return this._addCheck({ kind: `length`, value: e, ...D.errToObj(t) });
  }
  nonempty(e) {
    return this.min(1, D.errToObj(e));
  }
  trim() {
    return new e({
      ...this._def,
      checks: [...this._def.checks, { kind: `trim` }],
    });
  }
  toLowerCase() {
    return new e({
      ...this._def,
      checks: [...this._def.checks, { kind: `toLowerCase` }],
    });
  }
  toUpperCase() {
    return new e({
      ...this._def,
      checks: [...this._def.checks, { kind: `toUpperCase` }],
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((e) => e.kind === `datetime`);
  }
  get isDate() {
    return !!this._def.checks.find((e) => e.kind === `date`);
  }
  get isTime() {
    return !!this._def.checks.find((e) => e.kind === `time`);
  }
  get isDuration() {
    return !!this._def.checks.find((e) => e.kind === `duration`);
  }
  get isEmail() {
    return !!this._def.checks.find((e) => e.kind === `email`);
  }
  get isURL() {
    return !!this._def.checks.find((e) => e.kind === `url`);
  }
  get isEmoji() {
    return !!this._def.checks.find((e) => e.kind === `emoji`);
  }
  get isUUID() {
    return !!this._def.checks.find((e) => e.kind === `uuid`);
  }
  get isNANOID() {
    return !!this._def.checks.find((e) => e.kind === `nanoid`);
  }
  get isCUID() {
    return !!this._def.checks.find((e) => e.kind === `cuid`);
  }
  get isCUID2() {
    return !!this._def.checks.find((e) => e.kind === `cuid2`);
  }
  get isULID() {
    return !!this._def.checks.find((e) => e.kind === `ulid`);
  }
  get isIP() {
    return !!this._def.checks.find((e) => e.kind === `ip`);
  }
  get isCIDR() {
    return !!this._def.checks.find((e) => e.kind === `cidr`);
  }
  get isBase64() {
    return !!this._def.checks.find((e) => e.kind === `base64`);
  }
  get isBase64url() {
    return !!this._def.checks.find((e) => e.kind === `base64url`);
  }
  get minLength() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxLength() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e;
  }
};
Se.create = (e) =>
  new Se({
    checks: [],
    typeName: q.ZodString,
    coerce: e?.coerce ?? !1,
    ...A(e),
  });
function Ce(e, t) {
  let n = (e.toString().split(`.`)[1] || ``).length,
    r = (t.toString().split(`.`)[1] || ``).length,
    i = n > r ? n : r;
  return (
    (Number.parseInt(e.toFixed(i).replace(`.`, ``)) %
      Number.parseInt(t.toFixed(i).replace(`.`, ``))) /
    10 ** i
  );
}
var we = class e extends j {
  constructor() {
    (super(...arguments),
      (this.min = this.gte),
      (this.max = this.lte),
      (this.step = this.multipleOf));
  }
  _parse(e) {
    if (
      (this._def.coerce && (e.data = Number(e.data)),
      this._getType(e) !== p.number)
    ) {
      let t = this._getOrReturnCtx(e);
      return (
        y(t, {
          code: h.invalid_type,
          expected: p.number,
          received: t.parsedType,
        }),
        x
      );
    }
    let t,
      n = new b();
    for (let r of this._def.checks)
      r.kind === `int`
        ? d.isInteger(e.data) ||
          ((t = this._getOrReturnCtx(e, t)),
          y(t, {
            code: h.invalid_type,
            expected: `integer`,
            received: `float`,
            message: r.message,
          }),
          n.dirty())
        : r.kind === `min`
          ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
            ((t = this._getOrReturnCtx(e, t)),
            y(t, {
              code: h.too_small,
              minimum: r.value,
              type: `number`,
              inclusive: r.inclusive,
              exact: !1,
              message: r.message,
            }),
            n.dirty())
          : r.kind === `max`
            ? (r.inclusive ? e.data > r.value : e.data >= r.value) &&
              ((t = this._getOrReturnCtx(e, t)),
              y(t, {
                code: h.too_big,
                maximum: r.value,
                type: `number`,
                inclusive: r.inclusive,
                exact: !1,
                message: r.message,
              }),
              n.dirty())
            : r.kind === `multipleOf`
              ? Ce(e.data, r.value) !== 0 &&
                ((t = this._getOrReturnCtx(e, t)),
                y(t, {
                  code: h.not_multiple_of,
                  multipleOf: r.value,
                  message: r.message,
                }),
                n.dirty())
              : r.kind === `finite`
                ? Number.isFinite(e.data) ||
                  ((t = this._getOrReturnCtx(e, t)),
                  y(t, { code: h.not_finite, message: r.message }),
                  n.dirty())
                : d.assertNever(r);
    return { status: n.value, value: e.data };
  }
  gte(e, t) {
    return this.setLimit(`min`, e, !0, D.toString(t));
  }
  gt(e, t) {
    return this.setLimit(`min`, e, !1, D.toString(t));
  }
  lte(e, t) {
    return this.setLimit(`max`, e, !0, D.toString(t));
  }
  lt(e, t) {
    return this.setLimit(`max`, e, !1, D.toString(t));
  }
  setLimit(t, n, r, i) {
    return new e({
      ...this._def,
      checks: [
        ...this._def.checks,
        { kind: t, value: n, inclusive: r, message: D.toString(i) },
      ],
    });
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  int(e) {
    return this._addCheck({ kind: `int`, message: D.toString(e) });
  }
  positive(e) {
    return this._addCheck({
      kind: `min`,
      value: 0,
      inclusive: !1,
      message: D.toString(e),
    });
  }
  negative(e) {
    return this._addCheck({
      kind: `max`,
      value: 0,
      inclusive: !1,
      message: D.toString(e),
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: `max`,
      value: 0,
      inclusive: !0,
      message: D.toString(e),
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: `min`,
      value: 0,
      inclusive: !0,
      message: D.toString(e),
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: `multipleOf`,
      value: e,
      message: D.toString(t),
    });
  }
  finite(e) {
    return this._addCheck({ kind: `finite`, message: D.toString(e) });
  }
  safe(e) {
    return this._addCheck({
      kind: `min`,
      inclusive: !0,
      value: -(2 ** 53 - 1),
      message: D.toString(e),
    })._addCheck({
      kind: `max`,
      inclusive: !0,
      value: 2 ** 53 - 1,
      message: D.toString(e),
    });
  }
  get minValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e;
  }
  get isInt() {
    return !!this._def.checks.find(
      (e) =>
        e.kind === `int` || (e.kind === `multipleOf` && d.isInteger(e.value)),
    );
  }
  get isFinite() {
    let e = null,
      t = null;
    for (let n of this._def.checks)
      if (n.kind === `finite` || n.kind === `int` || n.kind === `multipleOf`)
        return !0;
      else
        n.kind === `min`
          ? (t === null || n.value > t) && (t = n.value)
          : n.kind === `max` && (e === null || n.value < e) && (e = n.value);
    return Number.isFinite(t) && Number.isFinite(e);
  }
};
we.create = (e) =>
  new we({
    checks: [],
    typeName: q.ZodNumber,
    coerce: e?.coerce || !1,
    ...A(e),
  });
var Te = class e extends j {
  constructor() {
    (super(...arguments), (this.min = this.gte), (this.max = this.lte));
  }
  _parse(e) {
    if (this._def.coerce)
      try {
        e.data = BigInt(e.data);
      } catch {
        return this._getInvalidInput(e);
      }
    if (this._getType(e) !== p.bigint) return this._getInvalidInput(e);
    let t,
      n = new b();
    for (let r of this._def.checks)
      r.kind === `min`
        ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
          ((t = this._getOrReturnCtx(e, t)),
          y(t, {
            code: h.too_small,
            type: `bigint`,
            minimum: r.value,
            inclusive: r.inclusive,
            message: r.message,
          }),
          n.dirty())
        : r.kind === `max`
          ? (r.inclusive ? e.data > r.value : e.data >= r.value) &&
            ((t = this._getOrReturnCtx(e, t)),
            y(t, {
              code: h.too_big,
              type: `bigint`,
              maximum: r.value,
              inclusive: r.inclusive,
              message: r.message,
            }),
            n.dirty())
          : r.kind === `multipleOf`
            ? e.data % r.value !== BigInt(0) &&
              ((t = this._getOrReturnCtx(e, t)),
              y(t, {
                code: h.not_multiple_of,
                multipleOf: r.value,
                message: r.message,
              }),
              n.dirty())
            : d.assertNever(r);
    return { status: n.value, value: e.data };
  }
  _getInvalidInput(e) {
    let t = this._getOrReturnCtx(e);
    return (
      y(t, {
        code: h.invalid_type,
        expected: p.bigint,
        received: t.parsedType,
      }),
      x
    );
  }
  gte(e, t) {
    return this.setLimit(`min`, e, !0, D.toString(t));
  }
  gt(e, t) {
    return this.setLimit(`min`, e, !1, D.toString(t));
  }
  lte(e, t) {
    return this.setLimit(`max`, e, !0, D.toString(t));
  }
  lt(e, t) {
    return this.setLimit(`max`, e, !1, D.toString(t));
  }
  setLimit(t, n, r, i) {
    return new e({
      ...this._def,
      checks: [
        ...this._def.checks,
        { kind: t, value: n, inclusive: r, message: D.toString(i) },
      ],
    });
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  positive(e) {
    return this._addCheck({
      kind: `min`,
      value: BigInt(0),
      inclusive: !1,
      message: D.toString(e),
    });
  }
  negative(e) {
    return this._addCheck({
      kind: `max`,
      value: BigInt(0),
      inclusive: !1,
      message: D.toString(e),
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: `max`,
      value: BigInt(0),
      inclusive: !0,
      message: D.toString(e),
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: `min`,
      value: BigInt(0),
      inclusive: !0,
      message: D.toString(e),
    });
  }
  multipleOf(e, t) {
    return this._addCheck({
      kind: `multipleOf`,
      value: e,
      message: D.toString(t),
    });
  }
  get minValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e;
  }
};
Te.create = (e) =>
  new Te({
    checks: [],
    typeName: q.ZodBigInt,
    coerce: e?.coerce ?? !1,
    ...A(e),
  });
var Ee = class extends j {
  _parse(e) {
    if (
      (this._def.coerce && (e.data = !!e.data), this._getType(e) !== p.boolean)
    ) {
      let t = this._getOrReturnCtx(e);
      return (
        y(t, {
          code: h.invalid_type,
          expected: p.boolean,
          received: t.parsedType,
        }),
        x
      );
    }
    return C(e.data);
  }
};
Ee.create = (e) =>
  new Ee({ typeName: q.ZodBoolean, coerce: e?.coerce || !1, ...A(e) });
var R = class e extends j {
  _parse(e) {
    if (
      (this._def.coerce && (e.data = new Date(e.data)),
      this._getType(e) !== p.date)
    ) {
      let t = this._getOrReturnCtx(e);
      return (
        y(t, {
          code: h.invalid_type,
          expected: p.date,
          received: t.parsedType,
        }),
        x
      );
    }
    if (Number.isNaN(e.data.getTime()))
      return (y(this._getOrReturnCtx(e), { code: h.invalid_date }), x);
    let t = new b(),
      n;
    for (let r of this._def.checks)
      r.kind === `min`
        ? e.data.getTime() < r.value &&
          ((n = this._getOrReturnCtx(e, n)),
          y(n, {
            code: h.too_small,
            message: r.message,
            inclusive: !0,
            exact: !1,
            minimum: r.value,
            type: `date`,
          }),
          t.dirty())
        : r.kind === `max`
          ? e.data.getTime() > r.value &&
            ((n = this._getOrReturnCtx(e, n)),
            y(n, {
              code: h.too_big,
              message: r.message,
              inclusive: !0,
              exact: !1,
              maximum: r.value,
              type: `date`,
            }),
            t.dirty())
          : d.assertNever(r);
    return { status: t.value, value: new Date(e.data.getTime()) };
  }
  _addCheck(t) {
    return new e({ ...this._def, checks: [...this._def.checks, t] });
  }
  min(e, t) {
    return this._addCheck({
      kind: `min`,
      value: e.getTime(),
      message: D.toString(t),
    });
  }
  max(e, t) {
    return this._addCheck({
      kind: `max`,
      value: e.getTime(),
      message: D.toString(t),
    });
  }
  get minDate() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `min` && (e === null || t.value > e) && (e = t.value);
    return e == null ? null : new Date(e);
  }
  get maxDate() {
    let e = null;
    for (let t of this._def.checks)
      t.kind === `max` && (e === null || t.value < e) && (e = t.value);
    return e == null ? null : new Date(e);
  }
};
R.create = (e) =>
  new R({ checks: [], coerce: e?.coerce || !1, typeName: q.ZodDate, ...A(e) });
var z = class extends j {
  _parse(e) {
    if (this._getType(e) !== p.symbol) {
      let t = this._getOrReturnCtx(e);
      return (
        y(t, {
          code: h.invalid_type,
          expected: p.symbol,
          received: t.parsedType,
        }),
        x
      );
    }
    return C(e.data);
  }
};
z.create = (e) => new z({ typeName: q.ZodSymbol, ...A(e) });
var De = class extends j {
  _parse(e) {
    if (this._getType(e) !== p.undefined) {
      let t = this._getOrReturnCtx(e);
      return (
        y(t, {
          code: h.invalid_type,
          expected: p.undefined,
          received: t.parsedType,
        }),
        x
      );
    }
    return C(e.data);
  }
};
De.create = (e) => new De({ typeName: q.ZodUndefined, ...A(e) });
var Oe = class extends j {
  _parse(e) {
    if (this._getType(e) !== p.null) {
      let t = this._getOrReturnCtx(e);
      return (
        y(t, {
          code: h.invalid_type,
          expected: p.null,
          received: t.parsedType,
        }),
        x
      );
    }
    return C(e.data);
  }
};
Oe.create = (e) => new Oe({ typeName: q.ZodNull, ...A(e) });
var ke = class extends j {
  constructor() {
    (super(...arguments), (this._any = !0));
  }
  _parse(e) {
    return C(e.data);
  }
};
ke.create = (e) => new ke({ typeName: q.ZodAny, ...A(e) });
var Ae = class extends j {
  constructor() {
    (super(...arguments), (this._unknown = !0));
  }
  _parse(e) {
    return C(e.data);
  }
};
Ae.create = (e) => new Ae({ typeName: q.ZodUnknown, ...A(e) });
var B = class extends j {
  _parse(e) {
    let t = this._getOrReturnCtx(e);
    return (
      y(t, { code: h.invalid_type, expected: p.never, received: t.parsedType }),
      x
    );
  }
};
B.create = (e) => new B({ typeName: q.ZodNever, ...A(e) });
var je = class extends j {
  _parse(e) {
    if (this._getType(e) !== p.undefined) {
      let t = this._getOrReturnCtx(e);
      return (
        y(t, {
          code: h.invalid_type,
          expected: p.void,
          received: t.parsedType,
        }),
        x
      );
    }
    return C(e.data);
  }
};
je.create = (e) => new je({ typeName: q.ZodVoid, ...A(e) });
var Me = class e extends j {
  _parse(e) {
    let { ctx: t, status: n } = this._processInputParams(e),
      r = this._def;
    if (t.parsedType !== p.array)
      return (
        y(t, {
          code: h.invalid_type,
          expected: p.array,
          received: t.parsedType,
        }),
        x
      );
    if (r.exactLength !== null) {
      let e = t.data.length > r.exactLength.value,
        i = t.data.length < r.exactLength.value;
      (e || i) &&
        (y(t, {
          code: e ? h.too_big : h.too_small,
          minimum: i ? r.exactLength.value : void 0,
          maximum: e ? r.exactLength.value : void 0,
          type: `array`,
          inclusive: !0,
          exact: !0,
          message: r.exactLength.message,
        }),
        n.dirty());
    }
    if (
      (r.minLength !== null &&
        t.data.length < r.minLength.value &&
        (y(t, {
          code: h.too_small,
          minimum: r.minLength.value,
          type: `array`,
          inclusive: !0,
          exact: !1,
          message: r.minLength.message,
        }),
        n.dirty()),
      r.maxLength !== null &&
        t.data.length > r.maxLength.value &&
        (y(t, {
          code: h.too_big,
          maximum: r.maxLength.value,
          type: `array`,
          inclusive: !0,
          exact: !1,
          message: r.maxLength.message,
        }),
        n.dirty()),
      t.common.async)
    )
      return Promise.all(
        [...t.data].map((e, n) => r.type._parseAsync(new O(t, e, t.path, n))),
      ).then((e) => b.mergeArray(n, e));
    let i = [...t.data].map((e, n) =>
      r.type._parseSync(new O(t, e, t.path, n)),
    );
    return b.mergeArray(n, i);
  }
  get element() {
    return this._def.type;
  }
  min(t, n) {
    return new e({
      ...this._def,
      minLength: { value: t, message: D.toString(n) },
    });
  }
  max(t, n) {
    return new e({
      ...this._def,
      maxLength: { value: t, message: D.toString(n) },
    });
  }
  length(t, n) {
    return new e({
      ...this._def,
      exactLength: { value: t, message: D.toString(n) },
    });
  }
  nonempty(e) {
    return this.min(1, e);
  }
};
Me.create = (e, t) =>
  new Me({
    type: e,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: q.ZodArray,
    ...A(t),
  });
function Ne(e) {
  if (e instanceof V) {
    let t = {};
    for (let n in e.shape) {
      let r = e.shape[n];
      t[n] = G.create(Ne(r));
    }
    return new V({ ...e._def, shape: () => t });
  } else if (e instanceof Me) return new Me({ ...e._def, type: Ne(e.element) });
  else if (e instanceof G) return G.create(Ne(e.unwrap()));
  else if (e instanceof K) return K.create(Ne(e.unwrap()));
  else if (e instanceof U) return U.create(e.items.map((e) => Ne(e)));
  else return e;
}
var V = class e extends j {
  constructor() {
    (super(...arguments),
      (this._cached = null),
      (this.nonstrict = this.passthrough),
      (this.augment = this.extend));
  }
  _getCached() {
    if (this._cached !== null) return this._cached;
    let e = this._def.shape(),
      t = d.objectKeys(e);
    return ((this._cached = { shape: e, keys: t }), this._cached);
  }
  _parse(e) {
    if (this._getType(e) !== p.object) {
      let t = this._getOrReturnCtx(e);
      return (
        y(t, {
          code: h.invalid_type,
          expected: p.object,
          received: t.parsedType,
        }),
        x
      );
    }
    let { status: t, ctx: n } = this._processInputParams(e),
      { shape: r, keys: i } = this._getCached(),
      a = [];
    if (!(this._def.catchall instanceof B && this._def.unknownKeys === `strip`))
      for (let e in n.data) i.includes(e) || a.push(e);
    let o = [];
    for (let e of i) {
      let t = r[e],
        i = n.data[e];
      o.push({
        key: { status: `valid`, value: e },
        value: t._parse(new O(n, i, n.path, e)),
        alwaysSet: e in n.data,
      });
    }
    if (this._def.catchall instanceof B) {
      let e = this._def.unknownKeys;
      if (e === `passthrough`)
        for (let e of a)
          o.push({
            key: { status: `valid`, value: e },
            value: { status: `valid`, value: n.data[e] },
          });
      else if (e === `strict`)
        a.length > 0 &&
          (y(n, { code: h.unrecognized_keys, keys: a }), t.dirty());
      else if (e !== `strip`)
        throw Error(`Internal ZodObject error: invalid unknownKeys value.`);
    } else {
      let e = this._def.catchall;
      for (let t of a) {
        let r = n.data[t];
        o.push({
          key: { status: `valid`, value: t },
          value: e._parse(new O(n, r, n.path, t)),
          alwaysSet: t in n.data,
        });
      }
    }
    return n.common.async
      ? Promise.resolve()
          .then(async () => {
            let e = [];
            for (let t of o) {
              let n = await t.key,
                r = await t.value;
              e.push({ key: n, value: r, alwaysSet: t.alwaysSet });
            }
            return e;
          })
          .then((e) => b.mergeObjectSync(t, e))
      : b.mergeObjectSync(t, o);
  }
  get shape() {
    return this._def.shape();
  }
  strict(t) {
    return (
      D.errToObj,
      new e({
        ...this._def,
        unknownKeys: `strict`,
        ...(t === void 0
          ? {}
          : {
              errorMap: (e, n) => {
                let r = this._def.errorMap?.(e, n).message ?? n.defaultError;
                return e.code === `unrecognized_keys`
                  ? { message: D.errToObj(t).message ?? r }
                  : { message: r };
              },
            }),
      })
    );
  }
  strip() {
    return new e({ ...this._def, unknownKeys: `strip` });
  }
  passthrough() {
    return new e({ ...this._def, unknownKeys: `passthrough` });
  }
  extend(t) {
    return new e({
      ...this._def,
      shape: () => ({ ...this._def.shape(), ...t }),
    });
  }
  merge(t) {
    return new e({
      unknownKeys: t._def.unknownKeys,
      catchall: t._def.catchall,
      shape: () => ({ ...this._def.shape(), ...t._def.shape() }),
      typeName: q.ZodObject,
    });
  }
  setKey(e, t) {
    return this.augment({ [e]: t });
  }
  catchall(t) {
    return new e({ ...this._def, catchall: t });
  }
  pick(t) {
    let n = {};
    for (let e of d.objectKeys(t))
      t[e] && this.shape[e] && (n[e] = this.shape[e]);
    return new e({ ...this._def, shape: () => n });
  }
  omit(t) {
    let n = {};
    for (let e of d.objectKeys(this.shape)) t[e] || (n[e] = this.shape[e]);
    return new e({ ...this._def, shape: () => n });
  }
  deepPartial() {
    return Ne(this);
  }
  partial(t) {
    let n = {};
    for (let e of d.objectKeys(this.shape)) {
      let r = this.shape[e];
      t && !t[e] ? (n[e] = r) : (n[e] = r.optional());
    }
    return new e({ ...this._def, shape: () => n });
  }
  required(t) {
    let n = {};
    for (let e of d.objectKeys(this.shape))
      if (t && !t[e]) n[e] = this.shape[e];
      else {
        let t = this.shape[e];
        for (; t instanceof G;) t = t._def.innerType;
        n[e] = t;
      }
    return new e({ ...this._def, shape: () => n });
  }
  keyof() {
    return We(d.objectKeys(this.shape));
  }
};
((V.create = (e, t) =>
  new V({
    shape: () => e,
    unknownKeys: `strip`,
    catchall: B.create(),
    typeName: q.ZodObject,
    ...A(t),
  })),
  (V.strictCreate = (e, t) =>
    new V({
      shape: () => e,
      unknownKeys: `strict`,
      catchall: B.create(),
      typeName: q.ZodObject,
      ...A(t),
    })),
  (V.lazycreate = (e, t) =>
    new V({
      shape: e,
      unknownKeys: `strip`,
      catchall: B.create(),
      typeName: q.ZodObject,
      ...A(t),
    })));
var Pe = class extends j {
  _parse(e) {
    let { ctx: t } = this._processInputParams(e),
      n = this._def.options;
    function r(e) {
      for (let t of e) if (t.result.status === `valid`) return t.result;
      for (let n of e)
        if (n.result.status === `dirty`)
          return (t.common.issues.push(...n.ctx.common.issues), n.result);
      let n = e.map((e) => new g(e.ctx.common.issues));
      return (y(t, { code: h.invalid_union, unionErrors: n }), x);
    }
    if (t.common.async)
      return Promise.all(
        n.map(async (e) => {
          let n = { ...t, common: { ...t.common, issues: [] }, parent: null };
          return {
            result: await e._parseAsync({
              data: t.data,
              path: t.path,
              parent: n,
            }),
            ctx: n,
          };
        }),
      ).then(r);
    {
      let e,
        r = [];
      for (let i of n) {
        let n = { ...t, common: { ...t.common, issues: [] }, parent: null },
          a = i._parseSync({ data: t.data, path: t.path, parent: n });
        if (a.status === `valid`) return a;
        (a.status === `dirty` && !e && (e = { result: a, ctx: n }),
          n.common.issues.length && r.push(n.common.issues));
      }
      if (e) return (t.common.issues.push(...e.ctx.common.issues), e.result);
      let i = r.map((e) => new g(e));
      return (y(t, { code: h.invalid_union, unionErrors: i }), x);
    }
  }
  get options() {
    return this._def.options;
  }
};
Pe.create = (e, t) => new Pe({ options: e, typeName: q.ZodUnion, ...A(t) });
var H = (e) =>
    e instanceof He
      ? H(e.schema)
      : e instanceof W
        ? H(e.innerType())
        : e instanceof Ue
          ? [e.value]
          : e instanceof Ge
            ? e.options
            : e instanceof Ke
              ? d.objectValues(e.enum)
              : e instanceof Je
                ? H(e._def.innerType)
                : e instanceof De
                  ? [void 0]
                  : e instanceof Oe
                    ? [null]
                    : e instanceof G
                      ? [void 0, ...H(e.unwrap())]
                      : e instanceof K
                        ? [null, ...H(e.unwrap())]
                        : e instanceof Ze || e instanceof $e
                          ? H(e.unwrap())
                          : e instanceof Ye
                            ? H(e._def.innerType)
                            : [],
  Fe = class e extends j {
    _parse(e) {
      let { ctx: t } = this._processInputParams(e);
      if (t.parsedType !== p.object)
        return (
          y(t, {
            code: h.invalid_type,
            expected: p.object,
            received: t.parsedType,
          }),
          x
        );
      let n = this.discriminator,
        r = t.data[n],
        i = this.optionsMap.get(r);
      return i
        ? t.common.async
          ? i._parseAsync({ data: t.data, path: t.path, parent: t })
          : i._parseSync({ data: t.data, path: t.path, parent: t })
        : (y(t, {
            code: h.invalid_union_discriminator,
            options: Array.from(this.optionsMap.keys()),
            path: [n],
          }),
          x);
    }
    get discriminator() {
      return this._def.discriminator;
    }
    get options() {
      return this._def.options;
    }
    get optionsMap() {
      return this._def.optionsMap;
    }
    static create(t, n, r) {
      let i = new Map();
      for (let e of n) {
        let n = H(e.shape[t]);
        if (!n.length)
          throw Error(
            `A discriminator value for key \`${t}\` could not be extracted from all schema options`,
          );
        for (let r of n) {
          if (i.has(r))
            throw Error(
              `Discriminator property ${String(t)} has duplicate value ${String(r)}`,
            );
          i.set(r, e);
        }
      }
      return new e({
        typeName: q.ZodDiscriminatedUnion,
        discriminator: t,
        options: n,
        optionsMap: i,
        ...A(r),
      });
    }
  };
function Ie(e, t) {
  let n = m(e),
    r = m(t);
  if (e === t) return { valid: !0, data: e };
  if (n === p.object && r === p.object) {
    let n = d.objectKeys(t),
      r = d.objectKeys(e).filter((e) => n.indexOf(e) !== -1),
      i = { ...e, ...t };
    for (let n of r) {
      let r = Ie(e[n], t[n]);
      if (!r.valid) return { valid: !1 };
      i[n] = r.data;
    }
    return { valid: !0, data: i };
  } else if (n === p.array && r === p.array) {
    if (e.length !== t.length) return { valid: !1 };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r],
        a = t[r],
        o = Ie(i, a);
      if (!o.valid) return { valid: !1 };
      n.push(o.data);
    }
    return { valid: !0, data: n };
  } else if (n === p.date && r === p.date && +e == +t)
    return { valid: !0, data: e };
  else return { valid: !1 };
}
var Le = class extends j {
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e),
      r = (e, r) => {
        if (re(e) || re(r)) return x;
        let i = Ie(e.value, r.value);
        return i.valid
          ? ((w(e) || w(r)) && t.dirty(), { status: t.value, value: i.data })
          : (y(n, { code: h.invalid_intersection_types }), x);
      };
    return n.common.async
      ? Promise.all([
          this._def.left._parseAsync({ data: n.data, path: n.path, parent: n }),
          this._def.right._parseAsync({
            data: n.data,
            path: n.path,
            parent: n,
          }),
        ]).then(([e, t]) => r(e, t))
      : r(
          this._def.left._parseSync({ data: n.data, path: n.path, parent: n }),
          this._def.right._parseSync({ data: n.data, path: n.path, parent: n }),
        );
  }
};
Le.create = (e, t, n) =>
  new Le({ left: e, right: t, typeName: q.ZodIntersection, ...A(n) });
var U = class e extends j {
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== p.array)
      return (
        y(n, {
          code: h.invalid_type,
          expected: p.array,
          received: n.parsedType,
        }),
        x
      );
    if (n.data.length < this._def.items.length)
      return (
        y(n, {
          code: h.too_small,
          minimum: this._def.items.length,
          inclusive: !0,
          exact: !1,
          type: `array`,
        }),
        x
      );
    !this._def.rest &&
      n.data.length > this._def.items.length &&
      (y(n, {
        code: h.too_big,
        maximum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: `array`,
      }),
      t.dirty());
    let r = [...n.data]
      .map((e, t) => {
        let r = this._def.items[t] || this._def.rest;
        return r ? r._parse(new O(n, e, n.path, t)) : null;
      })
      .filter((e) => !!e);
    return n.common.async
      ? Promise.all(r).then((e) => b.mergeArray(t, e))
      : b.mergeArray(t, r);
  }
  get items() {
    return this._def.items;
  }
  rest(t) {
    return new e({ ...this._def, rest: t });
  }
};
U.create = (e, t) => {
  if (!Array.isArray(e))
    throw Error(`You must pass an array of schemas to z.tuple([ ... ])`);
  return new U({ items: e, typeName: q.ZodTuple, rest: null, ...A(t) });
};
var Re = class e extends j {
    get keySchema() {
      return this._def.keyType;
    }
    get valueSchema() {
      return this._def.valueType;
    }
    _parse(e) {
      let { status: t, ctx: n } = this._processInputParams(e);
      if (n.parsedType !== p.object)
        return (
          y(n, {
            code: h.invalid_type,
            expected: p.object,
            received: n.parsedType,
          }),
          x
        );
      let r = [],
        i = this._def.keyType,
        a = this._def.valueType;
      for (let e in n.data)
        r.push({
          key: i._parse(new O(n, e, n.path, e)),
          value: a._parse(new O(n, n.data[e], n.path, e)),
          alwaysSet: e in n.data,
        });
      return n.common.async
        ? b.mergeObjectAsync(t, r)
        : b.mergeObjectSync(t, r);
    }
    get element() {
      return this._def.valueType;
    }
    static create(t, n, r) {
      return n instanceof j
        ? new e({ keyType: t, valueType: n, typeName: q.ZodRecord, ...A(r) })
        : new e({
            keyType: Se.create(),
            valueType: t,
            typeName: q.ZodRecord,
            ...A(n),
          });
    }
  },
  ze = class extends j {
    get keySchema() {
      return this._def.keyType;
    }
    get valueSchema() {
      return this._def.valueType;
    }
    _parse(e) {
      let { status: t, ctx: n } = this._processInputParams(e);
      if (n.parsedType !== p.map)
        return (
          y(n, {
            code: h.invalid_type,
            expected: p.map,
            received: n.parsedType,
          }),
          x
        );
      let r = this._def.keyType,
        i = this._def.valueType,
        a = [...n.data.entries()].map(([e, t], a) => ({
          key: r._parse(new O(n, e, n.path, [a, `key`])),
          value: i._parse(new O(n, t, n.path, [a, `value`])),
        }));
      if (n.common.async) {
        let e = new Map();
        return Promise.resolve().then(async () => {
          for (let n of a) {
            let r = await n.key,
              i = await n.value;
            if (r.status === `aborted` || i.status === `aborted`) return x;
            ((r.status === `dirty` || i.status === `dirty`) && t.dirty(),
              e.set(r.value, i.value));
          }
          return { status: t.value, value: e };
        });
      } else {
        let e = new Map();
        for (let n of a) {
          let r = n.key,
            i = n.value;
          if (r.status === `aborted` || i.status === `aborted`) return x;
          ((r.status === `dirty` || i.status === `dirty`) && t.dirty(),
            e.set(r.value, i.value));
        }
        return { status: t.value, value: e };
      }
    }
  };
ze.create = (e, t, n) =>
  new ze({ valueType: t, keyType: e, typeName: q.ZodMap, ...A(n) });
var Be = class e extends j {
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== p.set)
      return (
        y(n, { code: h.invalid_type, expected: p.set, received: n.parsedType }),
        x
      );
    let r = this._def;
    (r.minSize !== null &&
      n.data.size < r.minSize.value &&
      (y(n, {
        code: h.too_small,
        minimum: r.minSize.value,
        type: `set`,
        inclusive: !0,
        exact: !1,
        message: r.minSize.message,
      }),
      t.dirty()),
      r.maxSize !== null &&
        n.data.size > r.maxSize.value &&
        (y(n, {
          code: h.too_big,
          maximum: r.maxSize.value,
          type: `set`,
          inclusive: !0,
          exact: !1,
          message: r.maxSize.message,
        }),
        t.dirty()));
    let i = this._def.valueType;
    function a(e) {
      let n = new Set();
      for (let r of e) {
        if (r.status === `aborted`) return x;
        (r.status === `dirty` && t.dirty(), n.add(r.value));
      }
      return { status: t.value, value: n };
    }
    let o = [...n.data.values()].map((e, t) =>
      i._parse(new O(n, e, n.path, t)),
    );
    return n.common.async ? Promise.all(o).then((e) => a(e)) : a(o);
  }
  min(t, n) {
    return new e({
      ...this._def,
      minSize: { value: t, message: D.toString(n) },
    });
  }
  max(t, n) {
    return new e({
      ...this._def,
      maxSize: { value: t, message: D.toString(n) },
    });
  }
  size(e, t) {
    return this.min(e, t).max(e, t);
  }
  nonempty(e) {
    return this.min(1, e);
  }
};
Be.create = (e, t) =>
  new Be({
    valueType: e,
    minSize: null,
    maxSize: null,
    typeName: q.ZodSet,
    ...A(t),
  });
var Ve = class e extends j {
    constructor() {
      (super(...arguments), (this.validate = this.implement));
    }
    _parse(e) {
      let { ctx: t } = this._processInputParams(e);
      if (t.parsedType !== p.function)
        return (
          y(t, {
            code: h.invalid_type,
            expected: p.function,
            received: t.parsedType,
          }),
          x
        );
      function n(e, n) {
        return v({
          data: e,
          path: t.path,
          errorMaps: [
            t.common.contextualErrorMap,
            t.schemaErrorMap,
            ne(),
            _,
          ].filter((e) => !!e),
          issueData: { code: h.invalid_arguments, argumentsError: n },
        });
      }
      function r(e, n) {
        return v({
          data: e,
          path: t.path,
          errorMaps: [
            t.common.contextualErrorMap,
            t.schemaErrorMap,
            ne(),
            _,
          ].filter((e) => !!e),
          issueData: { code: h.invalid_return_type, returnTypeError: n },
        });
      }
      let i = { errorMap: t.common.contextualErrorMap },
        a = t.data;
      if (this._def.returns instanceof qe) {
        let e = this;
        return C(async function (...t) {
          let o = new g([]),
            s = await e._def.args.parseAsync(t, i).catch((e) => {
              throw (o.addIssue(n(t, e)), o);
            }),
            c = await Reflect.apply(a, this, s);
          return await e._def.returns._def.type.parseAsync(c, i).catch((e) => {
            throw (o.addIssue(r(c, e)), o);
          });
        });
      } else {
        let e = this;
        return C(function (...t) {
          let o = e._def.args.safeParse(t, i);
          if (!o.success) throw new g([n(t, o.error)]);
          let s = Reflect.apply(a, this, o.data),
            c = e._def.returns.safeParse(s, i);
          if (!c.success) throw new g([r(s, c.error)]);
          return c.data;
        });
      }
    }
    parameters() {
      return this._def.args;
    }
    returnType() {
      return this._def.returns;
    }
    args(...t) {
      return new e({ ...this._def, args: U.create(t).rest(Ae.create()) });
    }
    returns(t) {
      return new e({ ...this._def, returns: t });
    }
    implement(e) {
      return this.parse(e);
    }
    strictImplement(e) {
      return this.parse(e);
    }
    static create(t, n, r) {
      return new e({
        args: t || U.create([]).rest(Ae.create()),
        returns: n || Ae.create(),
        typeName: q.ZodFunction,
        ...A(r),
      });
    }
  },
  He = class extends j {
    get schema() {
      return this._def.getter();
    }
    _parse(e) {
      let { ctx: t } = this._processInputParams(e);
      return this._def
        .getter()
        ._parse({ data: t.data, path: t.path, parent: t });
    }
  };
He.create = (e, t) => new He({ getter: e, typeName: q.ZodLazy, ...A(t) });
var Ue = class extends j {
  _parse(e) {
    if (e.data !== this._def.value) {
      let t = this._getOrReturnCtx(e);
      return (
        y(t, {
          received: t.data,
          code: h.invalid_literal,
          expected: this._def.value,
        }),
        x
      );
    }
    return { status: `valid`, value: e.data };
  }
  get value() {
    return this._def.value;
  }
};
Ue.create = (e, t) => new Ue({ value: e, typeName: q.ZodLiteral, ...A(t) });
function We(e, t) {
  return new Ge({ values: e, typeName: q.ZodEnum, ...A(t) });
}
var Ge = class e extends j {
  _parse(e) {
    if (typeof e.data != `string`) {
      let t = this._getOrReturnCtx(e),
        n = this._def.values;
      return (
        y(t, {
          expected: d.joinValues(n),
          received: t.parsedType,
          code: h.invalid_type,
        }),
        x
      );
    }
    if (
      ((this._cache ||= new Set(this._def.values)), !this._cache.has(e.data))
    ) {
      let t = this._getOrReturnCtx(e),
        n = this._def.values;
      return (
        y(t, { received: t.data, code: h.invalid_enum_value, options: n }),
        x
      );
    }
    return C(e.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    let e = {};
    for (let t of this._def.values) e[t] = t;
    return e;
  }
  get Values() {
    let e = {};
    for (let t of this._def.values) e[t] = t;
    return e;
  }
  get Enum() {
    let e = {};
    for (let t of this._def.values) e[t] = t;
    return e;
  }
  extract(t, n = this._def) {
    return e.create(t, { ...this._def, ...n });
  }
  exclude(t, n = this._def) {
    return e.create(
      this.options.filter((e) => !t.includes(e)),
      { ...this._def, ...n },
    );
  }
};
Ge.create = We;
var Ke = class extends j {
  _parse(e) {
    let t = d.getValidEnumValues(this._def.values),
      n = this._getOrReturnCtx(e);
    if (n.parsedType !== p.string && n.parsedType !== p.number) {
      let e = d.objectValues(t);
      return (
        y(n, {
          expected: d.joinValues(e),
          received: n.parsedType,
          code: h.invalid_type,
        }),
        x
      );
    }
    if (
      ((this._cache ||= new Set(d.getValidEnumValues(this._def.values))),
      !this._cache.has(e.data))
    ) {
      let e = d.objectValues(t);
      return (
        y(n, { received: n.data, code: h.invalid_enum_value, options: e }),
        x
      );
    }
    return C(e.data);
  }
  get enum() {
    return this._def.values;
  }
};
Ke.create = (e, t) => new Ke({ values: e, typeName: q.ZodNativeEnum, ...A(t) });
var qe = class extends j {
  unwrap() {
    return this._def.type;
  }
  _parse(e) {
    let { ctx: t } = this._processInputParams(e);
    return t.parsedType !== p.promise && t.common.async === !1
      ? (y(t, {
          code: h.invalid_type,
          expected: p.promise,
          received: t.parsedType,
        }),
        x)
      : C(
          (t.parsedType === p.promise ? t.data : Promise.resolve(t.data)).then(
            (e) =>
              this._def.type.parseAsync(e, {
                path: t.path,
                errorMap: t.common.contextualErrorMap,
              }),
          ),
        );
  }
};
qe.create = (e, t) => new qe({ type: e, typeName: q.ZodPromise, ...A(t) });
var W = class extends j {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === q.ZodEffects
      ? this._def.schema.sourceType()
      : this._def.schema;
  }
  _parse(e) {
    let { status: t, ctx: n } = this._processInputParams(e),
      r = this._def.effect || null,
      i = {
        addIssue: (e) => {
          (y(n, e), e.fatal ? t.abort() : t.dirty());
        },
        get path() {
          return n.path;
        },
      };
    if (((i.addIssue = i.addIssue.bind(i)), r.type === `preprocess`)) {
      let e = r.transform(n.data, i);
      if (n.common.async)
        return Promise.resolve(e).then(async (e) => {
          if (t.value === `aborted`) return x;
          let r = await this._def.schema._parseAsync({
            data: e,
            path: n.path,
            parent: n,
          });
          return r.status === `aborted`
            ? x
            : r.status === `dirty` || t.value === `dirty`
              ? S(r.value)
              : r;
        });
      {
        if (t.value === `aborted`) return x;
        let r = this._def.schema._parseSync({
          data: e,
          path: n.path,
          parent: n,
        });
        return r.status === `aborted`
          ? x
          : r.status === `dirty` || t.value === `dirty`
            ? S(r.value)
            : r;
      }
    }
    if (r.type === `refinement`) {
      let e = (e) => {
        let t = r.refinement(e, i);
        if (n.common.async) return Promise.resolve(t);
        if (t instanceof Promise)
          throw Error(
            `Async refinement encountered during synchronous parse operation. Use .parseAsync instead.`,
          );
        return e;
      };
      if (n.common.async === !1) {
        let r = this._def.schema._parseSync({
          data: n.data,
          path: n.path,
          parent: n,
        });
        return r.status === `aborted`
          ? x
          : (r.status === `dirty` && t.dirty(),
            e(r.value),
            { status: t.value, value: r.value });
      } else
        return this._def.schema
          ._parseAsync({ data: n.data, path: n.path, parent: n })
          .then((n) =>
            n.status === `aborted`
              ? x
              : (n.status === `dirty` && t.dirty(),
                e(n.value).then(() => ({ status: t.value, value: n.value }))),
          );
    }
    if (r.type === `transform`)
      if (n.common.async === !1) {
        let e = this._def.schema._parseSync({
          data: n.data,
          path: n.path,
          parent: n,
        });
        if (!T(e)) return x;
        let a = r.transform(e.value, i);
        if (a instanceof Promise)
          throw Error(
            `Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`,
          );
        return { status: t.value, value: a };
      } else
        return this._def.schema
          ._parseAsync({ data: n.data, path: n.path, parent: n })
          .then((e) =>
            T(e)
              ? Promise.resolve(r.transform(e.value, i)).then((e) => ({
                  status: t.value,
                  value: e,
                }))
              : x,
          );
    d.assertNever(r);
  }
};
((W.create = (e, t, n) =>
  new W({ schema: e, typeName: q.ZodEffects, effect: t, ...A(n) })),
  (W.createWithPreprocess = (e, t, n) =>
    new W({
      schema: t,
      effect: { type: `preprocess`, transform: e },
      typeName: q.ZodEffects,
      ...A(n),
    })));
var G = class extends j {
  _parse(e) {
    return this._getType(e) === p.undefined
      ? C(void 0)
      : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
};
G.create = (e, t) => new G({ innerType: e, typeName: q.ZodOptional, ...A(t) });
var K = class extends j {
  _parse(e) {
    return this._getType(e) === p.null
      ? C(null)
      : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
};
K.create = (e, t) => new K({ innerType: e, typeName: q.ZodNullable, ...A(t) });
var Je = class extends j {
  _parse(e) {
    let { ctx: t } = this._processInputParams(e),
      n = t.data;
    return (
      t.parsedType === p.undefined && (n = this._def.defaultValue()),
      this._def.innerType._parse({ data: n, path: t.path, parent: t })
    );
  }
  removeDefault() {
    return this._def.innerType;
  }
};
Je.create = (e, t) =>
  new Je({
    innerType: e,
    typeName: q.ZodDefault,
    defaultValue: typeof t.default == `function` ? t.default : () => t.default,
    ...A(t),
  });
var Ye = class extends j {
  _parse(e) {
    let { ctx: t } = this._processInputParams(e),
      n = { ...t, common: { ...t.common, issues: [] } },
      r = this._def.innerType._parse({
        data: n.data,
        path: n.path,
        parent: { ...n },
      });
    return E(r)
      ? r.then((e) => ({
          status: `valid`,
          value:
            e.status === `valid`
              ? e.value
              : this._def.catchValue({
                  get error() {
                    return new g(n.common.issues);
                  },
                  input: n.data,
                }),
        }))
      : {
          status: `valid`,
          value:
            r.status === `valid`
              ? r.value
              : this._def.catchValue({
                  get error() {
                    return new g(n.common.issues);
                  },
                  input: n.data,
                }),
        };
  }
  removeCatch() {
    return this._def.innerType;
  }
};
Ye.create = (e, t) =>
  new Ye({
    innerType: e,
    typeName: q.ZodCatch,
    catchValue: typeof t.catch == `function` ? t.catch : () => t.catch,
    ...A(t),
  });
var Xe = class extends j {
  _parse(e) {
    if (this._getType(e) !== p.nan) {
      let t = this._getOrReturnCtx(e);
      return (
        y(t, { code: h.invalid_type, expected: p.nan, received: t.parsedType }),
        x
      );
    }
    return { status: `valid`, value: e.data };
  }
};
Xe.create = (e) => new Xe({ typeName: q.ZodNaN, ...A(e) });
var Ze = class extends j {
    _parse(e) {
      let { ctx: t } = this._processInputParams(e),
        n = t.data;
      return this._def.type._parse({ data: n, path: t.path, parent: t });
    }
    unwrap() {
      return this._def.type;
    }
  },
  Qe = class e extends j {
    _parse(e) {
      let { status: t, ctx: n } = this._processInputParams(e);
      if (n.common.async)
        return (async () => {
          let e = await this._def.in._parseAsync({
            data: n.data,
            path: n.path,
            parent: n,
          });
          return e.status === `aborted`
            ? x
            : e.status === `dirty`
              ? (t.dirty(), S(e.value))
              : this._def.out._parseAsync({
                  data: e.value,
                  path: n.path,
                  parent: n,
                });
        })();
      {
        let e = this._def.in._parseSync({
          data: n.data,
          path: n.path,
          parent: n,
        });
        return e.status === `aborted`
          ? x
          : e.status === `dirty`
            ? (t.dirty(), { status: `dirty`, value: e.value })
            : this._def.out._parseSync({
                data: e.value,
                path: n.path,
                parent: n,
              });
      }
    }
    static create(t, n) {
      return new e({ in: t, out: n, typeName: q.ZodPipeline });
    }
  },
  $e = class extends j {
    _parse(e) {
      let t = this._def.innerType._parse(e),
        n = (e) => (T(e) && (e.value = Object.freeze(e.value)), e);
      return E(t) ? t.then((e) => n(e)) : n(t);
    }
    unwrap() {
      return this._def.innerType;
    }
  };
(($e.create = (e, t) =>
  new $e({ innerType: e, typeName: q.ZodReadonly, ...A(t) })),
  V.lazycreate);
var q;
(function (e) {
  ((e.ZodString = `ZodString`),
    (e.ZodNumber = `ZodNumber`),
    (e.ZodNaN = `ZodNaN`),
    (e.ZodBigInt = `ZodBigInt`),
    (e.ZodBoolean = `ZodBoolean`),
    (e.ZodDate = `ZodDate`),
    (e.ZodSymbol = `ZodSymbol`),
    (e.ZodUndefined = `ZodUndefined`),
    (e.ZodNull = `ZodNull`),
    (e.ZodAny = `ZodAny`),
    (e.ZodUnknown = `ZodUnknown`),
    (e.ZodNever = `ZodNever`),
    (e.ZodVoid = `ZodVoid`),
    (e.ZodArray = `ZodArray`),
    (e.ZodObject = `ZodObject`),
    (e.ZodUnion = `ZodUnion`),
    (e.ZodDiscriminatedUnion = `ZodDiscriminatedUnion`),
    (e.ZodIntersection = `ZodIntersection`),
    (e.ZodTuple = `ZodTuple`),
    (e.ZodRecord = `ZodRecord`),
    (e.ZodMap = `ZodMap`),
    (e.ZodSet = `ZodSet`),
    (e.ZodFunction = `ZodFunction`),
    (e.ZodLazy = `ZodLazy`),
    (e.ZodLiteral = `ZodLiteral`),
    (e.ZodEnum = `ZodEnum`),
    (e.ZodEffects = `ZodEffects`),
    (e.ZodNativeEnum = `ZodNativeEnum`),
    (e.ZodOptional = `ZodOptional`),
    (e.ZodNullable = `ZodNullable`),
    (e.ZodDefault = `ZodDefault`),
    (e.ZodCatch = `ZodCatch`),
    (e.ZodPromise = `ZodPromise`),
    (e.ZodBranded = `ZodBranded`),
    (e.ZodPipeline = `ZodPipeline`),
    (e.ZodReadonly = `ZodReadonly`));
})((q ||= {}));
var J = Se.create;
(we.create,
  Xe.create,
  Te.create,
  Ee.create,
  R.create,
  z.create,
  De.create,
  Oe.create,
  ke.create,
  Ae.create,
  B.create,
  je.create,
  Me.create);
var et = V.create;
(V.strictCreate,
  Pe.create,
  Fe.create,
  Le.create,
  U.create,
  Re.create,
  ze.create,
  Be.create,
  Ve.create,
  He.create);
var tt = Ue.create;
(Ge.create,
  Ke.create,
  qe.create,
  W.create,
  G.create,
  K.create,
  W.createWithPreprocess,
  Qe.create);
var Y = n(t(), 1),
  nt = n(i(), 1);
function rt(e) {
  if (!e || typeof document > `u`) return;
  let t = document.head || document.getElementsByTagName(`head`)[0],
    n = document.createElement(`style`);
  ((n.type = `text/css`),
    t.appendChild(n),
    n.styleSheet
      ? (n.styleSheet.cssText = e)
      : n.appendChild(document.createTextNode(e)));
}
var it = (e) => {
    switch (e) {
      case `success`:
        return st;
      case `info`:
        return lt;
      case `warning`:
        return ct;
      case `error`:
        return ut;
      default:
        return null;
    }
  },
  at = Array(12).fill(0),
  ot = ({ visible: e, className: t }) =>
    Y.createElement(
      `div`,
      {
        className: [`sonner-loading-wrapper`, t].filter(Boolean).join(` `),
        "data-visible": e,
      },
      Y.createElement(
        `div`,
        { className: `sonner-spinner` },
        at.map((e, t) =>
          Y.createElement(`div`, {
            className: `sonner-loading-bar`,
            key: `spinner-bar-${t}`,
          }),
        ),
      ),
    ),
  st = Y.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 20 20`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    Y.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z`,
      clipRule: `evenodd`,
    }),
  ),
  ct = Y.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    Y.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z`,
      clipRule: `evenodd`,
    }),
  ),
  lt = Y.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 20 20`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    Y.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z`,
      clipRule: `evenodd`,
    }),
  ),
  ut = Y.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      viewBox: `0 0 20 20`,
      fill: `currentColor`,
      height: `20`,
      width: `20`,
    },
    Y.createElement(`path`, {
      fillRule: `evenodd`,
      d: `M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z`,
      clipRule: `evenodd`,
    }),
  ),
  dt = Y.createElement(
    `svg`,
    {
      xmlns: `http://www.w3.org/2000/svg`,
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
    },
    Y.createElement(`line`, { x1: `18`, y1: `6`, x2: `6`, y2: `18` }),
    Y.createElement(`line`, { x1: `6`, y1: `6`, x2: `18`, y2: `18` }),
  ),
  ft = () => {
    let [e, t] = Y.useState(document.hidden);
    return (
      Y.useEffect(() => {
        let e = () => {
          t(document.hidden);
        };
        return (
          document.addEventListener(`visibilitychange`, e),
          () => window.removeEventListener(`visibilitychange`, e)
        );
      }, []),
      e
    );
  },
  pt = 1,
  X = new (class {
    constructor() {
      ((this.subscribe = (e) => (
        this.subscribers.push(e),
        () => {
          let t = this.subscribers.indexOf(e);
          this.subscribers.splice(t, 1);
        }
      )),
        (this.publish = (e) => {
          this.subscribers.forEach((t) => t(e));
        }),
        (this.addToast = (e) => {
          (this.publish(e), (this.toasts = [...this.toasts, e]));
        }),
        (this.create = (e) => {
          let { message: t, ...n } = e,
            r = typeof e?.id == `number` || e.id?.length > 0 ? e.id : pt++,
            i = this.toasts.find((e) => e.id === r),
            a = e.dismissible === void 0 || e.dismissible;
          return (
            this.dismissedToasts.has(r) && this.dismissedToasts.delete(r),
            i
              ? (this.toasts = this.toasts.map((n) =>
                  n.id === r
                    ? (this.publish({ ...n, ...e, id: r, title: t }),
                      { ...n, ...e, id: r, dismissible: a, title: t })
                    : n,
                ))
              : this.addToast({ title: t, ...n, dismissible: a, id: r }),
            r
          );
        }),
        (this.dismiss = (e) => (
          e
            ? (this.dismissedToasts.add(e),
              requestAnimationFrame(() =>
                this.subscribers.forEach((t) => t({ id: e, dismiss: !0 })),
              ))
            : this.toasts.forEach((e) => {
                this.subscribers.forEach((t) => t({ id: e.id, dismiss: !0 }));
              }),
          e
        )),
        (this.message = (e, t) => this.create({ ...t, message: e })),
        (this.error = (e, t) =>
          this.create({ ...t, message: e, type: `error` })),
        (this.success = (e, t) =>
          this.create({ ...t, type: `success`, message: e })),
        (this.info = (e, t) => this.create({ ...t, type: `info`, message: e })),
        (this.warning = (e, t) =>
          this.create({ ...t, type: `warning`, message: e })),
        (this.loading = (e, t) =>
          this.create({ ...t, type: `loading`, message: e })),
        (this.promise = (e, t) => {
          if (!t) return;
          let n;
          t.loading !== void 0 &&
            (n = this.create({
              ...t,
              promise: e,
              type: `loading`,
              message: t.loading,
              description:
                typeof t.description == `function` ? void 0 : t.description,
            }));
          let r = Promise.resolve(e instanceof Function ? e() : e),
            i = n !== void 0,
            a,
            o = r
              .then(async (e) => {
                if (((a = [`resolve`, e]), Y.isValidElement(e)))
                  ((i = !1),
                    this.create({ id: n, type: `default`, message: e }));
                else if (ht(e) && !e.ok) {
                  i = !1;
                  let r =
                      typeof t.error == `function`
                        ? await t.error(`HTTP error! status: ${e.status}`)
                        : t.error,
                    a =
                      typeof t.description == `function`
                        ? await t.description(`HTTP error! status: ${e.status}`)
                        : t.description,
                    o =
                      typeof r == `object` && !Y.isValidElement(r)
                        ? r
                        : { message: r };
                  this.create({ id: n, type: `error`, description: a, ...o });
                } else if (e instanceof Error) {
                  i = !1;
                  let r =
                      typeof t.error == `function` ? await t.error(e) : t.error,
                    a =
                      typeof t.description == `function`
                        ? await t.description(e)
                        : t.description,
                    o =
                      typeof r == `object` && !Y.isValidElement(r)
                        ? r
                        : { message: r };
                  this.create({ id: n, type: `error`, description: a, ...o });
                } else if (t.success !== void 0) {
                  i = !1;
                  let r =
                      typeof t.success == `function`
                        ? await t.success(e)
                        : t.success,
                    a =
                      typeof t.description == `function`
                        ? await t.description(e)
                        : t.description,
                    o =
                      typeof r == `object` && !Y.isValidElement(r)
                        ? r
                        : { message: r };
                  this.create({ id: n, type: `success`, description: a, ...o });
                }
              })
              .catch(async (e) => {
                if (((a = [`reject`, e]), t.error !== void 0)) {
                  i = !1;
                  let r =
                      typeof t.error == `function` ? await t.error(e) : t.error,
                    a =
                      typeof t.description == `function`
                        ? await t.description(e)
                        : t.description,
                    o =
                      typeof r == `object` && !Y.isValidElement(r)
                        ? r
                        : { message: r };
                  this.create({ id: n, type: `error`, description: a, ...o });
                }
              })
              .finally(() => {
                (i && (this.dismiss(n), (n = void 0)),
                  t.finally == null || t.finally.call(t));
              }),
            s = () =>
              new Promise((e, t) =>
                o.then(() => (a[0] === `reject` ? t(a[1]) : e(a[1]))).catch(t),
              );
          return typeof n != `string` && typeof n != `number`
            ? { unwrap: s }
            : Object.assign(n, { unwrap: s });
        }),
        (this.custom = (e, t) => {
          let n = t?.id || pt++;
          return (this.create({ jsx: e(n), id: n, ...t }), n);
        }),
        (this.getActiveToasts = () =>
          this.toasts.filter((e) => !this.dismissedToasts.has(e.id))),
        (this.subscribers = []),
        (this.toasts = []),
        (this.dismissedToasts = new Set()));
    }
  })(),
  mt = (e, t) => {
    let n = t?.id || pt++;
    return (X.addToast({ title: e, ...t, id: n }), n);
  },
  ht = (e) =>
    e &&
    typeof e == `object` &&
    `ok` in e &&
    typeof e.ok == `boolean` &&
    `status` in e &&
    typeof e.status == `number`,
  gt = Object.assign(
    mt,
    {
      success: X.success,
      info: X.info,
      warning: X.warning,
      error: X.error,
      custom: X.custom,
      message: X.message,
      promise: X.promise,
      dismiss: X.dismiss,
      loading: X.loading,
    },
    { getHistory: () => X.toasts, getToasts: () => X.getActiveToasts() },
  );
rt(
  `[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}`,
);
function _t(e) {
  return e.label !== void 0;
}
var vt = 3,
  yt = `24px`,
  bt = `16px`,
  xt = 4e3,
  St = 356,
  Ct = 14,
  wt = 45,
  Tt = 200;
function Z(...e) {
  return e.filter(Boolean).join(` `);
}
function Et(e) {
  let [t, n] = e.split(`-`),
    r = [];
  return (t && r.push(t), n && r.push(n), r);
}
var Dt = (e) => {
  let {
      invert: t,
      toast: n,
      unstyled: r,
      interacting: i,
      setHeights: a,
      visibleToasts: o,
      heights: s,
      index: c,
      toasts: ee,
      expanded: l,
      removeToast: u,
      defaultRichColors: d,
      closeButton: f,
      style: p,
      cancelButtonStyle: m,
      actionButtonStyle: h,
      className: g = ``,
      descriptionClassName: _ = ``,
      duration: te,
      position: ne,
      gap: v,
      expandByDefault: y,
      classNames: b,
      icons: x,
      closeButtonAriaLabel: S = `Close toast`,
    } = e,
    [C, re] = Y.useState(null),
    [w, T] = Y.useState(null),
    [E, D] = Y.useState(!1),
    [O, k] = Y.useState(!1),
    [A, j] = Y.useState(!1),
    [M, ie] = Y.useState(!1),
    [ae, oe] = Y.useState(!1),
    [se, ce] = Y.useState(0),
    [le, ue] = Y.useState(0),
    de = Y.useRef(n.duration || te || xt),
    fe = Y.useRef(null),
    N = Y.useRef(null),
    pe = c === 0,
    me = c + 1 <= o,
    P = n.type,
    F = n.dismissible !== !1,
    he = n.className || ``,
    ge = n.descriptionClassName || ``,
    _e = Y.useMemo(
      () => s.findIndex((e) => e.toastId === n.id) || 0,
      [s, n.id],
    ),
    ve = Y.useMemo(() => n.closeButton ?? f, [n.closeButton, f]),
    ye = Y.useMemo(() => n.duration || te || xt, [n.duration, te]),
    be = Y.useRef(0),
    I = Y.useRef(0),
    xe = Y.useRef(0),
    L = Y.useRef(null),
    [Se, Ce] = ne.split(`-`),
    we = Y.useMemo(
      () => s.reduce((e, t, n) => (n >= _e ? e : e + t.height), 0),
      [s, _e],
    ),
    Te = ft(),
    Ee = n.invert || t,
    R = P === `loading`;
  ((I.current = Y.useMemo(() => _e * v + we, [_e, we])),
    Y.useEffect(() => {
      de.current = ye;
    }, [ye]),
    Y.useEffect(() => {
      D(!0);
    }, []),
    Y.useEffect(() => {
      let e = N.current;
      if (e) {
        let t = e.getBoundingClientRect().height;
        return (
          ue(t),
          a((e) => [{ toastId: n.id, height: t, position: n.position }, ...e]),
          () => a((e) => e.filter((e) => e.toastId !== n.id))
        );
      }
    }, [a, n.id]),
    Y.useLayoutEffect(() => {
      if (!E) return;
      let e = N.current,
        t = e.style.height;
      e.style.height = `auto`;
      let r = e.getBoundingClientRect().height;
      ((e.style.height = t),
        ue(r),
        a((e) =>
          e.find((e) => e.toastId === n.id)
            ? e.map((e) => (e.toastId === n.id ? { ...e, height: r } : e))
            : [{ toastId: n.id, height: r, position: n.position }, ...e],
        ));
    }, [E, n.title, n.description, a, n.id, n.jsx, n.action, n.cancel]));
  let z = Y.useCallback(() => {
    (k(!0),
      ce(I.current),
      a((e) => e.filter((e) => e.toastId !== n.id)),
      setTimeout(() => {
        u(n);
      }, Tt));
  }, [n, u, a, I]);
  (Y.useEffect(() => {
    if (
      (n.promise && P === `loading`) ||
      n.duration === 1 / 0 ||
      n.type === `loading`
    )
      return;
    let e;
    return (
      l || i || Te
        ? (() => {
            if (xe.current < be.current) {
              let e = new Date().getTime() - be.current;
              de.current -= e;
            }
            xe.current = new Date().getTime();
          })()
        : de.current !== 1 / 0 &&
          ((be.current = new Date().getTime()),
          (e = setTimeout(() => {
            (n.onAutoClose == null || n.onAutoClose.call(n, n), z());
          }, de.current))),
      () => clearTimeout(e)
    );
  }, [l, i, n, P, Te, z]),
    Y.useEffect(() => {
      n.delete && (z(), n.onDismiss == null || n.onDismiss.call(n, n));
    }, [z, n.delete]));
  function De() {
    return x?.loading
      ? Y.createElement(
          `div`,
          {
            className: Z(b?.loader, n?.classNames?.loader, `sonner-loader`),
            "data-visible": P === `loading`,
          },
          x.loading,
        )
      : Y.createElement(ot, {
          className: Z(b?.loader, n?.classNames?.loader),
          visible: P === `loading`,
        });
  }
  let Oe = n.icon || x?.[P] || it(P);
  return Y.createElement(
    `li`,
    {
      tabIndex: 0,
      ref: N,
      className: Z(
        g,
        he,
        b?.toast,
        n?.classNames?.toast,
        b?.default,
        b?.[P],
        n?.classNames?.[P],
      ),
      "data-sonner-toast": ``,
      "data-rich-colors": n.richColors ?? d,
      "data-styled": !(n.jsx || n.unstyled || r),
      "data-mounted": E,
      "data-promise": !!n.promise,
      "data-swiped": ae,
      "data-removed": O,
      "data-visible": me,
      "data-y-position": Se,
      "data-x-position": Ce,
      "data-index": c,
      "data-front": pe,
      "data-swiping": A,
      "data-dismissible": F,
      "data-type": P,
      "data-invert": Ee,
      "data-swipe-out": M,
      "data-swipe-direction": w,
      "data-expanded": !!(l || (y && E)),
      "data-testid": n.testId,
      style: {
        "--index": c,
        "--toasts-before": c,
        "--z-index": ee.length - c,
        "--offset": `${O ? se : I.current}px`,
        "--initial-height": y ? `auto` : `${le}px`,
        ...p,
        ...n.style,
      },
      onDragEnd: () => {
        (j(!1), re(null), (L.current = null));
      },
      onPointerDown: (e) => {
        e.button !== 2 &&
          (R ||
            !F ||
            ((fe.current = new Date()),
            ce(I.current),
            e.target.setPointerCapture(e.pointerId),
            e.target.tagName !== `BUTTON` &&
              (j(!0), (L.current = { x: e.clientX, y: e.clientY }))));
      },
      onPointerUp: () => {
        if (M || !F) return;
        L.current = null;
        let e = Number(
            N.current?.style
              .getPropertyValue(`--swipe-amount-x`)
              .replace(`px`, ``) || 0,
          ),
          t = Number(
            N.current?.style
              .getPropertyValue(`--swipe-amount-y`)
              .replace(`px`, ``) || 0,
          ),
          r = new Date().getTime() - fe.current?.getTime(),
          i = C === `x` ? e : t,
          a = Math.abs(i) / r;
        if (Math.abs(i) >= wt || a > 0.11) {
          (ce(I.current),
            n.onDismiss == null || n.onDismiss.call(n, n),
            T(C === `x` ? (e > 0 ? `right` : `left`) : t > 0 ? `down` : `up`),
            z(),
            ie(!0));
          return;
        } else {
          var o, s;
          ((o = N.current) == null ||
            o.style.setProperty(`--swipe-amount-x`, `0px`),
            (s = N.current) == null ||
              s.style.setProperty(`--swipe-amount-y`, `0px`));
        }
        (oe(!1), j(!1), re(null));
      },
      onPointerMove: (t) => {
        var n, r;
        if (!L.current || !F || window.getSelection()?.toString().length > 0)
          return;
        let i = t.clientY - L.current.y,
          a = t.clientX - L.current.x,
          o = e.swipeDirections ?? Et(ne);
        !C &&
          (Math.abs(a) > 1 || Math.abs(i) > 1) &&
          re(Math.abs(a) > Math.abs(i) ? `x` : `y`);
        let s = { x: 0, y: 0 },
          c = (e) => 1 / (1.5 + Math.abs(e) / 20);
        if (C === `y`) {
          if (o.includes(`top`) || o.includes(`bottom`))
            if ((o.includes(`top`) && i < 0) || (o.includes(`bottom`) && i > 0))
              s.y = i;
            else {
              let e = i * c(i);
              s.y = Math.abs(e) < Math.abs(i) ? e : i;
            }
        } else if (C === `x` && (o.includes(`left`) || o.includes(`right`)))
          if ((o.includes(`left`) && a < 0) || (o.includes(`right`) && a > 0))
            s.x = a;
          else {
            let e = a * c(a);
            s.x = Math.abs(e) < Math.abs(a) ? e : a;
          }
        ((Math.abs(s.x) > 0 || Math.abs(s.y) > 0) && oe(!0),
          (n = N.current) == null ||
            n.style.setProperty(`--swipe-amount-x`, `${s.x}px`),
          (r = N.current) == null ||
            r.style.setProperty(`--swipe-amount-y`, `${s.y}px`));
      },
    },
    ve && !n.jsx && P !== `loading`
      ? Y.createElement(
          `button`,
          {
            "aria-label": S,
            "data-disabled": R,
            "data-close-button": !0,
            onClick:
              R || !F
                ? () => {}
                : () => {
                    (z(), n.onDismiss == null || n.onDismiss.call(n, n));
                  },
            className: Z(b?.closeButton, n?.classNames?.closeButton),
          },
          x?.close ?? dt,
        )
      : null,
    (P || n.icon || n.promise) && n.icon !== null && (x?.[P] !== null || n.icon)
      ? Y.createElement(
          `div`,
          { "data-icon": ``, className: Z(b?.icon, n?.classNames?.icon) },
          n.promise || (n.type === `loading` && !n.icon)
            ? n.icon || De()
            : null,
          n.type === `loading` ? null : Oe,
        )
      : null,
    Y.createElement(
      `div`,
      { "data-content": ``, className: Z(b?.content, n?.classNames?.content) },
      Y.createElement(
        `div`,
        { "data-title": ``, className: Z(b?.title, n?.classNames?.title) },
        n.jsx ? n.jsx : typeof n.title == `function` ? n.title() : n.title,
      ),
      n.description
        ? Y.createElement(
            `div`,
            {
              "data-description": ``,
              className: Z(_, ge, b?.description, n?.classNames?.description),
            },
            typeof n.description == `function`
              ? n.description()
              : n.description,
          )
        : null,
    ),
    Y.isValidElement(n.cancel)
      ? n.cancel
      : n.cancel && _t(n.cancel)
        ? Y.createElement(
            `button`,
            {
              "data-button": !0,
              "data-cancel": !0,
              style: n.cancelButtonStyle || m,
              onClick: (e) => {
                _t(n.cancel) &&
                  F &&
                  (n.cancel.onClick == null ||
                    n.cancel.onClick.call(n.cancel, e),
                  z());
              },
              className: Z(b?.cancelButton, n?.classNames?.cancelButton),
            },
            n.cancel.label,
          )
        : null,
    Y.isValidElement(n.action)
      ? n.action
      : n.action && _t(n.action)
        ? Y.createElement(
            `button`,
            {
              "data-button": !0,
              "data-action": !0,
              style: n.actionButtonStyle || h,
              onClick: (e) => {
                _t(n.action) &&
                  (n.action.onClick == null ||
                    n.action.onClick.call(n.action, e),
                  !e.defaultPrevented && z());
              },
              className: Z(b?.actionButton, n?.classNames?.actionButton),
            },
            n.action.label,
          )
        : null,
  );
};
function Ot() {
  if (typeof window > `u` || typeof document > `u`) return `ltr`;
  let e = document.documentElement.getAttribute(`dir`);
  return e === `auto` || !e
    ? window.getComputedStyle(document.documentElement).direction
    : e;
}
function kt(e, t) {
  let n = {};
  return (
    [e, t].forEach((e, t) => {
      let r = t === 1,
        i = r ? `--mobile-offset` : `--offset`,
        a = r ? bt : yt;
      function o(e) {
        [`top`, `right`, `bottom`, `left`].forEach((t) => {
          n[`${i}-${t}`] = typeof e == `number` ? `${e}px` : e;
        });
      }
      typeof e == `number` || typeof e == `string`
        ? o(e)
        : typeof e == `object`
          ? [`top`, `right`, `bottom`, `left`].forEach((t) => {
              e[t] === void 0
                ? (n[`${i}-${t}`] = a)
                : (n[`${i}-${t}`] =
                    typeof e[t] == `number` ? `${e[t]}px` : e[t]);
            })
          : o(a);
    }),
    n
  );
}
var At = Y.forwardRef(function (e, t) {
    let {
        id: n,
        invert: r,
        position: i = `bottom-right`,
        hotkey: a = [`altKey`, `KeyT`],
        expand: o,
        closeButton: s,
        className: c,
        offset: ee,
        mobileOffset: l,
        theme: u = `light`,
        richColors: d,
        duration: f,
        style: p,
        visibleToasts: m = vt,
        toastOptions: h,
        dir: g = Ot(),
        gap: _ = Ct,
        icons: te,
        containerAriaLabel: ne = `Notifications`,
      } = e,
      [v, y] = Y.useState([]),
      b = Y.useMemo(
        () =>
          n
            ? v.filter((e) => e.toasterId === n)
            : v.filter((e) => !e.toasterId),
        [v, n],
      ),
      x = Y.useMemo(
        () =>
          Array.from(
            new Set(
              [i].concat(b.filter((e) => e.position).map((e) => e.position)),
            ),
          ),
        [b, i],
      ),
      [S, C] = Y.useState([]),
      [re, w] = Y.useState(!1),
      [T, E] = Y.useState(!1),
      [D, O] = Y.useState(
        u === `system`
          ? typeof window < `u` &&
            window.matchMedia &&
            window.matchMedia(`(prefers-color-scheme: dark)`).matches
            ? `dark`
            : `light`
          : u,
      ),
      k = Y.useRef(null),
      A = a.join(`+`).replace(/Key/g, ``).replace(/Digit/g, ``),
      j = Y.useRef(null),
      M = Y.useRef(!1),
      ie = Y.useCallback((e) => {
        y(
          (t) => (
            t.find((t) => t.id === e.id)?.delete || X.dismiss(e.id),
            t.filter(({ id: t }) => t !== e.id)
          ),
        );
      }, []);
    return (
      Y.useEffect(
        () =>
          X.subscribe((e) => {
            if (e.dismiss) {
              requestAnimationFrame(() => {
                y((t) =>
                  t.map((t) => (t.id === e.id ? { ...t, delete: !0 } : t)),
                );
              });
              return;
            }
            setTimeout(() => {
              nt.flushSync(() => {
                y((t) => {
                  let n = t.findIndex((t) => t.id === e.id);
                  return n === -1
                    ? [e, ...t]
                    : [...t.slice(0, n), { ...t[n], ...e }, ...t.slice(n + 1)];
                });
              });
            });
          }),
        [v],
      ),
      Y.useEffect(() => {
        if (u !== `system`) {
          O(u);
          return;
        }
        if (
          (u === `system` &&
            (window.matchMedia &&
            window.matchMedia(`(prefers-color-scheme: dark)`).matches
              ? O(`dark`)
              : O(`light`)),
          typeof window > `u`)
        )
          return;
        let e = window.matchMedia(`(prefers-color-scheme: dark)`);
        try {
          e.addEventListener(`change`, ({ matches: e }) => {
            O(e ? `dark` : `light`);
          });
        } catch {
          e.addListener(({ matches: e }) => {
            try {
              O(e ? `dark` : `light`);
            } catch (e) {
              console.error(e);
            }
          });
        }
      }, [u]),
      Y.useEffect(() => {
        v.length <= 1 && w(!1);
      }, [v]),
      Y.useEffect(() => {
        let e = (e) => {
          if (a.every((t) => e[t] || e.code === t)) {
            var t;
            (w(!0), (t = k.current) == null || t.focus());
          }
          e.code === `Escape` &&
            (document.activeElement === k.current ||
              k.current?.contains(document.activeElement)) &&
            w(!1);
        };
        return (
          document.addEventListener(`keydown`, e),
          () => document.removeEventListener(`keydown`, e)
        );
      }, [a]),
      Y.useEffect(() => {
        if (k.current)
          return () => {
            j.current &&
              (j.current.focus({ preventScroll: !0 }),
              (j.current = null),
              (M.current = !1));
          };
      }, [k.current]),
      Y.createElement(
        `section`,
        {
          ref: t,
          "aria-label": `${ne} ${A}`,
          tabIndex: -1,
          "aria-live": `polite`,
          "aria-relevant": `additions text`,
          "aria-atomic": `false`,
          suppressHydrationWarning: !0,
        },
        x.map((t, n) => {
          let [i, a] = t.split(`-`);
          return b.length
            ? Y.createElement(
                `ol`,
                {
                  key: t,
                  dir: g === `auto` ? Ot() : g,
                  tabIndex: -1,
                  ref: k,
                  className: c,
                  "data-sonner-toaster": !0,
                  "data-sonner-theme": D,
                  "data-y-position": i,
                  "data-x-position": a,
                  style: {
                    "--front-toast-height": `${S[0]?.height || 0}px`,
                    "--width": `${St}px`,
                    "--gap": `${_}px`,
                    ...p,
                    ...kt(ee, l),
                  },
                  onBlur: (e) => {
                    M.current &&
                      !e.currentTarget.contains(e.relatedTarget) &&
                      ((M.current = !1),
                      (j.current &&=
                        (j.current.focus({ preventScroll: !0 }), null)));
                  },
                  onFocus: (e) => {
                    (e.target instanceof HTMLElement &&
                      e.target.dataset.dismissible === `false`) ||
                      M.current ||
                      ((M.current = !0), (j.current = e.relatedTarget));
                  },
                  onMouseEnter: () => w(!0),
                  onMouseMove: () => w(!0),
                  onMouseLeave: () => {
                    T || w(!1);
                  },
                  onDragEnd: () => w(!1),
                  onPointerDown: (e) => {
                    (e.target instanceof HTMLElement &&
                      e.target.dataset.dismissible === `false`) ||
                      E(!0);
                  },
                  onPointerUp: () => E(!1),
                },
                b
                  .filter((e) => (!e.position && n === 0) || e.position === t)
                  .map((n, i) =>
                    Y.createElement(Dt, {
                      key: n.id,
                      icons: te,
                      index: i,
                      toast: n,
                      defaultRichColors: d,
                      duration: h?.duration ?? f,
                      className: h?.className,
                      descriptionClassName: h?.descriptionClassName,
                      invert: r,
                      visibleToasts: m,
                      closeButton: h?.closeButton ?? s,
                      interacting: T,
                      position: t,
                      style: h?.style,
                      unstyled: h?.unstyled,
                      classNames: h?.classNames,
                      cancelButtonStyle: h?.cancelButtonStyle,
                      actionButtonStyle: h?.actionButtonStyle,
                      closeButtonAriaLabel: h?.closeButtonAriaLabel,
                      removeToast: ie,
                      toasts: b.filter((e) => e.position == n.position),
                      heights: S.filter((e) => e.position == n.position),
                      setHeights: C,
                      expandByDefault: o,
                      gap: _,
                      expanded: re,
                      swipeDirections: e.swipeDirections,
                    }),
                  ),
              )
            : null;
        }),
      )
    );
  }),
  Q = e(),
  jt = ({ ...e }) =>
    (0, Q.jsx)(At, {
      className: `toaster group`,
      toastOptions: {
        classNames: {
          toast: `group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg`,
          description: `group-[.toast]:text-muted-foreground`,
          actionButton: `group-[.toast]:bg-primary group-[.toast]:text-primary-foreground`,
          cancelButton: `group-[.toast]:bg-muted group-[.toast]:text-muted-foreground`,
        },
      },
      ...e,
    }),
  Mt = et({
    teamName: J()
      .trim()
      .min(3, `Team name must be at least 3 characters`)
      .max(80),
    institution: J()
      .trim()
      .min(3, `Enter the full name of your institution`)
      .max(120),
    competition: J().min(1, `Select a competition`),
    speakerOne: J().trim().min(3, `Enter the speaker's full name`).max(80),
    speakerTwo: J().trim().min(3, `Enter the speaker's full name`).max(80),
    researcher: J().trim().min(3, `Enter the researcher's full name`).max(80),
    email: J().trim().email(`Enter a valid institutional email`).max(160),
    phone: J()
      .trim()
      .regex(/^[0-9+\s-]{10,15}$/, `Enter a valid contact number`),
    memorial: J().trim().min(1, `Attach the memorial file`),
    notes: J()
      .trim()
      .max(500, `Please keep notes under 500 characters`)
      .optional(),
    declaration: tt(!0, {
      errorMap: () => ({ message: `You must confirm the declaration` }),
    }),
  }),
  Nt = {
    teamName: ``,
    institution: ``,
    competition: r.find((e) => e.status === `upcoming`)?.name ?? ``,
    speakerOne: ``,
    speakerTwo: ``,
    researcher: ``,
    email: ``,
    phone: ``,
    memorial: ``,
    notes: ``,
    declaration: !1,
  };
function Pt() {
  let [e, t] = (0, Y.useState)(Nt),
    [n, i] = (0, Y.useState)({}),
    [o, ee] = (0, Y.useState)(!1),
    l = (0, Y.useMemo)(() => {
      let t = Mt.safeParse(e);
      if (t.success) return {};
      let n = {};
      return (
        t.error.issues.forEach((e) => {
          let t = String(e.path[0]);
          n[t] || (n[t] = e.message);
        }),
        n
      );
    }, [e]),
    d = (e, n) => t((t) => ({ ...t, [e]: n })),
    f = (e) => ((n[e] || o) && l[e] ? l[e] : void 0),
    p = (t) => (n[t] || o) && !l[t] && String(e[t]).length > 0;
  return (0, Q.jsxs)(Q.Fragment, {
    children: [
      (0, Q.jsx)(jt, { position: `bottom-right` }),
      (0, Q.jsx)(c, {
        eyebrow: `Entries for the 2026 Season`,
        title: `Team Registration`,
        intro: `Provisional registration closes on 20 September 2026. Entries are confirmed only on receipt of the memorial and the registration fee; a team code is issued by return email.`,
      }),
      (0, Q.jsx)(`div`, {
        className: `mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10`,
        children: (0, Q.jsxs)(`div`, {
          className: `grid gap-16 lg:grid-cols-[1.6fr_1fr] lg:gap-24`,
          children: [
            (0, Q.jsx)(s, {
              children: (0, Q.jsxs)(`form`, {
                onSubmit: (e) => {
                  if ((e.preventDefault(), ee(!0), Object.keys(l).length > 0)) {
                    gt.error(
                      `Please correct the highlighted fields before submitting.`,
                    );
                    return;
                  }
                  (gt.success(
                    `Entry received. A provisional team code will reach you by email.`,
                  ),
                    t(Nt),
                    i({}),
                    ee(!1));
                },
                noValidate: !0,
                className: `space-y-14`,
                children: [
                  (0, Q.jsxs)(Ft, {
                    legend: `01 — The Team`,
                    children: [
                      (0, Q.jsx)($, {
                        label: `Team name`,
                        id: `teamName`,
                        placeholder: `e.g. Team Grotius`,
                        value: e.teamName,
                        error: f(`teamName`),
                        ok: p(`teamName`),
                        onChange: (e) => d(`teamName`, e),
                        onBlur: () => i((e) => ({ ...e, teamName: !0 })),
                      }),
                      (0, Q.jsx)($, {
                        label: `Institution`,
                        id: `institution`,
                        placeholder: `Full registered name of your law school`,
                        value: e.institution,
                        error: f(`institution`),
                        ok: p(`institution`),
                        onChange: (e) => d(`institution`, e),
                        onBlur: () => i((e) => ({ ...e, institution: !0 })),
                      }),
                      (0, Q.jsx)(`div`, {
                        className: `sm:col-span-2`,
                        children: (0, Q.jsx)(It, {
                          label: `Competition`,
                          id: `competition`,
                          error: f(`competition`),
                          ok: p(`competition`),
                          children: (0, Q.jsx)(`select`, {
                            id: `competition`,
                            value: e.competition,
                            onChange: (e) => d(`competition`, e.target.value),
                            onBlur: () => i((e) => ({ ...e, competition: !0 })),
                            className: `w-full appearance-none bg-transparent py-3.5 text-sm text-foreground outline-none`,
                            children: r
                              .filter((e) => e.status === `upcoming`)
                              .map((e) =>
                                (0, Q.jsxs)(
                                  `option`,
                                  {
                                    value: e.name,
                                    className: `bg-card`,
                                    children: [e.name, ` — `, e.edition],
                                  },
                                  e.slug,
                                ),
                              ),
                          }),
                        }),
                      }),
                    ],
                  }),
                  (0, Q.jsxs)(Ft, {
                    legend: `02 — Participants`,
                    children: [
                      (0, Q.jsx)($, {
                        label: `Speaker I`,
                        id: `speakerOne`,
                        placeholder: `Full name`,
                        value: e.speakerOne,
                        error: f(`speakerOne`),
                        ok: p(`speakerOne`),
                        onChange: (e) => d(`speakerOne`, e),
                        onBlur: () => i((e) => ({ ...e, speakerOne: !0 })),
                      }),
                      (0, Q.jsx)($, {
                        label: `Speaker II`,
                        id: `speakerTwo`,
                        placeholder: `Full name`,
                        value: e.speakerTwo,
                        error: f(`speakerTwo`),
                        ok: p(`speakerTwo`),
                        onChange: (e) => d(`speakerTwo`, e),
                        onBlur: () => i((e) => ({ ...e, speakerTwo: !0 })),
                      }),
                      (0, Q.jsx)($, {
                        label: `Researcher`,
                        id: `researcher`,
                        placeholder: `Full name`,
                        value: e.researcher,
                        error: f(`researcher`),
                        ok: p(`researcher`),
                        onChange: (e) => d(`researcher`, e),
                        onBlur: () => i((e) => ({ ...e, researcher: !0 })),
                      }),
                      (0, Q.jsx)($, {
                        label: `Contact number`,
                        id: `phone`,
                        placeholder: `+91 00000 00000`,
                        value: e.phone,
                        error: f(`phone`),
                        ok: p(`phone`),
                        onChange: (e) => d(`phone`, e),
                        onBlur: () => i((e) => ({ ...e, phone: !0 })),
                      }),
                      (0, Q.jsx)(`div`, {
                        className: `sm:col-span-2`,
                        children: (0, Q.jsx)($, {
                          label: `Institutional email`,
                          id: `email`,
                          type: `email`,
                          placeholder: `team@institution.edu.in`,
                          value: e.email,
                          error: f(`email`),
                          ok: p(`email`),
                          onChange: (e) => d(`email`, e),
                          onBlur: () => i((e) => ({ ...e, email: !0 })),
                        }),
                      }),
                    ],
                  }),
                  (0, Q.jsxs)(Ft, {
                    legend: `03 — Memorial`,
                    children: [
                      (0, Q.jsxs)(`div`, {
                        className: `sm:col-span-2`,
                        children: [
                          (0, Q.jsxs)(`label`, {
                            htmlFor: `memorial`,
                            className:
                              `group flex cursor-pointer items-center justify-between gap-5 border border-dashed px-6 py-8 transition-colors duration-300 ` +
                              (f(`memorial`)
                                ? `border-destructive/70`
                                : e.memorial
                                  ? `border-gold/60`
                                  : `border-border hover:border-gold/50`),
                            children: [
                              (0, Q.jsxs)(`span`, {
                                className: `flex min-w-0 items-center gap-4`,
                                children: [
                                  (0, Q.jsx)(u, {
                                    className: `h-5 w-5 shrink-0 text-gold/70`,
                                  }),
                                  (0, Q.jsxs)(`span`, {
                                    className: `min-w-0`,
                                    children: [
                                      (0, Q.jsx)(`span`, {
                                        className: `block truncate text-sm`,
                                        children:
                                          e.memorial ||
                                          `Attach memorial (PDF, max 12 MB)`,
                                      }),
                                      (0, Q.jsx)(`span`, {
                                        className: `block text-xs text-muted-foreground`,
                                        children: `Both petitioner and respondent submissions in a single file.`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, Q.jsx)(`span`, {
                                className: `shrink-0 border border-border px-4 py-2 text-[10px] tracking-[0.24em] text-muted-foreground uppercase transition-colors group-hover:text-gold`,
                                children: `Browse`,
                              }),
                              (0, Q.jsx)(`input`, {
                                id: `memorial`,
                                type: `file`,
                                accept: `.pdf,.doc,.docx`,
                                className: `sr-only`,
                                onChange: (e) => {
                                  (i((e) => ({ ...e, memorial: !0 })),
                                    d(
                                      `memorial`,
                                      e.target.files?.[0]?.name ?? ``,
                                    ));
                                },
                              }),
                            ],
                          }),
                          f(`memorial`)
                            ? (0, Q.jsx)(Lt, { message: f(`memorial`) })
                            : null,
                        ],
                      }),
                      (0, Q.jsx)(`div`, {
                        className: `sm:col-span-2`,
                        children: (0, Q.jsx)(It, {
                          label: `Notes to the organising committee (optional)`,
                          id: `notes`,
                          error: f(`notes`),
                          ok: !1,
                          children: (0, Q.jsx)(`textarea`, {
                            id: `notes`,
                            rows: 4,
                            value: e.notes,
                            maxLength: 500,
                            placeholder: `Accessibility requirements, travel constraints, accompanying faculty.`,
                            onChange: (e) => d(`notes`, e.target.value),
                            onBlur: () => i((e) => ({ ...e, notes: !0 })),
                            className: `w-full resize-none bg-transparent py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none`,
                          }),
                        }),
                      }),
                    ],
                  }),
                  (0, Q.jsxs)(`div`, {
                    children: [
                      (0, Q.jsxs)(`label`, {
                        className: `flex cursor-pointer items-start gap-4`,
                        children: [
                          (0, Q.jsx)(`input`, {
                            type: `checkbox`,
                            checked: e.declaration,
                            onChange: (e) => {
                              (i((e) => ({ ...e, declaration: !0 })),
                                d(`declaration`, e.target.checked));
                            },
                            className: `mt-1 h-4 w-4 shrink-0 appearance-none border border-border checked:border-gold checked:bg-gold`,
                          }),
                          (0, Q.jsx)(`span`, {
                            className: `text-sm leading-relaxed text-muted-foreground`,
                            children: `I declare that all participants are bona fide students of the named institution and that the memorial submitted is the team's original work, prepared without external assistance.`,
                          }),
                        ],
                      }),
                      f(`declaration`)
                        ? (0, Q.jsx)(Lt, { message: f(`declaration`) })
                        : null,
                    ],
                  }),
                  (0, Q.jsxs)(`button`, {
                    type: `submit`,
                    className: `group inline-flex items-center gap-3 border border-gold bg-gold px-9 py-4 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-transparent hover:text-gold`,
                    children: [
                      `Submit entry`,
                      (0, Q.jsx)(a, {
                        className: `h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1`,
                      }),
                    ],
                  }),
                ],
              }),
            }),
            (0, Q.jsx)(`aside`, {
              className: `lg:sticky lg:top-28 lg:self-start`,
              children: (0, Q.jsxs)(s, {
                className: `grain border border-hairline bg-card p-8`,
                children: [
                  (0, Q.jsx)(`p`, {
                    className: `eyebrow`,
                    children: `Before you begin`,
                  }),
                  (0, Q.jsx)(`ul`, {
                    className: `mt-7 space-y-5 text-sm text-muted-foreground`,
                    children: [
                      `Registration is per team; institutions may enter a maximum of two teams.`,
                      `The memorial must be submitted in a single file, petitioner and respondent bound together.`,
                      `Fees are payable only after provisional confirmation is issued.`,
                      `Substitutions are permitted up to seven days before the first round.`,
                    ].map((e) =>
                      (0, Q.jsxs)(
                        `li`,
                        {
                          className: `flex gap-3`,
                          children: [
                            (0, Q.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: `mt-2.5 h-px w-4 shrink-0 bg-gold/70`,
                            }),
                            (0, Q.jsx)(`span`, { children: e }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, Q.jsx)(`div`, { className: `rule-gold mt-9` }),
                  (0, Q.jsx)(`p`, {
                    className: `mt-8 text-xs leading-relaxed text-muted-foreground/80`,
                    children: `Queries regarding eligibility should be addressed to the Convenor of Competitions at least seventy-two hours before the closing date.`,
                  }),
                ],
              }),
            }),
          ],
        }),
      }),
    ],
  });
}
function Ft({ legend: e, children: t }) {
  return (0, Q.jsxs)(`fieldset`, {
    children: [
      (0, Q.jsx)(`legend`, {
        className: `text-[11px] tracking-[0.3em] text-gold uppercase`,
        children: e,
      }),
      (0, Q.jsx)(`div`, {
        className: `mt-8 grid gap-7 sm:grid-cols-2`,
        children: t,
      }),
    ],
  });
}
function It({ label: e, id: t, error: n, ok: r, children: i }) {
  return (0, Q.jsxs)(`div`, {
    children: [
      (0, Q.jsx)(`label`, {
        htmlFor: t,
        className: `block text-[10px] tracking-[0.26em] text-muted-foreground uppercase`,
        children: e,
      }),
      (0, Q.jsxs)(`div`, {
        className:
          `mt-2 flex items-center gap-3 border-b transition-colors duration-300 ` +
          (n
            ? `border-destructive`
            : r
              ? `border-gold/70`
              : `border-border focus-within:border-gold/70`),
        children: [
          i,
          r
            ? (0, Q.jsx)(ee, { className: `h-4 w-4 shrink-0 text-gold` })
            : null,
        ],
      }),
      n ? (0, Q.jsx)(Lt, { message: n }) : null,
    ],
  });
}
function $({
  label: e,
  id: t,
  value: n,
  onChange: r,
  onBlur: i,
  error: a,
  ok: o,
  placeholder: s,
  type: c = `text`,
}) {
  return (0, Q.jsx)(It, {
    label: e,
    id: t,
    error: a,
    ok: o,
    children: (0, Q.jsx)(`input`, {
      id: t,
      type: c,
      value: n,
      placeholder: s,
      onChange: (e) => r(e.target.value),
      onBlur: i,
      className: `w-full bg-transparent py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none`,
    }),
  });
}
function Lt({ message: e }) {
  return (0, Q.jsxs)(`p`, {
    className: `mt-2 flex items-center gap-2 text-xs text-destructive`,
    children: [(0, Q.jsx)(l, { className: `h-3.5 w-3.5 shrink-0` }), e],
  });
}
export { Pt as component };
