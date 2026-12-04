"use client";

import { useMemo } from "react";
import { useBag } from "@/stores/bag";
import { useHydrated } from "./use-hydrated";
import { itemCountOf, resolveBag } from "@/lib/pricing";

/** Bag entries re-resolved against the catalogue, empty until hydrated. */
export function useResolvedBag() {
  const hydrated = useHydrated();
  const entries = useBag((s) => s.entries);
  return useMemo(() => {
    const { lines, issues } = resolveBag(hydrated ? entries : []);
    return { hydrated, lines, issues, count: itemCountOf(lines) };
  }, [entries, hydrated]);
}
