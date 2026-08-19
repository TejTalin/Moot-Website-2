import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { SOCIETY } from "@/data/society";
import { PageHeader } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { ScalesMotif } from "@/components/site/Ornaments";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "Correspondence addresses for the Society's convenors, the organising committee and partnership enquiries.",
      },
      { property: "og:title", content: "Contact — Lex Excelsior" },
      {
        property: "og:description",
        content: "Reach the Society's convenors and organising committee.",
      },
    ],
  }),
  component: Contact,
});

const DESKS = [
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
  return (
    <>
      <PageHeader
        eyebrow="Correspondence"
        title="Contact the Society"
        intro="The Society keeps office hours through the academic term. Written correspondence is preferred and is answered within two working days."
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">The Society Office</h2>
            <div className="rule-gold mt-6" />
            <ul className="mt-9 space-y-7 text-sm">
              {[
                { Icon: MapPin, label: "Address", value: SOCIETY.address },
                { Icon: Mail, label: "Email", value: SOCIETY.email },
                { Icon: Phone, label: "Telephone", value: SOCIETY.phone },
                {
                  Icon: Clock,
                  label: "Office hours",
                  value: "Monday to Friday, 10:00 – 17:00 IST (term time)",
                },
              ].map(({ Icon, label, value }) => (
                <li key={label} className="flex gap-4">
                  <Icon className="mt-1 h-4 w-4 shrink-0 text-gold/70" />
                  <div className="min-w-0">
                    <p className="text-[10px] tracking-[0.26em] text-muted-foreground uppercase">
                      {label}
                    </p>
                    <p className="mt-1.5 leading-relaxed">{value}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="grain relative mt-12 overflow-hidden border border-hairline bg-card p-8">
              <ScalesMotif className="absolute -right-8 -bottom-12 h-56 w-56 text-gold/[0.06]" />
              <p className="relative z-10 eyebrow">Faculty Patron</p>
              <p className="relative z-10 mt-4 font-display text-2xl">
                Prof. (Dr.) Lalitha Ramaswamy
              </p>
              <p className="relative z-10 mt-2 text-sm text-muted-foreground">
                Chair of Constitutional Law, {SOCIETY.institution}
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="text-3xl sm:text-4xl">Desks</h2>
              <div className="rule-gold mt-6" />
            </Reveal>
            <div className="mt-9 grid gap-px bg-border/60">
              {DESKS.map((desk, i) => (
                <Reveal key={desk.desk} delay={i * 80}>
                  <article className="group bg-card p-8 transition-colors duration-500 hover:bg-secondary">
                    <p className="text-[10px] tracking-[0.26em] text-gold uppercase">
                      {desk.desk}
                    </p>
                    <h3 className="mt-4 font-display text-2xl">
                      {desk.person}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {desk.note}
                    </p>
                    <a
                      href={`mailto:${desk.email}`}
                      className="link-underline mt-5 inline-block text-sm text-foreground/85"
                    >
                      {desk.email}
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
