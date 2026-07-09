import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";
import { Logo } from "@/components/site/Logo";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/gallery", label: "Gallery" },
  { to: "/estimator", label: "Estimator" },
  { to: "/blog", label: "Journal" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center gap-4 md:h-20">
        <Link to="/" aria-label={site.name} className="shrink-0">
          <Logo />
        </Link>

        <nav className="ml-2 hidden flex-1 items-center gap-1 xl:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground bg-white/5" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-3 pl-2 md:gap-4 md:pl-4">
          <a href={site.phoneHref} className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium text-foreground/90 hover:text-foreground md:inline-flex">
            <Phone className="h-4 w-4 text-primary" /> {site.phone}
          </a>
          <a
            href={site.whatsappHref}
            target="_blank" rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-elevated transition-transform hover:scale-[1.02] md:ml-2 md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" /> Get Quote
          </a>
          <button onClick={() => setOpen(!open)} className="rounded-md p-2 xl:hidden" aria-label="Toggle menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/5 xl:hidden">
          <nav className="container-x flex flex-col gap-1 py-3">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground"
                activeProps={{ className: "text-foreground bg-white/5" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <a href={site.phoneHref} className="mt-1 inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-foreground">
              <Phone className="h-4 w-4 text-primary" /> {site.phone}
            </a>
            <a
              href={site.whatsappHref}
              target="_blank" rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
