import { beforeEach, describe, expect, it } from "vitest";
import { useBag } from "./bag";

const KEY = "maison-noir-bag";

async function rehydrateWith(state: unknown) {
  localStorage.setItem(KEY, JSON.stringify({ state, version: 1 }));
  await useBag.persist.rehydrate();
  return useBag.getState().entries;
}

beforeEach(() => {
  localStorage.clear();
  useBag.setState({ entries: [] });
});

describe("bag persistence", () => {
  it.each([
    ["entries is an object", { entries: {} }],
    ["entries is null", { entries: null }],
    ["state is a string", "corrupt"],
    ["entries holds nulls and wrong shapes", { entries: [null, 3, "x", { productId: 1, sizeId: "50ml", quantity: 1 }] }],
  ])("recovers to an empty bag when %s", async (_label, state) => {
    expect(await rehydrateWith(state)).toEqual([]);
  });

  it("keeps valid entries and clamps their quantity", async () => {
    const entries = await rehydrateWith({
      entries: [
        { productId: "mn-001", sizeId: "50ml", quantity: 99 },
        { productId: "mn-002", sizeId: "30ml", quantity: -4 },
        { productId: "mn-003", sizeId: "50ml", quantity: "2" },
      ],
    });
    expect(entries).toEqual([
      { productId: "mn-001", sizeId: "50ml", quantity: 10 },
      { productId: "mn-002", sizeId: "30ml", quantity: 1 },
      { productId: "mn-003", sizeId: "50ml", quantity: 1 },
    ]);
  });

  it("drops entries for products or sizes that no longer exist", async () => {
    const entries = await rehydrateWith({
      entries: [
        { productId: "mn-999", sizeId: "50ml", quantity: 1 },
        { productId: "mn-001", sizeId: "75ml", quantity: 1 },
        { productId: "mn-001", sizeId: "30ml", quantity: 2 },
      ],
    });
    expect(entries).toEqual([{ productId: "mn-001", sizeId: "30ml", quantity: 2 }]);
  });

  it("keeps sold-out variants so they return when restocked", async () => {
    const entries = await rehydrateWith({ entries: [{ productId: "mn-003", sizeId: "100ml", quantity: 1 }] });
    expect(entries).toEqual([{ productId: "mn-003", sizeId: "100ml", quantity: 1 }]);
  });

  it("normalises legacy slug references to ids and merges duplicates", async () => {
    const entries = await rehydrateWith({
      entries: [
        { productId: "noir-absolu", sizeId: "50ml", quantity: 6 },
        { productId: "mn-001", sizeId: "50ml", quantity: 6 },
      ],
    });
    expect(entries).toEqual([{ productId: "mn-001", sizeId: "50ml", quantity: 10 }]);
  });
});

describe("bag rehydrate without a stored value", () => {
  it("keeps the in-memory bag when the storage key is absent", async () => {
    useBag.setState({ entries: [{ productId: "mn-001", sizeId: "50ml", quantity: 2 }] });
    localStorage.removeItem(KEY); // setState persists; remove the key as another tab or the user might
    await useBag.persist.rehydrate();
    expect(useBag.getState().entries).toEqual([{ productId: "mn-001", sizeId: "50ml", quantity: 2 }]);
  });
});

describe("bag add", () => {
  it("returns the quantity actually added", () => {
    expect(useBag.getState().add("mn-001", "50ml", 3)).toBe(3);
  });

  it("reports only what fits under the per-variant limit", () => {
    useBag.getState().add("mn-001", "50ml", 8);
    expect(useBag.getState().add("mn-001", "50ml", 5)).toBe(2);
    expect(useBag.getState().entries[0].quantity).toBe(10);
  });

  it("returns 0 when the variant is already at the limit", () => {
    useBag.getState().add("mn-001", "50ml", 10);
    expect(useBag.getState().add("mn-001", "50ml", 1)).toBe(0);
  });
});
