import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { site, services, type ServiceCategory } from "@/lib/site";
import { Logo } from "@/components/site/Logo";
import { useSiteContent } from "@/lib/content";
import footerBg from "@/assets/footer-bg.jpg";

const companyLinks = [
  ["About Nova", "/about"],
  ["Portfolio", "/portfolio"],
  ["Cost estimator", "/estimator"],
  ["Journal", "/blog"],
  ["Book a site survey", "/contact"],
  ["Admin login", "/admin"],
] as const;

function ServiceLinks({ category, title }: { category: ServiceCategory; title: string }) {
  const group = services.filter((service) => service.category === category);
  return (
    <div>
      <h5 className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground/65">{title}</h5>
      <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
        {group.map((service) => (
          <li key={service.slug}>
            <a href={`/services/${service.category}#${service.slug}`} className="transition-colors hover:text-primary">{service.name}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { content, phoneHref } = useSiteContent();
  return (
    <footer className="relative isolate overflow-hidden border-t border-border">
      <img src={footerBg} alt="" aria-hidden loading="lazy" width={1920} height={720} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-background/90 via-background/95 to-background" />

      <div className="container-x grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.8fr)_minmax(0,0.8fr)] lg:gap-10 lg:py-16">
        <section aria-label="Nova contact information" className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
            Engineered structures, secure perimeters and architectural steelwork, designed and installed for clients across Kenya.
          </p>
          <address className="mt-6 space-y-3 not-italic text-sm text-muted-foreground">
            <a href={phoneHref} className="group flex items-center gap-3 transition-colors hover:text-foreground">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/5 text-primary"><Phone className="h-4 w-4" /></span>
              <span>{content.phone}</span>
            </a>
            <a href={`mailto:${content.email}`} className="group flex items-center gap-3 transition-colors hover:text-foreground">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/5 text-primary"><Mail className="h-4 w-4" /></span>
              <span className="break-all">{content.email}</span>
            </a>
            <p className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/5 text-primary"><MapPin className="h-4 w-4" /></span>
              <span className="pt-2">{content.address}</span>
            </p>
          </address>
          <Link to="/contact" className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">
            Request a quote
          </Link>
        </section>

        <nav aria-label="Services" className="sm:col-span-2 lg:col-span-1">
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground">Services</h4>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <ServiceLinks category="shade" title="Shades & canopies" />
            <div className="grid content-start gap-6">
              <ServiceLinks category="fencing" title="Fencing" />
              <ServiceLinks category="fabrication" title="Steel fabrication" />
            </div>
          </div>
        </nav>

        <nav aria-label="Company" className="border-t border-border/70 pt-7 sm:col-span-2 lg:col-span-1 lg:border-0 lg:pt-0">
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-foreground">Company</h4>
          <ul className="mt-5 grid gap-x-5 gap-y-3 text-sm text-muted-foreground sm:grid-cols-2 lg:grid-cols-1">
            {companyLinks.map(([label, href]) => (
              <li key={href}><Link to={href} className="transition-colors hover:text-primary">{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-border bg-background/70 backdrop-blur">
        <div className="container-x flex flex-col gap-2 py-5 text-center text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Shades <span className="px-1 text-primary">·</span> Fencing <span className="px-1 text-primary">·</span> Gates <span className="px-1 text-primary">·</span> Stairs <span className="px-1 text-primary">·</span> Fabrication</p>
        </div>
      </div>
    </footer>
  );
}
