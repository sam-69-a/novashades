import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { articles } from "@/lib/articles";
import { siteUrl } from "@/lib/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = articles.find((item) => item.slug === params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const articleUrl = `${siteUrl}/blog/${loaderData.slug}`;
    return {
      meta: [
        { title: `${loaderData.title} | Nova Shades Kenya` },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: articleUrl },
        { property: "og:image", content: `${siteUrl}/og.jpg` },
      ],
      links: [{ rel: "canonical", href: articleUrl }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: loaderData.title,
          description: loaderData.description,
          articleSection: loaderData.category,
          mainEntityOfPage: articleUrl,
          image: `${siteUrl}/og.jpg`,
          author: { "@type": "Organization", name: "Nova Shades & Fabricators", url: siteUrl },
          publisher: { "@type": "Organization", name: "Nova Shades & Fabricators", url: siteUrl },
        }),
      }],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const article = Route.useLoaderData();
  return (
    <Section eyebrow={article.category} title={article.title} description={article.description} h1 patterned>
      <article className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/10 bg-card p-6 leading-relaxed sm:p-10">
        <div className="space-y-5 text-foreground/90">
          {article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="mt-10 flex flex-wrap gap-3 border-t border-white/10 pt-6">
          <Link to="/contact" className="rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground">Ask about your project</Link>
          <Link to="/blog" className="rounded-md border border-white/15 px-5 py-3 font-semibold hover:bg-white/5">All guides</Link>
        </div>
      </article>
    </Section>
  );
}
