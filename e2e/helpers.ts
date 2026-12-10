import type { Page } from "@playwright/test";

export const AMBER = "rgb(128, 96, 71)";

/** Seed persisted shopping state before any page script runs. */
export async function seedStorage(page: Page, values: { bag?: unknown; wishlist?: unknown }) {
  await page.addInitScript((v) => {
    if (v.bag !== undefined) localStorage.setItem("maison-noir-bag", JSON.stringify({ state: v.bag, version: 1 }));
    if (v.wishlist !== undefined)
      localStorage.setItem("maison-noir-wishlist", JSON.stringify({ state: v.wishlist, version: 1 }));
  }, values);
}

/** Contrast ratio of a (possibly translucent) CSS colour composited over an opaque backdrop. */
export function contrast(fg: string, backdrop: string): number {
  const parse = (c: string) => {
    const n = c.match(/[\d.]+/g)!.map(Number);
    return { rgb: n.slice(0, 3), a: n[3] ?? 1 };
  };
  const f = parse(fg);
  const b = parse(backdrop).rgb;
  const mixed = f.rgb.map((c, i) => c * f.a + b[i] * (1 - f.a));
  const lum = (rgb: number[]) => {
    const [r, g, bl] = rgb.map((c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(mixed), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Resolve any computed CSS colour (oklab, color-mix, …) to rgba() via a canvas, in the page. */
export async function toRgba(page: Page, color: string): Promise<string> {
  return page.evaluate((c) => {
    const ctx = document.createElement("canvas").getContext("2d")!;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = c;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return `rgba(${r}, ${g}, ${b}, ${a / 255})`;
  }, color);
}
