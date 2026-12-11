import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Ruler, HardHat, Sparkles, Star, MapPin, Phone } from "lucide-react";
import heroImg from "@/assets/hero-shade.jpg";
import residential from "@/assets/project-residential.jpg";
import commercial from "@/assets/project-commercial.jpg";
import hospitality from "@/assets/project-hospitality.jpg";
import institutional from "@/assets/project-institutional.jpg";
import { Section } from "@/components/site/Section";
import { services, site, siteUrl } from "@/lib/site";
import { useSiteContent } from "@/lib/content";

const title = "Car Shades, Fencing & Steel Fabrication Kenya | Nova";
const description = "Nova Shades & Fabricators installs car shades, clearview fencing, gates, doors, windows, stairs and balcony grills across Kenya.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: siteUrl },
      { property: "og:image", content: `${siteUrl}/og.jpg` },
      { name: "twitter:image", content: `${siteUrl}/og.jpg` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/` }, { rel: "preload", as: "image", href: heroImg, fetchpriority: "high" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: site.name,
        url: siteUrl,
        image: `${siteUrl}/og.jpg`,
        description: site.seoTagline,
        telephone: site.phone,
        email: site.email,
        areaServed: "Kenya",
      }),
    }],
  }),
  component: Home,
});

function Home() {
  const { content, phoneHref } = useSiteContent();

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroImg} alt="Premium cantilever car parking shade at dusk" width={1920} height={1280} className="h-full w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/35 to-background/85 light:from-background/25 light:via-background/15 light:to-background/70" />
        </div>
        <div className="container-x relative flex min-h-[80vh] flex-col items-center justify-center py-20 text-center md:min-h-[88vh] md:py-32">
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> {content.heroTag}
            </span>
            <h1 className="mt-6 font-display text-4xl font-black leading-[1.05] text-balance sm:text-5xl md:text-7xl">
              {content.heroTitleA}<br />
              <span className="bg-gradient-to-r from-primary to-foreground bg-clip-text text-transparent">{content.heroTitleB}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg md:text-xl">
              {content.heroDescription}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/estimator" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-elevated transition-transform hover:scale-[1.02] sm:px-6 sm:py-3.5">
                Get instant estimate <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-md border border-border bg-white/5 px-5 py-3 font-semibold text-foreground backdrop-blur transition-colors hover:bg-white/10 sm:px-6 sm:py-3.5">
                View portfolio
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" /> For homes, businesses and institutions</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Serving projects across Kenya</span>
            </div>
          </div>
        </div>
      </section>

      <StatsBand />

      <Section eyebrow="What we build" title="From driveways to hotel courtyards" description="Every Nova project is designed, engineered and finished by our own team - fabricated in-house where possible, or assembled on site when the structure is too large to transport." patterned>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s) => (
            <a key={s.slug} href={`/services/${s.category}#${s.slug}`} className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={s.image} alt={s.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{s.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
                  View {s.name} details <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            All services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <Section eyebrow="Design inspiration" title="Explore shade and fabrication styles" description="Illustrative design visuals. Ask Nova for photographs of completed installations and examples suited to your site." className="panel-band border-t border-border">
        <div className="mt-14 grid gap-4 md:grid-cols-6 md:grid-rows-2">
          <FeaturedTile img={residential} title="Residential carport" tag="Design concept" span="md:col-span-3 md:row-span-2" />
          <FeaturedTile img={commercial} title="Multi-bay parking canopy" tag="Design concept" span="md:col-span-3" />
          <FeaturedTile img={hospitality} title="Outdoor pergola" tag="Design concept" span="md:col-span-2" />
          <FeaturedTile img={institutional} title="Covered walkway" tag="Design concept" span="md:col-span-1" />
        </div>
      </Section>

      <Section eyebrow="Why Nova" title="Engineering-first. Design-obsessed.">
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { icon: Ruler, title: "Start with your site", body: "The intended use, available space, access and measurements help shape the right structure." },
            { icon: HardHat, title: "Compare materials", body: "Discuss shade cloth, waterproof covers, steel finishes and other options before requesting a formal quote." },
            { icon: Sparkles, title: "Plan the details", body: "Share your preferred colours, finish and practical requirements so the proposal reflects your priorities." },
          ].map((f) => (
            <div key={f.title} className="glass rounded-2xl p-7 text-center">
              <f.icon className="mx-auto h-8 w-8 text-primary" />
              <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Prepare for a quote" title="A few details help us understand your project" className="panel-band border-t border-border">
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Site photos", body: "A couple of clear photos can help explain the space, access and nearby structures." },
            { title: "Approximate size", body: "Share the number of parking bays, fence length, gate opening or other useful measurements." },
            { title: "Town or county", body: "Your location helps the team confirm survey availability and any travel costs." },
          ].map((item) => (
            <article key={item.title} className="rounded-2xl border border-border bg-card p-7">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <section className="border-t border-border">
        <div className="container-x py-20 md:py-28">
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/15 via-card to-card p-8 text-center md:p-16">
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold text-balance md:text-5xl">Ready to price your project?</h2>
              <p className="mt-4 text-muted-foreground md:text-lg">Use our instant estimator or book an on-site survey. Reach out any time - phone or WhatsApp.</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link to="/estimator" className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-elevated hover:scale-[1.02] transition-transform">
                  Instant estimate <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={phoneHref} className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-white/5 px-6 py-3.5 font-semibold text-foreground hover:bg-white/10">
                  <Phone className="h-4 w-4" /> {content.phone}
                </a>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
          </div>
        </div>
      </section>
    </>
  );
}

function StatsBand() {
  const rows = [
    ["Shades", "Parking and outdoor cover"],
    ["Fencing", "Perimeter options"],
    ["Gates", "Manual and automated"],
    ["Fabrication", "Doors, stairs and metalwork"],
  ];
  return (
    <section className="panel-band border-y border-border">
      <div className="container-x grid grid-cols-2 gap-6 py-10 text-center md:grid-cols-4 md:py-14">
        {rows.map(([value, label]) => (
          <div key={label}>
            <div className="font-display text-4xl font-bold text-primary md:text-5xl">{value}</div>
            <div className="mt-1 text-sm text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedTile({ img, title, tag, span }: { img: string; title: string; tag: string; span: string }) {
  return (
    <Link to="/portfolio" className={`group relative overflow-hidden rounded-2xl ${span}`}>
      <img src={img} alt={title} loading="lazy" width={1280} height={960} className="h-full min-h-[240px] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">{tag}</span>
        <h3 className="mt-1 text-xl font-bold text-foreground md:text-2xl">{title}</h3>
        <span className="mt-1 block text-xs text-foreground/75">Illustrative concept</span>
      </div>
    </Link>
  );
}
