"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/content/site-config";
import { MagneticButton } from "@/components/motion";
import assetManifest from "@/content/asset-manifest.json";

/**
 * Cinematic hero — full-bleed photographic still with slow Ken Burns
 * push-in, parallax overlay text. HO3 — bottom-anchored. H2 hero text
 * pattern (display serif stack). E2 entrance — word-split rise.
 */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax: image drifts slower; overlay text drifts faster.
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);

  const heroImage = assetManifest.images["hero-still"];

  // Ken Burns slow zoom — runs continuously
  useEffect(() => {
    if (reduce) return;
    const el = ref.current?.querySelector<HTMLDivElement>("[data-kenburns]");
    if (!el) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const elapsed = (t - start) / 1000;
      const scale = 1 + (Math.sin(elapsed * 0.05) * 0.5 + 0.5) * 0.04;
      const tx = Math.sin(elapsed * 0.04) * 6;
      const ty = Math.cos(elapsed * 0.035) * 4;
      el.style.transform = `scale(${scale}) translate(${tx}px, ${ty}px)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-stone"
    >
      {/* Photographic background with Ken Burns + parallax */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: imgY, scale: imgScale }}
      >
        <div data-kenburns className="absolute inset-0 will-change-transform">
          <img
            src={heroImage}
            alt="A morning batch of laminated croissants at Maison Beurre"
            className="absolute inset-0 w-full h-full object-cover"
            fetchPriority="high"
          />
        </div>
        {/* Warm tone tint */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(42,30,21,0.30) 0%, rgba(42,30,21,0.10) 35%, rgba(42,30,21,0.60) 85%, rgba(42,30,21,0.90) 100%)",
          }}
        />
        {/* warm peach color overlay */}
        <div
          className="absolute inset-0 mix-blend-soft-light"
          style={{
            background:
              "radial-gradient(ellipse at 70% 30%, rgba(232, 184, 122, 0.45), transparent 60%)",
          }}
        />
      </motion.div>

      {/* Overlay text — HO3 bottom-anchored, parallax up on scroll */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end z-10"
        style={{ y: textY, opacity: overlayOpacity }}
      >
        <div className="container-tight pb-16 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.7 }}
            className="eyebrow text-peach mb-6"
          >
            {siteConfig.hero.eyebrow}
          </motion.div>

          {/* E2 entrance: word-by-word rise */}
          <h1 className="display-hero text-cream max-w-[16ch] text-balance leading-[0.92]">
            {siteConfig.hero.h1.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    delay: 0.4 + i * 0.15,
                    duration: 1.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block italic"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.7 }}
            className="copy-lead text-cream/85 max-w-xl mt-8"
          >
            {siteConfig.hero.subhead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <MagneticButton
              as="a"
              href={siteConfig.hero.primaryCta.href}
              className="btn-primary bg-cream text-stone hover:bg-peach"
            >
              {siteConfig.hero.primaryCta.label}
            </MagneticButton>
            <Link
              href={siteConfig.hero.secondaryCta.href}
              className="text-cream/85 text-xs uppercase tracking-[0.3em] border-b border-cream/40 pb-1 hover:text-peach hover:border-peach transition-colors"
            >
              {siteConfig.hero.secondaryCta.label} →
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 2.0, duration: 1 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-cream/60 text-[10px] uppercase tracking-[0.4em]"
      >
        <span className="block animate-bounce">Scroll</span>
      </motion.div>
    </section>
  );
}
