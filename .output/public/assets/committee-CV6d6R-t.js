import { d as e, n as t } from "./society-DQJz6JpX.js";
import { t as n } from "./Reveal-LFh4NVq1.js";
import { t as r } from "./SectionHeading-BCfOEO2_.js";
var i = e();
function a(e) {
  return e
    .split(` `)
    .map((e) => e[0])
    .slice(0, 2)
    .join(``);
}
function o() {
  return (0, i.jsxs)(i.Fragment, {
    children: [
      (0, i.jsx)(r, {
        eyebrow: `Session 2026 – 27`,
        title: `The Executive Committee`,
        intro: `The Society is administered by an elected executive, answerable to the faculty patron and to the general body of members. Each office carries a defined charge over competitions, research, records or outreach.`,
      }),
      (0, i.jsx)(`div`, {
        className: `mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10`,
        children: t.map((e, t) =>
          (0, i.jsxs)(
            `section`,
            {
              className: t > 0 ? `mt-24` : ``,
              children: [
                (0, i.jsxs)(n, {
                  className: `grid gap-6 border-b border-border/70 pb-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-end lg:gap-16`,
                  children: [
                    (0, i.jsx)(`h2`, {
                      className: `text-3xl sm:text-4xl`,
                      children: e.tier,
                    }),
                    (0, i.jsx)(`p`, {
                      className: `max-w-xl text-sm leading-relaxed text-muted-foreground`,
                      children: e.blurb,
                    }),
                  ],
                }),
                (0, i.jsx)(`div`, {
                  className:
                    `mt-10 grid gap-8 ` +
                    (t === 0
                      ? `sm:grid-cols-2`
                      : t === 1
                        ? `sm:grid-cols-2 lg:grid-cols-3`
                        : `sm:grid-cols-2 lg:grid-cols-4`),
                  children: e.members.map((e, t) =>
                    (0, i.jsx)(
                      n,
                      {
                        delay: t * 80,
                        children: (0, i.jsxs)(`article`, {
                          className: `card-lift group grain relative h-full overflow-hidden border border-border/70 bg-card`,
                          children: [
                            (0, i.jsxs)(`div`, {
                              className: `relative aspect-4/5 overflow-hidden bg-secondary`,
                              children: [
                                (0, i.jsx)(`div`, {
                                  className: `fluted absolute inset-0`,
                                }),
                                (0, i.jsx)(`div`, {
                                  className: `absolute inset-0 flex items-center justify-center`,
                                  children: (0, i.jsx)(`span`, {
                                    className: `font-display text-6xl text-gold/25`,
                                    children: a(e.name),
                                  }),
                                }),
                                (0, i.jsx)(`div`, {
                                  className: `pointer-events-none absolute inset-0 bg-linear-to-t from-card via-card/10 to-transparent`,
                                }),
                                (0, i.jsx)(`div`, {
                                  className: `absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100`,
                                  children: (0, i.jsx)(`p`, {
                                    className: `border-l border-gold/70 pl-4 text-xs leading-relaxed text-foreground/85`,
                                    children: e.bio,
                                  }),
                                }),
                              ],
                            }),
                            (0, i.jsxs)(`div`, {
                              className: `border-t border-border/70 p-6`,
                              children: [
                                (0, i.jsx)(`p`, {
                                  className: `text-[10px] tracking-[0.26em] text-gold uppercase`,
                                  children: e.role,
                                }),
                                (0, i.jsx)(`h3`, {
                                  className: `mt-3 font-display text-2xl leading-tight`,
                                  children: e.name,
                                }),
                                (0, i.jsx)(`p`, {
                                  className: `mt-2 text-xs text-muted-foreground`,
                                  children: e.year,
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
      }),
    ],
  });
}
export { o as component };
