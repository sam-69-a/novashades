import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { articles } from "@/lib/articles";
import { siteUrl } from "@/lib/site";

const title = "Shade and Fabrication Guides | Nova Shades Kenya";
const description = "Practical guides to shade materials, project planning, pricing and maintenance in Kenya.";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${siteUrl}/blog` },
      { property: "og:image", content: `${siteUrl}/og.jpg` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/blog` }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Nova Shades Guides",
        description,
        url: `${siteUrl}/blog`,
      }),
    }],
  }),
  component: BlogPage,
});

function BlogPage() {
  const grouped = articles.reduce<Record<string, typeof articles>>((acc, post) => {
    (acc[post.category] ||= []).push(post);
    return acc;
  }, {});

  return (
    <Section eyebrow="Guides" title="Planning a shade or fabrication project" description="Clear, practical information to help you compare options and prepare for a site-specific quote." h1 patterned>
      <div className="mt-10 space-y-14">
        {Object.entries(grouped).map(([category, posts]) => (
          <section key={category}>
            <h2 className="mb-5 border-l-4 border-primary pl-4 font-display text-2xl font-bold">{category}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article key={post.slug} className="flex flex-col rounded-2xl border border-white/10 bg-card p-7">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</span>
                  <h3 className="mt-3 flex-1 text-xl font-bold text-balance">{post.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{post.description}</p>
                  <a href={`/blog/${post.slug}`} className="mt-6 self-start text-sm font-semibold text-primary hover:underline">Read guide →</a>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}
