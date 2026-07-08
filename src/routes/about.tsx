import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { Award, Users, Wrench, Leaf } from "lucide-react";
import heroImg from "@/assets/hero-shade.jpg";

const title = "About Nova Shades \u2014 Nairobi's Premium Shade & Fabrication Engineers";
const description = "Nova Shades & Fabricators is a Nairobi-based design-build studio specialising in architectural shade, fencing and steel fabrication across Kenya.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/about" },
      { property: "og:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/about" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Nova Shades & Fabricators",
        url: "/",
        logo: "/favicon.ico",
        description,
      }),
    }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Section eyebrow="About Nova" title="About Nova Shades & Fabricators \u2014 Built by Engineers" description="Founded in Nairobi to raise the bar for architectural shade, fencing and steel fabrication in East Africa." h1 patterned>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Award, t: "Vision", b: "To be East Africa's most trusted shade & fabrication brand." },
            { icon: Users, t: "Mission", b: "Deliver structures that outlive the buildings they serve." },
            { icon: Wrench, t: "Craft", b: "In-house workshop \u2014 no outsourced fabrication surprises." },
            { icon: Leaf, t: "Values", b: "Safety, transparency, and long-term client relationships." },
          ].map((v) => (
            <div key={v.t} className="rounded-2xl border border-white/10 bg-card p-6">
              <v.icon className="h-7 w-7 text-primary" />
              <h3 className="mt-4 text-lg font-bold">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="How we work" title="From Sketch to Signed Handover" className="border-t border-white/5 bg-[oklch(0.13_0.04_258)]">
        <ol className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-4">
          {[
            ["01", "Site survey", "We visit, measure and understand your usage patterns."],
            ["02", "Engineered design", "3D concept + wind-load calculations signed by a registered engineer."],
            ["03", "Workshop fabrication", "Steel cut, welded, primed and powder-coated in our Nairobi facility."],
            ["04", "Installation & handover", "Certified crews install in days, not weeks. Workmanship warranty issued on handover."],
          ].map(([n, t, b]) => (
            <li key={n} className="rounded-2xl border border-white/10 bg-card p-6">
              <div className="font-display text-3xl font-black text-primary">{n}</div>
              <h3 className="mt-2 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
