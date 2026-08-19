import { d as e } from "./society-DQJz6JpX.js";
import { t } from "./arrow-right-CEeOSJYq.js";
import { c as n, l as r, n as i, t as a } from "./index-CPak3q1d.js";
import { t as o } from "./Reveal-LFh4NVq1.js";
import { t as s } from "./images-D4zmLyJ6.js";
var c = n(`arrow-left`, [
    [`path`, { d: `m12 19-7-7 7-7`, key: `1l729n` }],
    [`path`, { d: `M19 12H5`, key: `x3x0zl` }],
  ]),
  l = n(`download`, [
    [`path`, { d: `M12 15V3`, key: `m9g1x1` }],
    [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` }],
    [`path`, { d: `m7 10 5 5 5-5`, key: `brsn70` }],
  ]),
  u = n(`file-text`, [
    [
      `path`,
      {
        d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,
        key: `1oefj6`,
      },
    ],
    [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5`, key: `wfsgrz` }],
    [`path`, { d: `M10 9H8`, key: `b1mrlr` }],
    [`path`, { d: `M16 13H8`, key: `t4e002` }],
    [`path`, { d: `M16 17H8`, key: `z1uh3a` }],
  ]),
  d = e();
function f() {
  let { moot: e } = a.useLoaderData();
  return (0, d.jsxs)(d.Fragment, {
    children: [
      (0, d.jsxs)(`header`, {
        className: `grain relative overflow-hidden`,
        children: [
          (0, d.jsx)(`img`, {
            src: s[e.image],
            alt: `${e.name}, ${e.edition}`,
            width: 1200,
            height: 900,
            className: `absolute inset-0 h-full w-full object-cover`,
          }),
          (0, d.jsx)(`div`, { className: `absolute inset-0 bg-ink-deep/80` }),
          (0, d.jsx)(`div`, { className: `veil-bottom absolute inset-0` }),
          (0, d.jsx)(i, {
            className: `absolute inset-y-0 right-0 hidden h-full w-2/5 text-gold/[0.08] lg:block`,
          }),
          (0, d.jsxs)(`div`, {
            className: `relative z-10 mx-auto w-full max-w-7xl px-6 pt-36 pb-20 sm:pt-44 lg:px-10`,
            children: [
              (0, d.jsxs)(r, {
                to: `/moots`,
                className: `link-underline inline-flex items-center gap-2 text-[11px] tracking-[0.24em] text-muted-foreground uppercase hover:text-gold`,
                children: [
                  (0, d.jsx)(c, { className: `h-3.5 w-3.5` }),
                  ` All moots`,
                ],
              }),
              (0, d.jsxs)(`p`, {
                className: `eyebrow mt-10`,
                children: [e.edition, ` · `, e.year],
              }),
              (0, d.jsx)(`h1`, {
                className: `mt-6 max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98]`,
                children: e.name,
              }),
              (0, d.jsx)(`p`, {
                className: `mt-7 max-w-2xl text-base leading-relaxed text-foreground/80`,
                children: e.proposition,
              }),
              (0, d.jsx)(`dl`, {
                className: `mt-12 grid gap-px border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-4`,
                children: [
                  [`Dates`, e.dates],
                  [`Venue`, e.venue],
                  [`Field`, e.teams],
                  [`Registration`, e.fee],
                ].map(([e, t]) =>
                  (0, d.jsxs)(
                    `div`,
                    {
                      className: `bg-ink-deep/70 p-6 backdrop-blur-sm`,
                      children: [
                        (0, d.jsx)(`dt`, {
                          className: `text-[10px] tracking-[0.26em] text-muted-foreground uppercase`,
                          children: e,
                        }),
                        (0, d.jsx)(`dd`, {
                          className: `mt-3 font-display text-lg leading-snug`,
                          children: t,
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
      (0, d.jsx)(`div`, {
        className: `mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10`,
        children: (0, d.jsxs)(`div`, {
          className: `grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-24`,
          children: [
            (0, d.jsxs)(`div`, {
              children: [
                (0, d.jsxs)(o, {
                  children: [
                    (0, d.jsx)(`p`, {
                      className: `eyebrow`,
                      children: `The Problem`,
                    }),
                    (0, d.jsx)(`p`, {
                      className: `mt-6 font-display text-2xl leading-relaxed sm:text-3xl`,
                      children: e.summary,
                    }),
                  ],
                }),
                (0, d.jsxs)(o, {
                  className: `mt-16`,
                  children: [
                    (0, d.jsx)(`h2`, {
                      className: `text-3xl`,
                      children: `Eligibility`,
                    }),
                    (0, d.jsx)(`div`, { className: `rule-gold mt-6` }),
                    (0, d.jsx)(`ul`, {
                      className: `mt-7 space-y-4`,
                      children: e.eligibility.map((e) =>
                        (0, d.jsxs)(
                          `li`,
                          {
                            className: `flex gap-4 text-sm text-muted-foreground`,
                            children: [
                              (0, d.jsx)(`span`, {
                                "aria-hidden": `true`,
                                className: `mt-2.5 h-px w-5 shrink-0 bg-gold/70`,
                              }),
                              (0, d.jsx)(`span`, { children: e }),
                            ],
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, d.jsxs)(o, {
                  className: `mt-16`,
                  children: [
                    (0, d.jsx)(`h2`, {
                      className: `text-3xl`,
                      children: `Calendar`,
                    }),
                    (0, d.jsx)(`div`, { className: `rule-gold mt-6` }),
                    (0, d.jsx)(`ol`, {
                      className: `mt-8 border-l border-border/70`,
                      children: e.schedule.map((e) =>
                        (0, d.jsxs)(
                          `li`,
                          {
                            className: `relative py-6 pl-8`,
                            children: [
                              (0, d.jsx)(`span`, {
                                "aria-hidden": `true`,
                                className: `absolute top-8 -left-[3px] h-1.5 w-1.5 rounded-full bg-gold`,
                              }),
                              (0, d.jsx)(`p`, {
                                className: `text-[10px] tracking-[0.26em] text-gold uppercase`,
                                children: e.date,
                              }),
                              (0, d.jsx)(`h3`, {
                                className: `mt-2 font-display text-xl`,
                                children: e.title,
                              }),
                              (0, d.jsx)(`p`, {
                                className: `mt-1.5 text-sm text-muted-foreground`,
                                children: e.detail,
                              }),
                            ],
                          },
                          e.title,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            }),
            (0, d.jsx)(`aside`, {
              className: `lg:sticky lg:top-28 lg:self-start`,
              children: (0, d.jsxs)(o, {
                className: `grain border border-hairline bg-card p-8`,
                children: [
                  (0, d.jsx)(`p`, {
                    className: `eyebrow`,
                    children: `Documents`,
                  }),
                  (0, d.jsx)(`div`, {
                    className: `mt-6 space-y-3`,
                    children: [
                      { label: `Rulebook & Regulations`, meta: `PDF · 1.4 MB` },
                      { label: `Moot Proposition`, meta: `PDF · 620 KB` },
                      { label: `Memorial Format Guide`, meta: `DOCX · 180 KB` },
                      { label: `Past Winning Memorials`, meta: `ZIP · 8.2 MB` },
                    ].map((e) =>
                      (0, d.jsxs)(
                        `a`,
                        {
                          href: `#`,
                          className: `group flex items-center justify-between gap-4 border border-border/70 px-5 py-4 transition-colors duration-300 hover:border-gold/50`,
                          children: [
                            (0, d.jsxs)(`span`, {
                              className: `flex min-w-0 items-center gap-3`,
                              children: [
                                (0, d.jsx)(u, {
                                  className: `h-4 w-4 shrink-0 text-gold/70`,
                                }),
                                (0, d.jsxs)(`span`, {
                                  className: `min-w-0`,
                                  children: [
                                    (0, d.jsx)(`span`, {
                                      className: `block truncate text-sm`,
                                      children: e.label,
                                    }),
                                    (0, d.jsx)(`span`, {
                                      className: `block text-[11px] text-muted-foreground`,
                                      children: e.meta,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, d.jsx)(l, {
                              className: `h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-gold`,
                            }),
                          ],
                        },
                        e.label,
                      ),
                    ),
                  }),
                  (0, d.jsx)(`div`, { className: `rule-gold mt-9` }),
                  (0, d.jsx)(`p`, {
                    className: `mt-8 text-[10px] tracking-[0.26em] text-muted-foreground uppercase`,
                    children: `Awards`,
                  }),
                  (0, d.jsx)(`p`, {
                    className: `mt-3 font-display text-2xl leading-snug`,
                    children: e.prize,
                  }),
                  e.status === `upcoming`
                    ? (0, d.jsxs)(r, {
                        to: `/registration`,
                        className: `mt-9 flex w-full items-center justify-center gap-3 border border-gold bg-gold px-6 py-4 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-transparent hover:text-gold`,
                        children: [
                          `Register your team`,
                          (0, d.jsx)(t, { className: `h-3.5 w-3.5` }),
                        ],
                      })
                    : (0, d.jsx)(r, {
                        to: `/achievements`,
                        className: `mt-9 flex w-full items-center justify-center gap-3 border border-border px-6 py-4 text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase transition-colors duration-300 hover:border-gold/60 hover:text-gold`,
                        children: `View the results record`,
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
export { f as component };
