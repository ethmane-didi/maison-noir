"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getProduct } from "@/lib/products";

type WishlistState = {
  slugs: string[];
  toggle: (slug: string) => boolean;
  remove: (slug: string) => void;
};

/** Keep only known product slugs, once each, from an untrusted stored value. */
function sanitizeSlugs(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const slugs = value.filter((s): s is string => typeof s === "string" && Boolean(getProduct(s)));
  return [...new Set(slugs)];
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      slugs: [],
      /** Returns true when the fragrance is now saved. */
      toggle: (slug) => {
        const saved = get().slugs.includes(slug);
        set({ slugs: saved ? get().slugs.filter((s) => s !== slug) : [...get().slugs, slug] });
        return !saved;
      },
      remove: (slug) => set({ slugs: get().slugs.filter((s) => s !== slug) }),
    }),
    {
      name: "maison-noir-wishlist",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      merge: (persisted, current) =>
        persisted == null ? current : { ...current, slugs: sanitizeSlugs((persisted as { slugs?: unknown }).slugs) },
      skipHydration: true,
    },
  ),
);
