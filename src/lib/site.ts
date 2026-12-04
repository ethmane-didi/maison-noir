function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000");
  return raw.replace(/\/+$/, "");
}

export const siteConfig = {
  name: "MAISON NOIR",
  shortName: "Maison Noir",
  url: resolveSiteUrl(),
  tagline: "The invisible signature.",
  description:
    "MAISON NOIR is a fictional independent fragrance house composing gender-neutral eaux de parfum inspired by memories, emotions and places. A portfolio concept: no real products are sold.",
  locale: "en_GB",
  disclaimer:
    "MAISON NOIR is a fictional portfolio concept. Products, prices and orders are illustrative; no payment is taken and nothing is shipped.",
} as const;

export const primaryNav = [
  { href: "/collection", label: "Collection" },
  { href: "/our-maison", label: "Our Maison" },
  { href: "/journal", label: "Journal" },
] as const;

export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Shared customer-care copy (illustrative terms for the demonstration). */
export const customerCare = {
  delivery: [
    "Complimentary standard delivery on orders over €150; otherwise €8.",
    "Express delivery, next working day, €18.",
    "Collection from the atelier by appointment, without charge.",
  ],
  returns: [
    "Unopened fragrances may be returned within 30 days.",
    "Every order includes two complimentary samples so you can try before opening.",
  ],
  contact: "atelier@maison-noir.example",
} as const;
