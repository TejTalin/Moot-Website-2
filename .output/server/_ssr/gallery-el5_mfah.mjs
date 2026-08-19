import { n as __toESM } from "../_runtime.mjs";
import { t as ALUMNI } from "./society-q9MyZKb_.mjs";
import {
  n as require_react,
  r as require_jsx_runtime,
} from "../_libs/react+tanstack__react-query.mjs";
import { t as Reveal } from "./Reveal-DM9xGJo_.mjs";
import { t as PageHeader } from "./SectionHeading-CWw--zqO.mjs";
import {
  h as ChevronLeft,
  m as ChevronRight,
  t as X,
} from "../_libs/lucide-react.mjs";
import { t as IMAGES } from "./images-BgaPU5R2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-el5_mfah.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PHOTOS = [
  {
    key: "moot-3",
    caption: "Final round bench, Excelsior National XVII",
    span: "row-span-2",
  },
  {
    key: "moot-1",
    caption: "The Society's ceremonial scales, Moot Court Hall",
    span: "",
  },
  {
    key: "about-moot",
    caption: "Counsel in rebuttal, Vidhi Shastra IX",
    span: "row-span-2",
  },
  {
    key: "moot-2",
    caption: "Memorials submitted for the 2025 season",
    span: "",
  },
  {
    key: "hero-columns",
    caption: "The colonnade, Block C",
    span: "row-span-2",
  },
  {
    key: "moot-4",
    caption: "Valedictory session, Aequitas XXII",
    span: "",
  },
];
function Gallery() {
  const [active, setActive] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight")
        setActive((i) => ((i ?? 0) + 1) % PHOTOS.length);
      if (e.key === "ArrowLeft")
        setActive((i) => ((i ?? 0) - 1 + PHOTOS.length) % PHOTOS.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);
  const current = active === null ? null : PHOTOS[active];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Archive",
          title: "Gallery & Alumni",
          intro:
            "A visual record of the Society's seasons, and the members who carried its habits of preparation into practice.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className:
                "grid auto-rows-[13rem] grid-cols-2 gap-4 sm:auto-rows-[15rem] lg:grid-cols-3 lg:gap-6",
              children: PHOTOS.map((photo, i) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  Reveal,
                  {
                    delay: i * 60,
                    className: photo.span,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: () => setActive(i),
                        className:
                          "group relative block h-full w-full overflow-hidden border border-border/70",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                            src: IMAGES[photo.key],
                            alt: photo.caption,
                            loading: "lazy",
                            className:
                              "absolute inset-0 h-full w-full object-cover grayscale-[45%] transition-all duration-[1100ms] group-hover:scale-110 group-hover:grayscale-0",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className:
                              "absolute inset-0 bg-linear-to-t from-ink-deep/90 via-ink-deep/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "absolute inset-x-0 bottom-0 p-5 text-left text-xs leading-relaxed text-foreground/85 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                            children: photo.caption,
                          }),
                        ],
                      },
                    ),
                  },
                  photo.key + i,
                ),
              ),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
              className: "mt-28",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
                  className:
                    "grid gap-6 border-b border-border/70 pb-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-end lg:gap-16",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                      className: "text-3xl sm:text-4xl",
                      children: "Alumni Spotlight",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className:
                        "max-w-xl text-sm leading-relaxed text-muted-foreground",
                      children:
                        "Members of the Society remain on its rolls for life. A selection of those now practising, teaching and sitting.",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "mt-10 grid gap-px bg-border/60 sm:grid-cols-2 lg:grid-cols-3",
                  children: ALUMNI.map((person, i) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      Reveal,
                      {
                        delay: i * 70,
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                          "article",
                          {
                            className:
                              "group grain relative h-full bg-card p-8 transition-colors duration-500 hover:bg-secondary",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className:
                                  "text-[10px] tracking-[0.26em] text-gold uppercase",
                                children: person.year,
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                "h3",
                                {
                                  className:
                                    "mt-4 font-display text-2xl leading-tight",
                                  children: person.name,
                                },
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                "div",
                                {
                                  className:
                                    "mt-5 h-px w-10 bg-gold/60 transition-all duration-500 group-hover:w-20",
                                },
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className:
                                  "mt-5 text-sm leading-relaxed text-muted-foreground",
                                children: person.position,
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className:
                                  "mt-3 text-xs text-muted-foreground/80 italic",
                                children: person.note,
                              }),
                            ],
                          },
                        ),
                      },
                      person.name,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
        current
          ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              role: "dialog",
              "aria-modal": "true",
              "aria-label": current.caption,
              className:
                "fixed inset-0 z-[90] flex items-center justify-center bg-ink-deep/96 px-5 py-16 backdrop-blur-md",
              onClick: () => setActive(null),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  "aria-label": "Close",
                  onClick: () => setActive(null),
                  className:
                    "absolute top-6 right-6 flex h-11 w-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
                    className: "h-4 w-4",
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  "aria-label": "Previous",
                  onClick: (e) => {
                    e.stopPropagation();
                    setActive(
                      (i) => ((i ?? 0) - 1 + PHOTOS.length) % PHOTOS.length,
                    );
                  },
                  className:
                    "absolute left-4 flex h-11 w-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold sm:left-8",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    ChevronLeft,
                    { className: "h-4 w-4" },
                  ),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  "aria-label": "Next",
                  onClick: (e) => {
                    e.stopPropagation();
                    setActive((i) => ((i ?? 0) + 1) % PHOTOS.length);
                  },
                  className:
                    "absolute right-4 flex h-11 w-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold sm:right-8",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    ChevronRight,
                    { className: "h-4 w-4" },
                  ),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
                  className: "animate-rise max-h-full w-full max-w-5xl",
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                      src: IMAGES[current.key],
                      alt: current.caption,
                      className:
                        "max-h-[74vh] w-full border border-hairline object-contain",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
                      className:
                        "mt-5 text-center text-xs tracking-[0.2em] text-muted-foreground uppercase",
                      children: current.caption,
                    }),
                  ],
                }),
              ],
            })
          : null,
      ],
    },
  );
}
//#endregion
export { Gallery as component };
