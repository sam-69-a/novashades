import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const title = "Journal — Shade Design Ideas & Guides | Nova Shades Kenya";
const description = "Guides on car shade materials, cost planning, design ideas and maintenance \u2014 written by Nova's engineers and installers.";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

const posts = [
  { t: "HDPE vs PVC vs PTFE: which shade fabric is right for you?", d: "The three big fabrics compared on lifespan, waterproofing, aesthetics and cost.", cat: "Materials" },
  { t: "How much does a car parking shade cost in Kenya?", d: "A transparent breakdown of price per square metre by structure type.", cat: "Pricing" },
  { t: "Cantilever vs standard post carports \u2014 what to choose", d: "Column-free elegance vs cost-effective posts. When each makes sense.", cat: "Design" },
  { t: "5 pergola designs that transformed Kenyan homes in 2025", d: "From aluminium louvers to timber shade sails \u2014 our favourite recent builds.", cat: "Inspiration" },
  { t: "Shade maintenance: a 12-month checklist", d: "Simple checks that add years to your structure's life.", cat: "Maintenance" },
  { t: "Office parking shade planning: capacity, drainage, branding", d: "What facility managers need to specify before requesting quotes.", cat: "Commercial" },
];

function BlogPage() {
  return (
    <Section eyebrow="Journal" title="Ideas, guides & field notes" description="Written by the people who design and install Nova structures every week.">
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <article key={p.t} className="group flex flex-col rounded-2xl border border-white/10 bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/40">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.cat}</span>
            <h3 className="mt-3 flex-1 text-xl font-bold text-balance">{p.t}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{p.d}</p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Read guide <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}
