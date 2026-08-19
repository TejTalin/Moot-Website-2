import { d as e, s as t } from "./society-DQJz6JpX.js";
import { t as n } from "./Reveal-LFh4NVq1.js";
import { t as r } from "./SectionHeading-BCfOEO2_.js";
var i = e();
function a(e) {
  return e
    .replace(/[^A-Za-z ]/g, ``)
    .split(` `)
    .filter(Boolean)
    .map((e) => e[0])
    .slice(0, 3)
    .join(``);
}
function o() {
  return (0, i.jsxs)(i.Fragment, {
    children: [
      (0, i.jsx)(r, {
        eyebrow: `Partnership`,
        title: `Sponsors & Knowledge Partners`,
        intro: `The Society is funded entirely through institutional partnership. Our partners are chosen for their standing in the profession and their willingness to place practitioners in front of students.`,
      }),
      (0, i.jsxs)(`div`, {
        className: `mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10`,
        children: [
          t.map((e, t) =>
            (0, i.jsxs)(
              `section`,
              {
                className: t > 0 ? `mt-24` : ``,
                children: [
                  (0, i.jsxs)(n, {
                    className: `grid gap-6 border-b border-border/70 pb-8 lg:grid-cols-[minmax(0,24rem)_1fr] lg:items-end lg:gap-16`,
                    children: [
                      (0, i.jsxs)(`div`, {
                        children: [
                          (0, i.jsxs)(`p`, {
                            className: `eyebrow`,
                            children: [`Tier `, String(t + 1).padStart(2, `0`)],
                          }),
                          (0, i.jsx)(`h2`, {
                            className: `mt-4 text-3xl sm:text-4xl`,
                            children: e.tier,
                          }),
                        ],
                      }),
                      (0, i.jsx)(`p`, {
                        className: `max-w-2xl text-sm leading-relaxed text-muted-foreground`,
                        children: e.blurb,
                      }),
                    ],
                  }),
                  (0, i.jsx)(`div`, {
                    className:
                      `mt-10 grid gap-px bg-border/60 ` +
                      (t === 0
                        ? `sm:grid-cols-1`
                        : t === 1
                          ? `sm:grid-cols-2 lg:grid-cols-3`
                          : `sm:grid-cols-2 lg:grid-cols-4`),
                    children: e.sponsors.map((e, r) =>
                      (0, i.jsx)(
                        n,
                        {
                          delay: r * 70,
                          children: (0, i.jsxs)(`div`, {
                            className: `group grain relative flex h-full flex-col items-center justify-center gap-5 bg-card px-8 py-14 text-center transition-colors duration-500 hover:bg-secondary`,
                            children: [
                              (0, i.jsx)(`div`, {
                                className: `flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 transition-colors duration-500 group-hover:border-gold/70`,
                                children: (0, i.jsx)(`span`, {
                                  className: `font-display text-2xl tracking-widest text-gold/80`,
                                  children: a(e.name),
                                }),
                              }),
                              (0, i.jsxs)(`div`, {
                                children: [
                                  (0, i.jsx)(`p`, {
                                    className:
                                      `font-display leading-tight ` +
                                      (t === 0 ? `text-4xl` : `text-2xl`),
                                    children: e.name,
                                  }),
                                  (0, i.jsx)(`p`, {
                                    className: `mt-2 text-xs tracking-wide text-muted-foreground`,
                                    children: e.note,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        },
                        e.name,
                      ),
                    ),
                  }),
                ],
              },
              e.tier,
            ),
          ),
          (0, i.jsxs)(n, {
            className: `mt-24 grain border border-hairline bg-card p-10 text-center sm:p-16`,
            children: [
              (0, i.jsx)(`p`, {
                className: `eyebrow`,
                children: `Partner with the Society`,
              }),
              (0, i.jsx)(`h2`, {
                className: `mx-auto mt-5 max-w-2xl text-3xl leading-tight sm:text-4xl`,
                children: `Association proposals for the 2026–27 season close on 15 September.`,
              }),
              (0, i.jsx)(`div`, {
                className: `rule-gold mx-auto mt-8 max-w-xs`,
              }),
              (0, i.jsx)(`a`, {
                href: `mailto:convenor@lexexcelsior.edu.in`,
                className: `mt-9 inline-flex border border-gold px-8 py-3.5 text-[11px] font-medium tracking-[0.24em] text-gold uppercase transition-colors duration-300 hover:bg-gold hover:text-primary-foreground`,
                children: `Request the partnership brochure`,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { o as component };
