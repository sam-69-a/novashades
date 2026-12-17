import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { ArrowRight, X, ShieldCheck } from "lucide-react";
import { Section } from "@/components/site/Section";
import { services, site, siteUrl, faqs, type ServiceCategory, type CarPriceRow } from "@/lib/site";
import { getServiceStartingPrice, usePrices } from "@/lib/prices";

const title = "Car Shades, Fencing, Gates, Stairs & Fabrication Services in Kenya | Nova Shades";
const description = "Explore car shades, tensile structures, fencing, gates, doors, windows, stairs and balcony grills, with indicative starting prices for selected options.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${siteUrl}/services` },
      { property: "og:image", content: `${siteUrl}/og.jpg` },
      { name: "twitter:image", content: `${siteUrl}/og.jpg` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/services` }],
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
            "@type": "Service",
            name: s.name,
            description: s.blurb,
            provider: { "@type": "Organization", name: site.name },
            areaServed: "Kenya",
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
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const prices = usePrices();
  if (pathname !== "/services") return <Outlet />;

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
                      <p className="mt-3 font-display text-lg font-bold text-primary">From KSh {getServiceStartingPrice(s.slug, prices).toLocaleString()} <span className="font-sans text-sm font-normal text-muted-foreground">{s.unit}</span></p>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/80">{s.info}</p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <Link to="/estimator" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:scale-[1.02] transition-transform">
                          Estimate <ArrowRight className="h-4 w-4" />
                        </Link>
                        <a href={`/services/${cat}#${s.slug}`} className="inline-flex items-center gap-2 rounded-md border border-border bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10">
                          View {meta.eyebrow.toLowerCase()} details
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

      {/* Pyramid cantilever pricing table */}
      <Section
        eyebrow="Transparent pricing"
        title="Pyramid Cantilever Car Shade Prices"
        description="Nova's pyramid-profile cantilever design, with published installed prices for 1 to 6 cars. Compare the 90% breathable net with the 100% waterproof cover."
        className="border-t border-white/5"
      >
        <PriceTableCars rows={prices.pyramidCantilever} />
      </Section>

      {/* Premium curved cantilever pricing table */}
      <Section
        eyebrow="Premium curve"
        title="Curved Cantilever Car Shade Prices"
        description="The curved cantilever is Nova's premium design and costs more than the matching pyramid design. Compare both cover prices and the curved-design premium for 1 to 6 cars."
        className="border-t border-white/5 bg-panel"
      >
        <PriceTableCars rows={prices.curved} pyramidRows={prices.pyramidCantilever} />
      </Section>

      <Section eyebrow="Other shade services" title="Tensile, pergola, walkway and pool shade starting prices" className="border-t border-white/5">
        <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-card">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="p-4">Structure</th><th className="p-4">Current price basis</th></tr>
            </thead>
            <tbody>
              <tr className="border-t border-white/5"><td className="p-4 font-medium">Tensile / sail canopy</td><td className="p-4">From KSh {prices.tensilePerSqm.toLocaleString()} per m²; final price depends on span, fabric and site requirements. Waterproof membrane options require a custom quote.</td></tr>
              <tr className="border-t border-white/5"><td className="p-4 font-medium">Pergolas & louvered roofs</td><td className="p-4">From KSh {prices.additionalShadeServices.pergolas.toLocaleString()} per m².</td></tr>
              <tr className="border-t border-white/5"><td className="p-4 font-medium">Walkway canopies</td><td className="p-4">From KSh {prices.additionalShadeServices.walkways.toLocaleString()} per metre.</td></tr>
              <tr className="border-t border-white/5"><td className="p-4 font-medium">Pool & patio shades</td><td className="p-4">From KSh {prices.additionalShadeServices.pool.toLocaleString()} per m².</td></tr>
              <tr className="border-t border-white/5"><td className="p-4 font-medium">Back-to-back, multi-row and decorative fascia</td><td className="p-4">Custom quote after dimensions, access and support locations are confirmed.</td></tr>
            </tbody>
          </table>
        </div>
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
                  <td className="p-4 text-right font-display font-bold text-primary">KSh {f.perMeter.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Fabrication pricing */}
      <Section eyebrow="Fabrication" title="Gates, doors, windows, stairs & grills - indicative rates" className="border-t border-white/5 bg-panel">
        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-card">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="p-4">Item</th><th className="p-4">Unit</th><th className="p-4 text-right">Rate (KES)</th></tr>
            </thead>
            <tbody>
              {Object.entries(prices.fabrication).map(([id, f]) => (
                <tr key={id} className="border-t border-white/5">
                  <td className="p-4"><div className="font-medium">{f.name}</div><div className="text-xs text-muted-foreground">{f.note}</div></td>
                  <td className="p-4 text-muted-foreground">{f.unit}</td>
                  <td className="p-4 text-right font-display font-bold text-primary">KSh {f.rate.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </Section>

      {/* FAQ / educational content */}
      <Section eyebrow="What to know" title="Materials, pricing and project planning" description="Quick answers to the questions we hear most often." className="border-t border-white/5">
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

function PriceTableCars({ rows, pyramidRows }: { rows: CarPriceRow[]; pyramidRows?: CarPriceRow[] }) {
  return (
    <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-card">
      <div className="overflow-x-auto">
      <table className={`w-full ${pyramidRows ? "min-w-[980px]" : "min-w-[760px]"} text-sm`}>
        <thead className="bg-white/5 text-left text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="p-4">Bays</th>
            <th className="p-4">Approx. size</th>
            <th className="p-4 text-right">90% shade net<br /><span className="font-normal normal-case">non-waterproof</span></th>
            <th className="p-4 text-right">100% waterproof cover</th>
            <th className="p-4 text-right">Waterproof upgrade</th>
            {pyramidRows && <th className="p-4 text-right">Curved premium over pyramid<br /><span className="font-normal normal-case">90% net / waterproof cover</span></th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.cars} className="border-t border-white/5">
              <td className="p-4 font-display text-lg font-bold text-primary">{r.cars} car{r.cars > 1 ? "s" : ""}</td>
              <td className="p-4 text-muted-foreground">{r.size}</td>
              <td className="p-4 text-right font-medium">KSh {r.hdpe.toLocaleString()}</td>
              <td className="p-4 text-right font-display font-bold text-primary">KSh {r.pvc.toLocaleString()}</td>
              <td className="p-4 text-right font-medium">+KSh {(r.pvc - r.hdpe).toLocaleString()}</td>
              {pyramidRows && <td className="p-4 text-right font-medium">+KSh {(r.hdpe - pyramidRows.find((p) => p.cars === r.cars)!.hdpe).toLocaleString()} / +KSh {(r.pvc - pyramidRows.find((p) => p.cars === r.cars)!.pvc).toLocaleString()}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <p className="border-t border-white/10 px-4 py-3 text-xs text-muted-foreground">“90%” refers to the shade net's stated shade rating, not waterproofing. The net breathes and lets rain pass through. The waterproof option uses a separate cover specification and needs proper fall and drainage. Confirm exact fabric, shade rating, installation scope, transport and taxes in your quote.</p>
    </div>
  );
}
