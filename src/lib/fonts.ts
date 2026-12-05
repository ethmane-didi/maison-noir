import localFont from "next/font/local";

/**
 * The house typefaces, self-hosted from src/assets/fonts (SIL Open Font License 1.1, see the OFL.txt beside each family).
 * Files are the official google/fonts builds, subset to Latin (all of French, € and typographic punctuation) as WOFF2.
 *
 * Both faces declare Google Fonts' "latin" unicode-range (the files contain at least these characters), so characters
 * outside it, such as the → and ↗ link arrows, keep resolving through the fallback stack exactly as before.
 * next/font needs literal option values, so the range is written out in each call.
 *
 * Fallbacks: the metric-matched "Bodoni Moda Fallback" (Times New Roman) and "Geist Fallback" (Arial) faces are declared
 * in globals.css with the exact values Google Fonts generated, so text keeps the same size during the swap.
 *
 * Defined once here and applied on <html> by the root layout, so every route preloads them.
 * The CSS variables feed the Tailwind tokens in globals.css (--font-display, --font-sans).
 */

/** Bodoni Moda 2.005: variable weight (400–900) and optical size (6–96), roman and italic. */
export const bodoni = localFont({
  src: [
    { path: "../assets/fonts/bodoni-moda/BodoniModa-Variable.woff2", weight: "400 900", style: "normal" },
    { path: "../assets/fonts/bodoni-moda/BodoniModa-Italic-Variable.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-bodoni",
  display: "swap",
  fallback: ["Bodoni Moda Fallback"],
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

/** Geist 1.800: variable weight (100–900), roman only. */
export const geist = localFont({
  src: "../assets/fonts/geist/Geist-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-geist",
  display: "swap",
  fallback: ["Geist Fallback"],
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});
