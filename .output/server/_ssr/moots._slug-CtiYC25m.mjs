import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as ColumnLines } from "./Ornaments-S-NMEdLY.mjs";
import { t as Reveal } from "./Reveal-DM9xGJo_.mjs";
import {
  d as Download,
  u as FileText,
  v as ArrowRight,
  y as ArrowLeft,
} from "../_libs/lucide-react.mjs";
import { t as IMAGES } from "./images-BgaPU5R2.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route } from "./moots._slug-DaJqFk79.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/moots._slug-CtiYC25m.js
var import_jsx_runtime = require_jsx_runtime();
function MootDetail() {
  const { moot } = Route.useLoaderData();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
          className: "grain relative overflow-hidden",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
              src: IMAGES[moot.image],
              alt: `${moot.name}, ${moot.edition}`,
              width: 1200,
              height: 900,
              className: "absolute inset-0 h-full w-full object-cover",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "absolute inset-0 bg-ink-deep/80",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "veil-bottom absolute inset-0",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColumnLines, {
              className:
                "absolute inset-y-0 right-0 hidden h-full w-2/5 text-gold/[0.08] lg:block",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className:
                "relative z-10 mx-auto w-full max-w-7xl px-6 pt-36 pb-20 sm:pt-44 lg:px-10",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                  to: "/moots",
                  className:
                    "link-underline inline-flex items-center gap-2 text-[11px] tracking-[0.24em] text-muted-foreground uppercase hover:text-gold",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
                      className: "h-3.5 w-3.5",
                    }),
                    " All moots",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                  className: "eyebrow mt-10",
                  children: [moot.edition, " · ", moot.year],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                  className:
                    "mt-6 max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98]",
                  children: moot.name,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className:
                    "mt-7 max-w-2xl text-base leading-relaxed text-foreground/80",
                  children: moot.proposition,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
                  className:
                    "mt-12 grid gap-px border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-4",
                  children: [
                    ["Dates", moot.dates],
                    ["Venue", moot.venue],
                    ["Field", moot.teams],
                    ["Registration", moot.fee],
                  ].map(([label, value]) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "div",
                      {
                        className: "bg-ink-deep/70 p-6 backdrop-blur-sm",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
                            className:
                              "text-[10px] tracking-[0.26em] text-muted-foreground uppercase",
                            children: label,
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
                            className: "mt-3 font-display text-lg leading-snug",
                            children: value,
                          }),
                        ],
                      },
                      label,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-24",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "eyebrow",
                        children: "The Problem",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className:
                          "mt-6 font-display text-2xl leading-relaxed sm:text-3xl",
                        children: moot.summary,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
                    className: "mt-16",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                        className: "text-3xl",
                        children: "Eligibility",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "rule-gold mt-6",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
                        className: "mt-7 space-y-4",
                        children: moot.eligibility.map((rule) =>
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                            "li",
                            {
                              className:
                                "flex gap-4 text-sm text-muted-foreground",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "span",
                                  {
                                    "aria-hidden": "true",
                                    className:
                                      "mt-2.5 h-px w-5 shrink-0 bg-gold/70",
                                  },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "span",
                                  { children: rule },
                                ),
                              ],
                            },
                            rule,
                          ),
                        ),
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
                    className: "mt-16",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                        className: "text-3xl",
                        children: "Calendar",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "rule-gold mt-6",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
                        className: "mt-8 border-l border-border/70",
                        children: moot.schedule.map((item) =>
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                            "li",
                            {
                              className: "relative py-6 pl-8",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "span",
                                  {
                                    "aria-hidden": "true",
                                    className:
                                      "absolute top-8 -left-[3px] h-1.5 w-1.5 rounded-full bg-gold",
                                  },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "p",
                                  {
                                    className:
                                      "text-[10px] tracking-[0.26em] text-gold uppercase",
                                    children: item.date,
                                  },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "h3",
                                  {
                                    className: "mt-2 font-display text-xl",
                                    children: item.title,
                                  },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "p",
                                  {
                                    className:
                                      "mt-1.5 text-sm text-muted-foreground",
                                    children: item.detail,
                                  },
                                ),
                              ],
                            },
                            item.title,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
                className: "lg:sticky lg:top-28 lg:self-start",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
                  className: "grain border border-hairline bg-card p-8",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "eyebrow",
                      children: "Documents",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "mt-6 space-y-3",
                      children: [
                        {
                          label: "Rulebook & Regulations",
                          meta: "PDF · 1.4 MB",
                        },
                        {
                          label: "Moot Proposition",
                          meta: "PDF · 620 KB",
                        },
                        {
                          label: "Memorial Format Guide",
                          meta: "DOCX · 180 KB",
                        },
                        {
                          label: "Past Winning Memorials",
                          meta: "ZIP · 8.2 MB",
                        },
                      ].map((doc) =>
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                          "a",
                          {
                            href: "#",
                            className:
                              "group flex items-center justify-between gap-4 border border-border/70 px-5 py-4 transition-colors duration-300 hover:border-gold/50",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                "span",
                                {
                                  className: "flex min-w-0 items-center gap-3",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      FileText,
                                      {
                                        className:
                                          "h-4 w-4 shrink-0 text-gold/70",
                                      },
                                    ),
                                    /* @__PURE__ */ (0,
                                    import_jsx_runtime.jsxs)("span", {
                                      className: "min-w-0",
                                      children: [
                                        /* @__PURE__ */ (0,
                                        import_jsx_runtime.jsx)("span", {
                                          className: "block truncate text-sm",
                                          children: doc.label,
                                        }),
                                        /* @__PURE__ */ (0,
                                        import_jsx_runtime.jsx)("span", {
                                          className:
                                            "block text-[11px] text-muted-foreground",
                                          children: doc.meta,
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                Download,
                                {
                                  className:
                                    "h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-gold",
                                },
                              ),
                            ],
                          },
                          doc.label,
                        ),
                      ),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "rule-gold mt-9",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className:
                        "mt-8 text-[10px] tracking-[0.26em] text-muted-foreground uppercase",
                      children: "Awards",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "mt-3 font-display text-2xl leading-snug",
                      children: moot.prize,
                    }),
                    moot.status === "upcoming"
                      ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                          to: "/registration",
                          className:
                            "mt-9 flex w-full items-center justify-center gap-3 border border-gold bg-gold px-6 py-4 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-transparent hover:text-gold",
                          children: [
                            "Register your team",
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              ArrowRight,
                              { className: "h-3.5 w-3.5" },
                            ),
                          ],
                        })
                      : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                          to: "/achievements",
                          className:
                            "mt-9 flex w-full items-center justify-center gap-3 border border-border px-6 py-4 text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase transition-colors duration-300 hover:border-gold/60 hover:text-gold",
                          children: "View the results record",
                        }),
                  ],
                }),
              }),
            ],
          }),
        }),
      ],
    },
  );
}
//#endregion
export { MootDetail as component };
