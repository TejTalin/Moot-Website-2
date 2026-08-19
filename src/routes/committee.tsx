import { createFileRoute } from "@tanstack/react-router";
import { COMMITTEE_TIERS } from "@/data/society";
import { PageHeader } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/committee")({
  head: () => ({
    meta: [
      { title: "Executive Committee — Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "The office-bearers, convenors and coordinators who administer the Society's competitions, research and records.",
      },
      { property: "og:title", content: "Executive Committee — Lex Excelsior" },
      {
        property: "og:description",
        content:
          "Office-bearers, convenors and coordinators of the Society, 2026–27.",
      },
    ],
  }),
  component: Committee,
});

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

function Committee() {
  return (
    <>
      <PageHeader
        eyebrow="Session 2026 – 27"
        title="The Executive Committee"
        intro="The Society is administered by an elected executive, answerable to the faculty patron and to the general body of members. Each office carries a defined charge over competitions, research, records or outreach."
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10">
        {COMMITTEE_TIERS.map((group, gi) => (
          <section key={group.tier} className={gi > 0 ? "mt-24" : ""}>
            <Reveal className="grid gap-6 border-b border-border/70 pb-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-end lg:gap-16">
              <h2 className="text-3xl sm:text-4xl">{group.tier}</h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                {group.blurb}
              </p>
            </Reveal>

            <div
              className={
                "mt-10 grid gap-8 " +
                (gi === 0
                  ? "sm:grid-cols-2"
                  : gi === 1
                    ? "sm:grid-cols-2 lg:grid-cols-3"
                    : "sm:grid-cols-2 lg:grid-cols-4")
              }
            >
              {group.members.map((m, i) => (
                <Reveal key={m.name} delay={i * 80}>
                  <article className="card-lift group grain relative h-full overflow-hidden border border-border/70 bg-card">
                    <div className="relative aspect-4/5 overflow-hidden bg-secondary">
                      <div className="fluted absolute inset-0" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-display text-6xl text-gold/25">
                          {initials(m.name)}
                        </span>
                      </div>
                      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-card via-card/10 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <p className="border-l border-gold/70 pl-4 text-xs leading-relaxed text-foreground/85">
                          {m.bio}
                        </p>
                      </div>
                    </div>
                    <div className="border-t border-border/70 p-6">
                      <p className="text-[10px] tracking-[0.26em] text-gold uppercase">
                        {m.role}
                      </p>
                      <h3 className="mt-3 font-display text-2xl leading-tight">
                        {m.name}
                      </h3>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {m.year}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
