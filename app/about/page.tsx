import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";
import { PageHero } from "@/components/sections/PageHero";
import { Founder } from "@/components/sections/Founder";
import { Benefits } from "@/components/sections/Benefits";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTASection } from "@/components/sections/CTASection";
import assetManifest from "@/content/asset-manifest.json";

export const metadata: Metadata = {
  title: "About Camille Lebrun",
  description:
    "Trained at Ferrandi Paris. Five years at Du Pain et des Idées. Back in Brooklyn since 2019. The story behind Maison Beurre.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The story · est. 2019"
        title={<>One pâtissière. <em className="italic">Brooklyn.</em></>}
        image={assetManifest.images["section-founder"]}
        intro="Camille trained in the 10ème arrondissement. She came back with the technique, the butter, and a starter named Henri."
      />
      <Founder />
      <Benefits />
      <Testimonials />
      <CTASection />
    </>
  );
}
