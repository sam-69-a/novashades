import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, Pencil, Save, X, ShieldCheck } from "lucide-react";
import { Section } from "@/components/site/Section";
import { services, site, faqs, type ServiceCategory, type CarPriceRow } from "@/lib/site";
import { usePrices } from "@/lib/prices";
import svcCantilever from "@/assets/svc-cantilever.jpg";

const title = "Car Shades, Fencing, Gates, Stairs & Fabrication Services in Kenya | Nova Shades";
const description = "Cantilever & curved car shades, tensile structures, clearview fencing, chainlink, wrought iron, modern gates, doors, windows, in-house stairs and balcony grills. Transparent Kenya prices.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/services" },
      { property: "og:image", content: svcCantilever },
      { name: "twitter:image", content: svcCantilever },
    ],
    links: [{ rel: "canonical", href: "/services" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }, {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: s.name,
            description: s.blurb,
            image: s.image,
            brand: { "@type": "Brand", name: site.name },
            offers: {
              "@type": "Offer",
              priceCurrency: "KES",
              price: s.from,
              availability: "https://schema.org/InStock",
            },
          },
        })),
      }),
    }],
  }),
  component: ServicesPage,
});

const categoryMeta: Record<ServiceCategory, { eyebrow: string; title: string; description: string }> = {
  shade: { eyebrow: "Shade & Canopy", title: "Car shades, tensile & pergolas", description: "Engineered shade for driveways, courtyards, walkways and rooftops - installed across Kenya." },
  fencing: { eyebrow: "Perimeter Security", title: "Modern fencing solutions", description: "Clearview anti-climb, concrete post & chainlink, and wrought iron picket - installed countrywide." },
  fabrication: { eyebrow: "Steel & Aluminium", title: "Gates, doors, windows, stairs & grills", description: "Contemporary architectural fabrication for homes, apartments and commercial developments." },
};

