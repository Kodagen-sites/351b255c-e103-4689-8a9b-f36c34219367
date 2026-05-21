"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/content/site-config";
import { NAV_LINKS } from "./nav-links";
import { useScrollState } from "./hooks";
import { CartIcon } from "@/components/cart/CartIcon";

/**
 * Header — TRANSPARENT GHOST (light variant)
 * Logo + CTA blend with hero; backdrop appears on scroll.
 */
export default function HeaderTransparentGhost() {
  const scrolled = useScrollState(60);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const showChrome = scrolled || !isHome;

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          showChrome
            ? "bg-cream/85 backdrop-blur-xl border-b border-stone/8"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-10 py-5 md:py-6">
          <Link
            href="/"
            className={`font-display text-lg md:text-xl tracking-tight transition-colors ${
              showChrome ? "text-stone" : "text-cream drop-shadow-lg"
            }`}
          >
            {siteConfig.company.name}
          </Link>

          {showChrome && (
            <nav className="hidden md:flex gap-10 text-[11px] uppercase tracking-[0.25em] text-stone/80">
              {NAV_LINKS.slice(1).map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`transition-colors ${
                      active ? "text-terracotta" : "hover:text-stone"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          )}

          <div className="flex items-center gap-4">
            <CartIcon
              className={
                showChrome ? "text-stone hover:text-terracotta" : "text-cream hover:text-peach drop-shadow"
              }
              iconSize={18}
            />
            <Link
              href="/contact"
              className={`hidden md:inline-flex text-xs uppercase tracking-[0.2em] border-b pb-0.5 transition-colors ${
                showChrome
                  ? "text-stone border-stone/30 hover:border-terracotta hover:text-terracotta"
                  : "text-cream border-cream/50 hover:border-peach hover:text-peach drop-shadow"
              }`}
            >
              Visit →
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className={`md:hidden ${showChrome ? "text-stone" : "text-cream drop-shadow"}`}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && <MobileOverlay onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function MobileOverlay({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-50 bg-stone md:hidden"
    >
      <div className="flex items-center justify-between p-6">
        <div className="font-display text-lg text-cream">{siteConfig.company.name}</div>
        <button onClick={onClose} className="text-cream" aria-label="Close menu">
          <X size={22} />
        </button>
      </div>
      <ul className="flex flex-col gap-6 p-6">
        {NAV_LINKS.map((link, i) => (
          <motion.li
            key={link.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06 }}
          >
            <Link
              href={link.href}
              onClick={onClose}
              className="font-display text-4xl text-cream hover:text-peach transition-colors"
            >
              {link.label}
            </Link>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
