"use client";

import Link from "next/link";
import { Instagram, Music, Heart } from "lucide-react";
import { siteConfig } from "@/content/site-config";

/**
 * FT2 — Asymmetric Editorial footer.
 * Massive brand statement left, columns of links right, CTA strip top.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const s = siteConfig.socials;

  return (
    <footer className="relative bg-stone text-cream/85 mt-20">
      {/* CTA Strip */}
      <div className="border-b border-cream/10">
        <div className="container-tight section-pad text-center">
          <div className="eyebrow text-peach/90 mb-4">{siteConfig.footer.ctaHeadline}</div>
          <h3 className="display-section text-cream max-w-3xl mx-auto text-balance mb-8">
            Order ahead.<br />
            Pick up at the bell.
          </h3>
          <Link href="/services" className="btn-primary bg-cream text-stone hover:bg-peach">
            Browse the Counter
          </Link>
        </div>
      </div>

      {/* Body */}
      <div className="container-tight pt-20 pb-12 grid lg:grid-cols-[1.4fr_1fr] gap-16 lg:gap-24">
        {/* Brand statement */}
        <div>
          <Link href="/" className="font-display text-4xl lg:text-5xl text-cream block mb-8">
            {siteConfig.company.full}
          </Link>
          <p className="copy-lead text-cream/75 max-w-md">
            {siteConfig.footer.brandStatement}
          </p>

          <div className="mt-10 flex items-center gap-5">
            {s.instagram && (
              <a href={s.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"
                 className="text-cream/70 hover:text-peach transition-colors">
                <Instagram size={18} />
              </a>
            )}
            {s.tiktok && (
              <a href={s.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"
                 className="text-cream/70 hover:text-peach transition-colors">
                <Music size={18} />
              </a>
            )}
            {s.pinterest && (
              <a href={s.pinterest} target="_blank" rel="noreferrer" aria-label="Pinterest"
                 className="text-cream/70 hover:text-peach transition-colors">
                <Heart size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 gap-10 text-sm">
          <div>
            <div className="eyebrow text-peach/80 mb-5">The Bakery</div>
            <ul className="space-y-3 text-cream/75">
              <li><Link href="/services" className="hover:text-cream transition-colors">The Counter</Link></li>
              <li><Link href="/about" className="hover:text-cream transition-colors">About Camille</Link></li>
              <li><Link href="/contact" className="hover:text-cream transition-colors">Visit</Link></li>
              <li><Link href="/checkout" className="hover:text-cream transition-colors">Order pickup</Link></li>
            </ul>
          </div>
          <div>
            <div className="eyebrow text-peach/80 mb-5">Find Us</div>
            <ul className="space-y-3 text-cream/75 leading-relaxed">
              <li>{siteConfig.contact.address.line1}</li>
              <li>{siteConfig.contact.address.line2}, {siteConfig.contact.address.city}</li>
              <li>{siteConfig.contact.address.state} {siteConfig.contact.address.postcode}</li>
              <li className="pt-2"><a href={`mailto:${siteConfig.contact.email}`} className="hover:text-cream transition-colors">{siteConfig.contact.email}</a></li>
              <li><a href={`tel:${siteConfig.contact.phone}`} className="hover:text-cream transition-colors">{siteConfig.contact.phone}</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="container-tight py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/55">
          <div>© {year} {siteConfig.company.full}. All rights reserved.</div>
          <div className="flex items-center gap-6">
            {siteConfig.legal.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-cream transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
