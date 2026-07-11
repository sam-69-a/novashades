import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Ruler, HardHat, Sparkles, Star, MapPin, Phone, Save, Pencil, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-shade.jpg";
import residential from "@/assets/project-residential.jpg";
import commercial from "@/assets/project-commercial.jpg";
import hospitality from "@/assets/project-hospitality.jpg";
import institutional from "@/assets/project-institutional.jpg";
import { Section } from "@/components/site/Section";
import { services, site } from "@/lib/site";
import { useAdmin, useStats, defaultStats, type SiteStats } from "@/lib/admin";
import { useSiteContent, defaultContent, type SiteContent } from "@/lib/content";

const title = "Nova Shades & Fabricators - Kenya's Premium Car Shades, Fencing & Steel Fabrication";
const description = "Kenya's premium fabricators. Car shades, clearview fencing, modern gates, doors, windows, in-house stairs and balcony grills - designed and installed for clients across the country.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/" }, { rel: "preload", as: "image", href: heroImg, fetchpriority: "high" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: site.name,
        description: site.seoTagline,
        telephone: site.phone,
        email: site.email,
        address: { "@type": "PostalAddress", addressCountry: "KE" },
        areaServed: "Kenya",
        priceRange: "$$",
      }),
    }],
  }),
  component: Home,
});

function Home() {
  const { admin } = useAdmin();
  const { stats, update: saveStats } = useStats();
  const { content, update: saveContent, reset: resetContent, phoneHref } = useSiteContent();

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
              <span className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" /> 4.9/5 across 240+ reviews</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Installed across Kenya</span>
            </div>
          </div>
        </div>
      </section>

      {admin && (
        <AdminHomeEditor
          content={content}
          onSave={saveContent}
          onReset={resetContent}
        />
      )}

      <StatsBand admin={admin} stats={stats} onSave={saveStats} />

      <Section eyebrow="What we build" title="From driveways to hotel courtyards" description="Every Nova project is designed, engineered and finished by our own team - fabricated in-house where possible, or assembled on site when the structure is too large to transport." patterned>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s) => (
            <Link key={s.slug} to="/services" className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={s.image} alt={s.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{s.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
                  Learn more <ArrowRight className="h-4 w-4" />
                </div>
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

      <Section eyebrow="Selected work" title="A portfolio built on precision" className="panel-band border-t border-border">
        <div className="mt-14 grid gap-4 md:grid-cols-6 md:grid-rows-2">
          <FeaturedTile img={residential} title="Karen Residence" tag="Residential" span="md:col-span-3 md:row-span-2" />
          <FeaturedTile img={commercial} title="Westlands Business Park" tag="Commercial" span="md:col-span-3" />
          <FeaturedTile img={hospitality} title="Naivasha Lodge Patio" tag="Hospitality" span="md:col-span-2" />
          <FeaturedTile img={institutional} title="Runda School Walkway" tag="Institutional" span="md:col-span-1" />
        </div>
      </Section>

      <Section eyebrow="Why Nova" title="Engineering-first. Design-obsessed.">
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { icon: Ruler, title: "In-house structural design", body: "Every canopy is calculated for wind load, span and fabric tension - signed off by a registered engineer before fabrication starts." },
            { icon: HardHat, title: "Certified installation crews", body: "Trained on rigging, welding and safe working at height. OSHA compliant, insured, uniformed." },
            { icon: Sparkles, title: "Finish exactly to your brief", body: "You choose the colour, coating and hardware. We fabricate around your specification - not around ours." },
          ].map((f) => (
            <div key={f.title} className="glass rounded-2xl p-7 text-center">
              <f.icon className="mx-auto h-8 w-8 text-primary" />
              <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Client stories" title="Trusted by homeowners, developers & institutions" className="panel-band border-t border-border">
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { q: "Nova replaced our leaking parking canopy with a PVC tensile that looks better than the building itself. Two years in, zero issues.", a: "Wanjiru M.", r: "Facility Manager, Westlands" },
            { q: "The cantilever they installed at our showroom spans 9 metres with no columns. Clients notice it before they notice the cars.", a: "David K.", r: "Auto Dealership Owner" },
            { q: "Pricing was transparent from the estimator on their website. Installation was 3 days, tidy crew, and paperwork was ready before payment.", a: "Aisha O.", r: "Homeowner, Karen" },
          ].map((t) => (
            <figure key={t.a} className="rounded-2xl border border-border bg-card p-7">
              <div className="flex gap-0.5 text-primary">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">&ldquo;{t.q}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm">
                <div className="font-semibold">{t.a}</div>
                <div className="text-muted-foreground">{t.r}</div>
              </figcaption>
            </figure>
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

function AdminHomeEditor({ content, onSave, onReset }: { content: SiteContent; onSave: (c: SiteContent) => void; onReset: () => void }) {
  const [draft, setDraft] = useState(content);
  useEffect(() => setDraft(content), [content]);
  const field = (key: keyof SiteContent, label: string, multiline = false) => (
    <label className="block text-left">
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      {multiline ? (
        <textarea value={draft[key]} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })} rows={3}
          className="w-full rounded-md border border-primary/40 bg-background px-3 py-2 text-sm" />
      ) : (
        <input value={draft[key]} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
          className="w-full rounded-md border border-primary/40 bg-background px-3 py-2 text-sm" />
      )}
    </label>
  );
  return (
    <section className="border-y border-primary/30 bg-primary/5">
      <div className="container-x py-6">
        <div className="mb-4 flex items-center gap-2 text-primary">
          <Pencil className="h-4 w-4" />
          <span className="text-sm font-semibold">Admin - edit home page & contact info</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {field("heroTag", "Hero tagline")}
          {field("heroTitleA", "Hero title (line 1)")}
          {field("heroTitleB", "Hero title (line 2, gradient)")}
          <div className="md:col-span-2">{field("heroDescription", "Hero description", true)}</div>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Phone className="mr-1 inline h-3 w-3" /> Phone number</span>
            <input value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} className="w-full rounded-md border border-primary/40 bg-background px-3 py-2 text-sm" />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Mail className="mr-1 inline h-3 w-3" /> Email</span>
            <input value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} className="w-full rounded-md border border-primary/40 bg-background px-3 py-2 text-sm" />
          </label>
          {field("address", "Address / service area")}
          {field("hours", "Availability text")}
        </div>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button onClick={() => { setDraft(defaultContent); onReset(); }} className="rounded-md border border-border bg-white/5 px-3 py-1.5 text-xs">Reset</button>
          <button onClick={() => onSave(draft)} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground">
            <Save className="h-3.5 w-3.5" /> Save changes
          </button>
        </div>
      </div>
    </section>
  );
}

