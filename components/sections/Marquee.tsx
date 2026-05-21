"use client";

import { Marquee } from "@/components/motion";

const PHRASES = [
  "72-hour ferment",
  "Beurre d'Isigny AOC",
  "Brooklyn, NY",
  "Out by noon Saturdays",
  "No shortcuts",
  "Closed Mondays",
  "Three-day sourdough",
  "Trained at Ferrandi Paris",
];

/**
 * Editorial marquee strip — break between sections.
 */
export function MarqueeStrip() {
  return (
    <div
      className="border-y border-stone/15 overflow-hidden py-6 lg:py-8"
      style={{ background: "var(--bg-secondary)" }}
    >
      <Marquee speed={50}>
        <div className="flex items-center gap-12 mr-12 whitespace-nowrap">
          {PHRASES.map((p, i) => (
            <span key={i} className="font-display italic text-3xl lg:text-5xl text-stone/85 flex items-center gap-12">
              <span>{p}</span>
              <span className="text-terracotta">·</span>
            </span>
          ))}
        </div>
      </Marquee>
    </div>
  );
}
