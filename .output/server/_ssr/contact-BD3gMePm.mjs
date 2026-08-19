import { o as SOCIETY } from "./society-q9MyZKb_.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as ScalesMotif } from "./Ornaments-S-NMEdLY.mjs";
import { t as Reveal } from "./Reveal-DM9xGJo_.mjs";
import { t as PageHeader } from "./SectionHeading-CWw--zqO.mjs";
import {
  f as Clock,
  i as Phone,
  o as MapPin,
  s as Mail,
} from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-BD3gMePm.js
var import_jsx_runtime = require_jsx_runtime();
var DESKS = [
  {
    desk: "Convenor, Competitions",
    person: "Ishita Bhandari",
    email: "competitions@lexexcelsior.edu.in",
    note: "Eligibility, propositions, judging panels.",
  },
  {
    desk: "Convenor, Research",
    person: "Rehan Qureshi",
    email: "research@lexexcelsior.edu.in",
    note: "Memorial format, citation clinic, archive access.",
  },
  {
    desk: "Convenor, Outreach",
    person: "Meera Sundaram",
    email: "outreach@lexexcelsior.edu.in",
    note: "Partnerships, invitations, alumni relations.",
  },
];
function Contact() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Correspondence",
          title: "Contact the Society",
          intro:
            "The Society keeps office hours through the academic term. Written correspondence is preferred and is answered within two working days.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                    className: "text-3xl sm:text-4xl",
                    children: "The Society Office",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "rule-gold mt-6",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
                    className: "mt-9 space-y-7 text-sm",
                    children: [
                      {
                        Icon: MapPin,
                        label: "Address",
                        value: SOCIETY.address,
                      },
                      {
                        Icon: Mail,
                        label: "Email",
                        value: SOCIETY.email,
                      },
                      {
                        Icon: Phone,
                        label: "Telephone",
                        value: SOCIETY.phone,
                      },
                      {
                        Icon: Clock,
                        label: "Office hours",
                        value:
                          "Monday to Friday, 10:00 – 17:00 IST (term time)",
                      },
                    ].map(({ Icon, label, value }) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                        "li",
                        {
                          className: "flex gap-4",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
                              className: "mt-1 h-4 w-4 shrink-0 text-gold/70",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                              "div",
                              {
                                className: "min-w-0",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                    "p",
                                    {
                                      className:
                                        "text-[10px] tracking-[0.26em] text-muted-foreground uppercase",
                                      children: label,
                                    },
                                  ),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                    "p",
                                    {
                                      className: "mt-1.5 leading-relaxed",
                                      children: value,
                                    },
                                  ),
                                ],
                              },
                            ),
                          ],
                        },
                        label,
                      ),
                    ),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className:
                      "grain relative mt-12 overflow-hidden border border-hairline bg-card p-8",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScalesMotif, {
                        className:
                          "absolute -right-8 -bottom-12 h-56 w-56 text-gold/[0.06]",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "relative z-10 eyebrow",
                        children: "Faculty Patron",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "relative z-10 mt-4 font-display text-2xl",
                        children: "Prof. (Dr.) Lalitha Ramaswamy",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                        className:
                          "relative z-10 mt-2 text-sm text-muted-foreground",
                        children: [
                          "Chair of Constitutional Law, ",
                          SOCIETY.institution,
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                        className: "text-3xl sm:text-4xl",
                        children: "Desks",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "rule-gold mt-6",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "mt-9 grid gap-px bg-border/60",
                    children: DESKS.map((desk, i) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        Reveal,
                        {
                          delay: i * 80,
                          children: /* @__PURE__ */ (0,
                          import_jsx_runtime.jsxs)("article", {
                            className:
                              "group bg-card p-8 transition-colors duration-500 hover:bg-secondary",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className:
                                  "text-[10px] tracking-[0.26em] text-gold uppercase",
                                children: desk.desk,
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                "h3",
                                {
                                  className: "mt-4 font-display text-2xl",
                                  children: desk.person,
                                },
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className: "mt-2 text-sm text-muted-foreground",
                                children: desk.note,
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
                                href: `mailto:${desk.email}`,
                                className:
                                  "link-underline mt-5 inline-block text-sm text-foreground/85",
                                children: desk.email,
                              }),
                            ],
                          }),
                        },
                        desk.desk,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Contact as component };