function StatsBand({ admin, stats, onSave }: { admin: boolean; stats: SiteStats; onSave: (s: SiteStats) => void }) {
  const [draft, setDraft] = useState(stats);
  useEffect(() => setDraft(stats), [stats]);
  const rows: { key: keyof SiteStats; label: string }[] = [
    { key: "structures", label: "Structures installed" },
    { key: "experience", label: "Engineering experience" },
    { key: "bookingDays", label: "Book any day of the week" },
    { key: "support", label: "WhatsApp & phone lines" },
  ];
  return (
    <section className="panel-band border-y border-border">
      <div className="container-x grid grid-cols-2 gap-6 py-10 text-center md:grid-cols-4 md:py-14">
        {rows.map((r) => (
          <div key={r.key}>
            {admin ? (
              <input
                value={draft[r.key]}
                onChange={(e) => setDraft({ ...draft, [r.key]: e.target.value })}
                className="w-full rounded border border-primary/40 bg-background px-2 py-1 text-center font-display text-3xl font-bold text-primary md:text-4xl"
              />
            ) : (
              <div className="font-display text-4xl font-bold text-primary md:text-5xl">{stats[r.key]}</div>
            )}
            <div className="mt-1 text-sm text-muted-foreground">{r.label}</div>
          </div>
        ))}
      </div>
      {admin && (
        <div className="container-x flex items-center justify-end gap-2 pb-6">
          <button onClick={() => { setDraft(defaultStats); onSave(defaultStats); }} className="rounded-md border border-border bg-white/5 px-3 py-1.5 text-xs">Reset</button>
          <button onClick={() => onSave(draft)} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground">
            <Save className="h-3.5 w-3.5" /> Save stats
          </button>
        </div>
      )}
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
      </div>
    </Link>
  );
}
