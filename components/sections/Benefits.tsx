"use client";

import { siteConfig } from "@/content/site-config";
import { FadeUp, StaggerChildren } from "@/components/motion";

/**
 * BN4 — Numbered list vertical. Matches editorial pâtisserie aesthetic.
 */
export function Benefits() {
  return (
    <section className="section-pad" style={{ background: "var(--bg-accent)" }}>
      <div className="container-tight">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeUp>
            <div className="eyebrow mb-5">{siteConfig.benefits.eyebrow}</div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="display-section text-stone text-balance">
              {siteConfig.benefits.h2}
            </h2>
          </FadeUp>
        </div>

        <StaggerChildren staggerDelay={0.1} className="max-w-3xl mx-auto divide-y divide-stone/10">
          {siteConfig.benefits.items.map((item, i) => (
            <article key={i} className="grid grid-cols-[auto_1fr] gap-6 lg:gap-12 py-8 lg:py-10 group">
              <span className="font-display text-4xl lg:text-5xl italic text-terracotta tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-2xl lg:text-3xl text-stone mb-3 transition-colors group-hover:text-terracotta">
                  {item.title}
                </h3>
                <p className="text-bark/80 leading-relaxed">{item.body}</p>
              </div>
            </article>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
