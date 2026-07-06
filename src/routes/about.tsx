import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { Award, Users, Wrench, Leaf } from "lucide-react";

const title = "About Nova Shades — Kenya's Premium Shade Engineers";
const description = "Nova Shades Solutions is a Nairobi-based design-build studio specialising in architectural shade, tensile structures and carports across Kenya.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Section eyebrow="About Nova" title="Built by engineers, obsessed with detail" description="Founded in Nairobi to raise the bar for architectural shade in East Africa. We combine structural engineering, in-house fabrication and disciplined installation.">
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Award, t: "Vision", b: "To be East Africa's most trusted shade engineering brand." },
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

      <Section eyebrow="How we work" title="From sketch to signed handover" className="border-t border-white/5 bg-[oklch(0.13_0.04_258)]">
        <ol className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-4">
          {[
            ["01", "Free site survey", "We visit, measure, and understand your usage patterns."],
            ["02", "Engineered design", "3D concept + wind-load calculations signed by a registered engineer."],
            ["03", "Workshop fabrication", "Steel cut, welded, primed and powder-coated in our Nairobi facility."],
            ["04", "Installation & warranty", "Certified crews install in days, not weeks. 10-year structural warranty."],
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
