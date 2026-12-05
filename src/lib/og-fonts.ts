import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Fonts for next/og image routes (Open Graph image, Apple icon).
 * Satori reads neither WOFF2 nor variable fonts, so these are static TrueType instances cut from the same
 * Bodoni Moda and Geist sources as the site fonts in src/lib/fonts.ts: Bodoni at weight 400, fixed at a display
 * optical size (80, for large headlines) and a text optical size (30, for the wordmark and the Apple icon, which is
 * shown small on home screens and needs sturdier hairlines); Geist at 400.
 * Read once at module scope; nothing is fetched over the network.
 */
const dir = join(process.cwd(), "src/assets/fonts");

const [bodoniDisplay, bodoniText, geistRegular] = await Promise.all([
  readFile(join(dir, "bodoni-moda/BodoniModa-Display-Regular.ttf")),
  readFile(join(dir, "bodoni-moda/BodoniModa-Text-Regular.ttf")),
  readFile(join(dir, "geist/Geist-Regular.ttf")),
]);

export const OG_FONT = {
  display: "Bodoni Moda Display",
  text: "Bodoni Moda Text",
  sans: "Geist",
} as const;

export const ogFonts = [
  { name: OG_FONT.display, data: bodoniDisplay, weight: 400, style: "normal" },
  { name: OG_FONT.text, data: bodoniText, weight: 400, style: "normal" },
  { name: OG_FONT.sans, data: geistRegular, weight: 400, style: "normal" },
] as const;
