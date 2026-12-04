import { getDisplayPrice, PRODUCTS, SCENT_FAMILIES, type Product, type ScentFamily } from "./products";

export type PriceBand = "under-100" | "100-140" | "over-140";
export type SortKey = "featured" | "price-asc" | "price-desc" | "name";

export const PRICE_BANDS: { id: PriceBand; label: string; test: (price: number) => boolean }[] = [
  { id: "under-100", label: "Under €100", test: (p) => p < 100 },
  { id: "100-140", label: "€100 – €140", test: (p) => p >= 100 && p <= 140 },
  { id: "over-140", label: "Over €140", test: (p) => p > 140 },
];

export const SORTS: { id: SortKey; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price, low to high" },
  { id: "price-desc", label: "Price, high to low" },
  { id: "name", label: "Name, A to Z" },
];

export type CollectionState = { families: ScentFamily[]; price: PriceBand | null; sort: SortKey };

const FAMILY_IDS = new Set(SCENT_FAMILIES.map((f) => f.id));

/** Parse untrusted URL parameters into a valid state; unknown values are ignored. */
export function parseCollectionParams(params: URLSearchParams): CollectionState {
  const families = (params.get("family") ?? "")
    .split(",")
    .filter((f): f is ScentFamily => FAMILY_IDS.has(f as ScentFamily));
  const priceParam = params.get("price");
  const price = PRICE_BANDS.some((b) => b.id === priceParam) ? (priceParam as PriceBand) : null;
  const sortParam = params.get("sort");
  const sort = SORTS.some((s) => s.id === sortParam) ? (sortParam as SortKey) : "featured";
  return { families: Array.from(new Set(families)), price, sort };
}

export function serialiseCollectionState(state: CollectionState): string {
  const params = new URLSearchParams();
  if (state.families.length) params.set("family", state.families.join(","));
  if (state.price) params.set("price", state.price);
  if (state.sort !== "featured") params.set("sort", state.sort);
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export function applyCollection(state: CollectionState, products: Product[] = PRODUCTS): Product[] {
  const band = PRICE_BANDS.find((b) => b.id === state.price);
  const filtered = products.filter(
    (p) =>
      (state.families.length === 0 || p.families.some((f) => state.families.includes(f))) &&
      (!band || band.test(getDisplayPrice(p))),
  );
  const sorted = [...filtered];
  if (state.sort === "price-asc") sorted.sort((a, b) => getDisplayPrice(a) - getDisplayPrice(b));
  if (state.sort === "price-desc") sorted.sort((a, b) => getDisplayPrice(b) - getDisplayPrice(a));
  if (state.sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name, "fr"));
  return sorted;
}

export function activeFilterCount(state: CollectionState): number {
  return state.families.length + (state.price ? 1 : 0);
}
