import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LockKeyhole, LogOut, Save, ShieldCheck } from "lucide-react";
import { Section } from "@/components/site/Section";
import { defaultContent, type SiteContent } from "@/lib/content";
import { withPriceDefaults, type SitePrices } from "@/lib/prices";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Login | Nova Shades & Fabricators" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type AdminUser = { id: string; email: string | null };
type AdminConfig = SiteContent & { prices: SitePrices };

function mergeAdminConfig(value: unknown): AdminConfig {
  const config = value && typeof value === "object" ? value as Partial<AdminConfig> : {};
  return {
    ...defaultContent,
    ...config,
    prices: withPriceDefaults(config.prices),
  };
}

async function loadAdminConfig(supabase: NonNullable<ReturnType<typeof getSupabaseBrowserClient>>) {
  const { data, error } = await supabase
    .from("site_config")
    .select("config")
    .eq("id", "main")
    .single();
  if (error) throw error;
  return mergeAdminConfig(data.config);
}

async function hasAdminMembership(
  supabase: NonNullable<ReturnType<typeof getSupabaseBrowserClient>>,
  userId: string,
) {
  const { data, error } = await supabase
    .from("site_admins")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return Boolean(data);
}

function AdminPage() {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [draft, setDraft] = useState<AdminConfig | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    setConfigured(Boolean(supabase));
    if (!supabase) {
      setReady(true);
      return;
    }

    let active = true;
    void (async () => {
      try {
        const { data } = await supabase.auth.getUser();
        if (!data.user) return;
        const allowed = await hasAdminMembership(supabase, data.user.id);
        if (!active) return;
        if (!allowed) {
          await supabase.auth.signOut();
          return;
        }
        const config = await loadAdminConfig(supabase);
        if (!active) return;
        setUser({ id: data.user.id, email: data.user.email ?? null });
        setDraft(config);
      } catch {
        if (active) setError("Could not verify admin access. Apply the database migration and check the Supabase settings.");
      } finally {
        if (active) setReady(true);
      }
    })();

    const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        setUser(null);
        setDraft(null);
      }
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError || !data.user) throw authError ?? new Error("Sign-in failed.");
      if (!(await hasAdminMembership(supabase, data.user.id))) {
        await supabase.auth.signOut();
        throw new Error("This account is not on the Nova admin allow-list.");
      }
      const config = await loadAdminConfig(supabase);
      setUser({ id: data.user.id, email: data.user.email ?? null });
      setDraft(config);
      setPassword("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign-in failed. Check your account and try again.");
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setDraft(null);
    setNotice("");
  };

  const save = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const supabase = getSupabaseBrowserClient();
    if (!supabase || !draft) return;
    setBusy(true);
    setError("");
    setNotice("");
    const { error: saveError } = await supabase
      .from("site_config")
      .update({ config: draft })
      .eq("id", "main")
      .select("id")
      .single();
    setBusy(false);
    if (saveError) {
      setError("The shared settings could not be saved. Your admin session or database permissions may have expired.");
      return;
    }
    setNotice("Shared site settings and service prices saved.");
    window.dispatchEvent(new Event("nova-site-content-updated"));
  };

  const update = (key: keyof SiteContent, value: string) => {
    setDraft((current) => current ? { ...current, [key]: value } : current);
  };

  const updatePrices = (change: (prices: SitePrices) => SitePrices) => {
    setDraft((current) => current ? { ...current, prices: change(current.prices) } : current);
  };

  const updateCarPrice = (design: "pyramidCantilever" | "curved", rowIndex: number, cover: "hdpe" | "pvc", amount: number) => {
    updatePrices((prices) => ({
      ...prices,
      [design]: prices[design].map((row, index) => index === rowIndex ? { ...row, [cover]: amount } : row),
    }));
  };

  const updateFencingPrice = (id: keyof SitePrices["fencing"], amount: number) => {
    updatePrices((prices) => ({ ...prices, fencing: { ...prices.fencing, [id]: { ...prices.fencing[id], perMeter: amount } } }));
  };

  const updateFabricationPrice = (id: keyof SitePrices["fabrication"], amount: number) => {
    updatePrices((prices) => ({ ...prices, fabrication: { ...prices.fabrication, [id]: { ...prices.fabrication[id], rate: amount } } }));
  };

  return (
    <Section eyebrow="Administration" title="Nova Shades Admin" description="Authorized staff can manage shared site content and all public service prices here." h1 patterned>
      <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/10 bg-card p-6 sm:p-8">
        {configured === false ? (
          <div className="text-sm leading-relaxed text-muted-foreground">
            <h2 className="text-xl font-bold text-foreground">Connect the Supabase project</h2>
            <p className="mt-3">Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> in the deployment environment, then apply the SQL migration in <code>supabase/migrations</code>.</p>
            <p className="mt-3">Only the publishable key belongs in frontend settings. Never add a service-role or secret key here.</p>
          </div>
        ) : !ready ? (
          <p className="text-sm text-muted-foreground">Checking your admin session…</p>
        ) : user && draft ? (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground"><ShieldCheck className="h-4 w-4 text-primary" /> Signed in as {user.email}</div>
              <button type="button" onClick={signOut} className="inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-sm hover:bg-white/5"><LogOut className="h-4 w-4" /> Sign out</button>
            </div>
            <form onSubmit={save} className="space-y-4">
              <h2 className="text-xl font-bold">Shared site settings</h2>
              <p className="text-sm text-muted-foreground">Changes are saved to Supabase and are shared with all visitors. Update prices here; the estimator and public price lists use these values.</p>
              <AdminField label="Phone number" value={draft.phone} onChange={(value) => update("phone", value)} />
              <AdminField label="Email" type="email" value={draft.email} onChange={(value) => update("email", value)} />
              <AdminField label="Address / service area" value={draft.address} onChange={(value) => update("address", value)} />
              <AdminField label="Availability" value={draft.hours} onChange={(value) => update("hours", value)} />
              <AdminField label="Hero tagline" value={draft.heroTag} onChange={(value) => update("heroTag", value)} />
              <AdminField label="Hero title, line 1" value={draft.heroTitleA} onChange={(value) => update("heroTitleA", value)} />
              <AdminField label="Hero title, line 2" value={draft.heroTitleB} onChange={(value) => update("heroTitleB", value)} />
              <div>
                <label htmlFor="admin-hero-description" className="mb-1.5 block text-sm font-medium">Hero description</label>
                <textarea id="admin-hero-description" value={draft.heroDescription} onChange={(event) => update("heroDescription", event.target.value)} rows={4} className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" />
              </div>

              <div className="space-y-5 border-t border-white/10 pt-6">
                <div>
                  <h3 className="text-xl font-bold">Cantilever car shade prices</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Set the installed price for each car count and cover. The curved design is shown as premium over the matching pyramid price.</p>
                </div>
                {([
                  ["pyramidCantilever", "Pyramid cantilever design"],
                  ["curved", "Curved cantilever · premium design"],
                ] as const).map(([design, label]) => (
                  <div key={design} className="rounded-xl border border-white/10 bg-background/30 p-4">
                    <h4 className="mb-3 font-semibold">{label}</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[620px] text-sm">
                        <thead className="text-left text-xs text-muted-foreground"><tr><th className="p-2">Cars</th><th className="p-2">Approx. size</th><th className="p-2">90% net</th><th className="p-2">100% waterproof</th></tr></thead>
                        <tbody>{draft.prices[design].map((row, index) => (
                          <tr key={row.cars} className="border-t border-white/10">
                            <td className="p-2">{row.cars}</td><td className="p-2 text-muted-foreground">{row.size}</td>
                            <td className="p-2"><AdminNumberField label={`${label}, ${row.cars} cars, 90 percent net`} value={row.hdpe} onChange={(amount) => updateCarPrice(design, index, "hdpe", amount)} /></td>
                            <td className="p-2"><AdminNumberField label={`${label}, ${row.cars} cars, waterproof cover`} value={row.pvc} onChange={(amount) => updateCarPrice(design, index, "pvc", amount)} /></td>
                          </tr>
                        ))}</tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t border-white/10 pt-6">
                <div>
                  <h3 className="text-xl font-bold">Other shade services</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Tensile estimates and service-card prices update from these rates.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <AdminNumberField label="Tensile shade · KSh per m²" value={draft.prices.tensilePerSqm} onChange={(amount) => updatePrices((prices) => ({ ...prices, tensilePerSqm: amount }))} />
                  <AdminNumberField label="Pergolas & louvered roofs · KSh per m²" value={draft.prices.additionalShadeServices.pergolas} onChange={(amount) => updatePrices((prices) => ({ ...prices, additionalShadeServices: { ...prices.additionalShadeServices, pergolas: amount } }))} />
                  <AdminNumberField label="Walkway canopies · KSh per metre" value={draft.prices.additionalShadeServices.walkways} onChange={(amount) => updatePrices((prices) => ({ ...prices, additionalShadeServices: { ...prices.additionalShadeServices, walkways: amount } }))} />
                  <AdminNumberField label="Pool & patio shades · KSh per m²" value={draft.prices.additionalShadeServices.pool} onChange={(amount) => updatePrices((prices) => ({ ...prices, additionalShadeServices: { ...prices.additionalShadeServices, pool: amount } }))} />
                </div>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-6">
                <div>
                  <h3 className="text-xl font-bold">Fencing prices</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Rates are per metre and feed the estimator and service cards.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">{Object.entries(draft.prices.fencing).map(([id, item]) => (
                  <AdminNumberField key={id} label={`${item.name} · KSh per metre`} value={item.perMeter} onChange={(amount) => updateFencingPrice(id as keyof SitePrices["fencing"], amount)} />
                ))}</div>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-6">
                <div>
                  <h3 className="text-xl font-bold">Gates, doors, windows, stairs & grills</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Rates use the units shown in the estimator. Service-card starting prices are calculated from these values.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">{Object.entries(draft.prices.fabrication).map(([id, item]) => (
                  <AdminNumberField key={id} label={`${item.name} · KSh per ${item.unit}`} value={item.rate} onChange={(amount) => updateFabricationPrice(id as keyof SitePrices["fabrication"], amount)} />
                ))}</div>
              </div>

              <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-60"><Save className="h-4 w-4" /> {busy ? "Saving…" : "Save shared settings"}</button>
              {notice && <p role="status" className="text-sm text-primary">{notice}</p>}
            </form>
          </>
        ) : (
          <form onSubmit={signIn} className="mx-auto max-w-md space-y-4">
            <div className="mb-5 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><LockKeyhole className="h-6 w-6" /></div>
              <h2 className="mt-4 text-xl font-bold">Admin sign in</h2>
              <p className="mt-2 text-sm text-muted-foreground">Use the account invited by the site administrator.</p>
            </div>
            <AdminField label="Email" type="email" autoComplete="username" required value={email} onChange={setEmail} />
            <AdminField label="Password" type="password" autoComplete="current-password" required value={password} onChange={setPassword} />
            {error && <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
            <button type="submit" disabled={busy} className="w-full rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button>
            <p className="text-center text-xs text-muted-foreground">Admin accounts are provisioned separately. Public account registration is disabled.</p>
          </form>
        )}
        {error && user && <p role="alert" className="mt-4 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
        {configured && error && !user && ready && <p role="alert" className="mt-4 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
      </div>
    </Section>
  );
}

function AdminField({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  const id = `admin-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={id} type={type} autoComplete={autoComplete} required={required} value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" />
    </div>
  );
}

function AdminNumberField({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  const id = `admin-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      <div className="flex items-center rounded-md border border-input bg-background focus-within:border-primary">
        <span className="pl-3 text-sm text-muted-foreground">KSh</span>
        <input id={id} type="number" min={0} step={100} value={value} onChange={(event) => onChange(Math.max(0, Number(event.target.value) || 0))} className="w-full bg-transparent px-3 py-2.5 text-sm outline-none" />
      </div>
    </div>
  );
}
