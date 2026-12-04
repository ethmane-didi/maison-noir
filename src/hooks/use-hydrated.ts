"use client";

import { useSyncExternalStore } from "react";
import { useBag } from "@/stores/bag";
import { useWishlist } from "@/stores/wishlist";

function subscribe(callback: () => void) {
  const unsubBag = useBag.persist.onFinishHydration(callback);
  const unsubWish = useWishlist.persist.onFinishHydration(callback);
  return () => {
    unsubBag();
    unsubWish();
  };
}

const getSnapshot = () => useBag.persist.hasHydrated() && useWishlist.persist.hasHydrated();
const getServerSnapshot = () => false;

/**
 * True once persisted shopping state has been restored on the client.
 * Server render and the first client render both see `false`, so persisted
 * counts never cause a hydration mismatch.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
