import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Section } from "@/components/site/Section";
import { carShadeMaterials, siteUrl, standardShadeStartingPricePerBay, tensileShadeStartingPricePerSqm } from "@/lib/site";
import { useSiteContent } from "@/lib/content";
import { usePrices } from "@/lib/prices";
import { Calculator, MessageCircle, Phone, ArrowRight } from "lucide-react";

const title = "Project Estimator — Car Shades, Fencing & Fabrication in Kenya | Nova Shades";
const description = "Estimate a car shade using Nova's published starting rates, or get a custom quote for a site-specific design.";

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
  { id: "standard", name: "Standard 4-post", hint: "Posts at the corners; breathable shade-net price starts per bay." },
  { id: "pyramid", name: "Pyramid cantilever", hint: "Standard cantilever roof profile; published prices for 1–6 cars." },
  { id: "curved", name: "Curved cantilever · premium", hint: "Premium arched cantilever profile; published prices for 1–6 cars." },
  { id: "tensile", name: "Tensile / sail canopy", hint: "Tensioned fabric; estimate by covered area." },
] as const;

function EstimatorPage() {
  const prices = usePrices();
  const { content, phoneHref, whatsappHref: waRoot } = useSiteContent();
  const [mode, setMode] = useState<Mode>("shade");

  const [cars, setCars] = useState(2);
  const [shadeType, setShadeType] = useState("pyramid");
  const [materialId, setMaterialId] = useState("hdpe");
  const [shadeWidth, setShadeWidth] = useState(3.5);
  const [shadeLength, setShadeLength] = useState(5.5);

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
      const style = shadeTypes.find((item) => item.id === shadeType)!;
      const material = carShadeMaterials.find((item) => item.id === materialId)!;
      const rows = shadeType === "curved" ? prices.curved : prices.pyramidCantilever;
      const row = rows.find((item) => item.cars === cars);
      const pyramidRow = prices.pyramidCantilever.find((item) => item.cars === cars);
      const curvedRow = prices.curved.find((item) => item.cars === cars);
      const area = shadeWidth * shadeLength;
      let total: number | null = null;
      let pricingNote = "Custom design; request a site-specific quote.";
      let sizeLine = `${cars} bay${cars === 1 ? "" : "s"}`;

      if ((shadeType === "pyramid" || shadeType === "curved") && row && pyramidRow && curvedRow) {
        total = materialId === "hdpe" ? row.hdpe : row.pvc;
        sizeLine = `${row.cars} bay${row.cars === 1 ? "" : "s"} · ${row.size}`;
        const coverPremium = row.pvc - row.hdpe;
        const designPremium = materialId === "hdpe" ? curvedRow.hdpe - pyramidRow.hdpe : curvedRow.pvc - pyramidRow.pvc;
        const coverNote = materialId === "hdpe"
          ? `The 100% waterproof cover is KSh ${coverPremium.toLocaleString()} more for this design.`
          : `The 100% waterproof cover rate is KSh ${coverPremium.toLocaleString()} above the 90% shade-net rate for this design.`;
        pricingNote = shadeType === "curved"
          ? `Nova's published installed rate. Premium curved design: KSh ${designPremium.toLocaleString()} above pyramid for ${cars} car${cars === 1 ? "" : "s"} with this cover. ${coverNote}`
          : `Nova's published pyramid cantilever rate. Curved premium design: KSh ${designPremium.toLocaleString()} more for ${cars} car${cars === 1 ? "" : "s"} with this cover. ${coverNote}`;
      } else if (shadeType === "standard" && materialId === "hdpe" && cars === 1) {
        total = standardShadeStartingPricePerBay;
        pricingNote = `Starting price for one standard bay; published from KSh ${standardShadeStartingPricePerBay.toLocaleString()}. Confirm the net's shade rating in your quote.`;
        sizeLine = "1 bay · approx. 3.5m × 5.5m";
      } else if (shadeType === "standard" && materialId === "hdpe") {
        pricingNote = "Multi-bay standard layouts are quoted to their actual dimensions and support layout; request a custom quote.";
      } else if (shadeType === "tensile" && materialId === "hdpe") {
        total = Math.ceil(area * tensileShadeStartingPricePerSqm / 1000) * 1000;
        pricingNote = `Starting rate KSh ${tensileShadeStartingPricePerSqm.toLocaleString()} per m²; final fabric and structure specification affects the quote.`;
        sizeLine = `${shadeWidth}m × ${shadeLength}m · ${area.toFixed(1)} m²`;
      } else if (shadeType === "standard" || shadeType === "tensile") {
        pricingNote = "A current public rate is not listed for this material and style combination. Request a custom quote.";
      }
      return {
        total,
        pricingNote,
        summary: [
          ["Structure", style.name],
          ["Layout / size", sizeLine],
          ["Cover", material.name],
          ["Price basis", pricingNote],
        ] as [string, string][],
        summaryLine: `${style.name}, ${sizeLine}, ${material.name}`,
      };
    }
    if (mode === "fencing") {
      const f = prices.fencing[fenceType];
      const total = f.perMeter * fenceMeters;
      return {
        total,
        pricingNote: "Indicative estimate from the displayed per-metre rate; confirm site details in the formal quote.",
        summary: [["Fence type", f.name], ["Spec", f.note], ["Length", `${fenceMeters} m`], ["Rate", `KSh ${f.perMeter.toLocaleString()}/m`]] as [string, string][],
        summaryLine: `${f.name}, ${fenceMeters}m`,
      };
    }
    const f = prices.fabrication[fabType];
    const total = f.rate * fabQuantity;
    return {
      total,
      pricingNote: "Indicative estimate from the displayed unit rate; confirm specifications in the formal quote.",
      summary: [["Item", f.name], ["Spec", f.note], ["Quantity", `${fabQuantity} ${f.unit}`], ["Rate", `KSh ${f.rate.toLocaleString()} / ${f.unit}`]] as [string, string][],
      summaryLine: `${f.name}, ${fabQuantity} ${f.unit}`,
    };
  }, [mode, cars, shadeType, materialId, shadeWidth, shadeLength, fenceType, fenceMeters, fabType, fabQuantity, prices]);

  const estimateLine = result.total === null
    ? "- Please confirm the price for this custom specification."
    : `- Indicative estimate: KSh ${Math.round(result.total).toLocaleString()}`;
  const waLink = waRoot.replace(/\?text=.*/, "") + "?text=" + encodeURIComponent(
    `Hi Nova, I\'d like a formal quote:\n- ${result.summaryLine}\n${estimateLine}`
  );

  return (
    <Section eyebrow="Project estimator" title="Build a realistic project estimate" description="Shade estimates use Nova's published rates where available. Custom profiles and unlisted materials need a site-specific quote." h1 patterned>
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
              {shadeType !== "tensile" && <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label htmlFor="est-cars" className="text-sm font-medium">Number of cars / bays</label>
                  <span className="font-display text-2xl font-bold text-primary">{cars}</span>
                </div>
                <input id="est-cars" type="range" min={1} max={6} value={cars} onChange={(e) => setCars(+e.target.value)} className="w-full accent-[color:var(--primary)]" />
              </div>}
              <ChoiceGroup label="Car shade structure type">
                {shadeTypes.map(s => <Chip key={s.id} active={shadeType === s.id} onClick={() => setShadeType(s.id)}>
                  <span className="block">{s.name}</span><span className="mt-1 block max-w-64 text-xs opacity-70">{s.hint}</span>
                </Chip>)}
              </ChoiceGroup>
              <ChoiceGroup label="Roof cover">
                {carShadeMaterials.map(m => (
                  <Chip key={m.id} active={materialId === m.id} onClick={() => setMaterialId(m.id)}>
                    <span className="block">{m.name}</span>
                    <span className="block text-xs opacity-70">{m.note}</span>
                  </Chip>
                ))}
              </ChoiceGroup>
              {shadeType === "tensile" && <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium">Width (metres)<input type="number" min={1} max={40} step={0.5} value={shadeWidth} onChange={(e) => setShadeWidth(Math.min(40, Math.max(1, Number(e.target.value) || 1)))} className="mt-2 w-full rounded-lg border border-white/10 bg-background px-3 py-2" /></label>
                <label className="text-sm font-medium">Length (metres)<input type="number" min={1} max={100} step={0.5} value={shadeLength} onChange={(e) => setShadeLength(Math.min(100, Math.max(1, Number(e.target.value) || 1)))} className="mt-2 w-full rounded-lg border border-white/10 bg-background px-3 py-2" /></label>
              </div>}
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
          <div className="text-sm font-semibold uppercase tracking-wider text-primary">Project estimate</div>
          <div className="mt-3 font-display text-4xl font-black text-balance">{result.total === null ? "Request a quote" : `KSh ${Math.round(result.total).toLocaleString()}`}</div>
          <p className="mt-2 text-sm text-muted-foreground">{mode === "shade" ? result.pricingNote : "Indicative estimate. Confirm final scope, transport and taxes in the formal quote."}</p>

          <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
            {result.summary.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4">
                <dt className="text-muted-foreground">{k}</dt><dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 space-y-3">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground hover:scale-[1.01] transition-transform">
              <MessageCircle className="h-4 w-4" /> Request formal quote <ArrowRight className="h-4 w-4" />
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
