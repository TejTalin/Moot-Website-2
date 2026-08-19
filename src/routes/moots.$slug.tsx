import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Download, FileText, ArrowRight } from "lucide-react";
import { MOOTS, type Moot } from "@/data/society";
import { Reveal } from "@/components/site/Reveal";
import { ColumnLines } from "@/components/site/Ornaments";
import { IMAGES } from "@/components/site/images";

export const Route = createFileRoute("/moots/$slug")({
  loader: ({ params }) => {
    const moot = MOOTS.find((m) => m.slug === params.slug);
    if (!moot) throw notFound();
    return { moot };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Edition unavailable — Lex Excelsior" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { moot } = loaderData;
    const description = `${moot.edition}, ${moot.dates} — ${moot.proposition}. Rulebook, eligibility and registration details.`;
    return {
      meta: [
        { title: `${moot.name} — ${moot.edition} | Lex Excelsior` },
        { name: "description", content: description },
        { property: "og:title", content: `${moot.name} — ${moot.edition}` },
        { property: "og:description", content: description },
      ],
    };
  },
  component: MootDetail,
});

function MootDetail() {
  const { moot } = Route.useLoaderData() as { moot: Moot };

  return (
    <>
      <header className="grain relative overflow-hidden">
        <img
          src={IMAGES[moot.image]}
          alt={`${moot.name}, ${moot.edition}`}
          width={1200}
          height={900}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-deep/80" />
        <div className="veil-bottom absolute inset-0" />
        <ColumnLines className="absolute inset-y-0 right-0 hidden h-full w-2/5 text-gold/[0.08] lg:block" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-36 pb-20 sm:pt-44 lg:px-10">
          <Link
            to="/moots"
            className="link-underline inline-flex items-center gap-2 text-[11px] tracking-[0.24em] text-muted-foreground uppercase hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All moots
          </Link>
          <p className="eyebrow mt-10">
            {moot.edition} · {moot.year}
          </p>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98]">
            {moot.name}
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-foreground/80">
            {moot.proposition}
          </p>

          <dl className="mt-12 grid gap-px border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Dates", moot.dates],
              ["Venue", moot.venue],
              ["Field", moot.teams],
              ["Registration", moot.fee],
            ].map(([label, value]) => (
              <div key={label} className="bg-ink-deep/70 p-6 backdrop-blur-sm">
                <dt className="text-[10px] tracking-[0.26em] text-muted-foreground uppercase">
                  {label}
                </dt>
                <dd className="mt-3 font-display text-lg leading-snug">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-24">
          <div>
            <Reveal>
              <p className="eyebrow">The Problem</p>
              <p className="mt-6 font-display text-2xl leading-relaxed sm:text-3xl">
                {moot.summary}
              </p>
            </Reveal>

            <Reveal className="mt-16">
              <h2 className="text-3xl">Eligibility</h2>
              <div className="rule-gold mt-6" />
              <ul className="mt-7 space-y-4">
                {moot.eligibility.map((rule) => (
                  <li
                    key={rule}
                    className="flex gap-4 text-sm text-muted-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-px w-5 shrink-0 bg-gold/70"
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-16">
              <h2 className="text-3xl">Calendar</h2>
              <div className="rule-gold mt-6" />
              <ol className="mt-8 border-l border-border/70">
                {moot.schedule.map((item) => (
                  <li key={item.title} className="relative py-6 pl-8">
                    <span
                      aria-hidden="true"
                      className="absolute top-8 -left-[3px] h-1.5 w-1.5 rounded-full bg-gold"
                    />
                    <p className="text-[10px] tracking-[0.26em] text-gold uppercase">
                      {item.date}
                    </p>
                    <h3 className="mt-2 font-display text-xl">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal className="grain border border-hairline bg-card p-8">
              <p className="eyebrow">Documents</p>
              <div className="mt-6 space-y-3">
                {[
                  { label: "Rulebook & Regulations", meta: "PDF · 1.4 MB" },
                  { label: "Moot Proposition", meta: "PDF · 620 KB" },
                  { label: "Memorial Format Guide", meta: "DOCX · 180 KB" },
                  { label: "Past Winning Memorials", meta: "ZIP · 8.2 MB" },
                ].map((doc) => (
                  <a
                    key={doc.label}
                    href="#"
                    className="group flex items-center justify-between gap-4 border border-border/70 px-5 py-4 transition-colors duration-300 hover:border-gold/50"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <FileText className="h-4 w-4 shrink-0 text-gold/70" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm">
                          {doc.label}
                        </span>
                        <span className="block text-[11px] text-muted-foreground">
                          {doc.meta}
                        </span>
                      </span>
                    </span>
                    <Download className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-gold" />
                  </a>
                ))}
              </div>

              <div className="rule-gold mt-9" />

              <p className="mt-8 text-[10px] tracking-[0.26em] text-muted-foreground uppercase">
                Awards
              </p>
              <p className="mt-3 font-display text-2xl leading-snug">
                {moot.prize}
              </p>

              {moot.status === "upcoming" ? (
                <Link
                  to="/registration"
                  className="mt-9 flex w-full items-center justify-center gap-3 border border-gold bg-gold px-6 py-4 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-transparent hover:text-gold"
                >
                  Register your team
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : (
                <Link
                  to="/achievements"
                  className="mt-9 flex w-full items-center justify-center gap-3 border border-border px-6 py-4 text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase transition-colors duration-300 hover:border-gold/60 hover:text-gold"
                >
                  View the results record
                </Link>
              )}
            </Reveal>
          </aside>
        </div>
      </div>
    </>
  );
}
