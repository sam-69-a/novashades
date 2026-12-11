import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/site/Section";
import { services, site, siteUrl, type ServiceCategory } from "@/lib/site";

const categoryMeta: Record<ServiceCategory, { title: string; description: string; eyebrow: string }> = {
  shade: {
    eyebrow: "Shade structures",
    title: "Car shades and outdoor canopies in Kenya",
    description: "Compare car parking shades, tensile structures, pergolas, walkways and pool-side shade options.",
  },
  fencing: {
    eyebrow: "Fencing",
    title: "Fencing options for homes and commercial sites",
    description: "Explore clearview, chainlink and steel picket fence options, then discuss the right layout for your boundary.",
  },
  fabrication: {
    eyebrow: "Steel fabrication",
    title: "Gates, doors, windows, stairs and grills",
    description: "Explore architectural metalwork and fabrication options for residential, commercial and institutional projects.",
  },
};

export const Route = createFileRoute("/services/$category")({
  loader: ({ params }) => {
    const category = params.category as ServiceCategory;
    if (!Object.hasOwn(categoryMeta, category)) throw notFound();
    return { category, items: services.filter((item) => item.category === category) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const meta = categoryMeta[loaderData.category];
    const url = `${siteUrl}/services/${loaderData.category}`;
    return {
      meta: [
        { title: `${meta.title} | Nova Shades & Fabricators` },
        { name: "description", content: meta.description },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:url", content: url },
        { property: "og:image", content: `${siteUrl}/og.jpg` },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category, items } = Route.useLoaderData();
  const meta = categoryMeta[category];
  return (
    <>
      <Section eyebrow={meta.eyebrow} title={meta.title} description={meta.description} h1 patterned />
      <Section className="border-t border-white/5">
        <div className="grid gap-6 lg:grid-cols-2">
          {items.map((item) => (
            <article id={item.slug} key={item.slug} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={item.image} alt={`${item.name} design example`} loading="lazy" width={1280} height={800} className="h-full w-full object-cover" />
              </div>
              <div className="p-6 sm:p-7">
                <h2 className="text-2xl font-bold">{item.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{item.blurb}</p>
                <p className="mt-4 leading-relaxed text-foreground/85">{item.info}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/estimator" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
                    Try the estimator <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-md border border-border px-4 py-2 text-sm font-semibold hover:bg-white/5">
                    Ask about this service
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
