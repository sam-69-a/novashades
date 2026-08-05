import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { site, services } from "@/lib/site"
import { useSiteContent } from "@/lib/content";
import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { useId, useState } from "react";
import heroImg from "@/assets/hero-shade.jpg";

const title = "Contact Nova Shades - Book a Site Survey in Nairobi";
const description = "Call, WhatsApp or request an on-site survey. Nova Shades installs across Nairobi - reach out any time, we book site visits 7 days a week.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/contact" },
      { property: "og:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: title,
        mainEntity: {
          "@type": "LocalBusiness",
          name: site.name,
          telephone: site.phone,
          email: site.email,
          address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
        },
      }),
    }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { content, phoneHref, whatsappHref } = useSiteContent();
  const [submitted, setSubmitted] = useState(false);
  return (
    <Section eyebrow="Contact" title="Contact Nova Shades - Serving Clients Across Kenya" description="Reach us the way you prefer. We book site visits any day of the week." h1 patterned>
      <div className="mt-14 grid gap-8 md:grid-cols-[1.1fr_1fr]">
        <div className="rounded-2xl border border-white/10 bg-card p-8">
          {submitted ? (
            <div className="py-16 text-center">
              <div className="text-3xl">✓</div>
              <h3 className="mt-3 text-2xl font-bold">Thanks - we'll be in touch.</h3>
              <p className="mt-2 text-muted-foreground">Your request is with our estimator team.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
              <h2 className="text-2xl font-bold">Book a site survey</h2>
              <p className="text-sm text-muted-foreground">Distant sites are quoted for transport up-front - this covers travel where the destination is far and helps us commit our team fully to your project.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
              </div>
              <Field label="Email" name="email" type="email" required />
              <div>
                <label htmlFor="contact-service" className="mb-1.5 block text-sm font-medium">Service</label>
                <select id="contact-service" name="service" className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary">
                  {services.map(s => <option key={s.slug}>{s.name}</option>)}
                </select>
              </div>
              <Field label="Site location" name="location" placeholder="e.g. Karen, Nairobi" />
              <div>
                <label htmlFor="contact-brief" className="mb-1.5 block text-sm font-medium">Project brief</label>
                <textarea id="contact-brief" name="brief" rows={4} className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" placeholder="Tell us about your project - number of cars, roofing preference, any details..." />
              </div>
              <button type="submit" className="w-full rounded-md bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-elevated hover:scale-[1.01] transition-transform">
                Request survey
              </button>
              <p className="text-center text-xs text-muted-foreground">Prefer instant? <Link to="/estimator" className="text-primary underline">Try the estimator</Link></p>
            </form>
          )}
        </div>

        <div className="space-y-6">
          <a href={phoneHref} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-card p-6 hover:border-primary/40">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary"><Phone className="h-5 w-5" /></div>
            <div><div className="font-bold">Call us</div><div className="text-muted-foreground">{content.phone}</div></div>
          </a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 rounded-2xl border border-white/10 bg-card p-6 hover:border-primary/40">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-whatsapp/15 text-whatsapp"><MessageCircle className="h-5 w-5" /></div>
            <div><div className="font-bold">WhatsApp</div><div className="text-muted-foreground">Instant chat with our team</div></div>
          </a>
          <a href={`mailto:${content.email}`} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-card p-6 hover:border-primary/40">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary"><Mail className="h-5 w-5" /></div>
            <div><div className="font-bold">Email</div><div className="text-muted-foreground">{content.email}</div></div>
          </a>
          <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-card p-6">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary"><Clock className="h-5 w-5" /></div>
            <div><div className="font-bold">Availability</div><div className="text-muted-foreground">{content.hours}</div></div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-card p-6">
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary"><MapPin className="h-5 w-5" /></div>
              <div><div className="font-bold">Workshop</div><div className="text-muted-foreground">{content.address}</div></div>
            </div>
            <div className="mt-4 aspect-video overflow-hidden rounded-lg border border-white/10">
              <iframe title="Nova Shades Kenya coverage" src="https://www.google.com/maps?q=Kenya&output=embed" className="h-full w-full grayscale" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Field({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={id} {...props} className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" />
    </div>
  );
}
