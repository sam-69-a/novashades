import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Section } from "@/components/site/Section";
import { services, materials, counties, site } from "@/lib/site";
import { Calculator, MessageCircle, Phone, ArrowRight } from "lucide-react";

const title = "Instant Cost Estimator — Car Shades & Carports in Kenya | Nova Shades";
const description = "Get an instant, transparent estimate for your car parking shade, pergola or tensile structure. No sign-up. No spam.";

export const Route = createFileRoute("/estimator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/estimator" },
    ],
    links: [{ rel: "canonical", href: "/estimator" }],
  }),
  component: EstimatorPage,
});

function EstimatorPage() {
  const [cars, setCars] = useState(2);
  const [serviceId, setServiceId] = useState(services[0].slug);
  const [materialId, setMaterialId] = useState(materials[0].id);
  const [county, setCounty] = useState(counties[0]);
  const [addons, setAddons] = useState<Record<string, boolean>>({ lights: false, gutters: false, branding: false });

  const service = services.find(s => s.slug === serviceId)!;
  const material = materials.find(m => m.id === materialId)!;

  const { area, base, addonTotal, total, timeline } = useMemo(() => {
    const area = cars * 15; // ~15 m² per car
    const base = area * service.price * material.multiplier;
    const addonTotal =
      (addons.lights ? 25000 * cars : 0) +
      (addons.gutters ? 3500 * Math.ceil(area / 10) : 0) +
      (addons.branding ? 18000 : 0);
    const total = base + addonTotal;
    const timeline = area < 60 ? "5\u20137 days" : area < 200 ? "1\u20132 weeks" : "3\u20134 weeks";
    return { area, base, addonTotal, total, timeline };
  }, [cars, service, material, addons]);

  const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi Nova, I'd like a formal quote:\n\u2022 Service: ${service.name}\n\u2022 Material: ${material.name}\n\u2022 Cars: ${cars} (~${area}m\u00b2)\n\u2022 County: ${county}\n\u2022 Estimated: KSh ${total.toLocaleString()}`
  )}`;

  return (
    <Section eyebrow="Instant estimator" title="Price your project in 30 seconds" description="Transparent numbers, no sign-up. Refine on-site during your free survey.">
      <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Form */}
        <div className="rounded-2xl border border-white/10 bg-card p-8">
          <div className="mb-6 flex items-center gap-3 text-primary">
            <Calculator className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">Configure</span>
          </div>

          <div className="space-y-8">
            {/* Cars slider */}
            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <label className="text-sm font-medium">Number of cars / bays</label>
                <span className="font-display text-2xl font-bold text-primary">{cars}</span>
              </div>
              <input
                type="range" min={1} max={50} value={cars}
                onChange={(e) => setCars(+e.target.value)}
                className="w-full accent-[color:var(--primary)]"
              />
              <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>1</span><span>50</span></div>
            </div>

            {/* Service */}
            <ChoiceGroup label="Structure type">
              {services.slice(0, 6).map(s => (
                <Chip key={s.slug} active={serviceId === s.slug} onClick={() => setServiceId(s.slug)}>{s.name}</Chip>
              ))}
            </ChoiceGroup>

            {/* Material */}
            <ChoiceGroup label="Roofing material">
              {materials.map(m => (
                <Chip key={m.id} active={materialId === m.id} onClick={() => setMaterialId(m.id)}>
                  <span className="block">{m.name}</span>
                  <span className="block text-xs opacity-70">{m.note}</span>
                </Chip>
              ))}
            </ChoiceGroup>

            {/* County */}
            <div>
              <label className="mb-2 block text-sm font-medium">County</label>
              <select value={county} onChange={(e) => setCounty(e.target.value)} className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary">
                {counties.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            {/* Add-ons */}
            <div>
              <label className="mb-3 block text-sm font-medium">Optional extras</label>
              <div className="grid gap-2 sm:grid-cols-3">
                {[
                  ["lights", "LED lighting"],
                  ["gutters", "Rain gutters"],
                  ["branding", "Branding / signage"],
                ].map(([k, l]) => (
                  <label key={k} className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition-colors ${addons[k] ? "border-primary bg-primary/10" : "border-white/10 bg-background hover:bg-white/5"}`}>
                    <input type="checkbox" checked={!!addons[k]} onChange={(e) => setAddons({ ...addons, [k]: e.target.checked })} className="accent-[color:var(--primary)]" />
                    {l}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="sticky top-24 h-fit rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-8 shadow-elevated">
          <div className="text-sm font-semibold uppercase tracking-wider text-primary">Estimated project</div>
          <div className="mt-3 font-display text-5xl font-black text-balance">KSh {Math.round(total).toLocaleString()}</div>
          <p className="mt-2 text-sm text-muted-foreground">Ballpark, VAT exclusive. Final quote after site survey.</p>

          <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
            <Row k="Coverage" v={`~${area} m\u00b2`} />
            <Row k="Structure" v={service.name} />
            <Row k="Material" v={material.name} />
            <Row k="Base" v={`KSh ${Math.round(base).toLocaleString()}`} />
            <Row k="Extras" v={`KSh ${addonTotal.toLocaleString()}`} />
            <Row k="Timeline" v={timeline} />
            <Row k="County" v={county} />
          </dl>

          <div className="mt-6 space-y-3">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground hover:scale-[1.01] transition-transform">
              <MessageCircle className="h-4 w-4" /> Send to WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
            <a href={site.phoneHref} className="flex w-full items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-3 font-semibold hover:bg-white/10">
              <Phone className="h-4 w-4" /> {site.phone}
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

function ChoiceGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">{label}</label>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors ${active ? "border-primary bg-primary/10 text-foreground" : "border-white/10 bg-background text-muted-foreground hover:bg-white/5"}`}>
      {children}
    </button>
  );
}
function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="text-right font-medium">{v}</dd>
    </div>
  );
}
