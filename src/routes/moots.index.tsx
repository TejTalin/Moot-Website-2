import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { MOOTS } from "@/data/society";
import { PageHeader } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { IMAGES } from "@/components/site/images";

export const Route = createFileRoute("/moots/")({
  head: () => ({
    meta: [
      { title: "Our Moots — Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "Editions of the Excelsior National, Vidhi Shastra Memorial and Aequitas Intra-Collegiate moot court competitions.",
      },
      { property: "og:title", content: "Our Moots — Lex Excelsior" },
      {
        property: "og:description",
        content:
          "Upcoming and past editions of the Society's moot court competitions.",
      },
    ],
  }),
  component: MootsIndex,
});

function MootsIndex() {
  const upcoming = MOOTS.filter((m) => m.status === "upcoming");
  const past = MOOTS.filter((m) => m.status === "past");

  return (
    <>
      <PageHeader
        eyebrow="Competitions"
        title="Our Moots"
        intro="Three competitions run on a fixed annual calendar — a national open, an invitational arbitration moot, and the intra-collegiate rounds from which the travelling squad is drawn."
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10">
        <Section title="Now Open" moots={upcoming} featured />
        <Section title="Past Editions" moots={past} className="mt-24" />
      </div>
    </>
  );
}

function Section({
  title,
  moots,
  featured = false,
  className = "",
}: {
  title: string;
  moots: typeof MOOTS;
  featured?: boolean;
  className?: string;
}) {
  return (
    <section className={className}>
      <Reveal className="flex items-end justify-between border-b border-border/70 pb-6">
        <h2 className="text-3xl sm:text-4xl">{title}</h2>
        <span className="text-[10px] tracking-[0.26em] text-muted-foreground uppercase">
          {moots.length} {moots.length === 1 ? "edition" : "editions"}
        </span>
      </Reveal>

      <div
        className={
          "mt-10 grid gap-8 " +
          (featured ? "" : "sm:grid-cols-2 lg:grid-cols-3")
        }
      >
        {moots.map((moot, i) => (
          <Reveal key={moot.slug} delay={i * 80} className="h-full">
            <Link
              to="/moots/$slug"
              params={{ slug: moot.slug }}
              className="card-lift group grain relative block h-full overflow-hidden border border-border/70 bg-card"
            >
              <div
                className={
                  "relative overflow-hidden " +
                  (featured ? "aspect-16/7" : "aspect-4/3")
                }
              >
                <img
                  src={IMAGES[moot.image]}
                  alt={`${moot.name}, ${moot.edition}`}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="absolute inset-0 h-full w-full object-cover grayscale-[40%] transition-all duration-[1100ms] group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-card via-ink-deep/45 to-ink-deep/20" />
                <span className="absolute top-5 left-5 border border-gold/50 bg-ink-deep/70 px-3 py-1.5 text-[10px] tracking-[0.24em] text-gold uppercase backdrop-blur-sm">
                  {moot.status === "upcoming" ? "Upcoming" : moot.year}
                </span>
              </div>

              <div
                className={
                  "relative z-10 " + (featured ? "p-9 sm:p-12" : "p-7")
                }
              >
                <p className="text-[10px] tracking-[0.26em] text-muted-foreground uppercase">
                  {moot.edition}
                </p>
                <h3
                  className={
                    "mt-3 font-display leading-tight " +
                    (featured ? "text-4xl sm:text-5xl" : "text-2xl")
                  }
                >
                  {moot.name}
                </h3>
                <div className="mt-5 h-px w-12 bg-gold/60" />
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {moot.proposition}
                </p>
                <p className="mt-6 flex items-center gap-2 text-[11px] tracking-[0.22em] text-gold uppercase">
                  {moot.dates}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
