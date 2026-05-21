"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string | React.ReactNode;
  image: string;
  intro?: string;
};

/**
 * Inner-page full-bleed hero. Photographic still + parallax.
 */
export function PageHero({ eyebrow, title, image, intro }: Props) {
  return (
    <section className="relative h-[68vh] min-h-[480px] w-full overflow-hidden bg-stone">
      <motion.img
        src={image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-chocolate/55 via-chocolate/30 to-chocolate/85" />
      <div className="absolute inset-0 flex items-end">
        <div className="container-tight pb-14 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="eyebrow text-peach mb-6"
          >
            {eyebrow}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9 }}
            className="display-section lg:display-hero text-cream max-w-[16ch] text-balance leading-[0.95]"
          >
            {title}
          </motion.h1>
          {intro && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.7 }}
              className="copy-lead text-cream/85 max-w-xl mt-7"
            >
              {intro}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
