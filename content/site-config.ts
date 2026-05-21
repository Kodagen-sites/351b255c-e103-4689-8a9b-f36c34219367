/**
 * Generation fingerprint — Maison Beurre Pâtisserie
 *   archetype: G (Structured Hybrid) — premium tier with T1 video hero
 *   style:     S3 (Soft Pastel Wellness) — terracotta-cream variant
 *   voice:     V5 (Restaurant/Hospitality Warm)
 *   reason:    Multi-product French pâtisserie with founder focus; warm
 *              artisanal personality. Archetype G fits restaurants/retail;
 *              S3 cream/peach/terracotta is the canonical pâtisserie palette.
 */
export const siteConfig = {
  slug: "maison-beurre",
  templateId: "patisserie-v1",
  industry: "food_retail",
  currency: "USD",
  headerVariant: "transparent-ghost" as const,
  cartVariant: "C2" as const,

  company: {
    name: "Maison Beurre",
    full: "Maison Beurre Pâtisserie",
    tagline: "Butter. Patience. Brooklyn.",
    description:
      "A small Brooklyn pâtisserie working in the French tradition. Hand-laminated viennoiserie, hand-piped tarts, and breads that take three days.",
    founded: "2019",
    location: "Brooklyn, NY",
  },

  contact: {
    email: "bonjour@maisonbeurre.shop",
    phone: "+1 (718) 555-0142",
    address: {
      line1: "184 Bedford Avenue",
      line2: "Williamsburg",
      city: "Brooklyn",
      state: "NY",
      postcode: "11211",
      country: "USA",
    },
    hours: [
      { day: "Tuesday – Friday", time: "7:00 – 18:00" },
      { day: "Saturday", time: "8:00 – 19:00" },
      { day: "Sunday", time: "8:00 – 16:00" },
      { day: "Monday", time: "Closed — pastry kitchen day" },
    ],
    mapUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=-73.965,40.715,-73.955,40.722&layer=mapnik&marker=40.7185,-73.96",
  },

  socials: {
    instagram: "https://instagram.com/maisonbeurre",
    facebook: "",
    linkedin: "",
    x: "",
    youtube: "",
    tiktok: "https://tiktok.com/@maisonbeurre",
    threads: "",
    pinterest: "https://pinterest.com/maisonbeurre",
    whatsapp: "",
  },

  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],

  hero: {
    eyebrow: "Brooklyn, NY · est. 2019",
    h1: ["Butter,", "patience,", "Brooklyn."],
    subhead:
      "A pâtisserie that ferments slow, laminates by hand, and refuses to open Mondays.",
    primaryCta: { label: "Browse the Counter", href: "/services" },
    secondaryCta: { label: "Visit the shop", href: "/contact" },
  },

  valueProp: {
    eyebrow: "Our quiet stubborn convictions",
    h2: "Four convictions we won't compromise.",
    body: "We learned in Paris. We bake in Brooklyn. The grammar is the same: cold butter, slow time, French flour, no shortcuts. What you taste is what we won't shortcut.",
  },

  services: [
    {
      slug: "patisserie",
      name: "The Pâtisserie",
      tagline: "Cakes, tarts & macarons",
      description:
        "Tarte au citron, Paris-Brest, opera cake, dark chocolate mousse, the macaron in eleven flavours. Built daily in the back; never shipped, never frozen.",
      imageSlot: "service-patisserie",
      iconLabel: "01",
    },
    {
      slug: "viennoiserie",
      name: "Viennoiserie & Croissants",
      tagline: "Hand-laminated, 72-hour ferment",
      description:
        "Plain, almond, pistache, pain au chocolat. We laminate with Beurre d'Isigny. Out of the oven at 7am. Gone by noon on Saturdays.",
      imageSlot: "service-viennoiserie",
      iconLabel: "02",
    },
    {
      slug: "custom-cakes",
      name: "Custom Celebration Cakes",
      tagline: "Birthdays, weddings, namedays",
      description:
        "Two-week lead time. We sit with you for an hour, ask the wrong questions, then build the cake you didn't know you wanted. From naked layer cakes to architectural croquembouches.",
      imageSlot: "service-custom",
      iconLabel: "03",
    },
    {
      slug: "breads",
      name: "Artisan Breads & Sourdough",
      tagline: "Levain, baguettes, country loaves",
      description:
        "Country sourdough, baguette tradition, pain de mie, fougasse. Three-day ferment, woodfire deck oven, the loaf you set down on the table whole.",
      imageSlot: "service-breads",
      iconLabel: "04",
    },
  ],

  // The featured "products" the cart cares about. These are the items
  // customers can pre-order for in-store pickup. Real bakery menu items
  // priced for a Brooklyn premium pâtisserie.
  products: [
    {
      id: "croissant-classic",
      slug: "croissant-classic",
      name: "Classic Croissant",
      shortDescription: "Hand-laminated, 72-hour ferment",
      priceCents: 525,
      imageSlot: "product-croissant",
      category: "viennoiserie",
    },
    {
      id: "pain-au-chocolat",
      slug: "pain-au-chocolat",
      name: "Pain au Chocolat",
      shortDescription: "Two batons of 70% Valrhona, in our croissant dough",
      priceCents: 625,
      imageSlot: "product-painchoc",
      category: "viennoiserie",
    },
    {
      id: "tarte-citron",
      slug: "tarte-citron",
      name: "Tarte au Citron",
      shortDescription: "Meyer lemon curd, torched Italian meringue",
      priceCents: 950,
      imageSlot: "product-tarte",
      category: "patisserie",
    },
    {
      id: "macarons-six",
      slug: "macarons-six",
      name: "Box of Six Macarons",
      shortDescription: "Pistache, framboise, café, vanille, chocolat, salé",
      priceCents: 2100,
      imageSlot: "product-macarons",
      category: "patisserie",
    },
    {
      id: "paris-brest",
      slug: "paris-brest",
      name: "Paris-Brest",
      shortDescription: "Choux ring, hazelnut praliné, caramelized noisettes",
      priceCents: 1100,
      imageSlot: "product-parisbrest",
      category: "patisserie",
    },
    {
      id: "country-loaf",
      slug: "country-loaf",
      name: "Country Sourdough Loaf",
      shortDescription: "Three-day ferment, woodfire deck oven, 1.2 kg",
      priceCents: 1450,
      imageSlot: "product-loaf",
      category: "breads",
    },
  ],

  founderStory: {
    eyebrow: "Behind the counter",
    h2: "Camille Lebrun · Chef Pâtissière",
    portraitSlot: "founder-portrait",
    body: [
      "Trained at Ferrandi Paris. Five years at Du Pain et des Idées under Christophe Vasseur. Came back to Brooklyn in 2019 with thirty kilos of Beurre d'Isigny in a suitcase, a starter named Henri (still alive), and a small storefront on Bedford.",
      "Maison Beurre is not a chain. We bake every morning, we close Mondays, we never freeze. The dough doesn't keep, and that is the entire idea.",
    ],
    timeline: [
      { year: "2014", label: "Diplôme Pâtisserie, Ferrandi Paris" },
      { year: "2015 – 2018", label: "Du Pain et des Idées, 10ème arrondissement" },
      { year: "2019", label: "Maison Beurre opens, 184 Bedford Avenue" },
      { year: "2022", label: "James Beard Foundation Bakery semifinalist" },
      { year: "2024", label: "New York Times '12 best pâtisseries in NYC'" },
    ],
  },

  benefits: {
    eyebrow: "How we work",
    h2: "The grammar of slow.",
    items: [
      {
        title: "French flour, Brooklyn water",
        body: "T55 and T65 from Moulins Bourgeois. NYC tap, soft and well-mineralized — pH that Paris bakers come here to study.",
      },
      {
        title: "72-hour ferment, every croissant",
        body: "Dough rests cold for three days. The laminator runs every morning at 4. We don't use proofers; we use time.",
      },
      {
        title: "Beurre d'Isigny, AOC",
        body: "82% fat, the only butter we laminate with. Imported direct. The line item on the receipt is what makes the layers shatter.",
      },
      {
        title: "Out by noon on Saturday",
        body: "We bake one batch. When it's gone, it's gone. We'd rather you come back tomorrow than sell you yesterday's bread.",
      },
    ],
  },

  testimonials: [
    {
      quote:
        "Closest thing to the 10ème I've found in New York. The pain au chocolat shatters, the way it should.",
      author: "The New York Times",
      role: "Food critic, March 2024",
    },
    {
      quote:
        "I drive 45 minutes for these croissants. My therapist knows.",
      author: "Sasha M.",
      role: "Regular since 2020",
    },
    {
      quote:
        "Camille is the real thing. The kind of pâtissière who'd rather throw out a tray than serve it imperfect.",
      author: "Eater NY",
      role: "Profile, Sept 2023",
    },
  ],

  cta: {
    eyebrow: "Come find us",
    h2: "The bell rings at seven.",
    body:
      "Open Tuesday through Sunday. The croissants come out at 7:00. We close Mondays so the kitchen can sleep.",
    primary: { label: "Browse the Counter", href: "/services" },
    secondary: { label: "Plan a visit", href: "/contact" },
    quote:
      "We don't ship. We don't deliver. We don't open Mondays. Everything else, we will gladly do.",
    quoteAttribution: "Camille Lebrun",
  },

  footer: {
    variant: "FT2" as const,
    brandStatement:
      "A small Brooklyn pâtisserie. French training, American zip code, three-day ferment. We bake every morning we're open.",
    ctaHeadline: "Order ahead for pickup",
  },

  seo: {
    siteUrl: "https://maisonbeurre.shop",
    titleTemplate: "%s · Maison Beurre Pâtisserie",
    defaultTitle: "Maison Beurre · Brooklyn Pâtisserie",
    description:
      "French pâtisserie in Williamsburg, Brooklyn. Hand-laminated croissants, tarts, custom cakes, sourdough. Three-day ferment, AOC butter, no shortcuts.",
    locale: "en_US",
  },
} as const;

export type SiteConfig = typeof siteConfig;
export type Service = SiteConfig["services"][number];
export type Product = SiteConfig["products"][number];
