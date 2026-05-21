import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";
import { Hero } from "@/components/sections/Hero";
import { ValueProp } from "@/components/sections/ValueProp";
import { Services } from "@/components/sections/Services";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { MarqueeStrip } from "@/components/sections/Marquee";
import { Founder } from "@/components/sections/Founder";
import { Benefits } from "@/components/sections/Benefits";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProp />
      <Services />
      <MarqueeStrip />
      <FeaturedProducts />
      <Founder />
      <Benefits />
      <Testimonials />
      <CTASection />
    </>
  );
}
