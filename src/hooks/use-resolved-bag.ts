"use client";

import { useMemo } from "react";
import { useBag } from "@/stores/bag";
import { useHydrated } from "./use-hydrated";
import { itemCountOf, resolveBag } from "@/lib/pricing";

/** Bag entries re-resolved against the catalogue (payable lines plus sold-out ones), empty until hydrated. */
export function useResolvedBag() {
  const hydrated = useHydrated();
  const entries = useBag((s) => s.entries);
  return useMemo(() => {
    const { lines, unavailable, issues } = resolveBag(hydrated ? entries : []);
    // `count` covers payable lines only; unavailable lines are listed separately.
    return { hydrated, lines, unavailable, issues, count: itemCountOf(lines) };
  }, [entries, hydrated]);
}
