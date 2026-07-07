import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Ruler, HardHat, Sparkles, Star, MapPin, Phone } from "lucide-react";
import heroImg from "@/assets/hero-shade.jpg";
import residential from "@/assets/project-residential.jpg";
import commercial from "@/assets/project-commercial.jpg";
import hospitality from "@/assets/project-hospitality.jpg";
import institutional from "@/assets/project-institutional.jpg";
import { Section } from "@/components/site/Section";
import { services, site, counties } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "/" }, { rel: "preload", as: "image", href: heroImg, fetchpriority: "high" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroImg} alt="Premium tensile car parking shade at dusk" width={1920} height={1280} className="h-full w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/40 to-transparent" />
        </div>
        <div className="container-x relative flex min-h-[90vh] flex-col justify-center py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> Kenya's premium shade engineering
            </span>
            <h1 className="mt-6 font-display text-4xl font-black leading-[1.05] text-balance md:text-7xl">
              Architectural shade,<br />
              <span className="bg-gradient-to-r from-primary to-white bg-clip-text text-transparent">engineered to last decades.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
              Nova Shades &amp; Fabricators designs, fabricates and installs cantilever carports, tensile canopies, clearview fencing, modern gates and balcony grills across Kenya.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/estimator" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-elevated transition-transform hover:scale-[1.02]">
                Get instant estimate <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-foreground backdrop-blur transition-colors hover:bg-white/10">
                View portfolio
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> 10-year structural warranty</span>
              <span className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" /> 4.9/5 across 240+ reviews</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Nationwide installation</span>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTERS */}
      <section className="border-y border-white/5 bg-[oklch(0.13_0.04_258)]">
        <div className="container-x grid grid-cols-2 gap-6 py-10 md:grid-cols-4 md:py-14">
          {[
            { n: "1,200+", l: "Structures installed" },
            { n: "12 yrs", l: "Engineering experience" },
            { n: "47", l: "Counties served" },
            { n: "10 yr", l: "Structural warranty" },
          ].map((s) => (
            <div key={s.l} className="text-center md:text-left">
              <div className="font-display text-4xl font-bold text-primary md:text-5xl">{s.n}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <Section eyebrow="What we build" title="From driveways to hotel courtyards" description="Every Nova structure is engineered in-house, fabricated in our Nairobi workshop and installed by our certified crews.">
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s, i) => (
            <Link
              key={s.slug}
              to="/services"
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card p-7 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary font-display text-lg font-bold">
                0{i + 1}
              </div>
              <h3 className="text-xl font-bold">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Learn more <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            All services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      {/* PORTFOLIO SHOWCASE */}
      <Section eyebrow="Selected work" title="A portfolio built on precision" className="border-t border-white/5 bg-[oklch(0.13_0.04_258)]">
        <div className="mt-14 grid gap-4 md:grid-cols-6 md:grid-rows-2">
          <FeaturedTile img={residential} title="Karen Residence" tag="Residential" span="md:col-span-3 md:row-span-2" />
          <FeaturedTile img={commercial} title="Westlands Business Park" tag="Commercial" span="md:col-span-3" />
          <FeaturedTile img={hospitality} title="Naivasha Lodge Patio" tag="Hospitality" span="md:col-span-2" />
          <FeaturedTile img={institutional} title="Runda School Walkway" tag="Institutional" span="md:col-span-1" />
        </div>
      </Section>

      {/* WHY */}
      <Section eyebrow="Why Nova" title="Engineering-first. Design-obsessed.">
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { icon: Ruler, title: "In-house structural design", body: "Every canopy is calculated for wind load, span and fabric tension \u2014 signed off by a registered engineer." },
            { icon: HardHat, title: "Certified installation crews", body: "Trained on rigging, welding and safe working at height. OSHA compliant, insured, uniformed." },
            { icon: ShieldCheck, title: "10-year warranty", body: "Structural steel and fabric backed by a decade-long written warranty. Real support, real callbacks." },
          ].map((f) => (
            <div key={f.title} className="glass rounded-2xl p-7">
              <f.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section eyebrow="Client stories" title="Trusted by homeowners, developers & institutions" className="border-t border-white/5 bg-[oklch(0.13_0.04_258)]">
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { q: "Nova replaced our leaking parking canopy with a PVC tensile that looks better than the building itself. Two years in, zero issues.", a: "Wanjiru M.", r: "Facility Manager, Westlands" },
            { q: "The cantilever they installed at our showroom spans 9 metres with no columns. Clients notice it before they notice the cars.", a: "David K.", r: "Auto Dealership Owner" },
            { q: "Pricing was transparent from the estimator on their website. Installation was 3 days, tidy crew, and the warranty paperwork was ready before payment.", a: "Aisha O.", r: "Homeowner, Karen" },
          ].map((t) => (
            <figure key={t.a} className="rounded-2xl border border-white/10 bg-card p-7">
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">"{t.q}"</blockquote>
              <figcaption className="mt-5 text-sm">
                <div className="font-semibold">{t.a}</div>
                <div className="text-muted-foreground">{t.r}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* COUNTIES */}
      <Section eyebrow="Coverage" title="Installing across Kenya">
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-muted-foreground">Local crews and rapid dispatch from Nairobi to the coast.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {counties.map((c) => (
            <span key={c} className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-muted-foreground">{c}</span>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="border-t border-white/5">
        <div className="container-x py-20 md:py-28">
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/15 via-card to-card p-10 md:p-16">
            <div className="relative z-10 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
              <div>
                <h2 className="text-3xl font-bold text-balance md:text-5xl">Ready to price your project?</h2>
                <p className="mt-4 max-w-xl text-muted-foreground md:text-lg">Use our instant estimator or book a free on-site survey. No pushy sales calls.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
                <Link to="/estimator" className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-elevated hover:scale-[1.02] transition-transform">
                  Instant estimate <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={site.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-foreground hover:bg-white/10">
                  <Phone className="h-4 w-4" /> {site.phone}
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

function FeaturedTile({ img, title, tag, span }: { img: string; title: string; tag: string; span: string }) {
  return (
    <Link to="/portfolio" className={`group relative overflow-hidden rounded-2xl ${span}`}>
      <img src={img} alt={title} loading="lazy" width={1280} height={960} className="h-full min-h-[240px] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">{tag}</span>
        <h3 className="mt-1 text-xl font-bold text-foreground md:text-2xl">{title}</h3>
      </div>
    </Link>
  );
}
