import { n as COMMITTEE_TIERS } from "./society-q9MyZKb_.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Reveal } from "./Reveal-DM9xGJo_.mjs";
import { t as PageHeader } from "./SectionHeading-CWw--zqO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/committee-DYWaIyAn.js
var import_jsx_runtime = require_jsx_runtime();
function initials(name) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}
function Committee() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Session 2026 – 27",
          title: "The Executive Committee",
          intro:
            "The Society is administered by an elected executive, answerable to the faculty patron and to the general body of members. Each office carries a defined charge over competitions, research, records or outreach.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10",
          children: COMMITTEE_TIERS.map((group, gi) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "section",
              {
                className: gi > 0 ? "mt-24" : "",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
                    className:
                      "grid gap-6 border-b border-border/70 pb-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-end lg:gap-16",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                        className: "text-3xl sm:text-4xl",
                        children: group.tier,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className:
                          "max-w-xl text-sm leading-relaxed text-muted-foreground",
                        children: group.blurb,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className:
                      "mt-10 grid gap-8 " +
                      (gi === 0
                        ? "sm:grid-cols-2"
                        : gi === 1
                          ? "sm:grid-cols-2 lg:grid-cols-3"
                          : "sm:grid-cols-2 lg:grid-cols-4"),
                    children: group.members.map((m, i) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        Reveal,
                        {
                          delay: i * 80,
                          children: /* @__PURE__ */ (0,
                          import_jsx_runtime.jsxs)("article", {
                            className:
                              "card-lift group grain relative h-full overflow-hidden border border-border/70 bg-card",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                "div",
                                {
                                  className:
                                    "relative aspect-4/5 overflow-hidden bg-secondary",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "div",
                                      { className: "fluted absolute inset-0" },
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "div",
                                      {
                                        className:
                                          "absolute inset-0 flex items-center justify-center",
                                        children: /* @__PURE__ */ (0,
                                        import_jsx_runtime.jsx)("span", {
                                          className:
                                            "font-display text-6xl text-gold/25",
                                          children: initials(m.name),
                                        }),
                                      },
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "div",
                                      {
                                        className:
                                          "pointer-events-none absolute inset-0 bg-linear-to-t from-card via-card/10 to-transparent",
                                      },
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "div",
                                      {
                                        className:
                                          "absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100",
                                        children: /* @__PURE__ */ (0,
                                        import_jsx_runtime.jsx)("p", {
                                          className:
                                            "border-l border-gold/70 pl-4 text-xs leading-relaxed text-foreground/85",
                                          children: m.bio,
                                        }),
                                      },
                                    ),
                                  ],
                                },
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                "div",
                                {
                                  className: "border-t border-border/70 p-6",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "p",
                                      {
                                        className:
                                          "text-[10px] tracking-[0.26em] text-gold uppercase",
                                        children: m.role,
                                      },
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "h3",
                                      {
                                        className:
                                          "mt-3 font-display text-2xl leading-tight",
                                        children: m.name,
                                      },
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "p",
                                      {
                                        className:
                                          "mt-2 text-xs text-muted-foreground",
                                        children: m.year,
                                      },
                                    ),
                                  ],
                                },
                              ),
                            ],
                          }),
                        },
                        m.name,
                      ),
                    ),
                  }),
                ],
              },
              group.tier,
            ),
          ),
        }),
      ],
    },
  );
}
//#endregion
export { Committee as component };
