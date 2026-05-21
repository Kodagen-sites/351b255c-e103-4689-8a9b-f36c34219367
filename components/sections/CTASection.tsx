"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/content/site-config";
import { FadeUp, MagneticButton } from "@/components/motion";
import assetManifest from "@/content/asset-manifest.json";
import Link from "next/link";

/**
 * CTA6 — Parallax storefront image + quote + CTAs.
 */
export function CTASection() {
  const img = assetManifest.images["section-cta"];
  return (
    <section className="relative section-pad overflow-hidden" style={{ background: "var(--bg-tertiary)" }}>
      <motion.img
        src={img}
        alt="Maison Beurre storefront on Bedford Avenue at golden hour"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.1, opacity: 0.4 }}
        whileInView={{ scale: 1, opacity: 0.55 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-chocolate/65 via-chocolate/45 to-chocolate/85" />

      <div className="container-tight relative">
        <div className="max-w-3xl mx-auto text-center">
          <FadeUp>
            <div className="eyebrow text-peach mb-6">{siteConfig.cta.eyebrow}</div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="display-section text-cream text-balance leading-[0.95]">
              {siteConfig.cta.h2}
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="copy-lead text-cream/85 mt-6 max-w-xl mx-auto">
              {siteConfig.cta.body}
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
              <MagneticButton
                as="a"
                href={siteConfig.cta.primary.href}
                className="btn-primary bg-cream text-stone hover:bg-peach"
              >
                {siteConfig.cta.primary.label}
              </MagneticButton>
              <Link
                href={siteConfig.cta.secondary.href}
                className="btn-ghost border-cream/45 text-cream hover:bg-cream hover:text-stone"
              >
                {siteConfig.cta.secondary.label}
              </Link>
            </div>
          </FadeUp>

          <FadeUp delay={0.5}>
            <blockquote className="mt-16 max-w-2xl mx-auto">
              <p className="font-display italic text-xl lg:text-2xl text-cream/85 leading-snug">
                "{siteConfig.cta.quote}"
              </p>
              <footer className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-peach/85">
                — {siteConfig.cta.quoteAttribution}
              </footer>
            </blockquote>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
