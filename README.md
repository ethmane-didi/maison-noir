# MAISON NOIR

**A fictional independent fragrance house. This is a design and front-end development portfolio concept.**

MAISON NOIR turns a completed Figma design system into a responsive, interactive luxury e-commerce
experience. It covers a homepage campaign, a filterable collection, product pages, a persistent shopping bag
and wishlist, search, a fragrance consultation and a demonstration checkout.

> All products, prices, stock levels and orders are illustrative. No payment is taken, no order is placed and
> nothing is shipped. The site says so wherever it matters.

---

## Technology

| Area | Choice |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Cache Components, Partial Prefetching, Proxy) |
| Language | TypeScript, strict mode |
| Styling | Tailwind CSS 4 (CSS-first `@theme` tokens) |
| Motion | GSAP 3 with ScrollTrigger and `@gsap/react`, Lenis smooth scrolling, React `<ViewTransition>` |
| State | Zustand 5 with `persist` (localStorage) |
| Icons | Lucide React (sparingly) |
| Fonts & images | Self-hosted Bodoni Moda and Geist through `next/font/local`; `next/image` (AVIF/WebP) |
| Hosting target | Vercel |

No backend, database or payment provider is involved.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build && npm start
```

### Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production origin, e.g. `https://maison-noir.example`. Used for canonical URLs, Open Graph, the sitemap, robots and structured data. On Vercel it falls back to `VERCEL_PROJECT_PRODUCTION_URL`, and locally to `http://localhost:3000`. |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Campaign hero, signature collection, featured fragrance, the ritual (human campaign: "Some things are felt, not spoken."), the four finishes, discovery set, journal, consultation invitation |
| `/collection` | Product grid with scent-family and price filters and sorting, all held in URL search parameters (`?family=amber,woody&price=100-140&sort=price-asc`) |
| `/products/[slug]` | `noir-absolu`, `ambre-sacre`, `blanc-silence`, `foret-mystique`, `discovery-set`: gallery, size, quantity, add to bag, wishlist, notes, ingredients, delivery and returns, related fragrances |
| `/fragrance-finder` | Four-question consultation with a deterministic, explained recommendation |
| `/wishlist` | Saved fragrances, with move to bag and remove |
| `/bag` | Full bag view with summary |
| `/checkout` | Contact → delivery → review → demonstration confirmation with an order reference |
| `/our-maison` | Philosophy, atelier, values, an archive study and a studio gallery |
| `/journal`, `/journal/[slug]` | Magazine index and four articles |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image`, `/icon.svg`, `/apple-icon` | Metadata routes |

Unknown product and journal slugs return a genuine `404`. See [Proxy](#production-notes).

## Architecture

```text
src/
  app/                 Routes, metadata routes, not-found, global styles
  assets/fonts/        Self-hosted font files and their licences (see Fonts)
  components/
    layout/            Header, mobile menu, footer, newsletter
    sections/          Homepage sections (hero, collection, featured, ritual, finishes, discovery, journal, finder band)
    product/           Product card, gallery, purchase panel, notes reveal
    commerce/          Bag drawer and page, bag lines and totals, search overlay, wishlist, collection view,
                       checkout flow, fragrance finder, notices, empty states, store hydration
    animations/        Smooth scroll (Lenis + ScrollTrigger), Reveal, Parallax
    ui/                Buttons and links, form field, quantity stepper, sheet (dialog), wordmark, headings
  hooks/               useDialog, useHydrated, useResolvedBag, useReducedMotion
  stores/              bag, wishlist (persisted); ui (transient: panels and notices)
  lib/                 products (catalogue and search), pricing, collection filters, finder, journal,
                       site config, gsap registration, scroll lock, fonts (next/font/local), og-fonts
  proxy.ts             404 for unknown product and journal slugs
public/images/         Photography: products/ and editorial/ (used by pages), source/ (renamed originals)
design/                Figma reference, preserved source photography, PHOTOGRAPHY.md
```

Pages are Server Components by default. Client components are limited to state, interaction and motion. Each
piece of business logic lives in one place:

- **`lib/products.ts`** is the single typed catalogue: ids, slugs, stories, families, note pyramids,
  ingredients, size-specific prices and availability, images, gallery, story image and related products.
  Search lives here too, and is accent-insensitive and ranked: name, then family, then key ingredient, then note.
- **`lib/pricing.ts`** handles formatting, variant keys, quantity clamping, shipping rules, totals, and
  `resolveBag()`, which re-reads every stored line against the catalogue.
- **`lib/collection.ts`** parses, serialises and applies URL filter state. Unknown values are ignored.
- **`lib/finder.ts`** holds the weighted questions and the recommendation logic.

## Design system

Derived from `design/figma/maison-noir-design-system.png` and defined as tokens in `src/app/globals.css`.

- **Colour:** noir `#141412`, ivory `#F4F0E8`, taupe `#B3A28C`, amber `#806047`, stone `#D5D0C6`, plus
  `amber-deep #6A4E39` for small text on stone (WCAG AA). Taupe is only used for text on noir.
