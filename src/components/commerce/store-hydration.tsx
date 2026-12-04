"use client";

import { useEffect } from "react";
import { useBag } from "@/stores/bag";
import { useWishlist } from "@/stores/wishlist";

/** Restores persisted bag and wishlist after hydration, and keeps tabs in sync. */
export function StoreHydration() {
  useEffect(() => {
    void useBag.persist.rehydrate();
    void useWishlist.persist.rehydrate();
    const onStorage = (event: StorageEvent) => {
      if (event.key === "maison-noir-bag") void useBag.persist.rehydrate();
      if (event.key === "maison-noir-wishlist") void useWishlist.persist.rehydrate();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  return null;
}
