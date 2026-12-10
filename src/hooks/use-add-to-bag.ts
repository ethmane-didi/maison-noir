"use client";

import { useCallback } from "react";
import { useBag } from "@/stores/bag";
import { useUi } from "@/stores/ui";
import { MAX_QUANTITY } from "@/lib/pricing";
import type { Product, ProductSize } from "@/lib/products";

/**
 * Adds a variant to the bag and confirms what actually happened: the notice
 * reports the quantity added after the MAX_QUANTITY cap, or explains the cap
 * when nothing more fits.
 */
export function useAddToBag() {
  const add = useBag((s) => s.add);
  const notify = useUi((s) => s.notify);
  return useCallback(
    (product: Product, size: ProductSize, quantity = 1) => {
      const added = add(product.id, size.id, quantity);
      if (added > 0) {
        notify({ kind: "bag", productId: product.id, sizeId: size.id, quantity: added });
      } else {
        notify({
          kind: "message",
          title: "Already in your bag.",
          body: `Your bag holds the maximum of ${MAX_QUANTITY} × ${product.name}, ${size.label}.`,
        });
      }
    },
    [add, notify],
  );
}
