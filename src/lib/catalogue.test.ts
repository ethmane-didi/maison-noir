import { describe, expect, it } from "vitest";
import { FRAGRANCES, PRODUCTS, getProduct, type ProductSlug } from "./products";
import { FINDER_QUESTIONS } from "./finder";
import { DELIVERY_OPTIONS, FREE_SHIPPING_THRESHOLD, formatPrice } from "./pricing";
import { customerCare } from "./site";

/** Catalogue invariants that the types alone cannot express. */
describe("catalogue integrity", () => {
  it.each(PRODUCTS.map((p) => [p.slug, p] as const))("%s has a default size that exists", (_slug, product) => {
    expect(product.sizes.map((s) => s.id)).toContain(product.defaultSizeId);
  });

  it.each(PRODUCTS.map((p) => [p.slug, p] as const))("%s only relates to real, other products", (_slug, product) => {
    for (const slug of product.related) {
      expect(getProduct(slug), slug).toBeDefined();
      expect(slug).not.toBe(product.slug);
    }
  });

  it("rejects unknown slugs at compile time", () => {
    // @ts-expect-error: "noir-absolut" is not a catalogue slug (checked by tsc, not at runtime)
    const typo: ProductSlug = "noir-absolut";
    expect(getProduct(typo)).toBeUndefined();
  });

  it("has unique ids and slugs", () => {
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(PRODUCTS.length);
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(PRODUCTS.length);
  });

  it("lets the fragrance finder recommend every fragrance", () => {
    const weighted = new Set(FINDER_QUESTIONS.flatMap((q) => q.options.flatMap((o) => Object.keys(o.weights))));
    for (const fragrance of FRAGRANCES) expect(weighted, fragrance.slug).toContain(fragrance.slug);
  });
});

describe("customer-care copy", () => {
  it("quotes the delivery prices the checkout charges", () => {
    const copy = customerCare.delivery.join(" ");
    const price = (id: string) => DELIVERY_OPTIONS.find((o) => o.id === id)!.price;
    expect(copy).toContain(`over ${formatPrice(FREE_SHIPPING_THRESHOLD)}; otherwise ${formatPrice(price("standard"))}`);
    expect(copy).toContain(`next working day, ${formatPrice(price("express"))}`);
  });
});
