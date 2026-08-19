import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { RESULTS } from "@/data/society";
import { PageHeader } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { ScalesMotif } from "@/components/site/Ornaments";

export const Route = createFileRoute("/achievements")({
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
  component: Achievements,
});

const YEARS = Object.keys(RESULTS).sort((a, b) => Number(b) - Number(a));

function Achievements() {
  const [year, setYear] = useState<string>(YEARS[0] ?? "");
  const records = RESULTS[year] ?? [];

  return (
    <>
      <PageHeader
        eyebrow="The Permanent Record"
        title="Achievements & Results"
        intro="Every result declared by the Society since its constitution is entered into a permanent register. The entries below are reproduced from the signed scoresheets held by the Coordinator of Records."
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10">
        <div
          role="tablist"
          aria-label="Results by year"
          className="flex flex-wrap gap-px border border-border/70 bg-border/70"
        >
          {YEARS.map((y) => (
            <button
              key={y}
              role="tab"
              aria-selected={y === year}
              onClick={() => setYear(y)}
              className={
                "flex-1 bg-background px-6 py-5 font-display text-2xl transition-colors duration-300 sm:text-3xl " +
                (y === year
                  ? "bg-card text-gold"
                  : "text-muted-foreground hover:text-foreground")
              }
            >
              {y}
            </button>
          ))}
        </div>

        <div className="mt-14 space-y-10">
          {records.map((record, i) => (
            <Reveal key={record.competition + record.edition} delay={i * 90}>
              <article className="card-lift grain relative overflow-hidden border border-border/70 bg-card">
                <ScalesMotif className="absolute -right-10 -bottom-16 h-72 w-72 text-gold/[0.05]" />
                <div className="relative z-10 grid gap-10 p-8 sm:p-12 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
                  <div>
                    <p className="eyebrow">{record.edition}</p>
                    <h2 className="mt-4 font-display text-3xl leading-tight">
                      {record.competition}
                    </h2>
                    <p className="mt-4 text-sm text-muted-foreground">
                      Declared {year} · Signed record no. {year}/{i + 1}
                    </p>
                  </div>

                  <dl className="grid gap-px bg-border/60 sm:grid-cols-2">
                    {[
                      ["Winners", record.winner, true],
                      ["Runners-up", record.runnerUp, false],
                      ["Best Memorial", record.bestMemorial, false],
                      ["Best Speaker", record.bestSpeaker, false],
                      ["Best Researcher", record.bestResearcher, false],
                    ].map(([label, value, highlight]) => (
                      <div
                        key={label as string}
                        className="bg-card p-6 last:sm:col-span-2"
                      >
                        <dt className="text-[10px] tracking-[0.26em] text-muted-foreground uppercase">
                          {label as string}
                        </dt>
                        <dd
                          className={
                            "mt-3 font-display leading-snug " +
                            (highlight ? "text-2xl text-gilt" : "text-xl")
                          }
                        >
                          {value as string}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
