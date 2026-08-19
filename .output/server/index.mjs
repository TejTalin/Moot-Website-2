globalThis.__nitro_main__ = import.meta.url;
import {
  n as HTTPError,
  r as defineLazyEventHandler,
  t as H3Core,
} from "./_libs/h3+rou3+srvx+unenv.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
  let promise, mod;
  return {
    fetch(req) {
      if (mod) return mod.fetch(req);
      if (!promise)
        promise = loader().then((_mod) => (mod = _mod.default || _mod));
      return promise.then((mod) => mod.fetch(req));
    },
  };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
  "/assets/Reveal-LFh4NVq1.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"2a9-LBmm1sCAIrRcsx7xZzTBMcMgD1o"',
    mtime: "2026-08-19T10:19:12.590Z",
    size: 681,
    path: "../public/assets/Reveal-LFh4NVq1.js",
  },
  "/robots.txt": {
    type: "text/plain; charset=utf-8",
    etag: '"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0"',
    mtime: "2026-08-19T10:19:13.425Z",
    size: 160,
    path: "../public/robots.txt",
  },
  "/favicon.ico": {
    type: "image/vnd.microsoft.icon",
    etag: '"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y"',
    mtime: "2026-08-19T10:19:13.425Z",
    size: 20373,
    path: "../public/favicon.ico",
  },
  "/assets/SectionHeading-BCfOEO2_.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"4e3-Iv0iQ+cjhf8U0gDxHaOXFDeAvPg"',
    mtime: "2026-08-19T10:19:12.590Z",
    size: 1251,
    path: "../public/assets/SectionHeading-BCfOEO2_.js",
  },
  "/assets/about-moot-BCc8wH1m.jpg": {
    type: "image/jpeg",
    etag: '"1eb55-2w8DgRCTcKZKmHIy42vp2/lIFls"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 125781,
    path: "../public/assets/about-moot-BCc8wH1m.jpg",
  },
  "/assets/achievements-CfAyW3cE.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"9c2-tx/rYxTN7Lad13CrlkvbSUxv3YM"',
    mtime: "2026-08-19T10:19:12.590Z",
    size: 2498,
    path: "../public/assets/achievements-CfAyW3cE.js",
  },
  "/assets/arrow-right-CFE9ERmA.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"9a-KAYp6QoZ7v9mcSqhTPTul0fq+DM"',
    mtime: "2026-08-19T10:19:12.590Z",
    size: 154,
    path: "../public/assets/arrow-right-CFE9ERmA.js",
  },
  "/assets/arrow-up-right-Dx_2ZhoZ.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"9c-qr1vWwrbXpbIgXaIzopwNj+uWSQ"',
    mtime: "2026-08-19T10:19:12.590Z",
    size: 156,
    path: "../public/assets/arrow-up-right-Dx_2ZhoZ.js",
  },
  "/assets/committee-CV6d6R-t.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"9b8-0M9eXezjoVhZOqmrFK7LijTSgiU"',
    mtime: "2026-08-19T10:19:12.590Z",
    size: 2488,
    path: "../public/assets/committee-CV6d6R-t.js",
  },
  "/assets/contact-DjgnQX6A.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"d0b-M09kJASvPvc/lTXTSLPc7r3O9Nc"',
    mtime: "2026-08-19T10:19:12.590Z",
    size: 3339,
    path: "../public/assets/contact-DjgnQX6A.js",
  },
  "/assets/gallery-yVPhuxnw.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"1504-yisoBIn0sCjnENN4H+ruVywOiu0"',
    mtime: "2026-08-19T10:19:12.590Z",
    size: 5380,
    path: "../public/assets/gallery-yVPhuxnw.js",
  },
  "/assets/hero-columns-AXUydnQB.jpg": {
    type: "image/jpeg",
    etag: '"23731-t5VEEpFeVOmEjH7AsYLcJ+igzEY"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 145201,
    path: "../public/assets/hero-columns-AXUydnQB.jpg",
  },
  "/assets/images-D4zmLyJ6.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"12b-bvLk4MB7GWBqQqjUET5cIU2h1As"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 299,
    path: "../public/assets/images-D4zmLyJ6.js",
  },
  "/assets/index-DxU98j-q.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"567c0-m7LMICN5C8ylqN8HxY2YFt/qUvo"',
    mtime: "2026-08-19T10:19:12.586Z",
    size: 354240,
    path: "../public/assets/index-DxU98j-q.js",
  },
  "/assets/moot-1-pMUwHW9G.jpg": {
    type: "image/jpeg",
    etag: '"10ab7-9VvmdYo+9UJXE15CmwgSWiwvAgM"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 68279,
    path: "../public/assets/moot-1-pMUwHW9G.jpg",
  },
  "/assets/moot-2-DhFRNF_7.jpg": {
    type: "image/jpeg",
    etag: '"ef0e-9Xl9hNzytEi4FE7ir9HnrWfzycg"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 61198,
    path: "../public/assets/moot-2-DhFRNF_7.jpg",
  },
  "/assets/moot-3-C8ibbbbl.jpg": {
    type: "image/jpeg",
    etag: '"1824e-dFo+LprdsFDqQjXsNHa8PsdTe5o"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 98894,
    path: "../public/assets/moot-3-C8ibbbbl.jpg",
  },
  "/assets/moot-4-m1bDl-O-.jpg": {
    type: "image/jpeg",
    etag: '"a328-t9y5O1P2lnjyq6rhraZhw471kEc"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 41768,
    path: "../public/assets/moot-4-m1bDl-O-.jpg",
  },
  "/assets/moots._slug-Dgq24Ljy.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"17af-wD4M2bSXE9mW2Z6NNZ9PuzwUfDg"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 6063,
    path: "../public/assets/moots._slug-Dgq24Ljy.js",
  },
  "/assets/moots.index-BmnDQrPx.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"bf2-hRDo3jqGWwljM6wGSkD3G1eAFD0"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 3058,
    path: "../public/assets/moots.index-BmnDQrPx.js",
  },
  "/assets/react-dom-RrRAsHBp.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"dd6-/b+Gd/hvKOsN8AWwlLsAzGbvPck"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 3542,
    path: "../public/assets/react-dom-RrRAsHBp.js",
  },
  "/assets/registration--Yd2-JXJ.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"185a1-8sG9yWYDNGn63wQRH03aXGZCpA4"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 99745,
    path: "../public/assets/registration--Yd2-JXJ.js",
  },
  "/assets/routes-CeN6aVXM.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"27a9-xvFib7ls/YsRcNPv/eI3S7IiDPQ"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 10153,
    path: "../public/assets/routes-CeN6aVXM.js",
  },
  "/assets/society-DQJz6JpX.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b5b5-dgYY9ZEvAh9xfedl0P2qqLklBqk"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 46517,
    path: "../public/assets/society-DQJz6JpX.js",
  },
  "/assets/sponsors-0LrwHmpv.js": {
    type: "text/javascript; charset=utf-8",
    etag: '"b37-fMCIt/2aESGNVXGn+4YFD1sjLXg"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 2871,
    path: "../public/assets/sponsors-0LrwHmpv.js",
  },
  "/assets/styles-pMKDRtpu.css": {
    type: "text/css; charset=utf-8",
    etag: '"185e4-g/EVzATpdNqkuVdBFkSj53Vczw0"',
    mtime: "2026-08-19T10:19:12.591Z",
    size: 99812,
    path: "../public/assets/styles-pMKDRtpu.css",
  },
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
  if (public_assets_data_default[id]) return true;
  for (const base in publicAssetBases) if (id.startsWith(base)) return true;
  return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = (m) =>
  function headersRouteRule(event) {
    for (const [key, value] of Object.entries(m.options || {}))
      event.res.headers.set(key, value);
  };
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
  const $0 = [
    {
      name: "headers",
      route: "/assets/**",
      handler: headers,
      options: { "cache-control": "public, max-age=31536000, immutable" },
    },
  ];
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
    let s = p.split("/");
    if (s.length > 1) {
      if (s[1] === "assets")
        r.unshift({
          data: $0,
          params: { _: s.slice(2).join("/") },
        });
    }
    return r;
  };
})();
var _lazy_RfVFMN = defineLazyEventHandler(
  () => import("./_chunks/ssr-renderer.mjs"),
);
var findRoute = /* @__PURE__ */ (() => {
  const data = {
    route: "/**",
    handler: _lazy_RfVFMN,
  };
  return (_m, p) => {
    return {
      data,
      params: { _: p.slice(1) },
    };
  };
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
  const res = defaultHandler(error, event);
  return new FastResponse(
    typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2),
    res,
  );
};
function defaultHandler(error, event) {
  const unhandled = error.unhandled ?? !HTTPError.isError(error);
  const { status = 500, statusText = "" } = unhandled ? {} : error;
  if (status === 404) {
    const url = event.url || new URL(event.req.url);
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL))
      return {
        status: 302,
        headers: new Headers({
          location: `${baseURL}${url.pathname.slice(1)}${url.search}`,
        }),
      };
  }
  const headers = new Headers(unhandled ? {} : error.headers);
  headers.set("content-type", "application/json; charset=utf-8");
  return {
    status,
    statusText,
    headers,
    body: {
      error: true,
      ...(unhandled
        ? {
            status,
            unhandled: true,
          }
        : typeof error.toJSON === "function"
          ? error.toJSON()
          : {
              status,
              statusText,
              message: error.message,
            }),
    },
  };
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
  for (const handler of errorHandlers)
    try {
      const response = await handler(error, event, { defaultHandler });
      if (response) return response;
    } catch (error) {
      console.error(error);
    }
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
  const captureError = (error, errorCtx) => {
    if (errorCtx?.event) {
      const errors = errorCtx.event.req.context?.nitro?.errors;
      if (errors)
        errors.push({
          error,
          context: errorCtx,
        });
    }
  };
  const h3App = createH3App({
    onError(error, event) {
      return error_handler_default(error, event);
    },
  });
  let appHandler = (req) => {
    req.context ||= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    return h3App.fetch(req);
  };
  return {
    fetch: appHandler,
    h3: h3App,
    hooks: void 0,
    captureError,
  };
}
function createH3App(config) {
  const h3App = new H3Core(config);
  h3App["~findRoute"] = (event) =>
    findRoute(event.req.method, event.url.pathname);
  h3App["~getMiddleware"] = (event, route) => {
    const pathname = event.url.pathname;
    const method = event.req.method;
    const middleware = [];
    const routeRules = getRouteRules(method, pathname);
    event.context.routeRules = routeRules?.routeRules;
    if (routeRules?.routeRuleMiddleware.length)
      middleware.push(...routeRules.routeRuleMiddleware);
    if (route?.data?.middleware?.length)
      middleware.push(...route.data.middleware);
    return middleware;
  };
  return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
  let instance = useNitroApp._instance;
  if (instance) return instance;
  instance = useNitroApp._instance = createNitroApp();
  globalThis.__nitro__ = globalThis.__nitro__ || {};
  globalThis.__nitro__[APP_ID] = instance;
  return instance;
}
function useNitroHooks() {
  const nitroApp = useNitroApp();
  const hooks = nitroApp.hooks;
  if (hooks) return hooks;
  return (nitroApp.hooks = new HookableCore());
}
function getRouteRules(method, pathname) {
  const m = findRouteRules(method, pathname);
  if (!m?.length) return { routeRuleMiddleware: [] };
  const routeRules = {};
  for (const layer of m)
    for (const rule of layer.data) {
      const currentRule = routeRules[rule.name];
      if (currentRule) {
        if (rule.options === false) {
          delete routeRules[rule.name];
          continue;
        }
        if (
          typeof currentRule.options === "object" &&
          typeof rule.options === "object"
        )
          currentRule.options = {
            ...currentRule.options,
            ...rule.options,
          };
        else currentRule.options = rule.options;
        currentRule.route = rule.route;
        currentRule.params = {
          ...currentRule.params,
          ...layer.params,
        };
      } else if (rule.options !== false)
        routeRules[rule.name] = {
          ...rule,
          params: layer.params,
        };
    }
  const middleware = [];
  const orderedRules = Object.values(routeRules).sort(
    (a, b) => (a.handler?.order || 0) - (b.handler?.order || 0),
  );
  for (const rule of orderedRules) {
    if (rule.options === false || !rule.handler) continue;
    middleware.push(rule.handler(rule));
  }
  return {
    routeRules,
    routeRuleMiddleware: middleware,
  };
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
  const nitroApp = useNitroApp();
  const nitroHooks = useNitroHooks();
  return {
    async fetch(request, env, context) {
      globalThis.__env__ = env;
      augmentReq(request, {
        env,
        context,
      });
      const ctxExt = {};
      const url = new URL(request.url);
      if (hooks.fetch) {
        const res = await hooks.fetch(request, env, context, url, ctxExt);
        if (res) return res;
      }
      return await nitroApp.fetch(request);
    },
    scheduled(controller, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:scheduled", {
          controller,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    email(message, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:email", {
          message,
          event: message,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    queue(batch, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:queue", {
          batch,
          event: batch,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    tail(traces, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:tail", {
          traces,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
    trace(traces, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(
        nitroHooks.callHook("cloudflare:trace", {
          traces,
          env,
          context,
        }) || Promise.resolve(),
      );
    },
  };
}
function augmentReq(cfReq, ctx) {
  const req = cfReq;
  req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
  req.runtime ??= { name: "cloudflare" };
  req.runtime.cloudflare = {
    ...req.runtime.cloudflare,
    ...ctx,
  };
  req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({
  fetch(cfRequest, env, context, url) {
    if (env.ASSETS && isPublicAssetURL(url.pathname))
      return env.ASSETS.fetch(cfRequest);
  },
});
//#endregion
export { cloudflare_module_default as default };
