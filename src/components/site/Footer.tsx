import { Link } from "@tanstack/react-router";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Twitter,
} from "lucide-react";
import { NAV_LINKS, SOCIETY } from "@/data/society";
import { ScalesMotif } from "./Ornaments";

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden border-t border-hairline bg-ink-deep">
      <ScalesMotif className="absolute -right-16 -bottom-24 h-[26rem] w-[26rem] text-gold/[0.06]" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-md">
            <p className="eyebrow">Est. {SOCIETY.founded}</p>
            <h3 className="mt-5 font-display text-3xl leading-tight">
              {SOCIETY.name}
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              A student-run body of {SOCIETY.institution}, constituted to
              advance the practice of oral advocacy and written pleading among
              law students across the country.
            </p>
            <div className="mt-8 flex gap-3">
              {[
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Twitter, label: "X" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-border text-muted-foreground transition-colors duration-300 hover:border-gold/60 hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav>
            <p className="text-[11px] tracking-[0.28em] text-muted-foreground uppercase">
              Navigate
            </p>
            <ul className="mt-6 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="link-underline text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] tracking-[0.28em] text-muted-foreground uppercase">
              Correspondence
            </p>
            <ul className="mt-6 space-y-5 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold/70" />
                <span>{SOCIETY.address}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-gold/70" />
                <a href={`mailto:${SOCIETY.email}`} className="link-underline">
                  {SOCIETY.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-gold/70" />
                <span>{SOCIETY.phone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="rule-gold mt-16" />

        <div className="mt-8 flex flex-col gap-4 text-xs text-muted-foreground/80 md:flex-row md:items-start md:justify-between">
          <p className="max-w-3xl leading-relaxed">
            Disclaimer: This website is intended solely to provide information
            about the activities of {SOCIETY.short}. It does not constitute
            advertising, solicitation or an invitation for professional legal
            engagement of any kind.
          </p>
          <p className="shrink-0">
            © {new Date().getFullYear()} {SOCIETY.short}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
