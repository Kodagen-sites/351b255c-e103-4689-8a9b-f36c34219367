import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Services } from "@/components/sections/Services";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { Benefits } from "@/components/sections/Benefits";
import { CTASection } from "@/components/sections/CTASection";
import assetManifest from "@/content/asset-manifest.json";

export const metadata: Metadata = {
  title: "The Counter — Cakes, Croissants, Custom Cakes, Bread",
  description:
    "Hand-laminated viennoiserie, classic French pâtisserie, custom celebration cakes, and three-day sourdough. Brooklyn, NY.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we make"
        title={<>The counter, <em>section by section.</em></>}
        image={assetManifest.images["service-patisserie"]}
        intro="Four sections, refreshed every morning. Cakes, croissants, custom cakes, bread. No long menu — a short one, made well."
      />
      <Services />
      <FeaturedProducts />
      <Benefits />
      <CTASection />
    </>
  );
}
