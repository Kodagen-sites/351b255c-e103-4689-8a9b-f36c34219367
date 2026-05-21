"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/content/site-config";
import { FadeUp } from "@/components/motion";
import assetManifest from "@/content/asset-manifest.json";

export function ValueProp() {
  return (
    <section className="section-pad" style={{ background: "var(--bg-primary)" }}>
      <div className="container-tight grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-center">
        <div className="relative">
          <FadeUp>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <motion.img
                src={assetManifest.images["section-valueprop"]}
                alt="Hands folding viennoiserie dough"
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-bark/30" />
            </div>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="absolute -bottom-6 -right-4 lg:-right-10 bg-stone text-cream p-6 max-w-[260px] rounded-sm shadow-2xl">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-peach mb-2">
                Beurre d'Isigny
              </div>
              <div className="font-display text-2xl italic leading-tight">
                "82% fat. AOC. The only butter we laminate with."
              </div>
            </div>
          </FadeUp>
        </div>

        <div>
          <FadeUp>
            <div className="eyebrow mb-6">{siteConfig.valueProp.eyebrow}</div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="display-section text-stone text-balance mb-8">
              {siteConfig.valueProp.h2}
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-bark leading-relaxed text-lg max-w-prose">
              {siteConfig.valueProp.body}
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
