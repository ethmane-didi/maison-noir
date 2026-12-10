import {
  getProduct,
  getProductById,
  getSize,
  type Product,
  type ProductSize,
} from "./products";

/** All amounts are whole euros. The demonstration never handles cents. */

export const MAX_QUANTITY = 10;
export const FREE_SHIPPING_THRESHOLD = 150;

export type DeliveryOptionId = "standard" | "express" | "atelier";

export type DeliveryOption = {
  id: DeliveryOptionId;
  label: string;
  timing: string;
  price: number;
  /** Standard delivery becomes complimentary above the threshold. */
  freeAboveThreshold: boolean;
};

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: "standard",
    label: "Standard delivery",
    timing: "3–5 working days, carbon-neutral",
    price: 8,
    freeAboveThreshold: true,
  },
  {
    id: "express",
    label: "Express delivery",
    timing: "Next working day if ordered before 14:00",
    price: 18,
    freeAboveThreshold: false,
  },
  {
    id: "atelier",
    label: "Collect from the atelier",
    timing: "Ready within two working days, by appointment",
    price: 0,
    freeAboveThreshold: false,
  },
];

const euro = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return euro.format(amount);
}

export function variantKey(productId: string, sizeId: string): string {
  return `${productId}::${sizeId}`;
}

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)));
}

export type BagEntry = { productId: string; sizeId: string; quantity: number };

export type ResolvedLine = {
  key: string;
  product: Product;
  size: ProductSize;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

/** A stored variant that cannot be bought right now. Shown in the bag, never priced or submitted. */
export type UnavailableLine = {
  key: string;
  product: Product;
  size: ProductSize;
  quantity: number;
};

export type BagIssue = {
  key: string;
  message: string;
};

/**
 * Re-resolve stored bag entries against the live catalogue. Prices are
 * never trusted from storage: unknown products are dropped, sold-out
 * variants are returned as unpriced `unavailable` lines (and reported) and
 * quantities are clamped. Only `lines` are payable.
 */
export function resolveBag(entries: BagEntry[]): {
  lines: ResolvedLine[];
  unavailable: UnavailableLine[];
  issues: BagIssue[];
} {
  const lines: ResolvedLine[] = [];
  const unavailable: UnavailableLine[] = [];
  const issues: BagIssue[] = [];

  for (const entry of entries) {
    const key = variantKey(entry.productId, entry.sizeId);
    const product = getProductByIdSafe(entry.productId);
    const size = product ? getSize(product, entry.sizeId) : undefined;
    if (!product || !size) {
      issues.push({ key, message: "An item is no longer part of the collection and was removed." });
      continue;
    }
    if (size.availability === "sold_out") {
      unavailable.push({ key, product, size, quantity: clampQuantity(entry.quantity) });
      issues.push({
        key,
        message: `${product.name} ${size.label} is currently sold out and cannot be included.`,
      });
      continue;
    }
    const quantity = clampQuantity(entry.quantity);
    lines.push({
      key,
      product,
      size,
      quantity,
      unitPrice: size.price,
      lineTotal: size.price * quantity,
    });
  }
  return { lines, unavailable, issues };
}

/**
 * Validate bag entries read back from storage, which may be stale, corrupt or
 * hand-edited. Malformed entries and products or sizes that no longer exist are
 * dropped, legacy slug references become ids, quantities are clamped and
 * duplicate variants are merged. Sold-out variants are kept: they are reported
 * by resolveBag and return once restocked.
 */
export function sanitizeEntries(value: unknown): BagEntry[] {
  if (!Array.isArray(value)) return [];
  const merged = new Map<string, BagEntry>();
  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const { productId, sizeId, quantity } = raw as Record<string, unknown>;
    if (typeof productId !== "string" || typeof sizeId !== "string") continue;
    const product = getProductByIdSafe(productId);
    if (!product || !getSize(product, sizeId)) continue;
    const key = variantKey(product.id, sizeId);
    const amount = clampQuantity(typeof quantity === "number" ? quantity : Number.NaN);
    const existing = merged.get(key);
    merged.set(key, {
      productId: product.id,
      sizeId,
      quantity: existing ? Math.min(MAX_QUANTITY, existing.quantity + amount) : amount,
    });
  }
  return [...merged.values()];
}

/** Accept slugs as well as ids so older stored bags still resolve. */
function getProductByIdSafe(id: string): Product | undefined {
  return getProductById(id) ?? getProduct(id);
}

export function subtotalOf(lines: ResolvedLine[]): number {
  return lines.reduce((sum, line) => sum + line.lineTotal, 0);
}

export function itemCountOf(entries: { quantity: number }[]): number {
  return entries.reduce((sum, e) => sum + e.quantity, 0);
}

export function shippingFor(subtotal: number, optionId: DeliveryOptionId = "standard"): number {
  if (subtotal <= 0) return 0;
  const option = DELIVERY_OPTIONS.find((o) => o.id === optionId) ?? DELIVERY_OPTIONS[0];
  if (option.freeAboveThreshold && subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return option.price;
}

/** VAT is included in all prices. */
export type Totals = {
  subtotal: number;
  shipping: number;
  total: number;
};

export function totalsFor(lines: ResolvedLine[], optionId: DeliveryOptionId = "standard"): Totals {
  const subtotal = subtotalOf(lines);
  const shipping = shippingFor(subtotal, optionId);
  return { subtotal, shipping, total: subtotal + shipping };
}
