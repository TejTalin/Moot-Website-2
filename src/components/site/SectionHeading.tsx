import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-5 text-4xl sm:text-5xl">{title}</h2>
      <div
        aria-hidden="true"
        className={cn(
          "mt-6 h-px w-16 bg-gold/70",
          align === "center" && "mx-auto",
        )}
      />
      {intro ? (
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <header className="grain relative overflow-hidden border-b border-border/70 mesh-veil">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-36 pb-16 sm:pt-44 sm:pb-24 lg:px-10">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1
          className="mt-6 max-w-3xl text-5xl leading-[0.98] animate-rise sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "80ms" }}
        >
          {title}
        </h1>
        <p
          className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground animate-rise"
          style={{ animationDelay: "160ms" }}
        >
          {intro}
        </p>
      </div>
    </header>
  );
}
