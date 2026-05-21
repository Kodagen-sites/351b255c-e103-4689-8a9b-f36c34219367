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
  title: "Privacy Policy",
  description: `How ${company} collects, uses, and protects your personal information.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="container-narrow pt-40 pb-24">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-3 font-display text-5xl lg:text-6xl text-stone">Privacy Policy</h1>
      <p className="mt-3 text-sm text-bark/65">Effective {effectiveDate}</p>

      <div className="mt-12 space-y-8 leading-relaxed text-bark/85 [&_h2]:text-2xl [&_h2]:font-display [&_h2]:text-stone [&_h2]:mt-10 [&_h2]:mb-3">
        <p>
          {company} ("we", "us", "our") respects your privacy. This policy explains what
          information we collect, how we use it, and the choices you have. By using this
          website you agree to this policy.
        </p>

        <div>
          <h2>Information we collect</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Information you provide</strong> — name, email, phone, and any message sent through our contact or order forms.</li>
            <li><strong>Order data</strong> — items in your pickup order and the email/phone you provide at checkout.</li>
            <li><strong>Usage data</strong> — pages visited, time on site, referring URL, collected through standard analytics.</li>
            <li><strong>Cookies</strong> — small files that keep the site working. You can disable cookies in your browser.</li>
          </ul>
        </div>

        <div>
          <h2>How we use information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To respond to your enquiry, prepare your pickup order, or fulfill a custom-cake brief.</li>
            <li>To send order-status updates and (only if you opt in) occasional shop news.</li>
            <li>To understand how the site is used and improve it.</li>
          </ul>
        </div>

        <div>
          <h2>Sharing</h2>
          <p>We do not sell your information. We share data only with the third-party services that help us run this site — hosting, analytics, payment processors — and only what they need to do their job. They are bound to keep it confidential.</p>
        </div>

        <div>
          <h2>Your rights</h2>
          <p>Depending on where you live ({jurisdiction} and elsewhere) you may have the right to access, correct, or delete the data we hold about you, and to withdraw consent. Contact <a href={`mailto:${email}`} className="text-terracotta underline underline-offset-4">{email}</a> and we will respond within a reasonable time.</p>
        </div>

        <div>
          <h2>Changes</h2>
          <p>We may update this policy occasionally. The effective date at the top of this page reflects the most recent revision.</p>
        </div>

        <div>
          <h2>Contact</h2>
          <p>Questions about this policy: <a href={`mailto:${email}`} className="text-terracotta underline underline-offset-4">{email}</a></p>
        </div>
      </div>
    </main>
  );
}
