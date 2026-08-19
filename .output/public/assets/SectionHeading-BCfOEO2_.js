import { d as e, u as t } from "./society-DQJz6JpX.js";
import { t as n } from "./Reveal-LFh4NVq1.js";
var r = e();
function i({
  eyebrow: e,
  title: i,
  intro: a,
  align: o = `left`,
  className: s,
}) {
  return (0, r.jsxs)(n, {
    className: t(
      `max-w-2xl`,
      o === `center` && `mx-auto max-w-3xl text-center`,
      s,
    ),
    children: [
      (0, r.jsx)(`p`, { className: `eyebrow`, children: e }),
      (0, r.jsx)(`h2`, { className: `mt-5 text-4xl sm:text-5xl`, children: i }),
      (0, r.jsx)(`div`, {
        "aria-hidden": `true`,
        className: t(`mt-6 h-px w-16 bg-gold/70`, o === `center` && `mx-auto`),
      }),
      a
        ? (0, r.jsx)(`p`, {
            className: `mt-6 text-base leading-relaxed text-muted-foreground`,
            children: a,
          })
        : null,
    ],
  });
}
function a({ eyebrow: e, title: t, intro: n }) {
  return (0, r.jsx)(`header`, {
    className: `grain relative overflow-hidden border-b border-border/70 mesh-veil`,
    children: (0, r.jsxs)(`div`, {
      className: `relative z-10 mx-auto w-full max-w-6xl px-6 pt-36 pb-16 sm:pt-44 sm:pb-24 lg:px-10`,
      children: [
        (0, r.jsx)(`p`, { className: `eyebrow animate-rise`, children: e }),
        (0, r.jsx)(`h1`, {
          className: `mt-6 max-w-3xl text-5xl leading-[0.98] animate-rise sm:text-6xl lg:text-7xl`,
          style: { animationDelay: `80ms` },
          children: t,
        }),
        (0, r.jsx)(`p`, {
          className: `mt-8 max-w-xl text-base leading-relaxed text-muted-foreground animate-rise`,
          style: { animationDelay: `160ms` },
          children: n,
        }),
      ],
    }),
  });
}
export { i as n, a as t };
