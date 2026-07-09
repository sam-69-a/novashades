import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Plus, Trash2, Image as ImageIcon, Video as VideoIcon } from "lucide-react";
import { Section } from "@/components/site/Section";
import svcTensile from "@/assets/svc-tensile.jpg";
import svcCurved from "@/assets/svc-curved.jpg";
import svcGate from "@/assets/svc-gate.jpg";

const title = "Project Gallery \u2014 Photos & Videos of Nova Shades Installations in Nairobi";
const description = "Browse photos and videos of car shades, fencing, gates and steel fabrication projects delivered by Nova Shades & Fabricators across Nairobi.";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/gallery" },
      { property: "og:image", content: svcTensile },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

type Media = { id: string; kind: "image" | "video"; src: string; caption: string };
const KEY = "nova_gallery_v1";
const ADMIN_KEY = "nova_admin_v1";

const seed: Media[] = [
  { id: "g1", kind: "image", src: svcTensile, caption: "Tensile canopy \u2014 hotel courtyard, Nairobi" },
  { id: "g2", kind: "image", src: svcCurved, caption: "Curved shade \u2014 apartments in Kilimani" },
  { id: "g3", kind: "image", src: svcGate, caption: "Sliding gate \u2014 Karen residence" },
];

function GalleryPage() {
  const [items, setItems] = useState<Media[]>(seed);
  const [admin, setAdmin] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [pendingKind, setPendingKind] = useState<"image" | "video">("image");

  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setItems(JSON.parse(raw)); } catch { /* noop */ }
    setAdmin(localStorage.getItem(ADMIN_KEY) === "1");
  }, []);

  const persist = (next: Media[]) => { setItems(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* noop */ } };

  const toggleAdmin = () => {
    if (admin) { localStorage.removeItem(ADMIN_KEY); setAdmin(false); return; }
    const p = prompt("Enter admin passcode:");
    if (p === "nova2026") { localStorage.setItem(ADMIN_KEY, "1"); setAdmin(true); }
    else if (p) alert("Incorrect passcode.");
  };

  const onFile = (f: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const caption = prompt("Caption for this " + pendingKind + ":") || "";
      persist([{ id: `m_${Date.now()}`, kind: pendingKind, src: String(reader.result), caption }, ...items]);
    };
    reader.readAsDataURL(f);
  };

  const remove = (id: string) => { if (confirm("Remove this item?")) persist(items.filter(i => i.id !== id)); };

  return (
    <Section eyebrow="Field gallery" title="Project Photos & Videos" description="Real installations from our field crews across Kenya. Fresh media added regularly." h1 patterned>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <button onClick={toggleAdmin} className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground hover:bg-white/10">
          {admin ? "Exit admin mode" : "Admin"}
        </button>
        {admin && (
          <div className="flex gap-2">
            <button onClick={() => { setPendingKind("image"); fileRef.current?.click(); }} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              <ImageIcon className="h-4 w-4" /> Add photo
            </button>
            <button onClick={() => { setPendingKind("video"); fileRef.current?.click(); }} className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10">
              <VideoIcon className="h-4 w-4" /> Add video
            </button>
            <input
              ref={fileRef} type="file" className="hidden"
              accept={pendingKind === "image" ? "image/*" : "video/*"}
              onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ""; }}
            />
          </div>
        )}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((m) => (
          <figure key={m.id} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card">
            <div className="aspect-[4/3] overflow-hidden bg-black">
              {m.kind === "image"
                ? <img src={m.src} alt={m.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                : <video src={m.src} controls className="h-full w-full object-cover" />
              }
            </div>
            {m.caption && <figcaption className="p-4 text-sm text-muted-foreground">{m.caption}</figcaption>}
            {admin && (
              <button onClick={() => remove(m.id)} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-md bg-background/90 text-destructive backdrop-blur hover:bg-destructive hover:text-destructive-foreground" aria-label="Remove">
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </figure>
        ))}
        {admin && (
          <button onClick={() => { setPendingKind("image"); fileRef.current?.click(); }} className="grid aspect-[4/3] place-items-center rounded-2xl border-2 border-dashed border-white/15 bg-white/[0.02] text-muted-foreground transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary">
            <div className="text-center"><Plus className="mx-auto h-8 w-8" /><div className="mt-2 text-sm font-semibold">Upload media</div></div>
          </button>
        )}
      </div>
      <p className="mt-8 text-center text-xs text-muted-foreground">Uploads are stored in this browser only. Enable Lovable Cloud for team-wide sync.</p>
    </Section>
  );
}
