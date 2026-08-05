import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { useEffect, useId, useState } from "react";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import heroImg from "@/assets/hero-shade.jpg";

const title = "Nova Shades Journal - Guides on Car Shades, Fencing & Fabrication in Kenya";
const description = "Guides on car shade materials, cost planning, fencing choices and fabrication tips - written by Nova's engineering team.";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/blog" },
      { property: "og:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Nova Shades Journal",
        description,
        blogPost: seed.map(p => ({
          "@type": "BlogPosting",
          headline: p.t,
          description: p.d,
          articleSection: p.cat,
          author: { "@type": "Organization", name: "Nova Shades & Fabricators" },
          publisher: { "@type": "Organization", name: "Nova Shades & Fabricators" },
        })),
      }),
    }],
  }),
  component: BlogPage,
});

type Post = { id: string; t: string; d: string; body: string; cat: string };
const KEY = "nova_blog_v1";
const ADMIN_KEY = "nova_admin_v1";

const seed: Post[] = [
  { id: "b1", cat: "Materials", t: "90% UV vs 100% Waterproof: Which Shade Fabric Fits You?", d: "Breathable HDPE or fully waterproof PVC - the honest comparison.",
    body: "HDPE 90% UV blocks the sun and drops parking heat, but rain passes through as a fine mist. PVC 100% is a solid membrane - no UV, no rain - and costs 25 to 40% more because the fabric, frame and drainage detailing are all heavier. Choose PVC when you park daily and can't wash a wet car; choose HDPE for compounds and cost-sensitive homes." },
  { id: "b2", cat: "Materials", t: "Shade Maintenance: A 12-Month Checklist", d: "Simple checks that add years to your structure's life.",
    body: "Every 6 months: rinse fabric with a hose, tighten visible bolts, inspect cable tension, check drainage. Annually: touch up paint on scratches, re-tension fabric if slack, and photograph corners for future comparison." },
  { id: "b3", cat: "Pricing", t: "Factors Affecting Prices in Kenya", d: "Six real things that move the price across every Nova service.",
    body: "Prices in Kenya move with: (1) material - PVC vs HDPE, structural steel vs tubular, wood vs plain metal, (2) structure type - cantilever and curved shades cost more than standard; sliding automated gates more than manual; (3) size and span - wider spans need thicker steel, (4) site conditions - rocky ground, slopes, tie-ins to existing walls, difficult access, (5) location - remote sites add transport, (6) finish - the coating, glazing and hardware you choose set the final look and lifespan." },
  { id: "b4", cat: "Design", t: "Cantilever vs Standard Carports - Which Should You Choose?", d: "Column-free elegance vs cost-effective posts.",
    body: "Cantilever shades are anchored on one side only - no columns in front of the car. They look premium and make driveways easier to use, but cost 30 to 50% more than standard four-post shades. Standard shades are cheaper and simpler; ideal when budget matters more than aesthetics." },
  { id: "b5", cat: "Design", t: "5 Curved Shade Designs Transforming Kenyan Homes", d: "From gentle arches to bold parabolic profiles.",
    body: "Curved shades read as architecture rather than as a car park. Popular profiles: gentle arch, half-barrel, wave, parabolic and butterfly. All can be executed in either HDPE or PVC, though PVC holds curved geometry more cleanly over the long term." },
  { id: "b6", cat: "Commercial", t: "Office Parking Shade Planning: Capacity, Drainage & Branding", d: "What facility managers need to spec before RFQs go out.",
    body: "Confirm bay dimensions (2.5m x 5.0m minimum), drainage direction, whether staff pass under fabric daily (waterproof required), and whether you'll add company branding. All four decisions shift the cost and structure choice." },
];

