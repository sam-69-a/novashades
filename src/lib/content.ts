import { useEffect, useState } from "react";
import { site as defaultSite } from "@/lib/site";

const KEY = "nova_content_v1";
const THEME_KEY = "nova_theme_v1";

export type SiteContent = {
  phone: string;
  email: string;
  address: string;
  hours: string;
  heroTag: string;
  heroTitleA: string;
  heroTitleB: string;
  heroDescription: string;
};

export const defaultContent: SiteContent = {
  phone: defaultSite.phone,
  email: defaultSite.email,
  address: defaultSite.address,
  hours: defaultSite.hours,
  heroTag: defaultSite.tagline,
  heroTitleA: "Shades, Fencing, Gates & Steelwork.",
  heroTitleB: "Fabricated for every corner of Kenya.",
  heroDescription:
    "Nova Shades & Fabricators designs and installs cantilever & curved car shades, tensile canopies, clearview fencing, modern gates, doors, windows, in-house stairs and balcony grills for clients across Kenya.",
};

function digits(s: string) { return s.replace(/\D/g, ""); }
export function phoneHrefOf(phone: string) {
  const d = digits(phone);
  return d.startsWith("0") ? `tel:+254${d.slice(1)}` : `tel:+${d}`;
}
export function whatsappOf(phone: string) {
  const d = digits(phone);
  const intl = d.startsWith("0") ? `254${d.slice(1)}` : d;
  return {
    number: intl,
    href: `https://wa.me/${intl}?text=${encodeURIComponent("Hello Nova Shades, I'd like a quote.")}`,
  };
}

export function useSiteContent() {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setContent({ ...defaultContent, ...JSON.parse(raw) });
    } catch { /* noop */ }
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) {
        try { setContent({ ...defaultContent, ...JSON.parse(e.newValue || "{}") }); } catch { /* noop */ }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const update = (next: SiteContent) => {
    setContent(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* noop */ }
  };
  const reset = () => {
    setContent(defaultContent);
    try { localStorage.removeItem(KEY); } catch { /* noop */ }
  };
  const wa = whatsappOf(content.phone);
  return {
    content,
    update,
    reset,
    phoneHref: phoneHrefOf(content.phone),
    whatsappHref: wa.href,
    whatsappNumber: wa.number,
  };
}

export type ThemeMode = "dark" | "light";

export function applyTheme(mode: ThemeMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (mode === "light") root.classList.add("light");
  else root.classList.remove("light");
}

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>("dark");
  useEffect(() => {
    const saved = (localStorage.getItem(THEME_KEY) as ThemeMode) || "dark";
    setMode(saved);
    applyTheme(saved);
  }, []);
  const toggle = () => {
    const next: ThemeMode = mode === "dark" ? "light" : "dark";
    setMode(next);
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* noop */ }
  };
  return { mode, toggle };
}
