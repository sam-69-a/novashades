import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { site, services } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[oklch(0.13_0.04_258)]">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground font-display text-lg font-black">N</span>
            <span className="font-display text-lg font-bold tracking-tight">NOVA <span className="text-primary">SHADES</span></span>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            {site.tagline}. Engineered structures, installed nationwide with warranty-backed workmanship.
          </p>
          <div className="mt-5 space-y-2 text-sm text-muted-foreground">
            <a href={site.phoneHref} className="flex items-center gap-2 hover:text-foreground"><Phone className="h-4 w-4 text-primary" />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-foreground"><Mail className="h-4 w-4 text-primary" />{site.email}</a>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />{site.address}</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/80">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {services.slice(0, 6).map(s => (
              <li key={s.slug}><Link to="/services" className="hover:text-foreground">{s.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/80">Company</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About Nova</Link></li>
            <li><Link to="/portfolio" className="hover:text-foreground">Portfolio</Link></li>
            <li><Link to="/estimator" className="hover:text-foreground">Cost Estimator</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">Journal</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Book a Site Survey</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground md:flex-row">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Design \u00b7 Fabrication \u00b7 Installation \u00b7 Maintenance</p>
        </div>
      </div>
    </footer>
  );
}
