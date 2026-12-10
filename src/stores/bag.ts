"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { clampQuantity, MAX_QUANTITY, sanitizeEntries, variantKey, type BagEntry } from "@/lib/pricing";

type BagState = {
  entries: BagEntry[];
  /**
   * Adds a variant; an existing variant has its quantity increased instead.
   * Returns the quantity actually added, which is less than requested (or 0)
   * when the variant reaches MAX_QUANTITY.
   */
  add: (productId: string, sizeId: string, quantity?: number) => number;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  replace: (entries: BagEntry[]) => void;
  clear: () => void;
};

export const useBag = create<BagState>()(
  persist(
    (set, get) => ({
      entries: [],
      add: (productId, sizeId, quantity = 1) => {
        const key = variantKey(productId, sizeId);
        const entries = get().entries;
        const existing = entries.find((e) => variantKey(e.productId, e.sizeId) === key);
        const current = existing?.quantity ?? 0;
        const next = Math.min(MAX_QUANTITY, current + clampQuantity(quantity));
        if (next === current) return 0;
        set({
          entries: existing
            ? entries.map((e) => (e === existing ? { ...e, quantity: next } : e))
            : [...entries, { productId, sizeId, quantity: next }],
        });
        return next - current;
      },
      setQuantity: (key, quantity) =>
        set((state) => ({
          entries: state.entries.map((e) =>
            variantKey(e.productId, e.sizeId) === key ? { ...e, quantity: clampQuantity(quantity) } : e,
          ),
        })),
      remove: (key) =>
        set((state) => ({
          entries: state.entries.filter((e) => variantKey(e.productId, e.sizeId) !== key),
        })),
      replace: (entries) => set({ entries }),
      clear: () => set({ entries: [] }),
    }),
    {
      name: "maison-noir-bag",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Only product references and quantities are stored; prices are always
      // re-read from the catalogue.
      partialize: (state) => ({ entries: state.entries }),
      // Storage is untrusted: never let a corrupt or edited value replace the entries array.
      // A missing key (nothing stored yet, or cleared elsewhere) keeps the in-memory bag, as before.
      merge: (persisted, current) =>
        persisted == null
          ? current
          : { ...current, entries: sanitizeEntries((persisted as { entries?: unknown }).entries) },
      skipHydration: true,
    },
  ),
);
