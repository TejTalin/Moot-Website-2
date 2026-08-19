import { a as e, d as t, f as n, m as r } from "./society-DQJz6JpX.js";
import { r as i } from "./index-DxU98j-q.js";
import { t as a } from "./Reveal-LFh4NVq1.js";
import { t as o } from "./SectionHeading-BCfOEO2_.js";
var s = r(n()),
  c = t(),
  l = Object.keys(e).sort((e, t) => Number(t) - Number(e));
function u() {
  let [t, n] = (0, s.useState)(l[0] ?? ``),
    r = e[t] ?? [];
  return (0, c.jsxs)(c.Fragment, {
    children: [
      (0, c.jsx)(o, {
        eyebrow: `The Permanent Record`,
        title: `Achievements & Results`,
        intro: `Every result declared by the Society since its constitution is entered into a permanent register. The entries below are reproduced from the signed scoresheets held by the Coordinator of Records.`,
      }),
      (0, c.jsxs)(`div`, {
        className: `mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10`,
        children: [
          (0, c.jsx)(`div`, {
            role: `tablist`,
            "aria-label": `Results by year`,
            className: `flex flex-wrap gap-px border border-border/70 bg-border/70`,
            children: l.map((e) =>
              (0, c.jsx)(
                `button`,
                {
                  role: `tab`,
                  "aria-selected": e === t,
                  onClick: () => n(e),
                  className:
                    `flex-1 bg-background px-6 py-5 font-display text-2xl transition-colors duration-300 sm:text-3xl ` +
                    (e === t
                      ? `bg-card text-gold`
                      : `text-muted-foreground hover:text-foreground`),
                  children: e,
                },
                e,
              ),
            ),
          }),
          (0, c.jsx)(`div`, {
            className: `mt-14 space-y-10`,
            children: r.map((e, n) =>
              (0, c.jsx)(
                a,
                {
                  delay: n * 90,
                  children: (0, c.jsxs)(`article`, {
                    className: `card-lift grain relative overflow-hidden border border-border/70 bg-card`,
                    children: [
                      (0, c.jsx)(i, {
                        className: `absolute -right-10 -bottom-16 h-72 w-72 text-gold/[0.05]`,
                      }),
                      (0, c.jsxs)(`div`, {
                        className: `relative z-10 grid gap-10 p-8 sm:p-12 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16`,
                        children: [
                          (0, c.jsxs)(`div`, {
                            children: [
                              (0, c.jsx)(`p`, {
                                className: `eyebrow`,
                                children: e.edition,
                              }),
                              (0, c.jsx)(`h2`, {
                                className: `mt-4 font-display text-3xl leading-tight`,
                                children: e.competition,
                              }),
                              (0, c.jsxs)(`p`, {
                                className: `mt-4 text-sm text-muted-foreground`,
                                children: [
                                  `Declared `,
                                  t,
                                  ` · Signed record no. `,
                                  t,
                                  `/`,
                                  n + 1,
                                ],
                              }),
                            ],
                          }),
                          (0, c.jsx)(`dl`, {
                            className: `grid gap-px bg-border/60 sm:grid-cols-2`,
                            children: [
                              [`Winners`, e.winner, !0],
                              [`Runners-up`, e.runnerUp, !1],
                              [`Best Memorial`, e.bestMemorial, !1],
                              [`Best Speaker`, e.bestSpeaker, !1],
                              [`Best Researcher`, e.bestResearcher, !1],
                            ].map(([e, t, n]) =>
                              (0, c.jsxs)(
                                `div`,
                                {
                                  className: `bg-card p-6 last:sm:col-span-2`,
                                  children: [
                                    (0, c.jsx)(`dt`, {
                                      className: `text-[10px] tracking-[0.26em] text-muted-foreground uppercase`,
                                      children: e,
                                    }),
                                    (0, c.jsx)(`dd`, {
                                      className:
                                        `mt-3 font-display leading-snug ` +
                                        (n ? `text-2xl text-gilt` : `text-xl`),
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
                },
                e.competition + e.edition,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
export { u as component };
