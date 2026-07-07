import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Section } from "@/components/site/Section";
import {
  materials, counties, site,
  shadePriceByCars, shadeServiceMultiplier,
  fencingPriceByType, fabricationPriceByType,
} from "@/lib/site";
import { Calculator, MessageCircle, Phone, ArrowRight } from "lucide-react";

const title = "Instant Cost Estimator — Shades, Fencing & Fabrication in Kenya | Nova Shades";
const description = "Get an instant, transparent estimate for your car parking shade, fencing, gate, door or balcony grill project in Kenya. No sign-up.";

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

type Mode = "shade" | "fencing" | "fabrication";

const shadeTypes = [
  { id: "standard", name: "Standard Shade" },
  { id: "cantilever", name: "Cantilever" },
  { id: "curved", name: "Curved / Arched" },
  { id: "tensile", name: "Tensile Structure" },
  { id: "pergolas", name: "Pergola / Louvered" },
  { id: "solar", name: "Solar Carport" },
];

function EstimatorPage() {
  const [mode, setMode] = useState<Mode>("shade");
  const [county, setCounty] = useState(counties[0]);

  // Shade state
  const [cars, setCars] = useState(2);
  const [shadeType, setShadeType] = useState("cantilever");
  const [materialId, setMaterialId] = useState("hdpe");
  const [addons, setAddons] = useState<Record<string, boolean>>({ lights: false, gutters: false, branding: false });

  // Fencing state
  const [fenceType, setFenceType] = useState("clearview");
  const [fenceMeters, setFenceMeters] = useState(30);

  // Fabrication state
  const [fabType, setFabType] = useState("gate_sliding");
  const [fabM2, setFabM2] = useState(9);

  const result = useMemo(() => {
    if (mode === "shade") {
      const base = shadePriceByCars[cars as keyof typeof shadePriceByCars] ?? 0;
      const svcMult = shadeServiceMultiplier[shadeType] ?? 1;
      const mat = materials.find(m => m.id === materialId)!;
      const subtotal = base * svcMult * mat.multiplier;
      const area = cars * 15;
      const addonTotal =
        (addons.lights ? 22000 * cars : 0) +
        (addons.gutters ? 3500 * Math.ceil(area / 10) : 0) +
        (addons.branding ? 18000 : 0);
      const total = subtotal + addonTotal;
      const timeline = area < 60 ? "5\u20137 days" : area < 200 ? "1\u20132 weeks" : "3\u20134 weeks";
      return {
        total, subtotal, addonTotal, timeline,
        summary: [
          ["Cars", `${cars}`],
          ["Coverage", `~${area} m\u00b2`],
          ["Structure", shadeTypes.find(s => s.id === shadeType)!.name],
          ["Material", mat.name],
          ["Base rate", `KSh ${base.toLocaleString()}`],
          ["Extras", `KSh ${addonTotal.toLocaleString()}`],
        ],
        summaryLine: `${shadeTypes.find(s => s.id === shadeType)!.name} for ${cars} car${cars>1?"s":""}, ${mat.name}`,
      };
    }
    if (mode === "fencing") {
      const f = fencingPriceByType[fenceType];
      const subtotal = f.perMeter * fenceMeters;
      const addonTotal = 0;
      const total = subtotal;
      const timeline = fenceMeters < 30 ? "3\u20135 days" : fenceMeters < 100 ? "1\u20132 weeks" : "2\u20134 weeks";
      return {
        total, subtotal, addonTotal, timeline,
        summary: [
          ["Fence type", f.name],
          ["Spec", f.note],
          ["Length", `${fenceMeters} m`],
          ["Rate", `KSh ${f.perMeter.toLocaleString()}/m`],
        ],
        summaryLine: `${f.name}, ${fenceMeters}m`,
      };
    }
    // fabrication
    const f = fabricationPriceByType[fabType];
    const subtotal = f.perM2 * fabM2;
    const addonTotal = 0;
    const total = subtotal;
    const timeline = fabM2 < 6 ? "5\u20137 days" : fabM2 < 15 ? "1\u20132 weeks" : "2\u20133 weeks";
    return {
      total, subtotal, addonTotal, timeline,
      summary: [
        ["Item", f.name],
        ["Spec", f.note],
        ["Size", `${fabM2} m\u00b2`],
        ["Rate", `KSh ${f.perM2.toLocaleString()}/m\u00b2`],
      ],
      summaryLine: `${f.name}, ${fabM2}m\u00b2`,
    };
  }, [mode, cars, shadeType, materialId, addons, fenceType, fenceMeters, fabType, fabM2]);

  const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi Nova, I'd like a formal quote:\n\u2022 ${result.summaryLine}\n\u2022 County: ${county}\n\u2022 Estimated: KSh ${Math.round(result.total).toLocaleString()}`
  )}`;

  return (
    <Section eyebrow="Instant estimator" title="Price your project in 30 seconds" description="Transparent numbers, no sign-up. Refine on-site during your free survey.">
      {/* Mode tabs */}
      <div className="mx-auto mt-10 inline-flex rounded-xl border border-white/10 bg-card p-1">
        {(["shade", "fencing", "fabrication"] as Mode[]).map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition-colors ${mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {m === "fabrication" ? "Gates & Grills" : m === "shade" ? "Shades" : "Fencing"}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Form */}
        <div className="rounded-2xl border border-white/10 bg-card p-8">
          <div className="mb-6 flex items-center gap-3 text-primary">
            <Calculator className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">Configure</span>
          </div>

          {mode === "shade" && (
            <div className="space-y-8">
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label className="text-sm font-medium">Number of cars / bays</label>
                  <span className="font-display text-2xl font-bold text-primary">{cars}</span>
                </div>
                <input type="range" min={1} max={10} value={cars} onChange={(e) => setCars(+e.target.value)} className="w-full accent-[color:var(--primary)]" />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>1 car</span><span>10 cars</span></div>
              </div>
              <ChoiceGroup label="Structure type">
                {shadeTypes.map(s => (
                  <Chip key={s.id} active={shadeType === s.id} onClick={() => setShadeType(s.id)}>{s.name}</Chip>
                ))}
              </ChoiceGroup>
              <ChoiceGroup label="Roofing material">
                {materials.map(m => (
                  <Chip key={m.id} active={materialId === m.id} onClick={() => setMaterialId(m.id)}>
                    <span className="block">{m.name}</span>
                    <span className="block text-xs opacity-70">{m.note}</span>
                  </Chip>
                ))}
              </ChoiceGroup>
              <div>
                <label className="mb-3 block text-sm font-medium">Optional extras</label>
                <div className="grid gap-2 sm:grid-cols-3">
                  {[["lights", "LED lighting"], ["gutters", "Rain gutters"], ["branding", "Branding / signage"]].map(([k, l]) => (
                    <label key={k} className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition-colors ${addons[k] ? "border-primary bg-primary/10" : "border-white/10 bg-background hover:bg-white/5"}`}>
                      <input type="checkbox" checked={!!addons[k]} onChange={(e) => setAddons({ ...addons, [k]: e.target.checked })} className="accent-[color:var(--primary)]" />
                      {l}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {mode === "fencing" && (
            <div className="space-y-8">
              <ChoiceGroup label="Fence type">
                {Object.entries(fencingPriceByType).map(([id, f]) => (
                  <Chip key={id} active={fenceType === id} onClick={() => setFenceType(id)}>
                    <span className="block">{f.name}</span>
                    <span className="block text-xs opacity-70">{f.note}</span>
                  </Chip>
                ))}
              </ChoiceGroup>
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label className="text-sm font-medium">Perimeter length</label>
                  <span className="font-display text-2xl font-bold text-primary">{fenceMeters} m</span>
                </div>
                <input type="range" min={10} max={500} step={5} value={fenceMeters} onChange={(e) => setFenceMeters(+e.target.value)} className="w-full accent-[color:var(--primary)]" />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>10 m</span><span>500 m</span></div>
              </div>
            </div>
          )}

          {mode === "fabrication" && (
            <div className="space-y-8">
              <ChoiceGroup label="Item type">
                {Object.entries(fabricationPriceByType).map(([id, f]) => (
                  <Chip key={id} active={fabType === id} onClick={() => setFabType(id)}>
                    <span className="block">{f.name}</span>
                    <span className="block text-xs opacity-70">{f.note}</span>
                  </Chip>
                ))}
              </ChoiceGroup>
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label className="text-sm font-medium">Size</label>
                  <span className="font-display text-2xl font-bold text-primary">{fabM2} m\u00b2</span>
                </div>
                <input type="range" min={1} max={40} value={fabM2} onChange={(e) => setFabM2(+e.target.value)} className="w-full accent-[color:var(--primary)]" />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>1 m\u00b2</span><span>40 m\u00b2</span></div>
              </div>
            </div>
          )}

          <div className="mt-8">
            <label className="mb-2 block text-sm font-medium">County</label>
            <select value={county} onChange={(e) => setCounty(e.target.value)} className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary">
              {counties.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {/* Result */}
        <div className="sticky top-24 h-fit rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-8 shadow-elevated">
          <div className="text-sm font-semibold uppercase tracking-wider text-primary">Estimated project</div>
          <div className="mt-3 font-display text-5xl font-black text-balance">KSh {Math.round(result.total).toLocaleString()}</div>
          <p className="mt-2 text-sm text-muted-foreground">Ballpark, VAT exclusive. Final quote after site survey.</p>

          <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
            {result.summary.map(([k, v]) => <Row key={k} k={k} v={v} />)}
            <Row k="Timeline" v={result.timeline} />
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
