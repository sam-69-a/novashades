import { useEffect, useState } from "react";
import {
  additionalShadeServiceRates,
  curvedPrices,
  fabricationPriceByType,
  fencingPriceByType,
  pyramidCantileverPrices,
  tensileShadeStartingPricePerSqm,
  type CarPriceRow,
} from "@/lib/site";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export type SitePrices = {
  pyramidCantilever: CarPriceRow[];
  curved: CarPriceRow[];
  tensilePerSqm: number;
  additionalShadeServices: Record<keyof typeof additionalShadeServiceRates, number>;
  fencing: typeof fencingPriceByType;
  fabrication: typeof fabricationPriceByType;
};

export const defaultPrices: SitePrices = {
  pyramidCantilever: pyramidCantileverPrices,
  curved: curvedPrices,
  tensilePerSqm: tensileShadeStartingPricePerSqm,
  additionalShadeServices: additionalShadeServiceRates,
  fencing: fencingPriceByType,
  fabrication: fabricationPriceByType,
};

export function withPriceDefaults(value?: Partial<SitePrices> | null): SitePrices {
  return {
    ...defaultPrices,
    ...value,
    pyramidCantilever: Array.isArray(value?.pyramidCantilever) ? value.pyramidCantilever : defaultPrices.pyramidCantilever,
    curved: Array.isArray(value?.curved) ? value.curved : defaultPrices.curved,
    additionalShadeServices: { ...defaultPrices.additionalShadeServices, ...value?.additionalShadeServices },
    fencing: { ...defaultPrices.fencing, ...value?.fencing },
    fabrication: { ...defaultPrices.fabrication, ...value?.fabrication },
  };
}

/** Starting rate shown on each service card, derived from its editable estimator rate. */
export function getServiceStartingPrice(slug: string, prices: SitePrices): number {
  switch (slug) {
    case "cantilever": return prices.pyramidCantilever[0]?.hdpe ?? 0;
    case "curved": return prices.curved[0]?.hdpe ?? 0;
    case "tensile": return prices.tensilePerSqm;
    case "pergolas":
    case "walkways":
    case "pool": return prices.additionalShadeServices[slug];
    case "clearview": return prices.fencing.clearview.perMeter;
    case "chainlink": return prices.fencing.chainlink.perMeter;
    case "picket": return prices.fencing.picket.perMeter;
    case "gates": return Math.min(prices.fabrication.gate_sliding.rate, prices.fabrication.gate_swing.rate);
    case "doors": return Math.min(prices.fabrication.door_pivot.rate, prices.fabrication.door_security.rate);
    case "windows": return prices.fabrication.window.rate;
    case "grills": return prices.fabrication.grill.rate;
    case "stairs": return prices.fabrication.stairs.rate;
    case "stair-railings": return prices.fabrication.stair_railings.rate;
    default: return 0;
  }
}

/** Public rates come from shared Supabase config; built-in rates are the offline fallback. */
export function usePrices() {
  const [prices, setPrices] = useState<SitePrices>(defaultPrices);

  useEffect(() => {
    let active = true;
    let lastLoadAt = 0;
    const load = async () => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;
      const now = Date.now();
      if (now - lastLoadAt < 300) return;
      lastLoadAt = now;
      const { data, error } = await supabase
        .from("site_config")
        .select("config")
        .eq("id", "main")
        .maybeSingle();
      if (!error && active) {
        const config = data?.config as { prices?: Partial<SitePrices> } | null;
        setPrices(withPriceDefaults(config?.prices));
      }
    };
    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void load();
    };
    void load();
    window.addEventListener("nova-site-content-updated", load);
    window.addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () => {
      active = false;
      window.removeEventListener("nova-site-content-updated", load);
      window.removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, []);

  return prices;
}
