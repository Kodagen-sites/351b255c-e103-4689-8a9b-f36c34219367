import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";

const company = siteConfig.company.full;
const email = siteConfig.contact.email;
const jurisdiction = `${siteConfig.contact.address.city}, ${siteConfig.contact.address.state}`;
const effectiveDate = new Date().toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms that govern your use of ${company}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="container-narrow pt-40 pb-24">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-3 font-display text-5xl lg:text-6xl text-stone">Terms &amp; Conditions</h1>
      <p className="mt-3 text-sm text-bark/65">Effective {effectiveDate}</p>

      <div className="mt-12 space-y-8 leading-relaxed text-bark/85 [&_h2]:text-2xl [&_h2]:font-display [&_h2]:text-stone [&_h2]:mt-10 [&_h2]:mb-3">
        <p>
          These terms govern your use of {company}'s website and services. By using this
          site, placing a pickup order, or commissioning a custom cake, you agree to them.
        </p>

        <div>
          <h2>Orders &amp; pickup</h2>
          <p>Online orders are for in-store pickup at {siteConfig.contact.address.line1}, {siteConfig.contact.address.city}. Payment is taken in store at pickup unless otherwise arranged. Pickup window: 8am–noon, Tuesday through Sunday.</p>
        </div>

        <div>
          <h2>Custom cakes</h2>
          <p>Custom celebration cakes require a minimum two-week lead time. A 50% deposit is collected at booking; the balance is due at pickup. Cancellations more than seven days before pickup receive a full deposit refund; within seven days, the deposit is non-refundable.</p>
        </div>

        <div>
          <h2>Allergens</h2>
          <p>All products are made in a kitchen that handles wheat, eggs, dairy, tree nuts, and peanuts. While we take every reasonable precaution, we cannot guarantee that any product is allergen-free.</p>
        </div>

        <div>
          <h2>Intellectual property</h2>
          <p>All content on this site — photographs, copy, brand marks — is the property of {company} or its licensors. You may not reproduce or republish it without written permission.</p>
        </div>

        <div>
          <h2>Limitation of liability</h2>
          <p>To the maximum extent permitted by law, {company} is not liable for any indirect, incidental, or consequential damages arising from your use of the site or our products.</p>
        </div>

        <div>
          <h2>Governing law</h2>
          <p>These terms are governed by the laws of {jurisdiction}. Any dispute is subject to the exclusive jurisdiction of the local courts.</p>
        </div>

        <div>
          <h2>Contact</h2>
          <p>Questions about these terms: <a href={`mailto:${email}`} className="text-terracotta underline underline-offset-4">{email}</a></p>
        </div>
      </div>
    </main>
  );
}
