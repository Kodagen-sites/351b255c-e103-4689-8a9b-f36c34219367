"use client";

import { siteConfig } from "@/content/site-config";
import { AddToCart } from "@/components/cart/AddToCart";
import { FadeUp, StaggerChildren, CardTiltLayer } from "@/components/motion";
import { useCart } from "@/components/cart/CartContext";
import assetManifest from "@/content/asset-manifest.json";

/**
 * FP1-ish — inline-buy cards. Used on homepage AND services page.
 * Real bakery menu items, real prices, cart-wired.
 */
export function FeaturedProducts() {
  const { formatPrice } = useCart();

  return (
    <section id="order" className="section-pad" style={{ background: "var(--bg-primary)" }}>
      <div className="container-tight">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <FadeUp>
            <div className="eyebrow mb-4">Order ahead — pick up at the bell</div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="display-section text-stone text-balance">
              Six of our staples, ready for pickup.
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-bark/75 mt-5 leading-relaxed">
              Order online, pay in store. Pickup window: 8am-noon, Tuesday through Sunday.
            </p>
          </FadeUp>
        </div>

        <StaggerChildren staggerDelay={0.06} className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {siteConfig.products.map((p) => {
            const img = assetManifest.images[p.imageSlot as keyof typeof assetManifest.images] as string | undefined;
            return (
              <CardTiltLayer key={p.id}>
                <article className="group bg-cream rounded-sm overflow-hidden border border-stone/8 transition-shadow hover:shadow-xl hover:shadow-stone/10 h-full flex flex-col">
                  <div className="relative aspect-square overflow-hidden bg-bg">
                    {img && (
                      <img
                        src={img}
                        alt={p.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    )}
                  </div>
                  <div className="p-4 lg:p-5 flex-1 flex flex-col">
                    <h3 className="font-display text-lg lg:text-xl text-stone leading-tight mb-1">
                      {p.name}
                    </h3>
                    <p className="text-xs text-bark/65 leading-snug mb-4 flex-1">
                      {p.shortDescription}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-auto">
                      <span className="font-mono text-sm text-stone">
                        {formatPrice(p.priceCents)}
                      </span>
                      <AddToCart
                        product={{
                          id: p.id,
                          name: p.name,
                          priceCents: p.priceCents,
                          imageUrl: img,
                          href: `/services#${p.category}`,
                        }}
                        className="text-[10px] uppercase tracking-[0.25em] bg-stone text-cream py-2 px-3.5 rounded-full hover:bg-terracotta transition-colors"
                      >
                        Add
                      </AddToCart>
                    </div>
                  </div>
                </article>
              </CardTiltLayer>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
