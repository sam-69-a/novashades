import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LockKeyhole, LogOut, Save, ShieldCheck } from "lucide-react";
import { Section } from "@/components/site/Section";
import { defaultContent, type SiteContent } from "@/lib/content";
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

async function loadAdminConfig(supabase: NonNullable<ReturnType<typeof getSupabaseBrowserClient>>) {
  const { data, error } = await supabase
    .from("site_config")
    .select("config")
    .eq("id", "main")
    .single();
  if (error) throw error;
  return { ...defaultContent, ...(data.config as Partial<SiteContent>) };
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
  const [draft, setDraft] = useState<SiteContent | null>(null);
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
    setNotice("Shared site settings saved.");
    window.dispatchEvent(new Event("nova-site-content-updated"));
  };

  const update = (key: keyof SiteContent, value: string) => {
    setDraft((current) => current ? { ...current, [key]: value } : current);
  };

  return (
    <Section eyebrow="Administration" title="Nova Shades Admin" description="Authorized staff can manage shared site contact and homepage content here." h1 patterned>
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
              <p className="text-sm text-muted-foreground">Changes are saved to Supabase and are shared with all visitors.</p>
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
