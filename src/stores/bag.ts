"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { clampQuantity, MAX_QUANTITY, variantKey, type BagEntry } from "@/lib/pricing";

type BagState = {
  entries: BagEntry[];
  /** Adds a variant; an existing variant has its quantity increased instead. */
  add: (productId: string, sizeId: string, quantity?: number) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  replace: (entries: BagEntry[]) => void;
  clear: () => void;
};

export const useBag = create<BagState>()(
  persist(
    (set) => ({
      entries: [],
      add: (productId, sizeId, quantity = 1) =>
        set((state) => {
          const key = variantKey(productId, sizeId);
          const existing = state.entries.find((e) => variantKey(e.productId, e.sizeId) === key);
          if (existing) {
            return {
              entries: state.entries.map((e) =>
                e === existing
                  ? { ...e, quantity: Math.min(MAX_QUANTITY, e.quantity + clampQuantity(quantity)) }
                  : e,
              ),
            };
          }
          return {
            entries: [...state.entries, { productId, sizeId, quantity: clampQuantity(quantity) }],
          };
        }),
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
      skipHydration: true,
    },
  ),
);
