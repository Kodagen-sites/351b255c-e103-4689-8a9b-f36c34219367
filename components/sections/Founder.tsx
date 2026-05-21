"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/content/site-config";
import { FadeUp } from "@/components/motion";
import assetManifest from "@/content/asset-manifest.json";

/**
 * AB3-inspired — Founder portrait + timeline.
 */
export function Founder() {
  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ background: "var(--bg-tertiary)", color: "var(--cream)" }}
    >
      <div className="container-tight grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-24 items-center">
        <div>
          <FadeUp>
            <div className="eyebrow text-peach mb-6">{siteConfig.founderStory.eyebrow}</div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="display-section text-cream leading-[0.95] mb-8">
              {siteConfig.founderStory.h2}
            </h2>
          </FadeUp>
          {siteConfig.founderStory.body.map((para, i) => (
            <FadeUp key={i} delay={0.15 + i * 0.08}>
              <p className="text-cream/75 leading-relaxed text-lg mb-5 max-w-prose">{para}</p>
            </FadeUp>
          ))}

          <div className="mt-12 pt-10 border-t border-cream/15">
            <FadeUp>
              <div className="eyebrow text-peach mb-6">Timeline</div>
            </FadeUp>
            <ul className="space-y-4">
              {siteConfig.founderStory.timeline.map((t, i) => (
                <FadeUp key={t.year} delay={0.1 + i * 0.06}>
                  <li className="grid grid-cols-[120px_1fr] gap-4 items-baseline">
                    <span className="font-mono text-xs tracking-[0.2em] text-peach">{t.year}</span>
                    <span className="text-cream/80 leading-snug">{t.label}</span>
                  </li>
                </FadeUp>
              ))}
            </ul>
          </div>
        </div>

        <FadeUp delay={0.2}>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <motion.img
                src={assetManifest.images[siteConfig.founderStory.portraitSlot as keyof typeof assetManifest.images] as string}
                alt="Camille Lebrun at her marble bench"
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate/50 to-transparent" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-peach text-stone py-4 px-5 rounded-sm shadow-2xl">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone/70 mb-1">
                Trained at
              </div>
              <div className="font-display text-xl italic">Ferrandi, Paris</div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
