import { n as __toESM } from "../_runtime.mjs";
import { r as MOOTS } from "./society-q9MyZKb_.mjs";
import {
  n as require_react,
  r as require_jsx_runtime,
} from "../_libs/react+tanstack__react-query.mjs";
import { t as Reveal } from "./Reveal-DM9xGJo_.mjs";
import { t as PageHeader } from "./SectionHeading-CWw--zqO.mjs";
import {
  g as Check,
  n as Upload,
  p as CircleAlert,
  v as ArrowRight,
} from "../_libs/lucide-react.mjs";
import {
  n as objectType,
  r as stringType,
  t as literalType,
} from "../_libs/zod.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/registration-DcscoFTe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Toaster$1 = ({ ...props }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
    className: "toaster group",
    toastOptions: {
      classNames: {
        toast:
          "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
        description: "group-[.toast]:text-muted-foreground",
        actionButton:
          "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
        cancelButton:
          "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
      },
    },
    ...props,
  });
};
var schema = objectType({
  teamName: stringType()
    .trim()
    .min(3, "Team name must be at least 3 characters")
    .max(80),
  institution: stringType()
    .trim()
    .min(3, "Enter the full name of your institution")
    .max(120),
  competition: stringType().min(1, "Select a competition"),
  speakerOne: stringType()
    .trim()
    .min(3, "Enter the speaker's full name")
    .max(80),
  speakerTwo: stringType()
    .trim()
    .min(3, "Enter the speaker's full name")
    .max(80),
  researcher: stringType()
    .trim()
    .min(3, "Enter the researcher's full name")
    .max(80),
  email: stringType()
    .trim()
    .email("Enter a valid institutional email")
    .max(160),
  phone: stringType()
    .trim()
    .regex(/^[0-9+\s-]{10,15}$/, "Enter a valid contact number"),
  memorial: stringType().trim().min(1, "Attach the memorial file"),
  notes: stringType()
    .trim()
    .max(500, "Please keep notes under 500 characters")
    .optional(),
  declaration: literalType(true, {
    errorMap: () => ({ message: "You must confirm the declaration" }),
  }),
});
var initial = {
  teamName: "",
  institution: "",
  competition: MOOTS.find((m) => m.status === "upcoming")?.name ?? "",
  speakerOne: "",
  speakerTwo: "",
  researcher: "",
  email: "",
  phone: "",
  memorial: "",
  notes: "",
  declaration: false,
};
function Registration() {
  const [values, setValues] = (0, import_react.useState)(initial);
  const [touched, setTouched] = (0, import_react.useState)({});
  const [submitted, setSubmitted] = (0, import_react.useState)(false);
  const errors = (0, import_react.useMemo)(() => {
    const result = schema.safeParse(values);
    if (result.success) return {};
    const map = {};
    result.error.issues.forEach((issue) => {
      const key = String(issue.path[0]);
      if (!map[key]) map[key] = issue.message;
    });
    return map;
  }, [values]);
  const set = (key, value) =>
    setValues((v) => ({
      ...v,
      [key]: value,
    }));
  const show = (key) =>
    (touched[key] || submitted) && errors[key] ? errors[key] : void 0;
  const valid = (key) =>
    (touched[key] || submitted) &&
    !errors[key] &&
    String(values[key]).length > 0;
  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      toast.error("Please correct the highlighted fields before submitting.");
      return;
    }
    toast.success(
      "Entry received. A provisional team code will reach you by email.",
    );
    setValues(initial);
    setTouched({});
    setSubmitted(false);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
          position: "bottom-right",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Entries for the 2026 Season",
          title: "Team Registration",
          intro:
            "Provisional registration closes on 20 September 2026. Entries are confirmed only on receipt of the memorial and the registration fee; a team code is issued by return email.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "grid gap-16 lg:grid-cols-[1.6fr_1fr] lg:gap-24",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
                  onSubmit,
                  noValidate: true,
                  className: "space-y-14",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Fieldset, {
                      legend: "01 — The Team",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
                          label: "Team name",
                          id: "teamName",
                          placeholder: "e.g. Team Grotius",
                          value: values.teamName,
                          error: show("teamName"),
                          ok: valid("teamName"),
                          onChange: (v) => set("teamName", v),
                          onBlur: () =>
                            setTouched((t) => ({
                              ...t,
                              teamName: true,
                            })),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
                          label: "Institution",
                          id: "institution",
                          placeholder:
                            "Full registered name of your law school",
                          value: values.institution,
                          error: show("institution"),
                          ok: valid("institution"),
                          onChange: (v) => set("institution", v),
                          onBlur: () =>
                            setTouched((t) => ({
                              ...t,
                              institution: true,
                            })),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "sm:col-span-2",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            FieldShell,
                            {
                              label: "Competition",
                              id: "competition",
                              error: show("competition"),
                              ok: valid("competition"),
                              children: /* @__PURE__ */ (0,
                              import_jsx_runtime.jsx)("select", {
                                id: "competition",
                                value: values.competition,
                                onChange: (e) =>
                                  set("competition", e.target.value),
                                onBlur: () =>
                                  setTouched((t) => ({
                                    ...t,
                                    competition: true,
                                  })),
                                className:
                                  "w-full appearance-none bg-transparent py-3.5 text-sm text-foreground outline-none",
                                children: MOOTS.filter(
                                  (m) => m.status === "upcoming",
                                ).map((m) =>
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                    "option",
                                    {
                                      value: m.name,
                                      className: "bg-card",
                                      children: [m.name, " — ", m.edition],
                                    },
                                    m.slug,
                                  ),
                                ),
                              }),
                            },
                          ),
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Fieldset, {
                      legend: "02 — Participants",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
                          label: "Speaker I",
                          id: "speakerOne",
                          placeholder: "Full name",
                          value: values.speakerOne,
                          error: show("speakerOne"),
                          ok: valid("speakerOne"),
                          onChange: (v) => set("speakerOne", v),
                          onBlur: () =>
                            setTouched((t) => ({
                              ...t,
                              speakerOne: true,
                            })),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
                          label: "Speaker II",
                          id: "speakerTwo",
                          placeholder: "Full name",
                          value: values.speakerTwo,
                          error: show("speakerTwo"),
                          ok: valid("speakerTwo"),
                          onChange: (v) => set("speakerTwo", v),
                          onBlur: () =>
                            setTouched((t) => ({
                              ...t,
                              speakerTwo: true,
                            })),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
                          label: "Researcher",
                          id: "researcher",
                          placeholder: "Full name",
                          value: values.researcher,
                          error: show("researcher"),
                          ok: valid("researcher"),
                          onChange: (v) => set("researcher", v),
                          onBlur: () =>
                            setTouched((t) => ({
                              ...t,
                              researcher: true,
                            })),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
                          label: "Contact number",
                          id: "phone",
                          placeholder: "+91 00000 00000",
                          value: values.phone,
                          error: show("phone"),
                          ok: valid("phone"),
                          onChange: (v) => set("phone", v),
                          onBlur: () =>
                            setTouched((t) => ({
                              ...t,
                              phone: true,
                            })),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "sm:col-span-2",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            Field,
                            {
                              label: "Institutional email",
                              id: "email",
                              type: "email",
                              placeholder: "team@institution.edu.in",
                              value: values.email,
                              error: show("email"),
                              ok: valid("email"),
                              onChange: (v) => set("email", v),
                              onBlur: () =>
                                setTouched((t) => ({
                                  ...t,
                                  email: true,
                                })),
                            },
                          ),
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Fieldset, {
                      legend: "03 — Memorial",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "sm:col-span-2",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                              "label",
                              {
                                htmlFor: "memorial",
                                className:
                                  "group flex cursor-pointer items-center justify-between gap-5 border border-dashed px-6 py-8 transition-colors duration-300 " +
                                  (show("memorial")
                                    ? "border-destructive/70"
                                    : values.memorial
                                      ? "border-gold/60"
                                      : "border-border hover:border-gold/50"),
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                    "span",
                                    {
                                      className:
                                        "flex min-w-0 items-center gap-4",
                                      children: [
                                        /* @__PURE__ */ (0,
                                        import_jsx_runtime.jsx)(Upload, {
                                          className:
                                            "h-5 w-5 shrink-0 text-gold/70",
                                        }),
                                        /* @__PURE__ */ (0,
                                        import_jsx_runtime.jsxs)("span", {
                                          className: "min-w-0",
                                          children: [
                                            /* @__PURE__ */ (0,
                                            import_jsx_runtime.jsx)("span", {
                                              className:
                                                "block truncate text-sm",
                                              children:
                                                values.memorial ||
                                                "Attach memorial (PDF, max 12 MB)",
                                            }),
                                            /* @__PURE__ */ (0,
                                            import_jsx_runtime.jsx)("span", {
                                              className:
                                                "block text-xs text-muted-foreground",
                                              children:
                                                "Both petitioner and respondent submissions in a single file.",
                                            }),
                                          ],
                                        }),
                                      ],
                                    },
                                  ),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                    "span",
                                    {
                                      className:
                                        "shrink-0 border border-border px-4 py-2 text-[10px] tracking-[0.24em] text-muted-foreground uppercase transition-colors group-hover:text-gold",
                                      children: "Browse",
                                    },
                                  ),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                    "input",
                                    {
                                      id: "memorial",
                                      type: "file",
                                      accept: ".pdf,.doc,.docx",
                                      className: "sr-only",
                                      onChange: (e) => {
                                        setTouched((t) => ({
                                          ...t,
                                          memorial: true,
                                        }));
                                        set(
                                          "memorial",
                                          e.target.files?.[0]?.name ?? "",
                                        );
                                      },
                                    },
                                  ),
                                ],
                              },
                            ),
                            show("memorial")
                              ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  ErrorLine,
                                  { message: show("memorial") },
                                )
                              : null,
                          ],
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "sm:col-span-2",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            FieldShell,
                            {
                              label:
                                "Notes to the organising committee (optional)",
                              id: "notes",
                              error: show("notes"),
                              ok: false,
                              children: /* @__PURE__ */ (0,
                              import_jsx_runtime.jsx)("textarea", {
                                id: "notes",
                                rows: 4,
                                value: values.notes,
                                maxLength: 500,
                                placeholder:
                                  "Accessibility requirements, travel constraints, accompanying faculty.",
                                onChange: (e) => set("notes", e.target.value),
                                onBlur: () =>
                                  setTouched((t) => ({
                                    ...t,
                                    notes: true,
                                  })),
                                className:
                                  "w-full resize-none bg-transparent py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none",
                              }),
                            },
                          ),
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                          className: "flex cursor-pointer items-start gap-4",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              "input",
                              {
                                type: "checkbox",
                                checked: values.declaration,
                                onChange: (e) => {
                                  setTouched((t) => ({
                                    ...t,
                                    declaration: true,
                                  }));
                                  set("declaration", e.target.checked);
                                },
                                className:
                                  "mt-1 h-4 w-4 shrink-0 appearance-none border border-border checked:border-gold checked:bg-gold",
                              },
                            ),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              "span",
                              {
                                className:
                                  "text-sm leading-relaxed text-muted-foreground",
                                children:
                                  "I declare that all participants are bona fide students of the named institution and that the memorial submitted is the team's original work, prepared without external assistance.",
                              },
                            ),
                          ],
                        }),
                        show("declaration")
                          ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                              ErrorLine,
                              { message: show("declaration") },
                            )
                          : null,
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                      type: "submit",
                      className:
                        "group inline-flex items-center gap-3 border border-gold bg-gold px-9 py-4 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-transparent hover:text-gold",
                      children: [
                        "Submit entry",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          ArrowRight,
                          {
                            className:
                              "h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1",
                          },
                        ),
                      ],
                    }),
                  ],
                }),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
                className: "lg:sticky lg:top-28 lg:self-start",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
                  className: "grain border border-hairline bg-card p-8",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "eyebrow",
                      children: "Before you begin",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
                      className: "mt-7 space-y-5 text-sm text-muted-foreground",
                      children: [
                        "Registration is per team; institutions may enter a maximum of two teams.",
                        "The memorial must be submitted in a single file, petitioner and respondent bound together.",
                        "Fees are payable only after provisional confirmation is issued.",
                        "Substitutions are permitted up to seven days before the first round.",
                      ].map((item) =>
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                          "li",
                          {
                            className: "flex gap-3",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                "span",
                                {
                                  "aria-hidden": "true",
                                  className:
                                    "mt-2.5 h-px w-4 shrink-0 bg-gold/70",
                                },
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                "span",
                                { children: item },
                              ),
                            ],
                          },
                          item,
                        ),
                      ),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "rule-gold mt-9",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className:
                        "mt-8 text-xs leading-relaxed text-muted-foreground/80",
                      children:
                        "Queries regarding eligibility should be addressed to the Convenor of Competitions at least seventy-two hours before the closing date.",
                    }),
                  ],
                }),
              }),
            ],
          }),
        }),
      ],
    },
  );
}
function Fieldset({ legend, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
        className: "text-[11px] tracking-[0.3em] text-gold uppercase",
        children: legend,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "mt-8 grid gap-7 sm:grid-cols-2",
        children,
      }),
    ],
  });
}
function FieldShell({ label, id, error, ok, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
        htmlFor: id,
        className:
          "block text-[10px] tracking-[0.26em] text-muted-foreground uppercase",
        children: label,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className:
          "mt-2 flex items-center gap-3 border-b transition-colors duration-300 " +
          (error
            ? "border-destructive"
            : ok
              ? "border-gold/70"
              : "border-border focus-within:border-gold/70"),
        children: [
          children,
          ok
            ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
                className: "h-4 w-4 shrink-0 text-gold",
              })
            : null,
        ],
      }),
      error
        ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorLine, {
            message: error,
          })
        : null,
    ],
  });
}
function Field({
  label,
  id,
  value,
  onChange,
  onBlur,
  error,
  ok,
  placeholder,
  type = "text",
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldShell, {
    label,
    id,
    error,
    ok,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
      id,
      type,
      value,
      placeholder,
      onChange: (e) => onChange(e.target.value),
      onBlur,
      className:
        "w-full bg-transparent py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none",
    }),
  });
}
function ErrorLine({ message }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
    className: "mt-2 flex items-center gap-2 text-xs text-destructive",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
        className: "h-3.5 w-3.5 shrink-0",
      }),
      message,
    ],
  });
}
//#endregion
export { Registration as component };
