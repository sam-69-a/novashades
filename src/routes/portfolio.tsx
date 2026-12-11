import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import residential from "@/assets/project-residential.jpg";
import commercial from "@/assets/project-commercial.jpg";
import hospitality from "@/assets/project-hospitality.jpg";
import institutional from "@/assets/project-institutional.jpg";
import heroImg from "@/assets/hero-shade.jpg";
import gateImg from "@/assets/svc-gate.jpg";
import tensileImg from "@/assets/svc-tensile.jpg";
import { siteUrl } from "@/lib/site";

const title = "Shade and Fabrication Design Examples | Nova Shades Kenya";
const description = "Explore illustrative car shade, canopy, walkway, pergola and gate designs. Contact Nova Shades to discuss completed work and a solution for your site.";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${siteUrl}/portfolio` },
      { property: "og:image", content: `${siteUrl}/og.jpg` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/portfolio` }],
  }),
  component: PortfolioPage,
});

const projects = [
  { img: residential, title: "Residential carport", tag: "Car shade" },
  { img: commercial, title: "Multi-bay parking canopy", tag: "Commercial shade" },
  { img: hospitality, title: "Outdoor pergola", tag: "Outdoor living" },
  { img: institutional, title: "Covered walkway", tag: "Walkway canopy" },
  { img: heroImg, title: "Cantilever shade", tag: "Car shade" },
  { img: gateImg, title: "Sliding gate", tag: "Metal fabrication" },
  { img: tensileImg, title: "Tensile shade sail", tag: "Shade structure" },
];

function PortfolioPage() {
  return (
    <Section eyebrow="Design examples" title="Shade and fabrication inspiration" description="These are illustrative design visuals, not verified Nova installation photos. Contact us to request genuine project references and discuss a design for your site." h1 patterned>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="group overflow-hidden rounded-2xl border border-white/10 bg-card">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={project.img} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{project.tag}</span>
              <h2 className="mt-1 text-xl font-bold">{project.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">Illustrative concept</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
