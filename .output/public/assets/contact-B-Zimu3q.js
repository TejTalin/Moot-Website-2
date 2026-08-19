import { d as e, o as t } from "./society-DQJz6JpX.js";
import { a as n, c as r, o as i, r as a, s as o } from "./index-CPak3q1d.js";
import { t as s } from "./Reveal-LFh4NVq1.js";
import { t as c } from "./SectionHeading-BCfOEO2_.js";
var l = r(`clock`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `M12 6v6l4 2`, key: `mmk7yg` }],
  ]),
  u = e(),
  d = [
    {
      desk: `Convenor, Competitions`,
      person: `Ishita Bhandari`,
      email: `competitions@lexexcelsior.edu.in`,
      note: `Eligibility, propositions, judging panels.`,
    },
    {
      desk: `Convenor, Research`,
      person: `Rehan Qureshi`,
      email: `research@lexexcelsior.edu.in`,
      note: `Memorial format, citation clinic, archive access.`,
    },
    {
      desk: `Convenor, Outreach`,
      person: `Meera Sundaram`,
      email: `outreach@lexexcelsior.edu.in`,
      note: `Partnerships, invitations, alumni relations.`,
    },
  ];
function f() {
  return (0, u.jsxs)(u.Fragment, {
    children: [
      (0, u.jsx)(c, {
        eyebrow: `Correspondence`,
        title: `Contact the Society`,
        intro: `The Society keeps office hours through the academic term. Written correspondence is preferred and is answered within two working days.`,
      }),
      (0, u.jsx)(`div`, {
        className: `mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10`,
        children: (0, u.jsxs)(`div`, {
          className: `grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24`,
          children: [
            (0, u.jsxs)(s, {
              children: [
                (0, u.jsx)(`h2`, {
                  className: `text-3xl sm:text-4xl`,
                  children: `The Society Office`,
                }),
                (0, u.jsx)(`div`, { className: `rule-gold mt-6` }),
                (0, u.jsx)(`ul`, {
                  className: `mt-9 space-y-7 text-sm`,
                  children: [
                    { Icon: i, label: `Address`, value: t.address },
                    { Icon: o, label: `Email`, value: t.email },
                    { Icon: n, label: `Telephone`, value: t.phone },
                    {
                      Icon: l,
                      label: `Office hours`,
                      value: `Monday to Friday, 10:00 – 17:00 IST (term time)`,
                    },
                  ].map(({ Icon: e, label: t, value: n }) =>
                    (0, u.jsxs)(
                      `li`,
                      {
                        className: `flex gap-4`,
                        children: [
                          (0, u.jsx)(e, {
                            className: `mt-1 h-4 w-4 shrink-0 text-gold/70`,
                          }),
                          (0, u.jsxs)(`div`, {
                            className: `min-w-0`,
                            children: [
                              (0, u.jsx)(`p`, {
                                className: `text-[10px] tracking-[0.26em] text-muted-foreground uppercase`,
                                children: t,
                              }),
                              (0, u.jsx)(`p`, {
                                className: `mt-1.5 leading-relaxed`,
                                children: n,
                              }),
                            ],
                          }),
                        ],
                      },
                      t,
                    ),
                  ),
                }),
                (0, u.jsxs)(`div`, {
                  className: `grain relative mt-12 overflow-hidden border border-hairline bg-card p-8`,
                  children: [
                    (0, u.jsx)(a, {
                      className: `absolute -right-8 -bottom-12 h-56 w-56 text-gold/[0.06]`,
                    }),
                    (0, u.jsx)(`p`, {
                      className: `relative z-10 eyebrow`,
                      children: `Faculty Patron`,
                    }),
                    (0, u.jsx)(`p`, {
                      className: `relative z-10 mt-4 font-display text-2xl`,
                      children: `Prof. (Dr.) Lalitha Ramaswamy`,
                    }),
                    (0, u.jsxs)(`p`, {
                      className: `relative z-10 mt-2 text-sm text-muted-foreground`,
                      children: [
                        `Chair of Constitutional Law, `,
                        t.institution,
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, u.jsxs)(`div`, {
              children: [
                (0, u.jsxs)(s, {
                  children: [
                    (0, u.jsx)(`h2`, {
                      className: `text-3xl sm:text-4xl`,
                      children: `Desks`,
                    }),
                    (0, u.jsx)(`div`, { className: `rule-gold mt-6` }),
                  ],
                }),
                (0, u.jsx)(`div`, {
                  className: `mt-9 grid gap-px bg-border/60`,
                  children: d.map((e, t) =>
                    (0, u.jsx)(
                      s,
                      {
                        delay: t * 80,
                        children: (0, u.jsxs)(`article`, {
                          className: `group bg-card p-8 transition-colors duration-500 hover:bg-secondary`,
                          children: [
                            (0, u.jsx)(`p`, {
                              className: `text-[10px] tracking-[0.26em] text-gold uppercase`,
                              children: e.desk,
                            }),
                            (0, u.jsx)(`h3`, {
                              className: `mt-4 font-display text-2xl`,
                              children: e.person,
                            }),
                            (0, u.jsx)(`p`, {
                              className: `mt-2 text-sm text-muted-foreground`,
                              children: e.note,
                            }),
                            (0, u.jsx)(`a`, {
                              href: `mailto:${e.email}`,
                              className: `link-underline mt-5 inline-block text-sm text-foreground/85`,
                              children: e.email,
                            }),
                          ],
                        }),
                      },
                      e.desk,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
export { f as component };
