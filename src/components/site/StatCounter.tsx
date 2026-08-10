import { useEffect, useState } from "react";
import { useInView } from "./Reveal";
import { STATS } from "@/data/society";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const { ref, visible } = useInView<HTMLSpanElement>(0.4);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const duration = 1800;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function StatBar() {
  return (
    <section className="relative border-y border-border/70 bg-ink-deep/80">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-y-12 px-6 py-14 sm:py-20 lg:grid-cols-4 lg:px-10">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={
              "relative px-2 sm:px-6 " +
              (i % 2 === 1 ? "border-l border-border/60 " : "") +
              "lg:border-l lg:first:border-l-0"
            }
          >
            <p className="font-display text-5xl leading-none text-gilt sm:text-6xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-4 text-[11px] font-medium tracking-[0.24em] text-muted-foreground uppercase">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
