import { s as SPONSOR_TIERS } from "./society-q9MyZKb_.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Reveal } from "./Reveal-DM9xGJo_.mjs";
import { t as PageHeader } from "./SectionHeading-CWw--zqO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sponsors-CyYiiKqF.js
var import_jsx_runtime = require_jsx_runtime();
function monogram(name) {
  return name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 3)
    .join("");
}
function Sponsors() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Partnership",
          title: "Sponsors & Knowledge Partners",
          intro:
            "The Society is funded entirely through institutional partnership. Our partners are chosen for their standing in the profession and their willingness to place practitioners in front of students.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10",
          children: [
            SPONSOR_TIERS.map((tier, ti) =>
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "section",
                {
                  className: ti > 0 ? "mt-24" : "",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
                      className:
                        "grid gap-6 border-b border-border/70 pb-8 lg:grid-cols-[minmax(0,24rem)_1fr] lg:items-end lg:gap-16",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                              className: "eyebrow",
                              children: [
                                "Tier ",
                                String(ti + 1).padStart(2, "0"),
                              ],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                              className: "mt-4 text-3xl sm:text-4xl",
                              children: tier.tier,
                            }),
                          ],
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className:
                            "max-w-2xl text-sm leading-relaxed text-muted-foreground",
                          children: tier.blurb,
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className:
                        "mt-10 grid gap-px bg-border/60 " +
                        (ti === 0
                          ? "sm:grid-cols-1"
                          : ti === 1
                            ? "sm:grid-cols-2 lg:grid-cols-3"
                            : "sm:grid-cols-2 lg:grid-cols-4"),
                      children: tier.sponsors.map((s, i) =>
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          Reveal,
                          {
                            delay: i * 70,
                            children: /* @__PURE__ */ (0,
                            import_jsx_runtime.jsxs)("div", {
                              className:
                                "group grain relative flex h-full flex-col items-center justify-center gap-5 bg-card px-8 py-14 text-center transition-colors duration-500 hover:bg-secondary",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "div",
                                  {
                                    className:
                                      "flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 transition-colors duration-500 group-hover:border-gold/70",
                                    children: /* @__PURE__ */ (0,
                                    import_jsx_runtime.jsx)("span", {
                                      className:
                                        "font-display text-2xl tracking-widest text-gold/80",
                                      children: monogram(s.name),
                                    }),
                                  },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                  "div",
                                  {
                                    children: [
                                      /* @__PURE__ */ (0,
                                      import_jsx_runtime.jsx)("p", {
                                        className:
                                          "font-display leading-tight " +
                                          (ti === 0 ? "text-4xl" : "text-2xl"),
                                        children: s.name,
                                      }),
                                      /* @__PURE__ */ (0,
                                      import_jsx_runtime.jsx)("p", {
                                        className:
                                          "mt-2 text-xs tracking-wide text-muted-foreground",
                                        children: s.note,
                                      }),
                                    ],
                                  },
                                ),
                              ],
                            }),
                          },
                          s.name,
                        ),
                      ),
                    }),
                  ],
                },
                tier.tier,
              ),
            ),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
              className:
                "mt-24 grain border border-hairline bg-card p-10 text-center sm:p-16",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "eyebrow",
                  children: "Partner with the Society",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  className:
                    "mx-auto mt-5 max-w-2xl text-3xl leading-tight sm:text-4xl",
                  children:
                    "Association proposals for the 2026–27 season close on 15 September.",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "rule-gold mx-auto mt-8 max-w-xs",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
                  href: "mailto:convenor@lexexcelsior.edu.in",
                  className:
                    "mt-9 inline-flex border border-gold px-8 py-3.5 text-[11px] font-medium tracking-[0.24em] text-gold uppercase transition-colors duration-300 hover:bg-gold hover:text-primary-foreground",
                  children: "Request the partnership brochure",
                }),
              ],
            }),
          ],
        }),
      ],
    },
  );
}
//#endregion
export { Sponsors as component };
