"use client";

import Link from "next/link";

/**
 * CV8 — Sticker card. Slight random rotation, soft drop shadow, peeling
 * corner. Counter-rotates flat on hover. Works on warm pastel backgrounds.
 */

type Service = {
  slug: string;
  name: string;
  description: string;
  tagline?: string;
};

type Props = {
  service: Service;
  index: number;
  imageSrc?: string;
  iconLabel?: string;
};

const ROTATIONS = [-2.4, 1.8, -1.2, 2.6];

export default function ServiceCardV8({ service, index, imageSrc, iconLabel }: Props) {
  const rot = ROTATIONS[(index ?? 0) % ROTATIONS.length];

  return (
    <div className="relative" style={{ transform: `rotate(${rot}deg)` }}>
      <Link
        href={`/services#${service.slug}`}
        className="group relative block h-full transition-transform duration-300 ease-out hover:rotate-0 hover:scale-[1.02]"
        style={{
          background: "#fdf6ea",
          color: "#3d2c1f",
          boxShadow:
            "0 18px 40px -12px rgba(61,44,31,0.22), 0 4px 8px -2px rgba(61,44,31,0.10)",
          borderRadius: "6px",
          transformOrigin: "center",
          transform: `rotate(${-rot}deg)`,
          transformBox: "fill-box",
        }}
      >
        <div
          aria-hidden
          className="absolute top-0 right-0 w-6 h-6 pointer-events-none"
          style={{
            background:
              "linear-gradient(225deg, rgba(61,44,31,0.15) 0%, rgba(61,44,31,0.05) 40%, transparent 50%)",
            borderTopRightRadius: "6px",
          }}
        />

        {imageSrc && (
          <div
            className="relative aspect-[4/3] overflow-hidden"
            style={{
              borderTopLeftRadius: "6px",
              borderTopRightRadius: "6px",
              borderBottom: "1px solid rgba(61,44,31,0.08)",
            }}
          >
            <img
              src={imageSrc}
              alt={service.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        )}

        <div className="p-5 md:p-6">
          <div
            className="inline-block font-mono text-[9px] tracking-[0.25em] uppercase mb-3 px-2 py-1"
            style={{
              background: "rgba(177,107,63,0.15)",
              color: "#b16b3f",
              borderRadius: "3px",
            }}
          >
            {iconLabel ?? "Service"}
          </div>
          <h3
            className="font-display text-2xl md:text-3xl leading-tight mb-2"
            style={{ color: "#3d2c1f" }}
          >
            {service.name}
          </h3>
          {service.tagline && (
            <p
              className="font-display italic text-base mb-3"
              style={{ color: "rgba(61,44,31,0.65)" }}
            >
              {service.tagline}
            </p>
          )}
          <p
            className="text-sm leading-relaxed mb-4 line-clamp-4"
            style={{ color: "rgba(61,44,31,0.75)" }}
          >
            {service.description}
          </p>
          <div
            className="font-mono text-[10px] tracking-[0.2em] uppercase transition-colors group-hover:text-stone"
            style={{ color: "#b16b3f" }}
          >
            Read more →
          </div>
        </div>
      </Link>
    </div>
  );
}
