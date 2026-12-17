import { useEffect, useState } from "react";
import { defaultWhatsAppMessage, site as defaultSite } from "@/lib/site";
import { getSupabaseBrowserClient } from "@/lib/supabase";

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
    href: `https://wa.me/${intl}?text=${encodeURIComponent(defaultWhatsAppMessage)}`,
  };
}

export function useSiteContent() {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  useEffect(() => {
    let active = true;
    const load = async () => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;
      const { data, error } = await supabase
        .from("site_config")
        .select("config")
        .eq("id", "main")
        .maybeSingle();
      if (!error && data?.config && active) {
        setContent({ ...defaultContent, ...data.config });
      }
    };
    void load();
    window.addEventListener("nova-site-content-updated", load);
    return () => {
      active = false;
      window.removeEventListener("nova-site-content-updated", load);
    };
  }, []);
  const wa = whatsappOf(content.phone);
  return {
    content,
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
