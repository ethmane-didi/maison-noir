import { afterEach, describe, expect, it, vi } from "vitest";
import type Lenis from "lenis";
import { lockScroll, setLenis, unlockScroll } from "./scroll";

function fakeLenis() {
  return { stop: vi.fn(), start: vi.fn() } as unknown as Lenis & { stop: ReturnType<typeof vi.fn> };
}

afterEach(() => {
  setLenis(null);
});

describe("scroll lock", () => {
  it("stops a Lenis instance that is created while a dialog holds the lock", () => {
    lockScroll();
    const lenis = fakeLenis();
    setLenis(lenis);
    expect(lenis.stop).toHaveBeenCalledTimes(1);
    unlockScroll();
    expect(lenis.start).toHaveBeenCalledTimes(1);
  });

  it("leaves a new instance running when nothing is locked", () => {
    const lenis = fakeLenis();
    setLenis(lenis);
    expect(lenis.stop).not.toHaveBeenCalled();
  });
});
