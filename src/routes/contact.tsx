import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { site, siteUrl, services } from "@/lib/site"
import { useSiteContent } from "@/lib/content";
import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { useId, useState } from "react";

const title = "Contact Nova Shades - Book a Site Survey in Nairobi";
const description = "Call, WhatsApp or request an on-site survey. Nova Shades installs across Nairobi - reach out any time, we book site visits 7 days a week.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${siteUrl}/contact` },
      { property: "og:image", content: `${siteUrl}/og.jpg` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/contact` }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: title,
        mainEntity: {
          "@type": "Organization",
          name: site.name,
          url: siteUrl,
          telephone: site.phone,
          email: site.email,
          areaServed: "Kenya",
        },
      }),
    }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { content, phoneHref, whatsappHref, whatsappNumber } = useSiteContent();
  const [whatsappDraft, setWhatsappDraft] = useState("");
  return (
    <Section eyebrow="Contact" title="Contact Nova Shades - Serving Clients Across Kenya" description="Reach us the way you prefer. We book site visits any day of the week." h1 patterned>
      <div className="mt-14 grid gap-8 md:grid-cols-[1.1fr_1fr]">
        <div className="rounded-2xl border border-white/10 bg-card p-8">
          {whatsappDraft ? (
            <div className="py-16 text-center">
              <div className="text-3xl">✓</div>
              <h3 className="mt-3 text-2xl font-bold">Your request is ready to send.</h3>
              <p className="mt-2 text-muted-foreground">WhatsApp will open with your project details. Review the message and press Send to submit your request to Nova.</p>
              <a href={whatsappDraft} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground">
                Open WhatsApp draft
              </a>
              <button type="button" onClick={() => setWhatsappDraft("")} className="mt-4 block w-full text-sm text-muted-foreground underline">
                Edit request details
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => {
              e.preventDefault();
              const fields = new FormData(e.currentTarget);
              const message = [
                "Hello Nova Shades, I would like to request a site survey.",
                `Name: ${fields.get("name") || ""}`,
                `Phone: ${fields.get("phone") || ""}`,
                `Email: ${fields.get("email") || ""}`,
                `Service: ${fields.get("service") || ""}`,
                `Site location: ${fields.get("location") || "Not provided"}`,
                `Project brief: ${fields.get("brief") || "Not provided"}`,
              ].join("\n");
              setWhatsappDraft(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`);
            }} className="space-y-4">
              <h2 className="text-2xl font-bold">Book a site survey</h2>
              <p className="text-sm text-muted-foreground">Distant sites are quoted for transport up-front - this covers travel where the destination is far and helps us commit our team fully to your project.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
              </div>
              <Field label="Email (optional)" name="email" type="email" />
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
              <p className="text-center text-xs text-muted-foreground">This prepares a WhatsApp message; it is sent only after you press Send in WhatsApp. <Link to="/estimator" className="text-primary underline">Try the estimator</Link></p>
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
              <div><div className="font-bold">Service area</div><div className="text-muted-foreground">{content.address}</div></div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Contact us with your town or county to confirm survey availability and any travel costs.</p>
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
