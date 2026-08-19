import { d as e, f as t, m as n, t as r } from "./society-DQJz6JpX.js";
import { c as i, i as a } from "./index-CPak3q1d.js";
import { t as o } from "./Reveal-LFh4NVq1.js";
import { t as s } from "./SectionHeading-BCfOEO2_.js";
import { t as c } from "./images-D4zmLyJ6.js";
var l = i(`chevron-left`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]),
  u = i(`chevron-right`, [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]]),
  d = n(t()),
  f = e(),
  p = [
    {
      key: `moot-3`,
      caption: `Final round bench, Excelsior National XVII`,
      span: `row-span-2`,
    },
    {
      key: `moot-1`,
      caption: `The Society's ceremonial scales, Moot Court Hall`,
      span: ``,
    },
    {
      key: `about-moot`,
      caption: `Counsel in rebuttal, Vidhi Shastra IX`,
      span: `row-span-2`,
    },
    {
      key: `moot-2`,
      caption: `Memorials submitted for the 2025 season`,
      span: ``,
    },
    {
      key: `hero-columns`,
      caption: `The colonnade, Block C`,
      span: `row-span-2`,
    },
    { key: `moot-4`, caption: `Valedictory session, Aequitas XXII`, span: `` },
  ];
function m() {
  let [e, t] = (0, d.useState)(null);
  (0, d.useEffect)(() => {
    if (e === null) return;
    let n = (e) => {
      (e.key === `Escape` && t(null),
        e.key === `ArrowRight` && t((e) => ((e ?? 0) + 1) % p.length),
        e.key === `ArrowLeft` &&
          t((e) => ((e ?? 0) - 1 + p.length) % p.length));
    };
    return (
      window.addEventListener(`keydown`, n),
      (document.body.style.overflow = `hidden`),
      () => {
        (window.removeEventListener(`keydown`, n),
          (document.body.style.overflow = ``));
      }
    );
  }, [e]);
  let n = e === null ? null : p[e];
  return (0, f.jsxs)(f.Fragment, {
    children: [
      (0, f.jsx)(s, {
        eyebrow: `Archive`,
        title: `Gallery & Alumni`,
        intro: `A visual record of the Society's seasons, and the members who carried its habits of preparation into practice.`,
      }),
      (0, f.jsxs)(`div`, {
        className: `mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10`,
        children: [
          (0, f.jsx)(`div`, {
            className: `grid auto-rows-[13rem] grid-cols-2 gap-4 sm:auto-rows-[15rem] lg:grid-cols-3 lg:gap-6`,
            children: p.map((e, n) =>
              (0, f.jsx)(
                o,
                {
                  delay: n * 60,
                  className: e.span,
                  children: (0, f.jsxs)(`button`, {
                    type: `button`,
                    onClick: () => t(n),
                    className: `group relative block h-full w-full overflow-hidden border border-border/70`,
                    children: [
                      (0, f.jsx)(`img`, {
                        src: c[e.key],
                        alt: e.caption,
                        loading: `lazy`,
                        className: `absolute inset-0 h-full w-full object-cover grayscale-[45%] transition-all duration-[1100ms] group-hover:scale-110 group-hover:grayscale-0`,
                      }),
                      (0, f.jsx)(`div`, {
                        className: `absolute inset-0 bg-linear-to-t from-ink-deep/90 via-ink-deep/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95`,
                      }),
                      (0, f.jsx)(`span`, {
                        className: `absolute inset-x-0 bottom-0 p-5 text-left text-xs leading-relaxed text-foreground/85 opacity-0 transition-opacity duration-500 group-hover:opacity-100`,
                        children: e.caption,
                      }),
                    ],
                  }),
                },
                e.key + n,
              ),
            ),
          }),
          (0, f.jsxs)(`section`, {
            className: `mt-28`,
            children: [
              (0, f.jsxs)(o, {
                className: `grid gap-6 border-b border-border/70 pb-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-end lg:gap-16`,
                children: [
                  (0, f.jsx)(`h2`, {
                    className: `text-3xl sm:text-4xl`,
                    children: `Alumni Spotlight`,
                  }),
                  (0, f.jsx)(`p`, {
                    className: `max-w-xl text-sm leading-relaxed text-muted-foreground`,
                    children: `Members of the Society remain on its rolls for life. A selection of those now practising, teaching and sitting.`,
                  }),
                ],
              }),
              (0, f.jsx)(`div`, {
                className: `mt-10 grid gap-px bg-border/60 sm:grid-cols-2 lg:grid-cols-3`,
                children: r.map((e, t) =>
                  (0, f.jsx)(
                    o,
                    {
                      delay: t * 70,
                      children: (0, f.jsxs)(`article`, {
                        className: `group grain relative h-full bg-card p-8 transition-colors duration-500 hover:bg-secondary`,
                        children: [
                          (0, f.jsx)(`p`, {
                            className: `text-[10px] tracking-[0.26em] text-gold uppercase`,
                            children: e.year,
                          }),
                          (0, f.jsx)(`h3`, {
                            className: `mt-4 font-display text-2xl leading-tight`,
                            children: e.name,
                          }),
                          (0, f.jsx)(`div`, {
                            className: `mt-5 h-px w-10 bg-gold/60 transition-all duration-500 group-hover:w-20`,
                          }),
                          (0, f.jsx)(`p`, {
                            className: `mt-5 text-sm leading-relaxed text-muted-foreground`,
                            children: e.position,
                          }),
                          (0, f.jsx)(`p`, {
                            className: `mt-3 text-xs text-muted-foreground/80 italic`,
                            children: e.note,
                          }),
                        ],
                      }),
                    },
                    e.name,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
      n
        ? (0, f.jsxs)(`div`, {
            role: `dialog`,
            "aria-modal": `true`,
            "aria-label": n.caption,
            className: `fixed inset-0 z-[90] flex items-center justify-center bg-ink-deep/96 px-5 py-16 backdrop-blur-md`,
            onClick: () => t(null),
            children: [
              (0, f.jsx)(`button`, {
                type: `button`,
                "aria-label": `Close`,
                onClick: () => t(null),
                className: `absolute top-6 right-6 flex h-11 w-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold`,
                children: (0, f.jsx)(a, { className: `h-4 w-4` }),
              }),
              (0, f.jsx)(`button`, {
                type: `button`,
                "aria-label": `Previous`,
                onClick: (e) => {
                  (e.stopPropagation(),
                    t((e) => ((e ?? 0) - 1 + p.length) % p.length));
                },
                className: `absolute left-4 flex h-11 w-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold sm:left-8`,
                children: (0, f.jsx)(l, { className: `h-4 w-4` }),
              }),
              (0, f.jsx)(`button`, {
                type: `button`,
                "aria-label": `Next`,
                onClick: (e) => {
                  (e.stopPropagation(), t((e) => ((e ?? 0) + 1) % p.length));
                },
                className: `absolute right-4 flex h-11 w-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold sm:right-8`,
                children: (0, f.jsx)(u, { className: `h-4 w-4` }),
              }),
              (0, f.jsxs)(`figure`, {
                className: `animate-rise max-h-full w-full max-w-5xl`,
                onClick: (e) => e.stopPropagation(),
                children: [
                  (0, f.jsx)(`img`, {
                    src: c[n.key],
                    alt: n.caption,
                    className: `max-h-[74vh] w-full border border-hairline object-contain`,
                  }),
                  (0, f.jsx)(`figcaption`, {
                    className: `mt-5 text-center text-xs tracking-[0.2em] text-muted-foreground uppercase`,
                    children: n.caption,
                  }),
                ],
              }),
            ],
          })
        : null,
    ],
  });
}
export { m as component };
