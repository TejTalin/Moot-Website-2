import { cn } from "@/lib/utils";

/** Faint scale-of-justice watermark used sparingly as a section motif. */
export function ScalesMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M100 22v148" />
      <path d="M62 170h76" />
      <path d="M40 58h120" />
      <path d="M100 44a7 7 0 100 14 7 7 0 000-14z" />
      <path d="M40 58l-22 44h44L40 58z" />
      <path d="M160 58l-22 44h44l-22-44z" />
      <path d="M18 102a22 16 0 0044 0" />
      <path d="M138 102a22 16 0 0044 0" />
    </svg>
  );
}

/** Thin architectural column line-art, used as a background motif. */
export function ColumnLines({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 600"
      aria-hidden="true"
      preserveAspectRatio="none"
      className={cn("pointer-events-none select-none", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.75"
    >
      <path d="M0 78h400M0 92h400M0 540h400" />
      {[60, 120, 180, 240, 300, 340].map((x) => (
        <g key={x}>
          <path d={`M${x} 92v448`} />
          <path d={`M${x + 12} 92v448`} />
          <path d={`M${x - 8} 92h28M${x - 8} 540h28`} />
        </g>
      ))}
    </svg>
  );
}

export function GoldRule({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("rule-gold", className)} />;
}
