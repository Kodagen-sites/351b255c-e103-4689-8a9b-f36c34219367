"use client";

import { siteConfig } from "@/content/site-config";
import ServiceCardV8 from "@/components/cards/ServiceCardV8";
import { FadeUp, StaggerChildren } from "@/components/motion";
import assetManifest from "@/content/asset-manifest.json";

export function Services() {
  return (
    <section id="counter" className="section-pad" style={{ background: "var(--bg-secondary)" }}>
      <div className="container-tight">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 mb-16 lg:mb-20 items-end">
          <div>
            <FadeUp>
              <div className="eyebrow mb-5">What we make</div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="display-section text-stone leading-[0.95]">
                The counter,<br />
                <em className="text-terracotta">in four sections.</em>
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.2}>
            <p className="text-bark/85 leading-relaxed text-lg max-w-xl lg:pl-10">
              We don't have a long menu. We have a short one, made well, refreshed every morning. Walk past the case once; you'll know what you want by the second loop.
            </p>
          </FadeUp>
        </div>

        <StaggerChildren staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {siteConfig.services.map((s, i) => (
            <ServiceCardV8
              key={s.slug}
              service={{ slug: s.slug, name: s.name, description: s.description, tagline: s.tagline }}
              index={i}
              imageSrc={assetManifest.images[s.imageSlot as keyof typeof assetManifest.images] as string | undefined}
              iconLabel={s.iconLabel}
            />
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
