import { createFileRoute } from "@tanstack/react-router";
import { SPONSOR_TIERS } from "@/data/society";
import { PageHeader } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/sponsors")({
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
  component: Sponsors,
});

function monogram(name: string) {
  return name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 3)
    .join("");
}

function Sponsors() {
  return (
    <>
      <PageHeader
        eyebrow="Partnership"
        title="Sponsors & Knowledge Partners"
        intro="The Society is funded entirely through institutional partnership. Our partners are chosen for their standing in the profession and their willingness to place practitioners in front of students."
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10">
        {SPONSOR_TIERS.map((tier, ti) => (
          <section key={tier.tier} className={ti > 0 ? "mt-24" : ""}>
            <Reveal className="grid gap-6 border-b border-border/70 pb-8 lg:grid-cols-[minmax(0,24rem)_1fr] lg:items-end lg:gap-16">
              <div>
                <p className="eyebrow">
                  Tier {String(ti + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-4 text-3xl sm:text-4xl">{tier.tier}</h2>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {tier.blurb}
              </p>
            </Reveal>

            <div
              className={
                "mt-10 grid gap-px bg-border/60 " +
                (ti === 0
                  ? "sm:grid-cols-1"
                  : ti === 1
                    ? "sm:grid-cols-2 lg:grid-cols-3"
                    : "sm:grid-cols-2 lg:grid-cols-4")
              }
            >
              {tier.sponsors.map((s, i) => (
                <Reveal key={s.name} delay={i * 70}>
                  <div className="group grain relative flex h-full flex-col items-center justify-center gap-5 bg-card px-8 py-14 text-center transition-colors duration-500 hover:bg-secondary">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 transition-colors duration-500 group-hover:border-gold/70">
                      <span className="font-display text-2xl tracking-widest text-gold/80">
                        {monogram(s.name)}
                      </span>
                    </div>
                    <div>
                      <p
                        className={
                          "font-display leading-tight " +
                          (ti === 0 ? "text-4xl" : "text-2xl")
                        }
                      >
                        {s.name}
                      </p>
                      <p className="mt-2 text-xs tracking-wide text-muted-foreground">
                        {s.note}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <Reveal className="mt-24 grain border border-hairline bg-card p-10 text-center sm:p-16">
          <p className="eyebrow">Partner with the Society</p>
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl leading-tight sm:text-4xl">
            Association proposals for the 2026–27 season close on 15 September.
          </h2>
          <div className="rule-gold mx-auto mt-8 max-w-xs" />
          <a
            href="mailto:convenor@lexexcelsior.edu.in"
            className="mt-9 inline-flex border border-gold px-8 py-3.5 text-[11px] font-medium tracking-[0.24em] text-gold uppercase transition-colors duration-300 hover:bg-gold hover:text-primary-foreground"
          >
            Request the partnership brochure
          </a>
        </Reveal>
      </div>
    </>
  );
}
