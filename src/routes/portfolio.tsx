import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import residential from "@/assets/project-residential.jpg";
import commercial from "@/assets/project-commercial.jpg";
import hospitality from "@/assets/project-hospitality.jpg";
import institutional from "@/assets/project-institutional.jpg";
import heroImg from "@/assets/hero-shade.jpg";

const title = "Portfolio — Shade & Tensile Projects across Kenya | Nova Shades";
const description = "Selected residential, commercial, hospitality and institutional shade projects delivered by Nova Shades Solutions.";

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

const projects = [
  { img: residential, title: "Karen Family Residence", tag: "Residential", location: "Karen, Nairobi", size: "42 m\u00b2 \u00b7 2 cars" },
  { img: commercial, title: "Westlands Business Park", tag: "Commercial", location: "Westlands, Nairobi", size: "620 m\u00b2 \u00b7 48 bays" },
  { img: hospitality, title: "Naivasha Lodge Courtyard", tag: "Hospitality", location: "Naivasha", size: "180 m\u00b2 pergola" },
  { img: institutional, title: "Runda School Walkway", tag: "Institutional", location: "Runda, Nairobi", size: "120 m walkway" },
  { img: heroImg, title: "Two Rivers Mall Deck", tag: "Retail", location: "Ruaka", size: "1,100 m\u00b2 tensile" },
  { img: commercial, title: "Kilimani Apartments", tag: "Residential", location: "Kilimani, Nairobi", size: "36 bays" },
];

function PortfolioPage() {
  return (
    <Section eyebrow="Selected work" title="Projects delivered end-to-end" description="Every project below was engineered in-house and installed by Nova crews.">
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="group overflow-hidden rounded-2xl border border-white/10 bg-card">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={p.img} alt={p.title} loading="lazy" width={1280} height={960} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.tag}</span>
              <h3 className="mt-1 text-xl font-bold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.location} \u00b7 {p.size}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
