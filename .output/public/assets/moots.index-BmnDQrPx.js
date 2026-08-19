import { d as e, r as t } from "./society-DQJz6JpX.js";
import { t as n } from "./arrow-up-right-Dx_2ZhoZ.js";
import { l as r } from "./index-DxU98j-q.js";
import { t as i } from "./Reveal-LFh4NVq1.js";
import { t as a } from "./SectionHeading-BCfOEO2_.js";
import { t as o } from "./images-D4zmLyJ6.js";
var s = e();
function c() {
  let e = t.filter((e) => e.status === `upcoming`),
    n = t.filter((e) => e.status === `past`);
  return (0, s.jsxs)(s.Fragment, {
    children: [
      (0, s.jsx)(a, {
        eyebrow: `Competitions`,
        title: `Our Moots`,
        intro: `Three competitions run on a fixed annual calendar — a national open, an invitational arbitration moot, and the intra-collegiate rounds from which the travelling squad is drawn.`,
      }),
      (0, s.jsxs)(`div`, {
        className: `mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10`,
        children: [
          (0, s.jsx)(l, { title: `Now Open`, moots: e, featured: !0 }),
          (0, s.jsx)(l, {
            title: `Past Editions`,
            moots: n,
            className: `mt-24`,
          }),
        ],
      }),
    ],
  });
}
function l({ title: e, moots: t, featured: a = !1, className: c = `` }) {
  return (0, s.jsxs)(`section`, {
    className: c,
    children: [
      (0, s.jsxs)(i, {
        className: `flex items-end justify-between border-b border-border/70 pb-6`,
        children: [
          (0, s.jsx)(`h2`, { className: `text-3xl sm:text-4xl`, children: e }),
          (0, s.jsxs)(`span`, {
            className: `text-[10px] tracking-[0.26em] text-muted-foreground uppercase`,
            children: [t.length, ` `, t.length === 1 ? `edition` : `editions`],
          }),
        ],
      }),
      (0, s.jsx)(`div`, {
        className:
          `mt-10 grid gap-8 ` + (a ? `` : `sm:grid-cols-2 lg:grid-cols-3`),
        children: t.map((e, t) =>
          (0, s.jsx)(
            i,
            {
              delay: t * 80,
              className: `h-full`,
              children: (0, s.jsxs)(r, {
                to: `/moots/$slug`,
                params: { slug: e.slug },
                className: `card-lift group grain relative block h-full overflow-hidden border border-border/70 bg-card`,
                children: [
                  (0, s.jsxs)(`div`, {
                    className:
                      `relative overflow-hidden ` +
                      (a ? `aspect-16/7` : `aspect-4/3`),
                    children: [
                      (0, s.jsx)(`img`, {
                        src: o[e.image],
                        alt: `${e.name}, ${e.edition}`,
                        loading: `lazy`,
                        width: 1200,
                        height: 900,
                        className: `absolute inset-0 h-full w-full object-cover grayscale-[40%] transition-all duration-[1100ms] group-hover:scale-105 group-hover:grayscale-0`,
                      }),
                      (0, s.jsx)(`div`, {
                        className: `absolute inset-0 bg-linear-to-t from-card via-ink-deep/45 to-ink-deep/20`,
                      }),
                      (0, s.jsx)(`span`, {
                        className: `absolute top-5 left-5 border border-gold/50 bg-ink-deep/70 px-3 py-1.5 text-[10px] tracking-[0.24em] text-gold uppercase backdrop-blur-sm`,
                        children: e.status === `upcoming` ? `Upcoming` : e.year,
                      }),
                    ],
                  }),
                  (0, s.jsxs)(`div`, {
                    className: `relative z-10 ` + (a ? `p-9 sm:p-12` : `p-7`),
                    children: [
                      (0, s.jsx)(`p`, {
                        className: `text-[10px] tracking-[0.26em] text-muted-foreground uppercase`,
                        children: e.edition,
                      }),
                      (0, s.jsx)(`h3`, {
                        className:
                          `mt-3 font-display leading-tight ` +
                          (a ? `text-4xl sm:text-5xl` : `text-2xl`),
                        children: e.name,
                      }),
                      (0, s.jsx)(`div`, {
                        className: `mt-5 h-px w-12 bg-gold/60`,
                      }),
                      (0, s.jsx)(`p`, {
                        className: `mt-5 text-sm leading-relaxed text-muted-foreground`,
                        children: e.proposition,
                      }),
                      (0, s.jsxs)(`p`, {
                        className: `mt-6 flex items-center gap-2 text-[11px] tracking-[0.22em] text-gold uppercase`,
                        children: [
                          e.dates,
                          (0, s.jsx)(n, {
                            className: `h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5`,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            },
            e.slug,
          ),
        ),
      }),
    ],
  });
}
export { c as component };
