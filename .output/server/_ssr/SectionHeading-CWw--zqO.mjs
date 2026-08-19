import { u as cn } from "./society-q9MyZKb_.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Reveal } from "./Reveal-DM9xGJo_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SectionHeading-CWw--zqO.js
var import_jsx_runtime = require_jsx_runtime();
function SectionHeading({ eyebrow, title, intro, align = "left", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
    className: cn(
      "max-w-2xl",
      align === "center" && "mx-auto max-w-3xl text-center",
      className,
    ),
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
        className: "eyebrow",
        children: eyebrow,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
        className: "mt-5 text-4xl sm:text-5xl",
        children: title,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        "aria-hidden": "true",
        className: cn(
          "mt-6 h-px w-16 bg-gold/70",
          align === "center" && "mx-auto",
        ),
      }),
      intro
        ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "mt-6 text-base leading-relaxed text-muted-foreground",
            children: intro,
          })
        : null,
    ],
  });
}
function PageHeader({ eyebrow, title, intro }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
    className:
      "grain relative overflow-hidden border-b border-border/70 mesh-veil",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "relative z-10 mx-auto w-full max-w-6xl px-6 pt-36 pb-16 sm:pt-44 sm:pb-24 lg:px-10",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "eyebrow animate-rise",
          children: eyebrow,
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className:
            "mt-6 max-w-3xl text-5xl leading-[0.98] animate-rise sm:text-6xl lg:text-7xl",
          style: { animationDelay: "80ms" },
          children: title,
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className:
            "mt-8 max-w-xl text-base leading-relaxed text-muted-foreground animate-rise",
          style: { animationDelay: "160ms" },
          children: intro,
        }),
      ],
    }),
  });
}
//#endregion
export { SectionHeading as n, PageHeader as t };
