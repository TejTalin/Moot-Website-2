import { n as __toESM } from "../_runtime.mjs";
import { i as NAV_LINKS, o as SOCIETY, u as cn } from "./society-q9MyZKb_.mjs";
import {
  n as require_react,
  r as require_jsx_runtime,
  t as QueryClientProvider,
} from "../_libs/react+tanstack__react-query.mjs";
import { n as ScalesMotif } from "./Ornaments-S-NMEdLY.mjs";
import {
  a as Menu,
  c as Linkedin,
  i as Phone,
  l as Instagram,
  o as MapPin,
  r as Twitter,
  s as Mail,
  t as X,
} from "../_libs/lucide-react.mjs";
import {
  c as HeadContent,
  d as createRouter,
  f as Outlet,
  g as Link,
  h as createRootRouteWithContext,
  l as useRouterState,
  m as createFileRoute,
  p as lazyRouteComponent,
  s as Scripts,
  v as useRouter,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route$9 } from "./moots._slug-DaJqFk79.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as Analytics } from "../_libs/vercel__analytics.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Ba6wm5OK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-pMKDRtpu.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context,
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error",
    },
  );
  const message =
    error instanceof Response
      ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`
      : error instanceof Error
        ? error.message
        : String(error);
  const stack = error instanceof Error ? error.stack : void 0;
  window.__lovableReportRuntimeError?.({
    message,
    ...(stack !== void 0 && { stack }),
    filename: window.location.pathname,
  });
}
function Crest({ className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
    viewBox: "0 0 48 48",
    "aria-hidden": "true",
    className,
    fill: "none",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
        d: "M24 3l17 6v13c0 11-7.2 19.4-17 23C14.2 41.4 7 33 7 22V9l17-6z",
        stroke: "currentColor",
        strokeWidth: "1.1",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
        d: "M24 13v18M17 31h14M15 19h18",
        stroke: "currentColor",
        strokeWidth: "1.1",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
        d: "M15 19l-5 8h10l-5-8zM33 19l-5 8h10l-5-8z",
        stroke: "currentColor",
        strokeWidth: "1.1",
      }),
    ],
  });
}
function Navbar() {
  const [scrolled, setScrolled] = (0, import_react.useState)(false);
  const [open, setOpen] = (0, import_react.useState)(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  (0, import_react.useEffect)(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  (0, import_react.useEffect)(() => {
    setOpen(false);
  }, [pathname]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
    className: cn(
      "fixed inset-x-0 top-0 z-50 transition-all duration-500",
      scrolled
        ? "border-b border-hairline bg-ink-deep/80 backdrop-blur-xl"
        : "border-b border-transparent bg-transparent",
    ),
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: cn(
          "mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 transition-all duration-500 lg:px-10",
          scrolled ? "py-3" : "py-5",
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
            to: "/",
            className: "flex min-w-0 items-center gap-3",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crest, {
                className: cn(
                  "shrink-0 text-gold transition-all duration-500",
                  scrolled ? "h-8 w-8" : "h-10 w-10",
                ),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                className: "min-w-0",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className:
                      "block truncate font-display text-lg leading-tight tracking-tight sm:text-xl",
                    children: SOCIETY.short,
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className:
                      "hidden text-[10px] tracking-[0.28em] text-muted-foreground uppercase sm:block",
                    children: "Moot Court Society",
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
            className: "hidden items-center gap-7 xl:flex",
            children: [
              NAV_LINKS.filter((l) => l.to !== "/registration").map((link) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  Link,
                  {
                    to: link.to,
                    activeOptions: { exact: link.to === "/" },
                    className:
                      "link-underline text-[13px] tracking-wide text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground",
                    children: link.label,
                  },
                  link.to,
                ),
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                to: "/registration",
                className:
                  "border border-gold/60 px-5 py-2 text-[11px] font-medium tracking-[0.22em] text-gold uppercase transition-colors duration-300 hover:bg-gold hover:text-primary-foreground",
                children: "Register",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
            type: "button",
            onClick: () => setOpen((v) => !v),
            "aria-label": open ? "Close menu" : "Open menu",
            "aria-expanded": open,
            className:
              "flex h-10 w-10 shrink-0 items-center justify-center border border-border text-foreground xl:hidden",
            children: open
              ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
                  className: "h-4 w-4",
                })
              : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
                  className: "h-4 w-4",
                }),
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: cn(
          "overflow-hidden border-t border-hairline bg-ink-deep/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 xl:hidden",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0",
        ),
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
          className: "mx-auto flex w-full max-w-7xl flex-col px-6 py-4",
          children: NAV_LINKS.map((link) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              Link,
              {
                to: link.to,
                activeOptions: { exact: link.to === "/" },
                className:
                  "border-b border-border/50 py-4 font-display text-2xl text-muted-foreground transition-colors last:border-b-0 data-[status=active]:text-gold",
                children: link.label,
              },
              link.to,
            ),
          ),
        }),
      }),
    ],
  });
}
function Footer() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
    className:
      "grain relative overflow-hidden border-t border-hairline bg-ink-deep",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScalesMotif, {
        className:
          "absolute -right-16 -bottom-24 h-[26rem] w-[26rem] text-gold/[0.06]",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "relative z-10 mx-auto w-full max-w-7xl px-6 py-20 lg:px-10",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr]",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "max-w-md",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                    className: "eyebrow",
                    children: ["Est. ", SOCIETY.founded],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                    className: "mt-5 font-display text-3xl leading-tight",
                    children: SOCIETY.name,
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                    className:
                      "mt-5 text-sm leading-relaxed text-muted-foreground",
                    children: [
                      "A student-run body of ",
                      SOCIETY.institution,
                      ", constituted to advance the practice of oral advocacy and written pleading among law students across the country.",
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "mt-8 flex gap-3",
                    children: [
                      {
                        Icon: Linkedin,
                        label: "LinkedIn",
                      },
                      {
                        Icon: Instagram,
                        label: "Instagram",
                      },
                      {
                        Icon: Twitter,
                        label: "X",
                      },
                    ].map(({ Icon, label }) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "a",
                        {
                          href: "#",
                          "aria-label": label,
                          className:
                            "flex h-10 w-10 items-center justify-center border border-border text-muted-foreground transition-colors duration-300 hover:border-gold/60 hover:text-gold",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            Icon,
                            { className: "h-4 w-4" },
                          ),
                        },
                        label,
                      ),
                    ),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className:
                      "text-[11px] tracking-[0.28em] text-muted-foreground uppercase",
                    children: "Navigate",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
                    className: "mt-6 space-y-3",
                    children: NAV_LINKS.map((link) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "li",
                        {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            Link,
                            {
                              to: link.to,
                              className:
                                "link-underline text-sm text-muted-foreground transition-colors hover:text-foreground",
                              children: link.label,
                            },
                          ),
                        },
                        link.to,
                      ),
                    ),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className:
                      "text-[11px] tracking-[0.28em] text-muted-foreground uppercase",
                    children: "Correspondence",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
                    className: "mt-6 space-y-5 text-sm text-muted-foreground",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
                        className: "flex gap-3",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
                            className: "mt-1 h-4 w-4 shrink-0 text-gold/70",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            children: SOCIETY.address,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
                        className: "flex gap-3",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
                            className: "mt-1 h-4 w-4 shrink-0 text-gold/70",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
                            href: `mailto:${SOCIETY.email}`,
                            className: "link-underline",
                            children: SOCIETY.email,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
                        className: "flex gap-3",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
                            className: "mt-1 h-4 w-4 shrink-0 text-gold/70",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            children: SOCIETY.phone,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "rule-gold mt-16",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className:
              "mt-8 flex flex-col gap-4 text-xs text-muted-foreground/80 md:flex-row md:items-start md:justify-between",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                className: "max-w-3xl leading-relaxed",
                children: [
                  "Disclaimer: This website is intended solely to provide information about the activities of ",
                  SOCIETY.short,
                  ". It does not constitute advertising, solicitation or an invitation for professional legal engagement of any kind.",
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                className: "shrink-0",
                children: [
                  "© ",
                  /* @__PURE__ */ new Date().getFullYear(),
                  " ",
                  SOCIETY.short,
                  ". All rights reserved.",
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var STORAGE_KEY = "lex-excelsior-disclaimer-accepted";
function DisclaimerGate() {
  const [open, setOpen] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) !== "true") setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);
  (0, import_react.useEffect)(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  if (!open) return null;
  const accept = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {}
    setOpen(false);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "disclaimer-title",
    className:
      "fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-ink-deep/95 px-5 py-10 backdrop-blur-md",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "grain animate-rise relative w-full max-w-2xl border border-hairline bg-card shadow-[var(--shadow-editorial)]",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScalesMotif, {
          className: "absolute -top-6 -right-6 h-44 w-44 text-gold/[0.07]",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "relative z-10 px-7 py-10 sm:px-12 sm:py-14",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
              className: "eyebrow",
              children: "Notice to the Visitor",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
              id: "disclaimer-title",
              className: "mt-5 text-3xl sm:text-4xl",
              children: "Please read before you proceed",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "rule-gold mt-7",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className:
                "mt-7 space-y-4 text-sm leading-relaxed text-muted-foreground",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  children:
                    "The Bar Council of India does not permit advertisement or solicitation by advocates or bodies associated with the legal profession. By proceeding further, you acknowledge and confirm that:",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
                  className: "space-y-3",
                  children: [
                    "You are seeking information relating to " +
                      SOCIETY.name +
                      " of your own accord, and there has been no form of solicitation, advertisement or inducement by the Society or its members.",
                    "The contents of this website are provided purely for informational and academic purposes and do not constitute legal advice, an offer of legal services, or an invitation to form any professional relationship.",
                    "The Society accepts no liability for any action taken on the basis of the material published here, and any reliance placed on such material is entirely at your own risk.",
                  ].map((item) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "li",
                      {
                        className: "flex gap-3",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            "aria-hidden": "true",
                            className: "mt-2 h-px w-4 shrink-0 bg-gold/70",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            children: item,
                          }),
                        ],
                      },
                      item,
                    ),
                  ),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className:
                "mt-10 flex flex-col gap-4 sm:flex-row sm:items-center",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: accept,
                  className:
                    "border border-gold bg-gold px-8 py-3.5 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-transparent hover:text-gold",
                  children: "I Agree & Continue",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "text-xs text-muted-foreground/80",
                  children:
                    "Your acknowledgement is remembered for this browsing session only.",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function NotFoundComponent() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "eyebrow",
          children: "Error 404",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "mt-5 font-display text-5xl text-foreground",
          children: "Page not found",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-4 text-sm text-muted-foreground",
          children:
            "The page you are looking for is not part of the Society's record.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mt-8",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
            to: "/",
            className:
              "inline-flex items-center justify-center border border-gold/60 px-6 py-3 text-[11px] font-medium tracking-[0.24em] text-gold uppercase transition-colors hover:bg-gold hover:text-primary-foreground",
            children: "Return home",
          }),
        }),
      ],
    }),
  });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  (0, import_react.useEffect)(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "font-display text-3xl tracking-tight text-foreground",
          children: "This page didn't load",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-3 text-sm text-muted-foreground",
          children:
            "Something went wrong on our end. You can try refreshing or head back home.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-8 flex flex-wrap justify-center gap-3",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              onClick: () => {
                router.invalidate();
                reset();
              },
              className:
                "border border-gold bg-gold px-6 py-3 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors hover:bg-transparent hover:text-gold",
              children: "Try again",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
              href: "/",
              className:
                "border border-border px-6 py-3 text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase transition-colors hover:text-foreground",
              children: "Go home",
            }),
          ],
        }),
      ],
    }),
  });
}
var Route$8 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      { title: "Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "A student-run national moot court society advancing oral advocacy and written pleading.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: styles_default,
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap",
      },
      {
        rel: "icon",
        href: "/favicon.ico",
        type: "image/x-icon",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});
function RootShell({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
    lang: "en",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", {
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
        children: [
          children,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Analytics, {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {}),
        ],
      }),
    ],
  });
}
function RootComponent() {
  const { queryClient } = Route$8.useRouteContext();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
    client: queryClient,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisclaimerGate, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
        className: "min-h-screen",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
    ],
  });
}
var $$splitComponentImporter$7 = () => import("./routes-BTPDk8CA.mjs");
var Route$7 = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lex Excelsior Moot Court Society — National Moot Court Body" },
      {
        name: "description",
        content:
          "Lex Excelsior Moot Court Society: twenty-seven years of national moot competitions, memorial archives and advocacy training at SVNSL.",
      },
      {
        property: "og:title",
        content: "Lex Excelsior Moot Court Society",
      },
      {
        property: "og:description",
        content:
          "Twenty-seven years of national moot competitions, memorial archives and advocacy training.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component"),
});
var $$splitComponentImporter$6 = () => import("./achievements-DWjIxCIX.mjs");
var Route$6 = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements & Results — Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "The permanent record: winners, runners-up, best memorial and best speaker for every edition administered by the Society.",
      },
      {
        property: "og:title",
        content: "Achievements & Results — Lex Excelsior",
      },
      {
        property: "og:description",
        content:
          "Winners, runners-up and individual honours, edition by edition.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component"),
});
var $$splitComponentImporter$5 = () => import("./committee-DYWaIyAn.mjs");
var Route$5 = createFileRoute("/committee")({
  head: () => ({
    meta: [
      { title: "Executive Committee — Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "The office-bearers, convenors and coordinators who administer the Society's competitions, research and records.",
      },
      {
        property: "og:title",
        content: "Executive Committee — Lex Excelsior",
      },
      {
        property: "og:description",
        content:
          "Office-bearers, convenors and coordinators of the Society, 2026–27.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component"),
});
var $$splitComponentImporter$4 = () => import("./contact-BD3gMePm.mjs");
var Route$4 = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "Correspondence addresses for the Society's convenors, the organising committee and partnership enquiries.",
      },
      {
        property: "og:title",
        content: "Contact — Lex Excelsior",
      },
      {
        property: "og:description",
        content: "Reach the Society's convenors and organising committee.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
});
var $$splitComponentImporter$3 = () => import("./gallery-el5_mfah.mjs");
var Route$3 = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery & Alumni — Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "Photographs from the Society's competition seasons and a spotlight on alumni now at the bar, the bench and in chambers.",
      },
      {
        property: "og:title",
        content: "Gallery & Alumni — Lex Excelsior",
      },
      {
        property: "og:description",
        content: "Season photography and alumni spotlights from the Society.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
});
var $$splitComponentImporter$2 = () => import("./registration-DcscoFTe.mjs");
var Route$2 = createFileRoute("/registration")({
  head: () => ({
    meta: [
      { title: "Team Registration — Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "Register a team for the Excelsior National Moot Court Competition: team details, participants and memorial submission.",
      },
      {
        property: "og:title",
        content: "Team Registration — Lex Excelsior",
      },
      {
        property: "og:description",
        content: "Submit your team's entry for the Society's national rounds.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
});
var $$splitComponentImporter$1 = () => import("./sponsors-CyYiiKqF.mjs");
var Route$1 = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors & Knowledge Partners — Lex Excelsior" },
      {
        name: "description",
        content:
          "The chambers, publishers and institutions that underwrite the Society's competitions, research access and training programme.",
      },
      {
        property: "og:title",
        content: "Sponsors & Knowledge Partners — Lex Excelsior",
      },
      {
        property: "og:description",
        content: "Title, knowledge and associate partners of the Society.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
});
var $$splitComponentImporter = () => import("./moots.index-aK3w47e8.mjs");
var Route = createFileRoute("/moots/")({
  head: () => ({
    meta: [
      { title: "Our Moots — Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "Editions of the Excelsior National, Vidhi Shastra Memorial and Aequitas Intra-Collegiate moot court competitions.",
      },
      {
        property: "og:title",
        content: "Our Moots — Lex Excelsior",
      },
      {
        property: "og:description",
        content:
          "Upcoming and past editions of the Society's moot court competitions.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
});
var IndexRoute = Route$7.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$8,
});
var AchievementsRoute = Route$6.update({
  id: "/achievements",
  path: "/achievements",
  getParentRoute: () => Route$8,
});
var CommitteeRoute = Route$5.update({
  id: "/committee",
  path: "/committee",
  getParentRoute: () => Route$8,
});
var ContactRoute = Route$4.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$8,
});
var GalleryRoute = Route$3.update({
  id: "/gallery",
  path: "/gallery",
  getParentRoute: () => Route$8,
});
var RegistrationRoute = Route$2.update({
  id: "/registration",
  path: "/registration",
  getParentRoute: () => Route$8,
});
var SponsorsRoute = Route$1.update({
  id: "/sponsors",
  path: "/sponsors",
  getParentRoute: () => Route$8,
});
var MootsIndexRoute = Route.update({
  id: "/moots/",
  path: "/moots/",
  getParentRoute: () => Route$8,
});
var rootRouteChildren = {
  IndexRoute,
  AchievementsRoute,
  CommitteeRoute,
  ContactRoute,
  GalleryRoute,
  RegistrationRoute,
  SponsorsRoute,
  MootsSlugRoute: Route$9.update({
    id: "/moots/$slug",
    path: "/moots/$slug",
    getParentRoute: () => Route$8,
  }),
  MootsIndexRoute,
};
var routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
  return createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });
};
//#endregion
export { getRouter };
