import { u as cn } from "./society-q9MyZKb_.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Ornaments-S-NMEdLY.js
var import_jsx_runtime = require_jsx_runtime();
/** Faint scale-of-justice watermark used sparingly as a section motif. */
function ScalesMotif({ className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
    viewBox: "0 0 200 200",
    "aria-hidden": "true",
    className: cn("pointer-events-none select-none", className),
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1",
    strokeLinecap: "round",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M100 22v148" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M62 170h76" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M40 58h120" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
        d: "M100 44a7 7 0 100 14 7 7 0 000-14z",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
        d: "M40 58l-22 44h44L40 58z",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
        d: "M160 58l-22 44h44l-22-44z",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
        d: "M18 102a22 16 0 0044 0",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
        d: "M138 102a22 16 0 0044 0",
      }),
    ],
  });
}
/** Thin architectural column line-art, used as a background motif. */
function ColumnLines({ className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
    viewBox: "0 0 400 600",
    "aria-hidden": "true",
    preserveAspectRatio: "none",
    className: cn("pointer-events-none select-none", className),
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "0.75",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
        d: "M0 78h400M0 92h400M0 540h400",
      }),
      [60, 120, 180, 240, 300, 340].map((x) =>
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "g",
          {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                d: `M${x} 92v448`,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                d: `M${x + 12} 92v448`,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
                d: `M${x - 8} 92h28M${x - 8} 540h28`,
              }),
            ],
          },
          x,
        ),
      ),
    ],
  });
}
//#endregion
export { ScalesMotif as n, ColumnLines as t };
