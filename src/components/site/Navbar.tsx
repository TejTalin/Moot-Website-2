import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SOCIETY } from "@/data/society";

function Crest({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M24 3l17 6v13c0 11-7.2 19.4-17 23C14.2 41.4 7 33 7 22V9l17-6z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M24 13v18M17 31h14M15 19h18"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M15 19l-5 8h10l-5-8zM33 19l-5 8h10l-5-8z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-hairline bg-ink-deep/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 transition-all duration-500 lg:px-10",
          scrolled ? "py-3" : "py-5",
        )}
      >
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <Crest
            className={cn(
              "shrink-0 text-gold transition-all duration-500",
              scrolled ? "h-8 w-8" : "h-10 w-10",
            )}
          />
          <span className="min-w-0">
            <span className="block truncate font-display text-lg leading-tight tracking-tight sm:text-xl">
              {SOCIETY.short}
            </span>
            <span className="hidden text-[10px] tracking-[0.28em] text-muted-foreground uppercase sm:block">
              Moot Court Society
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 xl:flex">
          {NAV_LINKS.filter((l) => l.to !== "/registration").map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              className="link-underline text-[13px] tracking-wide text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/registration"
            className="border border-gold/60 px-5 py-2 text-[11px] font-medium tracking-[0.22em] text-gold uppercase transition-colors duration-300 hover:bg-gold hover:text-primary-foreground"
          >
            Register
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-border text-foreground xl:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-hairline bg-ink-deep/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 xl:hidden",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="mx-auto flex w-full max-w-7xl flex-col px-6 py-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              className="border-b border-border/50 py-4 font-display text-2xl text-muted-foreground transition-colors last:border-b-0 data-[status=active]:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