- **Type:** Bodoni Moda (optical sizing) for display, Geist for body and interface. Fluid scale with `clamp()`:
  display 44–84 px, headline 38–62 px, body 17–19 px, interface 15–16 px, fine print and captions 14–15 px, uppercase labels 13 px. Headlines are set roman. Italic is
  reserved for a single word in the campaign line ("signature.") and for pull quotes, so it keeps its weight.
- **Layout:** 12 / 8 / 4-column editorial grid, 24 px gutters, 64 / 32 / 20 px margins (1440 / 768 / 390).
- **Components:** square-cornered buttons (noir, amber, stone, outline, ivory), size selector tiles,
  always-visible form labels with a 2 px amber focus and inline errors. Empty and recovery states are ruled
  typographic blocks rather than boxed cards. Filters are text toggles with an underline.
- **Product frames:** every flacon sits in a 4:5 frame. On pointer devices, "Add to bag" is a bar that rises from
  the bottom of the image on hover or focus. On touch, it is a visible text action under the card.
- **Section rhythm:** numbered editorial indices (01–06) on the homepage only, alternating ivory, noir and stone
  grounds. The hero takes about 78% of the viewport height. Interior pages open with a plain title and no eyebrow.

## Motion

The timings follow the design system's motion table ("deliberate, never delaying"):

| Interaction | Implementation |
| --- | --- |
| Campaign reveal | GSAP timeline: image unmasks with `clip-path`, headline lines rise 16 px at 700 ms. The CTA is never held back. Hidden only when an inline pre-paint script confirms motion is welcome, with a CSS failsafe that reveals content regardless. |
| Editorial reveals | `Reveal`: ScrollTrigger, once, opacity plus 16 px, staggered children |
| Parallax | `Parallax`: desktop only, at most 24 px, scrubbed, inside `gsap.matchMedia` |
| Fragrance hover | Image scale 1 → 1.025 and underline reveal, with no layout shift |
| Notes | Top, heart and base stagger 60 ms at 400 ms, in reading order |
| Bag drawer and overlays | `Sheet`: 360 ms translate with a 40% noir scrim, focus trap, Escape to close, scroll lock |
| Filtering | Cards re-enter with a short stagger |
| Route changes | React `<ViewTransition>`: 180 ms dissolve, plus a shared-element morph from product card to product page |
| Smooth scroll | Lenis on fine-pointer desktops only, driven by GSAP's ticker and synced with ScrollTrigger. Native scrolling on touch, in dialogs and forms, and under reduced motion. |

Every animation is scoped with `useGSAP` and reverted on unmount. Under `prefers-reduced-motion`, scroll and
entrance animations aren't registered, drawers open instantly, view transitions are disabled, and Lenis is
off.

## E-commerce behaviour

- **Variants:** each bag line is `productId + sizeId`. Adding an existing variant increases its quantity
  (maximum 10). Different sizes are separate lines.
- **Persistence:** the bag and wishlist persist to localStorage with `skipHydration`. They are rehydrated after
  mount and gated by `useHydrated()`, so server and first client renders match: no hydration mismatches. Tabs
  stay in sync through the `storage` event.
- **Prices are never trusted from storage:** only ids and quantities are stored. Every view resolves them
  against the catalogue.
- **Shipping:** standard €8, complimentary from €150. Express €18. Atelier collection free. VAT included.
- **Availability:** illustrative in-stock, low-stock and sold-out states per size (for example, Blanc Silence
  100 ml is sold out) disable purchase and are announced.
- **Checkout:** client-side validation with an error summary and focus on the first invalid field. The order is
  revalidated against the catalogue before confirmation: changed totals or unavailable lines stop the order
  for review. The reference (`MN-YYMMDD-XXXXXX`) comes from `crypto.getRandomValues`. Personal details live in
  component state only. They are never persisted or transmitted, and are cleared on confirmation, along with
  the bag.
