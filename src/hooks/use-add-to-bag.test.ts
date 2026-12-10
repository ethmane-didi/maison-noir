import { beforeEach, describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useAddToBag } from "./use-add-to-bag";
import { useBag } from "@/stores/bag";
import { useUi } from "@/stores/ui";
import { getProduct, getSize } from "@/lib/products";

const product = getProduct("noir-absolu")!;
const size = getSize(product, "50ml")!;

beforeEach(() => {
  useBag.setState({ entries: [] });
  useUi.setState({ notice: null });
});

describe("useAddToBag", () => {
  it("announces the quantity that was added", () => {
    const { result } = renderHook(() => useAddToBag());
    act(() => result.current(product, size, 3));
    expect(useUi.getState().notice).toMatchObject({ kind: "bag", productId: product.id, sizeId: "50ml", quantity: 3 });
  });

  it("announces only the quantity that fit under the limit", () => {
    useBag.setState({ entries: [{ productId: product.id, sizeId: "50ml", quantity: 8 }] });
    const { result } = renderHook(() => useAddToBag());
    act(() => result.current(product, size, 5));
    expect(useUi.getState().notice).toMatchObject({ kind: "bag", quantity: 2 });
    expect(useBag.getState().entries[0].quantity).toBe(10);
  });

  it("explains the limit instead of claiming an addition when the variant is full", () => {
    useBag.setState({ entries: [{ productId: product.id, sizeId: "50ml", quantity: 10 }] });
    const { result } = renderHook(() => useAddToBag());
    act(() => result.current(product, size, 1));
    const notice = useUi.getState().notice;
    expect(notice?.kind).toBe("message");
    expect(notice && "body" in notice ? notice.body : "").toContain("10");
  });
});
