import { describe, expect, it } from "vitest";
import { resolveBag, totalsFor } from "./pricing";

describe("resolveBag with sold-out variants", () => {
  const entries = [
    { productId: "mn-001", sizeId: "50ml", quantity: 2 }, // Noir Absolu 50 ml, €145
    { productId: "mn-003", sizeId: "100ml", quantity: 1 }, // Blanc Silence 100 ml, sold out
  ];

  it("keeps sold-out variants as unavailable lines so the bag can show them", () => {
    const { lines, unavailable } = resolveBag(entries);
    expect(lines.map((l) => l.key)).toEqual(["mn-001::50ml"]);
    expect(unavailable).toHaveLength(1);
    expect(unavailable[0]).toMatchObject({ key: "mn-003::100ml", quantity: 1 });
    expect(unavailable[0].product.name).toBe("Blanc Silence");
    expect(unavailable[0].size.label).toBe("100 ml");
  });

  it("excludes unavailable lines from payable totals", () => {
    const { lines } = resolveBag(entries);
    expect(totalsFor(lines)).toEqual({ subtotal: 290, shipping: 0, total: 290 });
  });

  it("still reports products that no longer exist as issues, not unavailable lines", () => {
    const { lines, unavailable, issues } = resolveBag([{ productId: "mn-999", sizeId: "50ml", quantity: 1 }]);
    expect(lines).toEqual([]);
    expect(unavailable).toEqual([]);
    expect(issues).toHaveLength(1);
  });
});
