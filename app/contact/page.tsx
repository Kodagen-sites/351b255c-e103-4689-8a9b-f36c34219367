import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import assetManifest from "@/content/asset-manifest.json";

export const metadata: Metadata = {
  title: "Visit · Maison Beurre",
  description:
    "184 Bedford Avenue, Williamsburg, Brooklyn. Open Tuesday through Sunday — the bell rings at seven.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageHero
        eyebrow="Come find us"
        title={<>The bell rings <em>at seven.</em></>}
        image={assetManifest.images["section-cta"]}
        intro="184 Bedford Avenue, Williamsburg. Open Tuesday through Sunday. Closed Mondays — the kitchen needs to sleep."
      />

      <section className="section-pad" style={{ background: "var(--bg-primary)" }}>
        <div className="container-tight grid lg:grid-cols-[1fr_1.2fr] gap-14 lg:gap-20">
          {/* Left: map + details */}
          <div>
            <div className="aspect-[5/4] overflow-hidden rounded-sm border border-stone/10 bg-cream">
              <iframe
                src={contact.mapUrl}
                title="Map of Maison Beurre"
                className="w-full h-full"
                loading="lazy"
              />
            </div>

            <div className="mt-10 space-y-8">
              <div>
                <div className="eyebrow mb-3">The shop</div>
                <p className="text-stone leading-relaxed">
                  {contact.address.line1}<br />
                  {contact.address.line2}, {contact.address.city}<br />
                  {contact.address.state} {contact.address.postcode}
                </p>
              </div>

              <div>
                <div className="eyebrow mb-3">Get in touch</div>
                <p className="text-stone leading-relaxed">
                  <a href={`mailto:${contact.email}`} className="hover:text-terracotta transition-colors">
                    {contact.email}
                  </a><br />
                  <a href={`tel:${contact.phone}`} className="hover:text-terracotta transition-colors">
                    {contact.phone}
                  </a>
                </p>
              </div>

              <div>
                <div className="eyebrow mb-3">Open hours</div>
                <ul className="space-y-2 text-stone">
                  {contact.hours.map((h, i) => (
                    <li key={i} className="flex justify-between gap-6 max-w-sm">
                      <span className="text-bark/80">{h.day}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: contact form */}
          <div>
            <div className="bg-cream border border-stone/10 rounded-sm p-8 lg:p-10">
              <div className="eyebrow mb-4">Send us a note</div>
              <h2 className="font-display text-3xl text-stone mb-2">Questions, custom cake briefs, press.</h2>
              <p className="text-bark/75 mb-8 leading-relaxed">
                We answer within one business day. For wedding cakes, please plan two weeks ahead.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