- **Feedback:** add to bag and wishlist changes show a polite, non-modal notice ("An invisible impression.
  Yours.") with a "View bag" action.

## Accessibility

- Semantic landmarks, skip link, one `h1` per page, labelled navigation regions, breadcrumbs.
- Visible 2 px amber focus rings, or taupe on dark grounds.
- Dialogs (bag, search, menu, filters) use `role="dialog"`, `aria-modal`, contained focus, Escape to close,
  focus restoration, and `inert` while closed.
- Search follows the combobox/listbox pattern with arrow-key navigation and Enter, plus a live result count.
- The gallery is a keyboard-operable tab list. Size selection uses native radio inputs. Quantity steppers have
  named buttons and live values.
- Bag changes, filter counts and notices are announced through live regions.
- Colour pairs were chosen for WCAG AA contrast. Touch targets are at least 44 px.

## Fonts

The site does not load anything from Google Fonts, at build time or in the browser. Both families are stored in the
repository and served from the site's own origin by `next/font/local`.

```text
src/assets/fonts/
  bodoni-moda/
    BodoniModa-Variable.woff2          roman, wght 400–900, opsz 6–96      (site)
    BodoniModa-Italic-Variable.woff2   italic, wght 400–900, opsz 6–96     (site)
    BodoniModa-Display-Regular.ttf     static 400, opsz 80                 (Open Graph image)
    BodoniModa-Text-Regular.ttf        static 400, opsz 30                 (Open Graph wordmark, Apple icon)
    OFL.txt
  geist/
    Geist-Variable.woff2               wght 100–900                        (site)
    Geist-Regular.ttf                  static 400                          (Open Graph image)
    OFL.txt
```

- **Source.** The official builds published in the [google/fonts](https://github.com/google/fonts) repository
  (`ofl/bodonimoda`, `ofl/geist`): Bodoni Moda 2.005 and Geist 1.800. These are the exact versions Google Fonts was
  serving before the migration, so the glyphs, spacing and metrics are unchanged.
- **Preparation.** Subset with fontTools to Google's "latin" range: all of French (é è ê à ç œ « » ’ …), € and
  typographic punctuation. OpenType features actually used are kept (kerning, ligatures, fractions, tabular figures);
  hinting and unused stylistic sets are dropped, glyph names are kept. Total for the three WOFF2 files: 133 KB.
  The static TrueType files exist only because `next/og` (Satori) can read neither WOFF2 nor variable fonts.
- **Configuration.** `src/lib/fonts.ts` defines both families once, with `display: "swap"`. The root layout applies
  them to `<html>`, so all three WOFF2 files are preloaded on every route. They expose `--font-bodoni` and
  `--font-geist`, which feed the `--font-display` and `--font-sans` tokens in `globals.css`. Each face declares the same
  `unicode-range` Google used, so the link arrows (→ ↗ ←) still come from the fallback stack, as before.
- **Fallbacks.** `globals.css` declares `Bodoni Moda Fallback` (Times New Roman) and `Geist Fallback` (Arial) with the
  size and ascent overrides Google Fonts generated for these families, which keeps layout shift during the swap at
  the previous level. (next/font/local's own computed fallbacks are turned off because their values differ slightly.)
- **Open Graph and icons.** `src/lib/og-fonts.ts` reads the static TrueType files from disk, so the generated share
  image and Apple icon are set in Bodoni Moda and Geist as well.
- **Verification.** Before/after screenshots of seven routes at 1440 and 390 px, the search, bag and menu dialogs, and
  a specimen of accented French, punctuation, figures and € are pixel-identical. A production build succeeds with
  outbound network access blocked.

**Licence.** Both families are under the [SIL Open Font License 1.1](https://openfontlicense.org), copied unchanged
beside the files (`OFL.txt`). Bodoni Moda: Copyright 2020 The Bodoni Moda Project Authors
(github.com/indestructible-type/Bodoni). Geist: Copyright 2024 The Geist Project Authors (github.com/vercel/geist-font).
Neither declares a Reserved Font Name, so subsetting and format conversion under the original names is permitted. The
OFL allows bundling and redistributing the fonts with the site; the fonts themselves may not be sold on their own, and
modified versions must remain under the OFL.

## Production notes

- **SEO:** page- and product-specific metadata, canonical URLs, Open Graph (a generated brand image plus product
  images), sitemap, robots (bag and checkout disallowed), web manifest, custom icons, Organization, Product,
  Breadcrumb and Article JSON-LD. Products deliberately carry **no `Offer`** markup, so search engines are not
  told they can be bought.
- **Security headers** (`next.config.ts`): CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, Referrer-Policy and
  Permissions-Policy. `X-Powered-By` is disabled.
- **Cache Components:** product and journal content reads `params` inside `<Suspense>`, as instant navigation
  requires, with layout-matched skeletons. Because a streamed response has already committed a `200`,
  `src/proxy.ts` checks slugs against the catalogue first and returns a real `404` for unknown ones.
- **Images:** `images.qualities` is `[75, 85]` (an allowlist since Next 16). The hero uses `preload`.

## Photography and remaining assets

Product photography currently comes from crops of the design board. It has the correct art direction but
only 292–344 px of resolution, so it looks soft on high-density screens. Editorial images come from the
supplied photographs. Several of those contain third-party brand marks in the full frame, so only label-free
crops are used on pages. The renamed originals are kept in `design/photography/source/` only; they are not
published under `public/`.

See **[`design/PHOTOGRAPHY.md`](design/PHOTOGRAPHY.md)** for every required image: exact path, page and
section, composition, dimensions, ratio, lighting and priority. Usage rights for the supplied photographs must
be confirmed before publishing.

## Limitations

- Demonstration data only: no accounts, inventory service, payments, emails or order storage.
- The newsletter form validates locally and discards the address.
- View-transition morphs need a browser with the View Transitions API (Chromium, recent Safari and Firefox).
  Elsewhere, navigation is simply instant.
- Journal content is static, in `src/lib/journal.ts`.
