import { useEffect, useState } from "react";
import { Lock, LogOut, Pencil } from "lucide-react";

const ADMIN_KEY = "nova_admin_v1";
const STATS_KEY = "nova_stats_v1";

export type SiteStats = {
  structures: string;
  experience: string;
  bookingDays: string;
  support: string;
};

export const defaultStats: SiteStats = {
  structures: "1,200+",
  experience: "12 yrs",
  bookingDays: "7 days",
  support: "24/7",
};

export function useAdmin() {
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    setAdmin(localStorage.getItem(ADMIN_KEY) === "1");
    const onStorage = () => setAdmin(localStorage.getItem(ADMIN_KEY) === "1");
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const login = () => {
    const p = prompt("Enter admin passcode:");
    if (p === "nova2026") {
      localStorage.setItem(ADMIN_KEY, "1");
      setAdmin(true);
      alert("Admin mode enabled — you can now edit prices, portfolio, gallery and journal from any page.");
    } else if (p) alert("Incorrect passcode.");
  };
  const logout = () => { localStorage.removeItem(ADMIN_KEY); setAdmin(false); };
  return { admin, login, logout };
}

export function useStats() {
  const [stats, setStats] = useState<SiteStats>(defaultStats);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STATS_KEY);
      if (raw) setStats({ ...defaultStats, ...JSON.parse(raw) });
    } catch { /* noop */ }
  }, []);
  const update = (next: SiteStats) => {
    setStats(next);
    try { localStorage.setItem(STATS_KEY, JSON.stringify(next)); } catch { /* noop */ }
  };
  return { stats, update };
}

/** Compact admin toggle for site header of pages (Home shows this at the top). */
export function AdminBar() {
  const { admin, login, logout } = useAdmin();
  return (
    <div className="border-b border-white/5 bg-[oklch(0.13_0.04_258)]/60 backdrop-blur">
      <div className="container-x flex items-center justify-end gap-2 py-1.5 text-xs">
        {admin ? (
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 text-primary">
              <Pencil className="h-3 w-3" /> Admin mode active — edit any page
            </span>
            <button onClick={logout} className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-muted-foreground hover:bg-white/10">
              <LogOut className="h-3 w-3" /> Sign out
            </button>
          </>
        ) : (
          <button onClick={login} className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-muted-foreground hover:bg-white/10">
            <Lock className="h-3 w-3" /> Admin login
          </button>
        )}
      </div>
    </div>
  );
}
