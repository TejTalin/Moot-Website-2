import { useEffect, useState } from "react";
import { SOCIETY } from "@/data/society";
import { ScalesMotif } from "./Ornaments";

const STORAGE_KEY = "lex-excelsior-disclaimer-accepted";

export function DisclaimerGate() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) !== "true") setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (!open) return null;

  const accept = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      /* session storage unavailable — gate simply re-appears */
    }
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-ink-deep/95 px-5 py-10 backdrop-blur-md"
    >
      <div className="grain animate-rise relative w-full max-w-2xl border border-hairline bg-card shadow-[var(--shadow-editorial)]">
        <ScalesMotif className="absolute -top-6 -right-6 h-44 w-44 text-gold/[0.07]" />
        <div className="relative z-10 px-7 py-10 sm:px-12 sm:py-14">
          <p className="eyebrow">Notice to the Visitor</p>
          <h2 id="disclaimer-title" className="mt-5 text-3xl sm:text-4xl">
            Please read before you proceed
          </h2>
          <div className="rule-gold mt-7" />

          <div className="mt-7 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              The Bar Council of India does not permit advertisement or
              solicitation by advocates or bodies associated with the legal
              profession. By proceeding further, you acknowledge and confirm
              that:
            </p>
            <ul className="space-y-3">
              {[
                "You are seeking information relating to " +
                  SOCIETY.name +
                  " of your own accord, and there has been no form of solicitation, advertisement or inducement by the Society or its members.",
                "The contents of this website are provided purely for informational and academic purposes and do not constitute legal advice, an offer of legal services, or an invitation to form any professional relationship.",
                "The Society accepts no liability for any action taken on the basis of the material published here, and any reliance placed on such material is entirely at your own risk.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-px w-4 shrink-0 bg-gold/70"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={accept}
              className="border border-gold bg-gold px-8 py-3.5 text-[11px] font-medium tracking-[0.24em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-transparent hover:text-gold"
            >
              I Agree &amp; Continue
            </button>
            <p className="text-xs text-muted-foreground/80">
              Your acknowledgement is remembered for this browsing session only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
