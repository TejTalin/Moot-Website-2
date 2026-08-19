import { n as __toESM } from "../_runtime.mjs";
import { a as performance_default } from "../_libs/h3+rou3+srvx+unenv.mjs";
import {
  c as STATS,
  l as TESTIMONIALS,
  o as SOCIETY,
  r as MOOTS,
} from "./society-q9MyZKb_.mjs";
import {
  n as require_react,
  r as require_jsx_runtime,
} from "../_libs/react+tanstack__react-query.mjs";
import { n as ScalesMotif, t as ColumnLines } from "./Ornaments-S-NMEdLY.mjs";
import { n as useInView, t as Reveal } from "./Reveal-DM9xGJo_.mjs";
import { n as SectionHeading } from "./SectionHeading-CWw--zqO.mjs";
import { _ as ArrowUpRight, v as ArrowRight } from "../_libs/lucide-react.mjs";
import {
  n as about_moot_default,
  r as hero_columns_default,
  t as IMAGES,
} from "./images-BgaPU5R2.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BTPDk8CA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Counter({ value, suffix }) {
  const { ref, visible } = useInView(0.4);
  const [display, setDisplay] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => {
    if (!visible) return;
    const duration = 1800;
    const start = performance_default.now();
    let frame = 0;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, value]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
    ref,
    className: "tabular-nums",
    children: [display, suffix],
  });
}
function StatBar() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "relative border-y border-border/70 bg-ink-deep/80",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className:
        "mx-auto grid w-full max-w-6xl grid-cols-2 gap-y-12 px-6 py-14 sm:py-20 lg:grid-cols-4 lg:px-10",
      children: STATS.map((stat, i) =>
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "div",
          {
            className:
              "relative px-2 sm:px-6 " +
              (i % 2 === 1 ? "border-l border-border/60 " : "") +
              "lg:border-l lg:first:border-l-0",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className:
                  "font-display text-5xl leading-none text-gilt sm:text-6xl",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
                  value: stat.value,
                  suffix: stat.suffix,
                }),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className:
                  "mt-4 text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase",
                children: stat.label,
              }),
            ],
          },
          stat.label,
        ),
      ),
    }),
  });
}
function Home() {
  const featured = MOOTS.find((m) => m.status === "upcoming");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatBar, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedMoot, {
          moot: featured,
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteStrip, {}),
      ],
    },
  );
}
function Hero() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
    className: "grain relative flex min-h-[100svh] items-end overflow-hidden",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
        src: hero_columns_default,
        alt: "Sunlight falling across the stone columns of a courthouse colonnade",
        width: 1920,
        height: 1280,
        className: "animate-drift absolute inset-0 h-full w-full object-cover",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "absolute inset-0 bg-ink-deep/72",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "veil-bottom absolute inset-0",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "mesh-veil animate-sheen absolute inset-0 opacity-70",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColumnLines, {
        className:
          "absolute inset-y-0 right-0 hidden h-full w-1/2 text-gold/[0.09] lg:block",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className:
          "relative z-10 mx-auto w-full max-w-7xl px-6 pt-40 pb-20 lg:px-10 lg:pb-28",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
            className: "eyebrow animate-rise",
            children: [
              SOCIETY.institution,
              " \xA0·\xA0 Established ",
              SOCIETY.founded,
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
            className:
              "animate-rise mt-8 max-w-4xl text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.92]",
            style: { animationDelay: "100ms" },
            children: [
              "Advocacy,",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
              "argued in ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "text-gilt italic",
                children: "earnest.",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className:
              "animate-rise mt-10 grid gap-10 lg:grid-cols-[auto_1fr] lg:items-end",
            style: { animationDelay: "200ms" },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "max-w-md",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    "aria-hidden": "true",
                    className: "h-px w-16 bg-gold/70",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                    className:
                      "mt-6 text-base leading-relaxed text-foreground/80",
                    children: [
                      "The ",
                      SOCIETY.name,
                      " is a student-run national body convening moot competitions, memorial clinics and advocacy training for law students across India — and keeping the permanent record of every round argued.",
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "mt-9 flex flex-wrap gap-4",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                        to: "/moots",
                        className:
                          "group inline-flex items-center gap-3 border border-gold bg-gold px-7 py-3.5 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-transparent hover:text-gold",
                        children: [
                          "Explore our moots",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            ArrowRight,
                            {
                              className:
                                "h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1",
                            },
                          ),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                        to: "/registration",
                        className:
                          "inline-flex items-center border border-border px-7 py-3.5 text-[11px] font-medium tracking-[0.24em] text-foreground/80 uppercase transition-colors duration-300 hover:border-gold/60 hover:text-gold",
                        children: "Register a team",
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "hidden justify-self-end text-right lg:block",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className:
                      "text-[11px] tracking-[0.28em] text-muted-foreground uppercase",
                    children: "Next national rounds",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "mt-3 font-display text-3xl",
                    children: "6 – 8 November 2026",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "mt-1 text-sm text-muted-foreground",
                    children: "Excelsior National, XVIII Edition",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function About() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
    className: "grain relative overflow-hidden",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScalesMotif, {
        className:
          "absolute top-24 -left-24 h-[30rem] w-[30rem] text-gold/[0.05]",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className:
          "relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:py-32 lg:px-10",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "grid gap-14 lg:grid-cols-12 lg:gap-20",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "lg:col-span-5 lg:pt-10",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
                className: "relative",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className:
                      "absolute -top-5 -left-5 hidden h-full w-full border border-gold/25 sm:block",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                    src: about_moot_default,
                    alt: "Two student counsel addressing a mock bench from a wooden podium",
                    loading: "lazy",
                    width: 1200,
                    height: 1504,
                    className:
                      "relative w-full object-cover grayscale-[35%] transition-all duration-700 hover:grayscale-0",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className:
                      "pointer-events-none absolute inset-0 bg-linear-to-t from-ink-deep/60 to-transparent",
                  }),
                ],
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "lg:col-span-7",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
                  eyebrow: "About the Society",
                  title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    import_jsx_runtime.Fragment,
                    {
                      children: [
                        "A standing institution for",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {
                          className: "hidden sm:block",
                        }),
                        " the argued word.",
                      ],
                    },
                  ),
                  intro:
                    "Constituted in 1998 by a bench of seven students and one faculty patron, the Society today administers three annual competitions, a year-round memorial clinic, and the largest student-maintained results archive in the region.",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "mt-12 grid gap-px border border-border/70 bg-border/70 sm:grid-cols-2",
                  children: [
                    {
                      title: "The Memorial Clinic",
                      body: "Fortnightly written-pleading workshops with line-by-line review by senior members and visiting counsel.",
                    },
                    {
                      title: "The Travelling Squad",
                      body: "Teams selected through the Aequitas intra-collegiate rounds represent the institution nationally and abroad.",
                    },
                    {
                      title: "The Permanent Record",
                      body: "Every scoresheet, memorial and result since 1998 catalogued and available to participating institutions.",
                    },
                    {
                      title: "The Visiting Bench",
                      body: "Sitting advocates, arbitrators and retired judges preside over final rounds each season.",
                    },
                  ].map((item, i) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      Reveal,
                      {
                        delay: i * 80,
                        className: "bg-background p-8",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                            className: "font-display text-2xl",
                            children: item.title,
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className:
                              "mt-3 text-sm leading-relaxed text-muted-foreground",
                            children: item.body,
                          }),
                        ],
                      },
                      item.title,
                    ),
                  ),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
                  delay: 120,
                  className: "mt-10",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                    to: "/committee",
                    className:
                      "link-underline inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-gold uppercase",
                    children: [
                      "Meet the executive committee",
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        ArrowUpRight,
                        { className: "h-3.5 w-3.5" },
                      ),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function FeaturedMoot({ moot }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "relative border-y border-border/70 bg-ink-deep",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "mx-auto w-full max-w-7xl px-6 py-24 sm:py-32 lg:px-10",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
        className:
          "grain group relative overflow-hidden border border-hairline bg-card",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "grid lg:grid-cols-[1.05fr_1fr]",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "relative min-h-[18rem] overflow-hidden",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                  src: IMAGES[moot.image],
                  alt: `${moot.name} — ${moot.edition}`,
                  loading: "lazy",
                  width: 1200,
                  height: 900,
                  className:
                    "absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "absolute inset-0 bg-linear-to-r from-ink-deep/85 via-ink-deep/40 to-card",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "absolute top-8 left-8",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    "span",
                    {
                      className:
                        "border border-gold/60 bg-ink-deep/70 px-4 py-2 text-[10px] tracking-[0.26em] text-gold uppercase backdrop-blur-sm",
                      children: "Registrations open",
                    },
                  ),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "relative z-10 p-9 sm:p-14",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                  className: "eyebrow",
                  children: [moot.edition, " · ", moot.year],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  className: "mt-5 text-4xl leading-tight sm:text-5xl",
                  children: moot.name,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "rule-gold mt-7",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className:
                    "mt-7 text-sm leading-relaxed text-muted-foreground",
                  children: moot.summary,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
                  className: "mt-9 grid grid-cols-2 gap-x-6 gap-y-6",
                  children: [
                    ["Dates", moot.dates],
                    ["Venue", moot.venue],
                    ["Proposition", moot.proposition],
                    ["Field", moot.teams],
                  ].map(([label, value]) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "div",
                      {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
                            className:
                              "text-[10px] tracking-[0.26em] text-muted-foreground uppercase",
                            children: label,
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
                            className: "mt-2 font-display text-lg leading-snug",
                            children: value,
                          }),
                        ],
                      },
                      label,
                    ),
                  ),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                  to: "/moots/$slug",
                  params: { slug: moot.slug },
                  className:
                    "mt-11 inline-flex items-center gap-3 border border-gold px-7 py-3.5 text-[11px] font-medium tracking-[0.24em] text-gold uppercase transition-colors duration-300 hover:bg-gold hover:text-primary-foreground",
                  children: [
                    "View the announcement",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                      className: "h-3.5 w-3.5",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
    }),
  });
}
function QuoteStrip() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
    className: "grain relative overflow-hidden mesh-veil",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className:
        "relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:py-32 lg:px-10",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "grid gap-14 lg:grid-cols-2 lg:gap-20",
        children: TESTIMONIALS.map((t, i) =>
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            Reveal,
            {
              delay: i * 120,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  "aria-hidden": "true",
                  className: "font-display text-6xl leading-none text-gold/40",
                  children: "“",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
                  className:
                    "mt-2 font-display text-2xl leading-snug italic sm:text-3xl",
                  children: t.quote,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "mt-8 flex items-center gap-4",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      "aria-hidden": "true",
                      className: "h-px w-10 bg-gold/70",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className: "text-sm font-medium",
                          children: t.author,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className: "text-xs text-muted-foreground",
                          children: t.role,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            },
            t.author,
          ),
        ),
      }),
    }),
  });
}
//#endregion
export { Home as component };
