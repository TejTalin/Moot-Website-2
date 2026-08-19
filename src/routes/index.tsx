import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SOCIETY, MOOTS, TESTIMONIALS } from "@/data/society";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StatBar } from "@/components/site/StatCounter";
import { ColumnLines, ScalesMotif } from "@/components/site/Ornaments";
import { heroColumns, aboutMoot, IMAGES } from "@/components/site/images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lex Excelsior Moot Court Society — National Moot Court Body" },
      {
        name: "description",
        content:
          "Lex Excelsior Moot Court Society: twenty-seven years of national moot competitions, memorial archives and advocacy training at SVNSL.",
      },
      { property: "og:title", content: "Lex Excelsior Moot Court Society" },
      {
        property: "og:description",
        content:
          "Twenty-seven years of national moot competitions, memorial archives and advocacy training.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = MOOTS.find((m) => m.status === "upcoming")!;

  return (
    <>
      <Hero />
      <StatBar />
      <About />
      <FeaturedMoot moot={featured} />
      <QuoteStrip />
    </>
  );
}

function Hero() {
  return (
    <section className="grain relative flex min-h-[100svh] items-end overflow-hidden">
      <img
        src={heroColumns}
        alt="Sunlight falling across the stone columns of a courthouse colonnade"
        width={1920}
        height={1280}
        className="animate-drift absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink-deep/72" />
      <div className="veil-bottom absolute inset-0" />
      <div className="mesh-veil animate-sheen absolute inset-0 opacity-70" />
      <ColumnLines className="absolute inset-y-0 right-0 hidden h-full w-1/2 text-gold/[0.09] lg:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-40 pb-20 lg:px-10 lg:pb-28">
        <p className="eyebrow animate-rise">
          {SOCIETY.institution} &nbsp;·&nbsp; Established {SOCIETY.founded}
        </p>
        <h1
          className="animate-rise mt-8 max-w-4xl text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.92]"
          style={{ animationDelay: "100ms" }}
        >
          Advocacy,
          <br />
          argued in <span className="text-gilt italic">earnest.</span>
        </h1>
        <div
          className="animate-rise mt-10 grid gap-10 lg:grid-cols-[auto_1fr] lg:items-end"
          style={{ animationDelay: "200ms" }}
        >
          <div className="max-w-md">
            <div aria-hidden="true" className="h-px w-16 bg-gold/70" />
            <p className="mt-6 text-base leading-relaxed text-foreground/80">
              The {SOCIETY.name} is a student-run national body convening moot
              competitions, memorial clinics and advocacy training for law
              students across India — and keeping the permanent record of every
              round argued.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/moots"
                className="group inline-flex items-center gap-3 border border-gold bg-gold px-7 py-3.5 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-transparent hover:text-gold"
              >
                Explore our moots
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/registration"
                className="inline-flex items-center border border-border px-7 py-3.5 text-[11px] font-medium tracking-[0.24em] text-foreground/80 uppercase transition-colors duration-300 hover:border-gold/60 hover:text-gold"
              >
                Register a team
              </Link>
            </div>
          </div>

          <div className="hidden justify-self-end text-right lg:block">
            <p className="text-[11px] tracking-[0.28em] text-muted-foreground uppercase">
              Next national rounds
            </p>
            <p className="mt-3 font-display text-3xl">6 – 8 November 2026</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Excelsior National, XVIII Edition
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="grain relative overflow-hidden">
      <ScalesMotif className="absolute top-24 -left-24 h-[30rem] w-[30rem] text-gold/[0.05]" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5 lg:pt-10">
            <Reveal className="relative">
              <div className="absolute -top-5 -left-5 hidden h-full w-full border border-gold/25 sm:block" />
              <img
                src={aboutMoot}
                alt="Two student counsel addressing a mock bench from a wooden podium"
                loading="lazy"
                width={1200}
                height={1504}
                className="relative w-full object-cover grayscale-[35%] transition-all duration-700 hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink-deep/60 to-transparent" />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About the Society"
              title={
                <>
                  A standing institution for
                  <br className="hidden sm:block" /> the argued word.
                </>
              }
              intro="Constituted in 1998 by a bench of seven students and one faculty patron, the Society today administers three annual competitions, a year-round memorial clinic, and the largest student-maintained results archive in the region."
            />

            <div className="mt-12 grid gap-px border border-border/70 bg-border/70 sm:grid-cols-2">
              {[
                {
                  title: "The Memorial Clinic",
                  body: "Fortnightly written-pleading workshops with line-by-line review by senior members and visiting counsel.",
                },
                {
                  title: "The Travelling Squad",
                  body: "Teams selected through the Aequitas intra-collegiate rounds represent the institution nationally and abroad.",
                },
                {
                  title: "The Permanent Record",
                  body: "Every scoresheet, memorial and result since 1998 catalogued and available to participating institutions.",
                },
                {
                  title: "The Visiting Bench",
                  body: "Sitting advocates, arbitrators and retired judges preside over final rounds each season.",
                },
              ].map((item, i) => (
                <Reveal
                  key={item.title}
                  delay={i * 80}
                  className="bg-background p-8"
                >
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120} className="mt-10">
              <Link
                to="/committee"
                className="link-underline inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-gold uppercase"
              >
                Meet the executive committee
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedMoot({ moot }: { moot: (typeof MOOTS)[number] }) {
  return (
    <section className="relative border-y border-border/70 bg-ink-deep">
      <div className="mx-auto w-full max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
        <Reveal className="grain group relative overflow-hidden border border-hairline bg-card">
          <div className="grid lg:grid-cols-[1.05fr_1fr]">
            <div className="relative min-h-[18rem] overflow-hidden">
              <img
                src={IMAGES[moot.image]}
                alt={`${moot.name} — ${moot.edition}`}
                loading="lazy"
                width={1200}
                height={900}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-r from-ink-deep/85 via-ink-deep/40 to-card" />
              <div className="absolute top-8 left-8">
                <span className="border border-gold/60 bg-ink-deep/70 px-4 py-2 text-[10px] tracking-[0.26em] text-gold uppercase backdrop-blur-sm">
                  Registrations open
                </span>
              </div>
            </div>

            <div className="relative z-10 p-9 sm:p-14">
              <p className="eyebrow">
                {moot.edition} · {moot.year}
              </p>
              <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">
                {moot.name}
              </h2>
              <div className="rule-gold mt-7" />
              <p className="mt-7 text-sm leading-relaxed text-muted-foreground">
                {moot.summary}
              </p>

              <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6">
                {[
                  ["Dates", moot.dates],
                  ["Venue", moot.venue],
                  ["Proposition", moot.proposition],
                  ["Field", moot.teams],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[10px] tracking-[0.26em] text-muted-foreground uppercase">
                      {label}
                    </dt>
                    <dd className="mt-2 font-display text-lg leading-snug">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <Link
                to="/moots/$slug"
                params={{ slug: moot.slug }}
                className="mt-11 inline-flex items-center gap-3 border border-gold px-7 py-3.5 text-[11px] font-medium tracking-[0.24em] text-gold uppercase transition-colors duration-300 hover:bg-gold hover:text-primary-foreground"
              >
                View the announcement
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function QuoteStrip() {
  return (
    <section className="grain relative overflow-hidden mesh-veil">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.author} delay={i * 120}>
              <p
                aria-hidden="true"
                className="font-display text-6xl leading-none text-gold/40"
              >
                &ldquo;
              </p>
              <blockquote className="mt-2 font-display text-2xl leading-snug italic sm:text-3xl">
                {t.quote}
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-10 bg-gold/70" />
                <div>
                  <p className="text-sm font-medium">{t.author}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
