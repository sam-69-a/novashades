import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, Menu, X, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";
import { Logo } from "@/components/site/Logo";
import { AdminBar } from "@/lib/admin";
import { useSiteContent, useTheme } from "@/lib/content";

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
  const { content, phoneHref, whatsappHref } = useSiteContent();
  const { mode, toggle } = useTheme();
  return (
    <>
      <AdminBar />
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center gap-3 md:h-20 md:gap-4">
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

          <div className="ml-auto flex shrink-0 items-center gap-2 md:gap-3">
            <button
              onClick={toggle}
              aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="grid h-9 w-9 place-items-center rounded-md border border-border bg-white/5 text-foreground hover:bg-white/10"
            >
              {mode === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a href={phoneHref} className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium text-foreground/90 hover:text-foreground md:inline-flex">
              <Phone className="h-4 w-4 text-primary" /> {content.phone}
            </a>
            <a
              href={whatsappHref}
              target="_blank" rel="noopener noreferrer"
              className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-elevated transition-transform hover:scale-[1.02] md:inline-flex"
            >
              <MessageCircle className="h-4 w-4" /> Get Quote
            </a>
            <button onClick={() => setOpen(!open)} className="grid h-9 w-9 place-items-center rounded-md xl:hidden" aria-label="Toggle menu">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-border xl:hidden">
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
              <a href={phoneHref} className="mt-1 inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-foreground">
                <Phone className="h-4 w-4 text-primary" /> {content.phone}
              </a>
              <a
                href={whatsappHref}
                target="_blank" rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Quote
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
