import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/site/Section";
import { services, site } from "@/lib/site";

const title = "Shade & Canopy Services in Kenya — Nova Shades";
const description = "Cantilever carports, tensile structures, pergolas, walkway canopies, pool shades and solar carports. Design, fabrication and nationwide installation.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <Section eyebrow="Services" title="What we design, fabricate & install" description="A single accountable partner for structural shade \u2014 from concept sketches to warranty callbacks.">
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <div key={s.slug} className="group rounded-2xl border border-white/10 bg-card p-7 transition-all hover:border-primary/40">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-sm font-bold text-primary">0{i + 1}</span>
                <span className="text-xs text-muted-foreground">from KSh {s.price.toLocaleString()}/m\u00b2</span>
              </div>
              <h3 className="mt-3 text-2xl font-bold">{s.name}</h3>
              <p className="mt-2 text-muted-foreground">{s.blurb}</p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Engineered wind-load calculations</li>
                <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Certified welded steel structure</li>
                <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> 10-year structural warranty</li>
              </ul>
              <div className="mt-6 flex gap-3">
                <Link to="/estimator" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:scale-[1.02] transition-transform">
                  Estimate <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10">
                  WhatsApp us
                </a>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
