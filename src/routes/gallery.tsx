import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { ALUMNI } from "@/data/society";
import { PageHeader } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { IMAGES } from "@/components/site/images";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery & Alumni — Lex Excelsior Moot Court Society" },
      {
        name: "description",
        content:
          "Photographs from the Society's competition seasons and a spotlight on alumni now at the bar, the bench and in chambers.",
      },
      { property: "og:title", content: "Gallery & Alumni — Lex Excelsior" },
      {
        property: "og:description",
        content: "Season photography and alumni spotlights from the Society.",
      },
    ],
  }),
  component: Gallery,
});

const PHOTOS = [
  {
    key: "moot-3",
    caption: "Final round bench, Excelsior National XVII",
    span: "row-span-2",
  },
  {
    key: "moot-1",
    caption: "The Society's ceremonial scales, Moot Court Hall",
    span: "",
  },
  {
    key: "about-moot",
    caption: "Counsel in rebuttal, Vidhi Shastra IX",
    span: "row-span-2",
  },
  {
    key: "moot-2",
    caption: "Memorials submitted for the 2025 season",
    span: "",
  },
  {
    key: "hero-columns",
    caption: "The colonnade, Block C",
    span: "row-span-2",
  },
  { key: "moot-4", caption: "Valedictory session, Aequitas XXII", span: "" },
];

function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight")
        setActive((i) => ((i ?? 0) + 1) % PHOTOS.length);
      if (e.key === "ArrowLeft")
        setActive((i) => ((i ?? 0) - 1 + PHOTOS.length) % PHOTOS.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  const current = active === null ? null : PHOTOS[active];

  return (
    <>
      <PageHeader
        eyebrow="Archive"
        title="Gallery & Alumni"
        intro="A visual record of the Society's seasons, and the members who carried its habits of preparation into practice."
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:py-28 lg:px-10">
        <div className="grid auto-rows-[13rem] grid-cols-2 gap-4 sm:auto-rows-[15rem] lg:grid-cols-3 lg:gap-6">
          {PHOTOS.map((photo, i) => (
            <Reveal key={photo.key + i} delay={i * 60} className={photo.span}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group relative block h-full w-full overflow-hidden border border-border/70"
              >
                <img
                  src={IMAGES[photo.key]}
                  alt={photo.caption}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover grayscale-[45%] transition-all duration-[1100ms] group-hover:scale-110 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink-deep/90 via-ink-deep/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                <span className="absolute inset-x-0 bottom-0 p-5 text-left text-xs leading-relaxed text-foreground/85 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {photo.caption}
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <section className="mt-28">
          <Reveal className="grid gap-6 border-b border-border/70 pb-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-end lg:gap-16">
            <h2 className="text-3xl sm:text-4xl">Alumni Spotlight</h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              Members of the Society remain on its rolls for life. A selection
              of those now practising, teaching and sitting.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-px bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
            {ALUMNI.map((person, i) => (
              <Reveal key={person.name} delay={i * 70}>
                <article className="group grain relative h-full bg-card p-8 transition-colors duration-500 hover:bg-secondary">
                  <p className="text-[10px] tracking-[0.26em] text-gold uppercase">
                    {person.year}
                  </p>
                  <h3 className="mt-4 font-display text-2xl leading-tight">
                    {person.name}
                  </h3>
                  <div className="mt-5 h-px w-10 bg-gold/60 transition-all duration-500 group-hover:w-20" />
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    {person.position}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground/80 italic">
                    {person.note}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-deep/96 px-5 py-16 backdrop-blur-md"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setActive(null)}
            className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold"
          >
            <X className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setActive((i) => ((i ?? 0) - 1 + PHOTOS.length) % PHOTOS.length);
            }}
            className="absolute left-4 flex h-11 w-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold sm:left-8"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setActive((i) => ((i ?? 0) + 1) % PHOTOS.length);
            }}
            className="absolute right-4 flex h-11 w-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-gold/60 hover:text-gold sm:right-8"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <figure
            className="animate-rise max-h-full w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={IMAGES[current.key]}
              alt={current.caption}
              className="max-h-[74vh] w-full border border-hairline object-contain"
            />
            <figcaption className="mt-5 text-center text-xs tracking-[0.2em] text-muted-foreground uppercase">
              {current.caption}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  );
}
