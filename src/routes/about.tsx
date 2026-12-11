import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { Award, Users, Wrench, Leaf } from "lucide-react";
import { siteUrl } from "@/lib/site";

const title = "About Nova Shades | Shade, Fencing & Fabrication in Kenya";
const description = "Learn about Nova Shades & Fabricators and the shade, fencing and steel fabrication services available across Kenya.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${siteUrl}/about` },
      { property: "og:image", content: `${siteUrl}/og.jpg` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/about` }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Nova Shades & Fabricators",
        url: siteUrl,
        logo: "/favicon.ico",
        image: `${siteUrl}/og.jpg`,
        description,
      }),
    }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Section eyebrow="About Nova" title="About Nova Shades & Fabricators" description="Shade, fencing and steel fabrication services for homes, businesses and institutions across Kenya." h1 patterned>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Award, t: "Vision", b: "To be East Africa's most trusted shade & fabrication brand." },
            { icon: Users, t: "Mission", b: "Deliver structures that outlive the buildings they serve." },
            { icon: Wrench, t: "Craft", b: "In-house workshop — no outsourced fabrication surprises." },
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

      <Section eyebrow="How we work" title="From Sketch to Signed Handover" className="border-t border-white/5 bg-panel">
        <ol className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-4">
          {[
            ["01", "Understand the site", "Share the intended use, location, photos and approximate measurements."],
            ["02", "Discuss the options", "Compare structure types, materials, finishes and the requirements for a formal quote."],
            ["03", "Agree the proposal", "Review the scope, price, schedule and any site-specific details before work begins."],
            ["04", "Install & hand over", "Confirm the installation plan and review the completed work with the team."],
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
