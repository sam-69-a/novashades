import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/site/Section";
import { services, site, shadePriceByCars, fencingPriceByType, fabricationPriceByType, type ServiceCategory } from "@/lib/site";

const title = "Services — Shades, Fencing, Gates & Fabrication in Kenya | Nova Shades";
const description = "Cantilever carports, tensile structures, clearview fencing, chainlink, wrought iron, modern gates, doors, windows and balcony grills. Design, fabrication and nationwide installation.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const categoryMeta: Record<ServiceCategory, { eyebrow: string; title: string; description: string }> = {
  shade: {
    eyebrow: "Shade & Canopy",
    title: "Car shades, tensile & pergolas",
    description: "Engineered shade for driveways, courtyards, walkways and rooftops.",
  },
  fencing: {
    eyebrow: "Perimeter Security",
    title: "Modern fencing solutions",
    description: "Clearview anti-climb, concrete post & chainlink, and wrought iron picket \u2014 fabricated in Nairobi, installed nationwide.",
  },
  fabrication: {
    eyebrow: "Steel & Aluminium",
    title: "Gates, doors, windows & grills",
    description: "Contemporary architectural fabrication for homes, apartments and commercial developments.",
  },
};

function ServicesPage() {
  const categories: ServiceCategory[] = ["shade", "fencing", "fabrication"];

  return (
    <>
      {categories.map((cat, idx) => {
        const list = services.filter(s => s.category === cat);
        const meta = categoryMeta[cat];
        return (
          <Section
            key={cat}
            eyebrow={meta.eyebrow}
            title={meta.title}
            description={meta.description}
            className={idx % 2 === 1 ? "border-t border-white/5 bg-[oklch(0.13_0.04_258)]" : ""}
          >
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {list.map((s, i) => (
                <div key={s.slug} className="group rounded-2xl border border-white/10 bg-card p-7 transition-all hover:border-primary/40">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-sm font-bold text-primary">0{i + 1}</span>
                    <span className="text-xs text-muted-foreground">from KSh {s.from.toLocaleString()} {s.unit}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-bold">{s.name}</h3>
                  <p className="mt-2 text-muted-foreground">{s.blurb}</p>
                  <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Engineered wind-load calculations</li>
                    <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Certified welded steel structure</li>
                    <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> 10-year structural warranty</li>
                  </ul>
                  <div className="mt-6 flex gap-3">
                    <Link to="/estimator" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:scale-[1.02] transition-transform">
                      Estimate <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10">
                      WhatsApp us
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        );
      })}

      {/* Transparent pricing tables */}
      <Section eyebrow="Transparent pricing" title="Benchmarked Kenya market rates" description="Real prices, not vague ranges. Final quote confirmed after a free site survey." className="border-t border-white/5">
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {/* Shades */}
          <PriceTable
            heading="Cantilever Car Shades"
            subheading="HDPE, installed in Nairobi metro. Add ~35% for PVC waterproof."
            rows={Object.entries(shadePriceByCars).map(([k, v]) => ({
              label: `${k} car${+k > 1 ? "s" : ""}`,
              price: `KSh ${v.toLocaleString()}`,
            }))}
          />
          {/* Fencing */}
          <PriceTable
            heading="Fencing (per metre installed)"
            subheading="All fencing is fabricated in-house and installed with concrete-set posts."
            rows={Object.values(fencingPriceByType).map(f => ({
              label: `${f.name}`,
              price: `KSh ${f.perMeter.toLocaleString()}/m`,
              hint: f.note,
            }))}
          />
          {/* Fabrication */}
          <PriceTable
            heading="Gates, Doors, Windows & Grills"
            subheading="Per m\u00b2 installed. Includes fabrication, primer, powder-coat and installation."
            rows={Object.values(fabricationPriceByType).map(f => ({
              label: f.name,
              price: `KSh ${f.perM2.toLocaleString()}/m\u00b2`,
              hint: f.note,
            }))}
          />
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">Prices are indicative for Nairobi metro. Coast, Rift Valley and Western attract transport plus 8\u201315%.</p>
      </Section>
    </>
  );
}

function PriceTable({ heading, subheading, rows }: {
  heading: string; subheading: string; rows: { label: string; price: string; hint?: string }[];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-card p-7">
      <h3 className="font-display text-xl font-bold">{heading}</h3>
      <p className="mt-1 text-xs text-muted-foreground">{subheading}</p>
      <ul className="mt-5 divide-y divide-white/5">
        {rows.map(r => (
          <li key={r.label} className="flex items-start justify-between gap-3 py-3">
            <div>
              <div className="text-sm font-medium">{r.label}</div>
              {r.hint && <div className="text-[11px] text-muted-foreground">{r.hint}</div>}
            </div>
            <div className="whitespace-nowrap font-display text-sm font-bold text-primary">{r.price}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
