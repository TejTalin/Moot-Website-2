import { n as __toESM } from "../_runtime.mjs";
import { a as RESULTS } from "./society-q9MyZKb_.mjs";
import {
  n as require_react,
  r as require_jsx_runtime,
} from "../_libs/react+tanstack__react-query.mjs";
import { n as ScalesMotif } from "./Ornaments-S-NMEdLY.mjs";
import { t as Reveal } from "./Reveal-DM9xGJo_.mjs";
import { t as PageHeader } from "./SectionHeading-CWw--zqO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/achievements-DWjIxCIX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var YEARS = Object.keys(RESULTS).sort((a, b) => Number(b) - Number(a));
function Achievements() {
  const [year, setYear] = (0, import_react.useState)(YEARS[0] ?? "");
  const records = RESULTS[year] ?? [];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "The Permanent Record",
          title: "Achievements & Results",
          intro:
            "Every result declared by the Society since its constitution is entered into a permanent register. The entries below are reproduced from the signed scoresheets held by the Coordinator of Records.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              role: "tablist",
              "aria-label": "Results by year",
              className:
                "flex flex-wrap gap-px border border-border/70 bg-border/70",
              children: YEARS.map((y) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "button",
                  {
                    role: "tab",
                    "aria-selected": y === year,
                    onClick: () => setYear(y),
                    className:
                      "flex-1 bg-background px-6 py-5 font-display text-2xl transition-colors duration-300 sm:text-3xl " +
                      (y === year
                        ? "bg-card text-gold"
                        : "text-muted-foreground hover:text-foreground"),
                    children: y,
                  },
                  y,
                ),
              ),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "mt-14 space-y-10",
              children: records.map((record, i) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  Reveal,
                  {
                    delay: i * 90,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "article",
                      {
                        className:
                          "card-lift grain relative overflow-hidden border border-border/70 bg-card",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            ScalesMotif,
                            {
                              className:
                                "absolute -right-10 -bottom-16 h-72 w-72 text-gold/[0.05]",
                            },
                          ),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className:
                              "relative z-10 grid gap-10 p-8 sm:p-12 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                "div",
                                {
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "p",
                                      {
                                        className: "eyebrow",
                                        children: record.edition,
                                      },
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "h2",
                                      {
                                        className:
                                          "mt-4 font-display text-3xl leading-tight",
                                        children: record.competition,
                                      },
                                    ),
                                    /* @__PURE__ */ (0,
                                    import_jsx_runtime.jsxs)("p", {
                                      className:
                                        "mt-4 text-sm text-muted-foreground",
                                      children: [
                                        "Declared ",
                                        year,
                                        " · Signed record no. ",
                                        year,
                                        "/",
                                        i + 1,
                                      ],
                                    }),
                                  ],
                                },
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                "dl",
                                {
                                  className:
                                    "grid gap-px bg-border/60 sm:grid-cols-2",
                                  children: [
                                    ["Winners", record.winner, true],
                                    ["Runners-up", record.runnerUp, false],
                                    [
                                      "Best Memorial",
                                      record.bestMemorial,
                                      false,
                                    ],
                                    ["Best Speaker", record.bestSpeaker, false],
                                    [
                                      "Best Researcher",
                                      record.bestResearcher,
                                      false,
                                    ],
                                  ].map(([label, value, highlight]) =>
                                    /* @__PURE__ */ (0,
                                    import_jsx_runtime.jsxs)(
                                      "div",
                                      {
                                        className:
                                          "bg-card p-6 last:sm:col-span-2",
                                        children: [
                                          /* @__PURE__ */ (0,
                                          import_jsx_runtime.jsx)("dt", {
                                            className:
                                              "text-[10px] tracking-[0.26em] text-muted-foreground uppercase",
                                            children: label,
                                          }),
                                          /* @__PURE__ */ (0,
                                          import_jsx_runtime.jsx)("dd", {
                                            className:
                                              "mt-3 font-display leading-snug " +
                                              (highlight
                                                ? "text-2xl text-gilt"
                                                : "text-xl"),
                                            children: value,
                                          }),
                                        ],
                                      },
                                      label,
                                    ),
                                  ),
                                },
                              ),
                            ],
                          }),
                        ],
                      },
                    ),
                  },
                  record.competition + record.edition,
                ),
              ),
            }),
          ],
        }),
      ],
    },
  );
}
//#endregion
export { Achievements as component };
