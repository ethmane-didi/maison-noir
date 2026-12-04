import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";
import { ARTICLES } from "@/lib/journal";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/collection", "/our-maison", "/journal", "/fragrance-finder"].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...PRODUCTS.map((p) => ({ url: absoluteUrl(`/products/${p.slug}`), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...ARTICLES.map((a) => ({ url: absoluteUrl(`/journal/${a.slug}`), lastModified: a.date, priority: 0.6 })),
  ];
}
