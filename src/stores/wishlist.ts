"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type WishlistState = {
  slugs: string[];
  toggle: (slug: string) => boolean;
  remove: (slug: string) => void;
};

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
      skipHydration: true,
    },
  ),
);
