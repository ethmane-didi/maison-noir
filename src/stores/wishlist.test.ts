import { beforeEach, describe, expect, it } from "vitest";
import { useWishlist } from "./wishlist";

const KEY = "maison-noir-wishlist";

async function rehydrateWith(state: unknown) {
  localStorage.setItem(KEY, JSON.stringify({ state, version: 1 }));
  await useWishlist.persist.rehydrate();
  return useWishlist.getState().slugs;
}

beforeEach(() => {
  localStorage.clear();
  useWishlist.setState({ slugs: [] });
});

describe("wishlist persistence", () => {
  it.each([
    ["slugs is an object", { slugs: {} }],
    ["slugs is a string", { slugs: "noir-absolu" }],
    ["state is null", null],
  ])("recovers to an empty wishlist when %s", async (_label, state) => {
    expect(await rehydrateWith(state)).toEqual([]);
  });

  it("keeps known slugs once, dropping non-strings and unknown products", async () => {
    expect(await rehydrateWith({ slugs: ["noir-absolu", 4, null, "gone", "noir-absolu", "ambre-sacre"] })).toEqual([
      "noir-absolu",
      "ambre-sacre",
    ]);
  });

  it("keeps the in-memory wishlist when the storage key is absent", async () => {
    useWishlist.setState({ slugs: ["noir-absolu"] });
    localStorage.removeItem(KEY); // setState persists; remove the key as another tab or the user might
    await useWishlist.persist.rehydrate();
    expect(useWishlist.getState().slugs).toEqual(["noir-absolu"]);
  });

  it("keeps the toggle action working after a corrupt rehydrate", async () => {
    await rehydrateWith({ slugs: {} });
    expect(useWishlist.getState().toggle("noir-absolu")).toBe(true);
    expect(useWishlist.getState().slugs).toEqual(["noir-absolu"]);
  });
});