function BlogPage() {
  const [posts, setPosts] = useState<Post[]>(seed);
  const [admin, setAdmin] = useState(false);
  const [editing, setEditing] = useState<Post | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [reading, setReading] = useState<Post | null>(null);

  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setPosts(JSON.parse(raw)); } catch { /* noop */ }
    setAdmin(localStorage.getItem(ADMIN_KEY) === "1");
  }, []);

  const persist = (next: Post[]) => { setPosts(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* noop */ } };

  const toggleAdmin = () => {
    if (admin) { localStorage.removeItem(ADMIN_KEY); setAdmin(false); return; }
    const p = prompt("Enter admin passcode:");
    if (p === "nova2026") { localStorage.setItem(ADMIN_KEY, "1"); setAdmin(true); }
    else if (p) alert("Incorrect passcode.");
  };

  const startAdd = () => { setEditing({ id: `b_${Date.now()}`, t: "", d: "", body: "", cat: "Guide" }); setShowEditor(true); };
  const startEdit = (p: Post) => { setEditing({ ...p }); setShowEditor(true); };
  const commit = () => {
    if (!editing || !editing.t.trim()) return;
    const exists = posts.some(p => p.id === editing.id);
    persist(exists ? posts.map(p => p.id === editing.id ? editing : p) : [editing, ...posts]);
    setShowEditor(false); setEditing(null);
  };
  const remove = (id: string) => { if (confirm("Remove this post?")) persist(posts.filter(p => p.id !== id)); };

  return (
    <Section eyebrow="Journal" title="Nova Shades Journal - Guides & Field Notes" description="Written by the people who design and install Nova structures every week." h1 patterned>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <button onClick={toggleAdmin} className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground hover:bg-white/10">
          {admin ? "Exit admin mode" : "Admin"}
        </button>
        {admin && (
          <button onClick={startAdd} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            <Plus className="h-4 w-4" /> New post
          </button>
        )}
      </div>

      {(() => {
        const grouped = posts.reduce<Record<string, Post[]>>((acc, p) => {
          (acc[p.cat] ||= []).push(p); return acc;
        }, {});
        const order = ["Materials", "Pricing", "Design", "Commercial"];
        const cats = [...order.filter(c => grouped[c]), ...Object.keys(grouped).filter(c => !order.includes(c))];
        return (
          <div className="mt-10 space-y-14">
            {cats.map((cat) => (
              <div key={cat}>
                <h2 className="mb-5 border-l-4 border-primary pl-4 font-display text-2xl font-bold">{cat}</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {grouped[cat].map((p) => (
                    <article key={p.id} className="group relative flex flex-col rounded-2xl border border-white/10 bg-card p-7 hover:border-primary/40">
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.cat}</span>
                      <h3 className="mt-3 flex-1 text-xl font-bold text-balance">{p.t}</h3>
                      <p className="mt-3 text-sm text-muted-foreground">{p.d}</p>
                      <button onClick={() => setReading(p)} className="mt-6 self-start text-sm font-semibold text-primary hover:underline">Read guide →</button>
                      {admin && (
                        <div className="absolute right-3 top-3 flex gap-1.5">
                          <button onClick={() => startEdit(p)} className="grid h-8 w-8 place-items-center rounded-md bg-background/90 hover:bg-primary hover:text-primary-foreground" aria-label="Edit"><Pencil className="h-4 w-4" /></button>
                          <button onClick={() => remove(p.id)} className="grid h-8 w-8 place-items-center rounded-md bg-background/90 text-destructive hover:bg-destructive hover:text-destructive-foreground" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );
      })()}

      {reading && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/85 p-4 backdrop-blur" onClick={() => setReading(null)}>
          <div onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-2xl overflow-auto rounded-2xl border border-white/10 bg-card p-8 shadow-elevated">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{reading.cat}</span>
                <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">{reading.t}</h2>
              </div>
              <button onClick={() => setReading(null)} className="rounded-md p-1.5 hover:bg-white/10"><X className="h-5 w-5" /></button>
            </div>
            <p className="mt-5 leading-relaxed text-foreground/90 whitespace-pre-line">{reading.body}</p>
          </div>
        </div>
      )}

      {showEditor && editing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-card p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">{posts.some(p => p.id === editing.id) ? "Edit post" : "New post"}</h3>
              <button onClick={() => { setShowEditor(false); setEditing(null); }} className="rounded-md p-1.5 hover:bg-white/10"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-5 space-y-3">
              <F label="Title" v={editing.t} onC={(v) => setEditing({ ...editing, t: v })} />
              <F label="Category" v={editing.cat} onC={(v) => setEditing({ ...editing, cat: v })} />
              <F label="Short description" v={editing.d} onC={(v) => setEditing({ ...editing, d: v })} />
              <div>
                <label htmlFor="blog-post-body" className="mb-1.5 block text-xs font-medium text-muted-foreground">Body</label>
                <textarea id="blog-post-body" value={editing.body} onChange={(e) => setEditing({ ...editing, body: e.target.value })} rows={8} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
              </div>
              <button onClick={commit} className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground"><Save className="h-4 w-4" /> Save</button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

function F({ label, v, onC }: { label: string; v: string; onC: (v: string) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      <input id={id} value={v} onChange={(e) => onC(e.target.value)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
    </div>
  );
}
