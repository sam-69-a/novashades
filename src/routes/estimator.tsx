import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Section } from "@/components/site/Section";
import { materials, site, siteUrl, shadePriceByCars, shadeServiceMultiplier } from "@/lib/site"
import { useSiteContent } from "@/lib/content";
import { usePrices } from "@/lib/prices";
import { Calculator, MessageCircle, Phone, ArrowRight } from "lucide-react";

const title = "Instant Cost Estimator — Car Shades, Fencing & Fabrication in Nairobi | Nova Shades";
const description = "Get an instant, transparent estimate for your car parking shade, fencing, gate, door or balcony grill project in Nairobi. No sign-up.";

export const Route = createFileRoute("/estimator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${siteUrl}/estimator` },
      { property: "og:image", content: `${siteUrl}/og.jpg` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/estimator` }],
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
];

function EstimatorPage() {
  const prices = usePrices();
  const { content, phoneHref, whatsappHref: waRoot } = useSiteContent();
  const [mode, setMode] = useState<Mode>("shade");

  const [cars, setCars] = useState(2);
  const [shadeType, setShadeType] = useState("cantilever");
  const [materialId, setMaterialId] = useState("hdpe");
  const [addons, setAddons] = useState<Record<string, boolean>>({ lights: false, gutters: false, branding: false });

  const [fenceType, setFenceType] = useState("clearview");
  const [fenceMeters, setFenceMeters] = useState(30);

  const [fabType, setFabType] = useState("gate_sliding");
  const [fabQuantity, setFabQuantity] = useState(9);
  const fabOption = prices.fabrication[fabType];
  const fabQuantityLabel = fabOption.unit === "m²" ? "Area" : fabOption.unit === "metre" ? "Length" : "Flights";
  const fabQuantityMax = fabOption.unit === "m²" ? 40 : fabOption.unit === "metre" ? 500 : 6;
  const fabQuantityStep = fabOption.unit === "metre" ? 5 : 1;

  const chooseFabType = (id: string) => {
    const option = prices.fabrication[id];
    setFabType(id);
    setFabQuantity(option.unit === "flight" ? 1 : option.unit === "metre" ? 10 : 9);
  };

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
      return {
        total: subtotal + addonTotal,
        summary: [
          ["Cars", `${cars}`],
          ["Coverage", `~${area} m²`],
          ["Structure", shadeTypes.find(s => s.id === shadeType)!.name],
          ["Material", mat.name],
          ["Extras", `KSh ${addonTotal.toLocaleString()}`],
        ] as [string, string][],
        summaryLine: `${shadeTypes.find(s => s.id === shadeType)!.name} for ${cars} car${cars > 1 ? "s" : ""}, ${mat.name}`,
      };
    }
    if (mode === "fencing") {
      const f = prices.fencing[fenceType];
      const total = f.perMeter * fenceMeters;
      return {
        total,
        summary: [["Fence type", f.name], ["Spec", f.note], ["Length", `${fenceMeters} m`], ["Rate", `KSh ${f.perMeter.toLocaleString()}/m`]] as [string, string][],
        summaryLine: `${f.name}, ${fenceMeters}m`,
      };
    }
    const f = prices.fabrication[fabType];
    const total = f.rate * fabQuantity;
    return {
      total,
      summary: [["Item", f.name], ["Spec", f.note], ["Quantity", `${fabQuantity} ${f.unit}`], ["Rate", `KSh ${f.rate.toLocaleString()} / ${f.unit}`]] as [string, string][],
      summaryLine: `${f.name}, ${fabQuantity} ${f.unit}`,
    };
  }, [mode, cars, shadeType, materialId, addons, fenceType, fenceMeters, fabType, fabQuantity, prices]);

  const waLink = waRoot.replace(/\?text=.*/, "") + "?text=" + encodeURIComponent(
    `Hi Nova, I\'d like a formal quote:\n- ${result.summaryLine}\n- Estimated: KSh ${Math.round(result.total).toLocaleString()}`
  );

  return (
    <Section eyebrow="Instant estimator" title="Price Your Project in 30 Seconds" description="Transparent numbers. Refine on-site during your survey." h1 patterned>
      <div className="mx-auto mt-10 grid w-full max-w-md grid-cols-3 rounded-xl border border-white/10 bg-card p-1 sm:inline-grid sm:w-auto">
        {(["shade", "fencing", "fabrication"] as Mode[]).map(m => (
          <button key={m} type="button" onClick={() => setMode(m)}
            className={`rounded-lg px-3 py-2 text-center text-sm font-semibold capitalize transition-colors sm:px-4 ${mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            {m === "fabrication" ? "Gates & Grills" : m === "shade" ? "Shades" : "Fencing"}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-2xl border border-white/10 bg-card p-8">
          <div className="mb-6 flex items-center gap-3 text-primary">
            <Calculator className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">Configure</span>
          </div>

          {mode === "shade" && (
            <div className="space-y-8">
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label htmlFor="est-cars" className="text-sm font-medium">Number of cars / bays</label>
                  <span className="font-display text-2xl font-bold text-primary">{cars}</span>
                </div>
                <input id="est-cars" type="range" min={1} max={10} value={cars} onChange={(e) => setCars(+e.target.value)} className="w-full accent-[color:var(--primary)]" />
              </div>
              <ChoiceGroup label="Structure type">
                {shadeTypes.map(s => <Chip key={s.id} active={shadeType === s.id} onClick={() => setShadeType(s.id)}>{s.name}</Chip>)}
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
                <span className="mb-3 block text-sm font-medium">Optional extras</span>
                <div className="grid gap-2 sm:grid-cols-3">
                  {[["lights", "LED lighting"], ["gutters", "Rain gutters"], ["branding", "Branding / signage"]].map(([k, l]) => (
                    <label key={k} className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm ${addons[k] ? "border-primary bg-primary/10" : "border-white/10 bg-background hover:bg-white/5"}`}>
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
                {Object.entries(prices.fencing).map(([id, f]) => (
                  <Chip key={id} active={fenceType === id} onClick={() => setFenceType(id)}>
                    <span className="block">{f.name}</span><span className="block text-xs opacity-70">{f.note}</span>
                  </Chip>
                ))}
              </ChoiceGroup>
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label htmlFor="est-meters" className="text-sm font-medium">Perimeter length</label>
                  <span className="font-display text-2xl font-bold text-primary">{fenceMeters} m</span>
                </div>
                <input id="est-meters" type="range" min={10} max={500} step={5} value={fenceMeters} onChange={(e) => setFenceMeters(+e.target.value)} className="w-full accent-[color:var(--primary)]" />
              </div>
            </div>
          )}

          {mode === "fabrication" && (
            <div className="space-y-8">
              <ChoiceGroup label="Item type">
                {Object.entries(prices.fabrication).map(([id, f]) => (
                  <Chip key={id} active={fabType === id} onClick={() => chooseFabType(id)}>
                    <span className="block">{f.name}</span><span className="block text-xs opacity-70">{f.note}</span>
                  </Chip>
                ))}
              </ChoiceGroup>
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label htmlFor="est-quantity" className="text-sm font-medium">{fabQuantityLabel}</label>
                  <span className="font-display text-2xl font-bold text-primary">{fabQuantity} {fabOption.unit}</span>
                </div>
                <input id="est-quantity" type="range" min={1} max={fabQuantityMax} step={fabQuantityStep} value={fabQuantity} onChange={(e) => setFabQuantity(+e.target.value)} className="w-full accent-[color:var(--primary)]" />
              </div>
            </div>
          )}

          <div className="mt-8 rounded-md bg-white/5 p-3 text-sm text-muted-foreground">
            Installations across <span className="text-foreground font-medium">Kenya</span>. Distant sites are quoted separately for transport.
          </div>
        </div>

        <div className="sticky top-24 h-fit rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-8 shadow-elevated">
          <div className="text-sm font-semibold uppercase tracking-wider text-primary">Estimated project</div>
          <div className="mt-3 font-display text-5xl font-black text-balance">KSh {Math.round(result.total).toLocaleString()}</div>
          <p className="mt-2 text-sm text-muted-foreground">Indicative, VAT exclusive. Final quote after site survey.</p>

          <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
            {result.summary.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4">
                <dt className="text-muted-foreground">{k}</dt><dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 space-y-3">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground hover:scale-[1.01] transition-transform">
              <MessageCircle className="h-4 w-4" /> Send to WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
            <a href={phoneHref} className="flex w-full items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-3 font-semibold hover:bg-white/10">
              <Phone className="h-4 w-4" /> {content.phone}
            </a>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">{content.hours}</p>
        </div>
      </div>
    </Section>
  );
}

function ChoiceGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><span className="mb-2 block text-sm font-medium">{label}</span><div className="flex flex-wrap gap-2">{children}</div></div>;
}
function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors ${active ? "border-primary bg-primary/10 text-foreground" : "border-white/10 bg-background text-muted-foreground hover:bg-white/5"}`}>
      {children}
    </button>
  );
}
