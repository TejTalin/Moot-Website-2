import {
  c as e,
  d as t,
  f as n,
  l as r,
  m as i,
  o as a,
  r as o,
} from "./society-DQJz6JpX.js";
import { t as s } from "./arrow-right-CEeOSJYq.js";
import { t as c } from "./arrow-up-right-CrjjO0Ik.js";
import { l, n as u, r as d } from "./index-CPak3q1d.js";
import { n as f, t as p } from "./Reveal-LFh4NVq1.js";
import { n as m } from "./SectionHeading-BCfOEO2_.js";
import { n as h, r as g, t as _ } from "./images-D4zmLyJ6.js";
var v = i(n(), 1),
  y = t();
function b({ value: e, suffix: t }) {
  let { ref: n, visible: r } = f(0.4),
    [i, a] = (0, v.useState)(0);
  return (
    (0, v.useEffect)(() => {
      if (!r) return;
      let t = performance.now(),
        n = 0,
        i = (r) => {
          let o = Math.min((r - t) / 1800, 1),
            s = 1 - (1 - o) ** 3;
          (a(Math.round(e * s)), o < 1 && (n = requestAnimationFrame(i)));
        };
      return ((n = requestAnimationFrame(i)), () => cancelAnimationFrame(n));
    }, [r, e]),
    (0, y.jsxs)(`span`, { ref: n, className: `tabular-nums`, children: [i, t] })
  );
}
function x() {
  return (0, y.jsx)(`section`, {
    className: `relative border-y border-border/70 bg-ink-deep/80`,
    children: (0, y.jsx)(`div`, {
      className: `mx-auto grid w-full max-w-6xl grid-cols-2 gap-y-12 px-6 py-14 sm:py-20 lg:grid-cols-4 lg:px-10`,
      children: e.map((e, t) =>
        (0, y.jsxs)(
          `div`,
          {
            className:
              `relative px-2 sm:px-6 ` +
              (t % 2 == 1 ? `border-l border-border/60 ` : ``) +
              `lg:border-l lg:first:border-l-0`,
            children: [
              (0, y.jsx)(`p`, {
                className: `font-display text-5xl leading-none text-gilt sm:text-6xl`,
                children: (0, y.jsx)(b, { value: e.value, suffix: e.suffix }),
              }),
              (0, y.jsx)(`p`, {
                className: `mt-4 text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase`,
                children: e.label,
              }),
            ],
          },
          e.label,
        ),
      ),
    }),
  });
}
function S() {
  let e = o.find((e) => e.status === `upcoming`);
  return (0, y.jsxs)(y.Fragment, {
    children: [
      (0, y.jsx)(C, {}),
      (0, y.jsx)(x, {}),
      (0, y.jsx)(w, {}),
      (0, y.jsx)(T, { moot: e }),
      (0, y.jsx)(E, {}),
    ],
  });
}
function C() {
  return (0, y.jsxs)(`section`, {
    className: `grain relative flex min-h-[100svh] items-end overflow-hidden`,
    children: [
      (0, y.jsx)(`img`, {
        src: g,
        alt: `Sunlight falling across the stone columns of a courthouse colonnade`,
        width: 1920,
        height: 1280,
        className: `animate-drift absolute inset-0 h-full w-full object-cover`,
      }),
      (0, y.jsx)(`div`, { className: `absolute inset-0 bg-ink-deep/72` }),
      (0, y.jsx)(`div`, { className: `veil-bottom absolute inset-0` }),
      (0, y.jsx)(`div`, {
        className: `mesh-veil animate-sheen absolute inset-0 opacity-70`,
      }),
      (0, y.jsx)(u, {
        className: `absolute inset-y-0 right-0 hidden h-full w-1/2 text-gold/[0.09] lg:block`,
      }),
      (0, y.jsxs)(`div`, {
        className: `relative z-10 mx-auto w-full max-w-7xl px-6 pt-40 pb-20 lg:px-10 lg:pb-28`,
        children: [
          (0, y.jsxs)(`p`, {
            className: `eyebrow animate-rise`,
            children: [a.institution, ` \xA0·\xA0 Established `, a.founded],
          }),
          (0, y.jsxs)(`h1`, {
            className: `animate-rise mt-8 max-w-4xl text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.92]`,
            style: { animationDelay: `100ms` },
            children: [
              `Advocacy,`,
              (0, y.jsx)(`br`, {}),
              `argued in `,
              (0, y.jsx)(`span`, {
                className: `text-gilt italic`,
                children: `earnest.`,
              }),
            ],
          }),
          (0, y.jsxs)(`div`, {
            className: `animate-rise mt-10 grid gap-10 lg:grid-cols-[auto_1fr] lg:items-end`,
            style: { animationDelay: `200ms` },
            children: [
              (0, y.jsxs)(`div`, {
                className: `max-w-md`,
                children: [
                  (0, y.jsx)(`div`, {
                    "aria-hidden": `true`,
                    className: `h-px w-16 bg-gold/70`,
                  }),
                  (0, y.jsxs)(`p`, {
                    className: `mt-6 text-base leading-relaxed text-foreground/80`,
                    children: [
                      `The `,
                      a.name,
                      ` is a student-run national body convening moot competitions, memorial clinics and advocacy training for law students across India — and keeping the permanent record of every round argued.`,
                    ],
                  }),
                  (0, y.jsxs)(`div`, {
                    className: `mt-9 flex flex-wrap gap-4`,
                    children: [
                      (0, y.jsxs)(l, {
                        to: `/moots`,
                        className: `group inline-flex items-center gap-3 border border-gold bg-gold px-7 py-3.5 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-transparent hover:text-gold`,
                        children: [
                          `Explore our moots`,
                          (0, y.jsx)(s, {
                            className: `h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1`,
                          }),
                        ],
                      }),
                      (0, y.jsx)(l, {
                        to: `/registration`,
                        className: `inline-flex items-center border border-border px-7 py-3.5 text-[11px] font-medium tracking-[0.24em] text-foreground/80 uppercase transition-colors duration-300 hover:border-gold/60 hover:text-gold`,
                        children: `Register a team`,
                      }),
                    ],
                  }),
                ],
              }),
              (0, y.jsxs)(`div`, {
                className: `hidden justify-self-end text-right lg:block`,
                children: [
                  (0, y.jsx)(`p`, {
                    className: `text-[11px] tracking-[0.28em] text-muted-foreground uppercase`,
                    children: `Next national rounds`,
                  }),
                  (0, y.jsx)(`p`, {
                    className: `mt-3 font-display text-3xl`,
                    children: `6 – 8 November 2026`,
                  }),
                  (0, y.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: `Excelsior National, XVIII Edition`,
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
function w() {
  return (0, y.jsxs)(`section`, {
    className: `grain relative overflow-hidden`,
    children: [
      (0, y.jsx)(d, {
        className: `absolute top-24 -left-24 h-[30rem] w-[30rem] text-gold/[0.05]`,
      }),
      (0, y.jsx)(`div`, {
        className: `relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:py-32 lg:px-10`,
        children: (0, y.jsxs)(`div`, {
          className: `grid gap-14 lg:grid-cols-12 lg:gap-20`,
          children: [
            (0, y.jsx)(`div`, {
              className: `lg:col-span-5 lg:pt-10`,
              children: (0, y.jsxs)(p, {
                className: `relative`,
                children: [
                  (0, y.jsx)(`div`, {
                    className: `absolute -top-5 -left-5 hidden h-full w-full border border-gold/25 sm:block`,
                  }),
                  (0, y.jsx)(`img`, {
                    src: h,
                    alt: `Two student counsel addressing a mock bench from a wooden podium`,
                    loading: `lazy`,
                    width: 1200,
                    height: 1504,
                    className: `relative w-full object-cover grayscale-[35%] transition-all duration-700 hover:grayscale-0`,
                  }),
                  (0, y.jsx)(`div`, {
                    className: `pointer-events-none absolute inset-0 bg-linear-to-t from-ink-deep/60 to-transparent`,
                  }),
                ],
              }),
            }),
            (0, y.jsxs)(`div`, {
              className: `lg:col-span-7`,
              children: [
                (0, y.jsx)(m, {
                  eyebrow: `About the Society`,
                  title: (0, y.jsxs)(y.Fragment, {
                    children: [
                      `A standing institution for`,
                      (0, y.jsx)(`br`, { className: `hidden sm:block` }),
                      ` the argued word.`,
                    ],
                  }),
                  intro: `Constituted in 1998 by a bench of seven students and one faculty patron, the Society today administers three annual competitions, a year-round memorial clinic, and the largest student-maintained results archive in the region.`,
                }),
                (0, y.jsx)(`div`, {
                  className: `mt-12 grid gap-px border border-border/70 bg-border/70 sm:grid-cols-2`,
                  children: [
                    {
                      title: `The Memorial Clinic`,
                      body: `Fortnightly written-pleading workshops with line-by-line review by senior members and visiting counsel.`,
                    },
                    {
                      title: `The Travelling Squad`,
                      body: `Teams selected through the Aequitas intra-collegiate rounds represent the institution nationally and abroad.`,
                    },
                    {
                      title: `The Permanent Record`,
                      body: `Every scoresheet, memorial and result since 1998 catalogued and available to participating institutions.`,
                    },
                    {
                      title: `The Visiting Bench`,
                      body: `Sitting advocates, arbitrators and retired judges preside over final rounds each season.`,
                    },
                  ].map((e, t) =>
                    (0, y.jsxs)(
                      p,
                      {
                        delay: t * 80,
                        className: `bg-background p-8`,
                        children: [
                          (0, y.jsx)(`h3`, {
                            className: `font-display text-2xl`,
                            children: e.title,
                          }),
                          (0, y.jsx)(`p`, {
                            className: `mt-3 text-sm leading-relaxed text-muted-foreground`,
                            children: e.body,
                          }),
                        ],
                      },
                      e.title,
                    ),
                  ),
                }),
                (0, y.jsx)(p, {
                  delay: 120,
                  className: `mt-10`,
                  children: (0, y.jsxs)(l, {
                    to: `/committee`,
                    className: `link-underline inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-gold uppercase`,
                    children: [
                      `Meet the executive committee`,
                      (0, y.jsx)(c, { className: `h-3.5 w-3.5` }),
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
function T({ moot: e }) {
  return (0, y.jsx)(`section`, {
    className: `relative border-y border-border/70 bg-ink-deep`,
    children: (0, y.jsx)(`div`, {
      className: `mx-auto w-full max-w-7xl px-6 py-24 sm:py-32 lg:px-10`,
      children: (0, y.jsx)(p, {
        className: `grain group relative overflow-hidden border border-hairline bg-card`,
        children: (0, y.jsxs)(`div`, {
          className: `grid lg:grid-cols-[1.05fr_1fr]`,
          children: [
            (0, y.jsxs)(`div`, {
              className: `relative min-h-[18rem] overflow-hidden`,
              children: [
                (0, y.jsx)(`img`, {
                  src: _[e.image],
                  alt: `${e.name} — ${e.edition}`,
                  loading: `lazy`,
                  width: 1200,
                  height: 900,
                  className: `absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105`,
                }),
                (0, y.jsx)(`div`, {
                  className: `absolute inset-0 bg-linear-to-r from-ink-deep/85 via-ink-deep/40 to-card`,
                }),
                (0, y.jsx)(`div`, {
                  className: `absolute top-8 left-8`,
                  children: (0, y.jsx)(`span`, {
                    className: `border border-gold/60 bg-ink-deep/70 px-4 py-2 text-[10px] tracking-[0.26em] text-gold uppercase backdrop-blur-sm`,
                    children: `Registrations open`,
                  }),
                }),
              ],
            }),
            (0, y.jsxs)(`div`, {
              className: `relative z-10 p-9 sm:p-14`,
              children: [
                (0, y.jsxs)(`p`, {
                  className: `eyebrow`,
                  children: [e.edition, ` · `, e.year],
                }),
                (0, y.jsx)(`h2`, {
                  className: `mt-5 text-4xl leading-tight sm:text-5xl`,
                  children: e.name,
                }),
                (0, y.jsx)(`div`, { className: `rule-gold mt-7` }),
                (0, y.jsx)(`p`, {
                  className: `mt-7 text-sm leading-relaxed text-muted-foreground`,
                  children: e.summary,
                }),
                (0, y.jsx)(`dl`, {
                  className: `mt-9 grid grid-cols-2 gap-x-6 gap-y-6`,
                  children: [
                    [`Dates`, e.dates],
                    [`Venue`, e.venue],
                    [`Proposition`, e.proposition],
                    [`Field`, e.teams],
                  ].map(([e, t]) =>
                    (0, y.jsxs)(
                      `div`,
                      {
                        children: [
                          (0, y.jsx)(`dt`, {
                            className: `text-[10px] tracking-[0.26em] text-muted-foreground uppercase`,
                            children: e,
                          }),
                          (0, y.jsx)(`dd`, {
                            className: `mt-2 font-display text-lg leading-snug`,
                            children: t,
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                }),
                (0, y.jsxs)(l, {
                  to: `/moots/$slug`,
                  params: { slug: e.slug },
                  className: `mt-11 inline-flex items-center gap-3 border border-gold px-7 py-3.5 text-[11px] font-medium tracking-[0.24em] text-gold uppercase transition-colors duration-300 hover:bg-gold hover:text-primary-foreground`,
                  children: [
                    `View the announcement`,
                    (0, y.jsx)(s, { className: `h-3.5 w-3.5` }),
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
function E() {
  return (0, y.jsx)(`section`, {
    className: `grain relative overflow-hidden mesh-veil`,
    children: (0, y.jsx)(`div`, {
      className: `relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:py-32 lg:px-10`,
      children: (0, y.jsx)(`div`, {
        className: `grid gap-14 lg:grid-cols-2 lg:gap-20`,
        children: r.map((e, t) =>
          (0, y.jsxs)(
            p,
            {
              delay: t * 120,
              children: [
                (0, y.jsx)(`p`, {
                  "aria-hidden": `true`,
                  className: `font-display text-6xl leading-none text-gold/40`,
                  children: `“`,
                }),
                (0, y.jsx)(`blockquote`, {
                  className: `mt-2 font-display text-2xl leading-snug italic sm:text-3xl`,
                  children: e.quote,
                }),
                (0, y.jsxs)(`div`, {
                  className: `mt-8 flex items-center gap-4`,
                  children: [
                    (0, y.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `h-px w-10 bg-gold/70`,
                    }),
                    (0, y.jsxs)(`div`, {
                      children: [
                        (0, y.jsx)(`p`, {
                          className: `text-sm font-medium`,
                          children: e.author,
                        }),
                        (0, y.jsx)(`p`, {
                          className: `text-xs text-muted-foreground`,
                          children: e.role,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            },
            e.author,
          ),
        ),
      }),
    }),
  });
}
export { S as component };
