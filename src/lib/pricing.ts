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

export type BagIssue = {
  key: string;
  message: string;
};

/**
 * Re-resolve stored bag entries against the live catalogue. Prices are
 * never trusted from storage: unknown products are dropped, sold-out
 * variants are reported and quantities are clamped.
 */
export function resolveBag(entries: BagEntry[]): { lines: ResolvedLine[]; issues: BagIssue[] } {
  const lines: ResolvedLine[] = [];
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
  return { lines, issues };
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

export type Totals = {
  subtotal: number;
  shipping: number;
  total: number;
  /** VAT is included in all prices; shown for transparency only. */
  includedVat: number;
};

export const VAT_RATE = 0.2;

export function totalsFor(lines: ResolvedLine[], optionId: DeliveryOptionId = "standard"): Totals {
  const subtotal = subtotalOf(lines);
  const shipping = shippingFor(subtotal, optionId);
  const total = subtotal + shipping;
  const includedVat = Math.round((total - total / (1 + VAT_RATE)) * 100) / 100;
  return { subtotal, shipping, total, includedVat };
}

export function formatVat(amount: number): string {
  return new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(amount);
}
