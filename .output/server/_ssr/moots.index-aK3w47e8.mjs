import { r as MOOTS } from "./society-q9MyZKb_.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Reveal } from "./Reveal-DM9xGJo_.mjs";
import { t as PageHeader } from "./SectionHeading-CWw--zqO.mjs";
import { _ as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as IMAGES } from "./images-BgaPU5R2.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/moots.index-aK3w47e8.js
var import_jsx_runtime = require_jsx_runtime();
function MootsIndex() {
  const upcoming = MOOTS.filter((m) => m.status === "upcoming");
  const past = MOOTS.filter((m) => m.status === "past");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Competitions",
          title: "Our Moots",
          intro:
            "Three competitions run on a fixed annual calendar — a national open, an invitational arbitration moot, and the intra-collegiate rounds from which the travelling squad is drawn.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
              title: "Now Open",
              moots: upcoming,
              featured: true,
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
              title: "Past Editions",
              moots: past,
              className: "mt-24",
            }),
          ],
        }),
      ],
    },
  );
}
function Section({ title, moots, featured = false, className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
    className,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
        className:
          "flex items-end justify-between border-b border-border/70 pb-6",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
            className: "text-3xl sm:text-4xl",
            children: title,
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
            className:
              "text-[10px] tracking-[0.26em] text-muted-foreground uppercase",
            children: [
              moots.length,
              " ",
              moots.length === 1 ? "edition" : "editions",
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className:
          "mt-10 grid gap-8 " +
          (featured ? "" : "sm:grid-cols-2 lg:grid-cols-3"),
        children: moots.map((moot, i) =>
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            Reveal,
            {
              delay: i * 80,
              className: "h-full",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                to: "/moots/$slug",
                params: { slug: moot.slug },
                className:
                  "card-lift group grain relative block h-full overflow-hidden border border-border/70 bg-card",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className:
                      "relative overflow-hidden " +
                      (featured ? "aspect-16/7" : "aspect-4/3"),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                        src: IMAGES[moot.image],
                        alt: `${moot.name}, ${moot.edition}`,
                        loading: "lazy",
                        width: 1200,
                        height: 900,
                        className:
                          "absolute inset-0 h-full w-full object-cover grayscale-[40%] transition-all duration-[1100ms] group-hover:scale-105 group-hover:grayscale-0",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className:
                          "absolute inset-0 bg-linear-to-t from-card via-ink-deep/45 to-ink-deep/20",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className:
                          "absolute top-5 left-5 border border-gold/50 bg-ink-deep/70 px-3 py-1.5 text-[10px] tracking-[0.24em] text-gold uppercase backdrop-blur-sm",
                        children:
                          moot.status === "upcoming" ? "Upcoming" : moot.year,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className:
                      "relative z-10 " + (featured ? "p-9 sm:p-12" : "p-7"),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className:
                          "text-[10px] tracking-[0.26em] text-muted-foreground uppercase",
                        children: moot.edition,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                        className:
                          "mt-3 font-display leading-tight " +
                          (featured ? "text-4xl sm:text-5xl" : "text-2xl"),
                        children: moot.name,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "mt-5 h-px w-12 bg-gold/60",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className:
                          "mt-5 text-sm leading-relaxed text-muted-foreground",
                        children: moot.proposition,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                        className:
                          "mt-6 flex items-center gap-2 text-[11px] tracking-[0.22em] text-gold uppercase",
                        children: [
                          moot.dates,
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            ArrowUpRight,
                            {
                              className:
                                "h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                            },
                          ),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            },
            moot.slug,
          ),
        ),
      }),
    ],
  });
}
//#endregion
export { MootsIndex as component };
