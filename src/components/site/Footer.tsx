import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { site, services } from "@/lib/site";
import { Logo } from "@/components/site/Logo";
import { useSiteContent } from "@/lib/content";
import footerBg from "@/assets/footer-bg.jpg";

export function Footer() {
  const { content, phoneHref } = useSiteContent();
  return (
    <footer className="relative isolate overflow-hidden border-t border-border">
      <img src={footerBg} alt="" aria-hidden loading="lazy" width={1920} height={720} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-background/85 via-background/90 to-background" />

      <div className="container-x grid justify-items-center gap-10 py-14 text-center md:grid-cols-4">
        <div className="md:col-span-2 md:col-start-2">
          <Logo />
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary">{site.tagline}</p>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Engineered structures, secure perimeters and architectural steelwork - designed, fabricated and installed for clients across Kenya.
          </p>
          <div className="mt-5 space-y-2 text-sm text-muted-foreground">
            <a href={phoneHref} className="flex items-center justify-center gap-2 hover:text-foreground"><Phone className="h-4 w-4 text-primary" />{content.phone}</a>
            <a href={`mailto:${content.email}`} className="flex items-center justify-center gap-2 hover:text-foreground"><Mail className="h-4 w-4 text-primary" />{content.email}</a>
            <p className="flex items-center justify-center gap-2"><MapPin className="h-4 w-4 text-primary" />{content.address}</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/80">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {services.slice(0, 8).map(s => (
              <li key={s.slug}><a href={`/services/${s.category}#${s.slug}`} className="hover:text-foreground">{s.name}</a></li>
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
            <li><Link to="/admin" className="hover:text-foreground">Admin login</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border bg-background/60 backdrop-blur">
        <div className="container-x flex flex-col items-center justify-center gap-2 py-5 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved. <span className="text-primary">Live deployment check</span></p>
          <p>Shades . Fencing . Gates . Stairs . Fabrication</p>
        </div>
      </div>
    </footer>
  );
}