function ServicesPage() {
  const prices = usePrices();

  return (
    <>
      <Section
        eyebrow="Our services"
        title="Car Shades, Fencing, Stairs & Steel Fabrication in Kenya"
        description="Every Nova project is designed and finished by our own team - fabricated in our workshop where possible, or assembled on site when the structure is too large to transport. Browse the full catalogue below."
        h1
        patterned
      />

      {(["shade", "fencing", "fabrication"] as ServiceCategory[]).map((cat, idx) => {
        const list = services.filter(s => s.category === cat);
        const meta = categoryMeta[cat];
        return (
          <Section
            key={cat}
            eyebrow={meta.eyebrow}
            title={meta.title}
            description={meta.description}
            className={idx % 2 === 1 ? "border-t border-white/5 bg-panel" : ""}
          >
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {list.map((s) => (
                <article key={s.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/40">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={s.image}
                      alt={`${s.name} - Nova Shades & Fabricators`}
                      loading="lazy" width={1280} height={800}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div
                    className="relative flex flex-col justify-center p-6 sm:p-7"
                    style={{ backgroundImage: `url(${s.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
                  >
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-background/94 via-background/90 to-background/82" />
                    <div className="relative">
                      <h3 className="text-2xl font-bold">{s.name}</h3>
                      <p className="mt-2 text-muted-foreground">{s.blurb}</p>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/80">{s.info}</p>
                      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                        <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Engineered wind-load calculations</li>
                        <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Certified welded steel structure</li>
                        <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Installed across Kenya</li>
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <Link to="/estimator" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:scale-[1.02] transition-transform">
                          Estimate <ArrowRight className="h-4 w-4" />
                        </Link>
                        <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10">
                          WhatsApp us
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Section>
        );
      })}

      {/* Cantilever pricing table */}
      <Section
        eyebrow="Transparent pricing"
        title="Cantilever Car Shade Prices"
        description="Installed prices for 1 to 6 car cantilever shades. HDPE (90% UV, non-waterproof) and PVC (100% UV, waterproof)."
        className="border-t border-white/5"
      >
        <PriceTableCars rows={prices.cantilever} admin={prices.admin} onSave={prices.updateCantilever} />
      </Section>

      {/* Curved pricing table */}
      <Section
        eyebrow="Premium curve"
        title="Curved Car Shade Prices"
        description="Curved shades cost slightly more than cantilever because the pre-bent steel arches take more fabrication time and precision."
        className="border-t border-white/5 bg-panel"
      >
        <PriceTableCars rows={prices.curved} admin={prices.admin} onSave={prices.updateCurved} />
      </Section>

      {/* Fencing pricing */}
      <Section eyebrow="Perimeter" title="Fencing prices per metre installed" className="border-t border-white/5">
        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-card">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="p-4">Type</th><th className="p-4 text-right">Price / metre (KES)</th></tr>
            </thead>
            <tbody>
              {Object.entries(prices.fencing).map(([id, f]) => (
                <tr key={id} className="border-t border-white/5">
                  <td className="p-4"><div className="font-medium">{f.name}</div><div className="text-xs text-muted-foreground">{f.note}</div></td>
                  <td className="p-4 text-right font-display font-bold text-primary">
                    {prices.admin ? (
                      <input type="number" defaultValue={f.perMeter} onBlur={(e) => prices.updateFencing(id, +e.target.value)} className="w-28 rounded border border-primary/40 bg-background px-2 py-1 text-right" />
                    ) : `KSh ${f.perMeter.toLocaleString()}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Fabrication pricing */}
      <Section eyebrow="Fabrication" title="Gates, Doors, Windows & Grills - per m2" className="border-t border-white/5 bg-panel">
        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-card">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="p-4">Item</th><th className="p-4 text-right">Price / m2 (KES)</th></tr>
            </thead>
            <tbody>
              {Object.entries(prices.fabrication).map(([id, f]) => (
                <tr key={id} className="border-t border-white/5">
                  <td className="p-4"><div className="font-medium">{f.name}</div><div className="text-xs text-muted-foreground">{f.note}</div></td>
                  <td className="p-4 text-right font-display font-bold text-primary">
                    {prices.admin ? (
                      <input type="number" defaultValue={f.perM2} onBlur={(e) => prices.updateFabrication(id, +e.target.value)} className="w-28 rounded border border-primary/40 bg-background px-2 py-1 text-right" />
                    ) : `KSh ${f.perM2.toLocaleString()}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button onClick={prices.toggleAdmin} className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground hover:bg-white/10">
            {prices.admin ? "Exit admin (prices locked)" : "Admin - edit prices"}
          </button>
          {prices.admin && (
            <button onClick={prices.reset} className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10">
              Reset to defaults
            </button>
          )}
        </div>
      </Section>

      {/* FAQ / educational content */}
      <Section eyebrow="What to know" title="90% vs 100% Waterproof - and Factors Affecting Prices in Kenya" description="Quick answers to the questions we hear most often." className="border-t border-white/5">
        <div className="mx-auto mt-10 max-w-3xl space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-white/10 bg-card p-6 open:border-primary/40">
              <summary className="flex cursor-pointer items-start justify-between gap-4 font-display text-lg font-bold">
                <span>{f.q}</span>
                <span className="mt-1 text-primary transition-transform group-open:rotate-45"><X className="h-5 w-5 rotate-45" /></span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-muted-foreground">
          <ShieldCheck className="mr-1 inline h-4 w-4 text-primary" /> {site.hours}
        </p>
      </Section>
    </>
  );
}

function PriceTableCars({ rows, admin, onSave }: { rows: CarPriceRow[]; admin: boolean; onSave: (rows: CarPriceRow[]) => void }) {
  const [draft, setDraft] = useState(rows);
  const [dirty, setDirty] = useState(false);
  const update = (i: number, field: "hdpe" | "pvc" | "size", v: string | number) => {
    const next = draft.map((r, idx) => idx === i ? { ...r, [field]: v } : r);
    setDraft(next); setDirty(true);
  };
  return (
    <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-card">
      <table className="w-full text-sm">
        <thead className="bg-white/5 text-left text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="p-4">Bays</th>
            <th className="p-4">Approx. size</th>
            <th className="p-4 text-right">HDPE - 90% UV (non-waterproof)</th>
            <th className="p-4 text-right">PVC - 100% UV (waterproof)</th>
          </tr>
        </thead>
        <tbody>
          {(admin ? draft : rows).map((r, i) => (
            <tr key={r.cars} className="border-t border-white/5">
              <td className="p-4 font-display text-lg font-bold text-primary">{r.cars} car{r.cars > 1 ? "s" : ""}</td>
              <td className="p-4 text-muted-foreground">
                {admin ? (
                  <input defaultValue={r.size} onChange={(e) => update(i, "size", e.target.value)} className="w-full rounded border border-primary/40 bg-background px-2 py-1" />
                ) : r.size}
              </td>
              <td className="p-4 text-right font-medium">
                {admin ? (
                  <input type="number" defaultValue={r.hdpe} onChange={(e) => update(i, "hdpe", +e.target.value)} className="w-32 rounded border border-primary/40 bg-background px-2 py-1 text-right" />
                ) : `KSh ${r.hdpe.toLocaleString()}`}
              </td>
              <td className="p-4 text-right font-display font-bold text-primary">
                {admin ? (
                  <input type="number" defaultValue={r.pvc} onChange={(e) => update(i, "pvc", +e.target.value)} className="w-32 rounded border border-primary/40 bg-background px-2 py-1 text-right" />
                ) : `KSh ${r.pvc.toLocaleString()}`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {admin && (
        <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-white/5 p-4">
          <p className="text-xs text-muted-foreground"><Pencil className="mr-1 inline h-3 w-3" /> Edit any cell, then save.</p>
          <button
            onClick={() => { onSave(draft); setDirty(false); }}
            disabled={!dirty}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-40"
          >
            <Save className="h-4 w-4" /> Save prices
          </button>
        </div>
      )}
    </div>
  );
}
