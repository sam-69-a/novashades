import { useEffect, useState } from "react";
import {
  cantileverPrices, curvedPrices, fencingPriceByType, fabricationPriceByType,
  type CarPriceRow,
} from "@/lib/site";

const KEY = "nova_prices_v1";
const ADMIN_KEY = "nova_admin_v1";

export type PriceOverrides = {
  cantilever?: CarPriceRow[];
  curved?: CarPriceRow[];
  fencing?: Record<string, number>;
  fabrication?: Record<string, number>;
};

export function loadOverrides(): PriceOverrides {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}

export function saveOverrides(o: PriceOverrides) {
  try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* noop */ }
}

export function usePrices() {
  const [cantilever, setCantilever] = useState<CarPriceRow[]>(cantileverPrices);
  const [curved, setCurved] = useState<CarPriceRow[]>(curvedPrices);
  const [fencing, setFencing] = useState(fencingPriceByType);
  const [fabrication, setFabrication] = useState(fabricationPriceByType);
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    const o = loadOverrides();
    if (o.cantilever) setCantilever(o.cantilever);
    if (o.curved) setCurved(o.curved);
    if (o.fencing) {
      setFencing(Object.fromEntries(
        Object.entries(fencingPriceByType).map(([k, v]) => [k, { ...v, perMeter: o.fencing![k] ?? v.perMeter }])
      ));
    }
    if (o.fabrication) {
      setFabrication(Object.fromEntries(
        Object.entries(fabricationPriceByType).map(([k, v]) => [k, { ...v, perM2: o.fabrication![k] ?? v.perM2 }])
      ));
    }
    setAdmin(localStorage.getItem(ADMIN_KEY) === "1");
  }, []);

  const updateCantilever = (rows: CarPriceRow[]) => {
    setCantilever(rows); saveOverrides({ ...loadOverrides(), cantilever: rows });
  };
  const updateCurved = (rows: CarPriceRow[]) => {
    setCurved(rows); saveOverrides({ ...loadOverrides(), curved: rows });
  };
  const updateFencing = (id: string, perMeter: number) => {
    const cur = loadOverrides(); const next = { ...(cur.fencing || {}), [id]: perMeter };
    saveOverrides({ ...cur, fencing: next });
    setFencing({ ...fencing, [id]: { ...fencing[id], perMeter } });
  };
  const updateFabrication = (id: string, perM2: number) => {
    const cur = loadOverrides(); const next = { ...(cur.fabrication || {}), [id]: perM2 };
    saveOverrides({ ...cur, fabrication: next });
    setFabrication({ ...fabrication, [id]: { ...fabrication[id], perM2 } });
  };
  const reset = () => {
    try { localStorage.removeItem(KEY); } catch { /* noop */ }
    setCantilever(cantileverPrices); setCurved(curvedPrices);
    setFencing(fencingPriceByType); setFabrication(fabricationPriceByType);
  };
  const toggleAdmin = () => {
    if (admin) { localStorage.removeItem(ADMIN_KEY); setAdmin(false); return; }
    const pass = prompt("Enter admin passcode:");
    if (pass === "nova2026") { localStorage.setItem(ADMIN_KEY, "1"); setAdmin(true); }
    else if (pass) alert("Incorrect passcode.");
  };

  return { cantilever, curved, fencing, fabrication, admin, toggleAdmin, updateCantilever, updateCurved, updateFencing, updateFabrication, reset };
}
