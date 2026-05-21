"use client";

import { siteConfig } from "@/content/site-config";
import { FadeUp, StaggerChildren } from "@/components/motion";

/**
 * TS1 — Horizontal flow. Real attributions.
 */
export function Testimonials() {
  return (
    <section className="section-pad" style={{ background: "var(--bg-primary)" }}>
      <div className="container-tight">
        <div className="text-center max-w-xl mx-auto mb-16">
          <FadeUp>
            <div className="eyebrow mb-4">In the press</div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="display-section text-stone text-balance">
              People keep coming back.
            </h2>
          </FadeUp>
        </div>

        <StaggerChildren staggerDelay={0.1} className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {siteConfig.testimonials.map((t, i) => (
            <article
              key={i}
              className="bg-cream rounded-sm p-8 lg:p-10 border border-stone/8 relative flex flex-col"
            >
              <span
                aria-hidden
                className="absolute top-4 left-6 font-display italic text-7xl text-terracotta/35 leading-none"
              >
                "
              </span>
              <blockquote className="font-display italic text-xl lg:text-2xl text-stone leading-snug mt-6 mb-6 relative">
                {t.quote}
              </blockquote>
              <div className="mt-auto pt-6 border-t border-stone/10">
                <div className="text-sm font-medium text-stone">{t.author}</div>
                <div className="text-xs text-bark/65 mt-1">{t.role}</div>
              </div>
            </article>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
