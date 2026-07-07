import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Section } from "@/components/site/Section";
import residential from "@/assets/project-residential.jpg";
import commercial from "@/assets/project-commercial.jpg";
import hospitality from "@/assets/project-hospitality.jpg";
import institutional from "@/assets/project-institutional.jpg";
import heroImg from "@/assets/hero-shade.jpg";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";

const title = "Portfolio — Shades, Fencing & Fabrication across Kenya | Nova Shades";
const description = "Selected residential, commercial, hospitality and institutional shade, fencing and steelwork projects delivered by Nova Shades & Fabricators.";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PortfolioPage,
});

type Project = {
  id: string;
  img: string;
  title: string;
  tag: string;
  location: string;
  size: string;
};

const seed: Project[] = [
  { id: "p1", img: residential, title: "Karen Family Residence", tag: "Residential", location: "Karen, Nairobi", size: "42 m\u00b2 \u00b7 2 cars" },
  { id: "p2", img: commercial, title: "Westlands Business Park", tag: "Commercial", location: "Westlands, Nairobi", size: "620 m\u00b2 \u00b7 48 bays" },
  { id: "p3", img: hospitality, title: "Naivasha Lodge Courtyard", tag: "Hospitality", location: "Naivasha", size: "180 m\u00b2 pergola" },
  { id: "p4", img: institutional, title: "Runda School Walkway", tag: "Institutional", location: "Runda, Nairobi", size: "120 m walkway" },
  { id: "p5", img: heroImg, title: "Two Rivers Mall Deck", tag: "Retail", location: "Ruaka", size: "1,100 m\u00b2 tensile" },
  { id: "p6", img: commercial, title: "Kilimani Apartments", tag: "Residential", location: "Kilimani, Nairobi", size: "36 bays" },
];

const STORAGE_KEY = "nova_portfolio_v1";
const ADMIN_KEY = "nova_admin_v1";

function loadProjects(): Project[] {
  if (typeof window === "undefined") return seed;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* noop */ }
  return seed;
}

function PortfolioPage() {
  const [projects, setProjects] = useState<Project[]>(seed);
  const [admin, setAdmin] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setProjects(loadProjects());
    if (typeof window !== "undefined") {
      setAdmin(localStorage.getItem(ADMIN_KEY) === "1");
    }
  }, []);

  const save = (next: Project[]) => {
    setProjects(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* noop */ }
  };

  const startAdd = () => {
    setEditing({ id: `p_${Date.now()}`, img: "", title: "", tag: "Residential", location: "", size: "" });
    setShowEditor(true);
  };

  const startEdit = (p: Project) => { setEditing({ ...p }); setShowEditor(true); };

  const onFile = (file: File) => {
    if (!editing) return;
    const reader = new FileReader();
    reader.onload = () => setEditing({ ...editing, img: String(reader.result) });
    reader.readAsDataURL(file);
  };

  const commit = () => {
    if (!editing || !editing.img || !editing.title.trim()) return;
    const exists = projects.some(p => p.id === editing.id);
    save(exists ? projects.map(p => p.id === editing.id ? editing : p) : [editing, ...projects]);
    setShowEditor(false); setEditing(null);
  };

  const remove = (id: string) => {
    if (!confirm("Remove this project from the portfolio?")) return;
    save(projects.filter(p => p.id !== id));
  };

  const resetAll = () => {
    if (!confirm("Reset portfolio to default projects?")) return;
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* noop */ }
    setProjects(seed);
  };

  const toggleAdmin = () => {
    if (admin) {
      localStorage.removeItem(ADMIN_KEY);
      setAdmin(false);
    } else {
      const pass = prompt("Enter admin passcode to manage portfolio:");
      // Simple owner-only gate. Change to your own passcode in localStorage.
      if (pass === "nova2026") {
        localStorage.setItem(ADMIN_KEY, "1");
        setAdmin(true);
      } else if (pass) alert("Incorrect passcode.");
    }
  };

  return (
    <Section eyebrow="Selected work" title="Projects delivered end-to-end" description="Every project below was engineered in-house and installed by Nova crews.">
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <button onClick={toggleAdmin} className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground hover:bg-white/10">
          {admin ? "Exit admin mode" : "Admin"}
        </button>
        {admin && (
          <div className="flex flex-wrap gap-2">
            <button onClick={startAdd} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:scale-[1.02] transition-transform">
              <Plus className="h-4 w-4" /> Add image
            </button>
            <button onClick={resetAll} className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10">
              Reset defaults
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.id} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.tag}</span>
              <h3 className="mt-1 text-xl font-bold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.location} \u00b7 {p.size}</p>
            </div>
            {admin && (
              <div className="absolute right-3 top-3 flex gap-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                <button onClick={() => startEdit(p)} className="grid h-8 w-8 place-items-center rounded-md bg-background/90 text-foreground backdrop-blur hover:bg-primary hover:text-primary-foreground" aria-label="Edit">
                  <Pencil className="h-4 w-4" />
                </button>
                <button onClick={() => remove(p.id)} className="grid h-8 w-8 place-items-center rounded-md bg-background/90 text-destructive backdrop-blur hover:bg-destructive hover:text-destructive-foreground" aria-label="Delete">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}
          </article>
        ))}
        {admin && (
          <button onClick={startAdd} className="grid aspect-[4/3] place-items-center rounded-2xl border-2 border-dashed border-white/15 bg-white/[0.02] text-muted-foreground transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary">
            <div className="text-center">
              <Plus className="mx-auto h-8 w-8" />
              <div className="mt-2 text-sm font-semibold">Add image</div>
            </div>
          </button>
        )}
      </div>

      {/* Editor modal */}
      {showEditor && editing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-card p-6 shadow-elevated">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">{projects.some(p => p.id === editing.id) ? "Edit project" : "Add project"}</h3>
              <button onClick={() => { setShowEditor(false); setEditing(null); }} className="rounded-md p-1.5 hover:bg-white/10" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">Image</label>
                <div
                  onClick={() => fileRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) onFile(f); }}
                  className="grid aspect-video cursor-pointer place-items-center overflow-hidden rounded-lg border-2 border-dashed border-white/15 bg-background hover:border-primary"
                >
                  {editing.img ? (
                    <img src={editing.img} alt="Preview" className="h-full w-full object-cover" />
                  ) : (
                    <div className="text-center text-sm text-muted-foreground">
                      <Plus className="mx-auto mb-2 h-6 w-6" />
                      Click or drop image here
                    </div>
                  )}
                </div>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); }} />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <TextField label="Project title" value={editing.title} onChange={(v) => setEditing({ ...editing, title: v })} />
                <TextField label="Category" value={editing.tag} onChange={(v) => setEditing({ ...editing, tag: v })} placeholder="Residential" />
                <TextField label="Location" value={editing.location} onChange={(v) => setEditing({ ...editing, location: v })} placeholder="Karen, Nairobi" />
                <TextField label="Size / spec" value={editing.size} onChange={(v) => setEditing({ ...editing, size: v })} placeholder="42 m\u00b2 \u00b7 2 cars" />
              </div>

              <button onClick={commit} disabled={!editing.img || !editing.title.trim()} className="mt-2 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground disabled:opacity-40">
                <Save className="h-4 w-4" /> Save project
              </button>
              <p className="text-center text-[11px] text-muted-foreground">Images are stored locally in this browser. For team-wide sync we can wire a database next.</p>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

function TextField({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
    </div>
  );
}
