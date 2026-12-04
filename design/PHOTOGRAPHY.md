# MAISON NOIR — Photography checklist

This checklist tracks every photograph the site uses, where it comes from today, and what should replace it.
Drop a replacement in at the **same path, with the same aspect ratio**, and no code changes are needed.
If you change the pixel dimensions, update `width`/`height` for that image in `src/lib/products.ts` or
`src/lib/journal.ts`.

## Art direction (applies to every image)

- **The flacon:** one bottle design for the whole collection: a heavy, square, clear-glass flacon with a matte
  black cylindrical cap and an ivory paper label set in the centre ("MAISON NOIR" above the fragrance name in
  small caps). The juice colour is the only thing that changes between fragrances:
  Noir Absolu deep mahogany · Ambre Sacré honey amber · Blanc Silence pale gold · Forêt Mystique olive gold.
- **Light:** low, raking, directional late-afternoon sun, with crisp window-mullion shadows and warm caustics
  through the glass. No soft-box flatness.
- **Surfaces:** honed travertine, raw limestone, dark basalt, charred timber, linen-textured black card.
- **Palette:** noir `#141412`, ivory `#F4F0E8`, taupe `#B3A28C`, amber `#806047`, stone `#D5D0C6`.
  Avoid saturated colour except the botanical green study.
- **Treatment:** natural grain, deep blacks, no heavy retouching glow, no props carrying third-party brands.
- **Delivery:** sRGB JPEG, quality 85–90, long edge at least the size listed below. Next.js handles AVIF/WebP and
  responsive sizes.

## Reference direction (from the creative-refinement round)

Four reference photographs were shared to steer the next shoot. They are **direction only and are not site
assets**: two of them show other houses' products (one is a Yves Saint Laurent bottle, another carries a
third-party label), so nothing from them is copied, cropped or served.

What they settle for MAISON NOIR:

| Reference | What to take from it | Applies to |
| --- | --- | --- |
| Frosted square flacon, black cap, pale ground | Satin-frosted glass that diffuses light; quiet, high-key, almost no shadow | Blanc Silence |
| Green glass bottle in a forest | Light passing through tinted glass in natural surroundings; moss, shade, damp air | Forêt Mystique (campaign / story) |
| Amber square bottle with palm shadows | Hard sun, leaf shadows cutting across glass and wall; warm caustics | Ambre Sacré |
| Black lacquer bottle on black marble | Near-monochrome, glossy black on veined stone, a single controlled highlight | Noir Absolu |

Rules that follow from this:

- **One silhouette, four finishes.** Keep the same heavy square flacon and matte black cylindrical cap in every
  frame; the glass and juice carry each fragrance's identity. Never mix bottle shapes in the collection.
- **Product frames are 4:5.** Every product card, PDP main image, wishlist and finder result now uses a 4:5 frame
  (it was 344:390). Shoot vertically with the flacon centred and ~15% clear space above the cap, so the
  hover "Add to bag" bar on cards (bottom ~48 px) never covers the label.
- **Same camera, same height, same distance** for the four hero shots, so the collection grid reads as a set.
- Campaign and story images may change setting per fragrance (forest, sun-struck terrace, marble, pale studio),
  but the flacon stays recognisably the same object.

## Status legend

| Status | Meaning |
| --- | --- |
| **Temporary · low-res** | Cropped from the design board `design/figma/maison-noir-design-system.png`. Correct art direction, but only 292–344 px wide, so it looks soft on retina screens and in large slots. |
| **Supplied** | From the photographs supplied in `public/`, renamed and cropped. Good resolution. |
| **Supplied · check rights** | As above, but the original frame contains a third-party product. The site uses only a crop with no brand visible (see "Source photographs"). Confirm usage rights before publishing. |

---

## 1. Product photography (highest priority)

These carry the commerce experience: cards, product pages, bag, checkout, search and the finder.

| File | Used on | Subject & composition | Min. size | Ratio | Status | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| `public/images/products/noir-absolu.jpg` | Cards, PDP main image, bag, search, finder, featured section inset | Noir Absolu flacon, front-on, slightly below eye level; black-marble or basalt ground, one controlled highlight (see reference direction); bottle fills ~60% of the frame height with clear space above the cap | 2000 × 2500 | **4:5** | Temporary · low-res (344 × 390, centre-cropped to 4:5) | **P1** |
| `public/images/products/ambre-sacre.jpg` | As above | Same camera position; hard sun and leaf shadows across glass and wall | 2000 × 2500 | 4:5 | Temporary · low-res | **P1** |
| `public/images/products/blanc-silence.jpg` | As above | Same camera position; frosted glass, pale high-key ground, minimal shadow | 2000 × 2500 | 4:5 | Temporary · low-res | **P1** |
| `public/images/products/foret-mystique.jpg` | As above | Same camera position; olive-green juice, shaded green light | 2000 × 2500 | 4:5 | Temporary · low-res | **P1** |
| `public/images/products/discovery-set.jpg` | Collection "Not ready to choose?" band (square), homepage section, PDP (4:5) | Open black linen-textured case, four 2 ml vials, three-quarter top-down on travertine in raking light. **Vial labels must read the four fragrance names** (the current image shows other names) | 1800 × 1800 | 1:1 | Temporary · low-res (292 px) | **P1** |
| `public/images/products/noir-absolu-light.jpg` | PDP gallery | Noir Absolu, tighter crop, strong mullion shadow across bottle and wall | 1600 × 1600 | 1:1 | Temporary · low-res | P2 |
| `public/images/products/ambre-sacre-light.jpg` | PDP gallery | Ambre Sacré, as above | 1600 × 1600 | 1:1 | Temporary · low-res | P2 |
| `public/images/products/blanc-silence-light.jpg` | PDP gallery | Blanc Silence, as above | 1600 × 1600 | 1:1 | Temporary · low-res | P2 |
| `public/images/products/foret-mystique-light.jpg` | PDP gallery | Forêt Mystique, as above | 1600 × 1600 | 1:1 | Temporary · low-res | P2 |
| `public/images/products/noir-absolu-plinth.jpg` | PDP gallery (no longer used in the hero) | Noir Absolu small in frame on a dark basalt plinth, deep shadow, single shaft of light | 1600 × 1600 | 1:1 | Temporary · low-res | P2 |

Recommended additions (not yet referenced in code):

- One **detail shot per fragrance** (cap and label macro, light through the juice), 1600 × 1600, for the PDP gallery. P3.
- One **"on skin / in hand"** image per fragrance for the PDP gallery. P3.

## 1b. The four finishes (supplied)

The images behind the "one silhouette, four finishes" idea. They appear in the homepage section **04 · The four
finishes** (4:5 frames, staggered) and as the **second frame of each product gallery**, right after the
packshot. The catalogue holds them as `finish` in `src/lib/products.ts`.

| File | Fragrance & finish | Size | Status | Notes |
| --- | --- | --- | --- | --- |
| `public/images/finishes/noir-absolu-black-marble.jpg` | Noir Absolu · black lacquer, veined marble | 800 × 533 | Supplied, unbranded | Landscape original, centre-cropped to 4:5 on the page. P2: 2000 × 2500 portrait |
| `public/images/finishes/ambre-sacre-sunlit-stone.jpg` | Ambre Sacré · amber glass, sunlit stone | 750 × 750 | Supplied · **label retouched** | The original label read "TIUMSEN". The card was repainted along its perspective and reset in Didot: MAISON NOIR / AMBRE SACRÉ |
| `public/images/finishes/blanc-silence-frosted.jpg` | Blanc Silence · frosted glass, raw paper | 800 × 800 | Supplied · **lettering retouched** | The original read "MONOLITH" and "V 001 – 00 FL". Those rows were rebuilt from the surrounding glass and reset as MAISON NOIR / BLANC SILENCE; "EAU DE PARFUM" and the rule are original |
| `public/images/finishes/foret-mystique-forest.jpg` | Forêt Mystique · green glass, forest after rain | 572 × 759 | Supplied, unbranded | Faceted cap and gold collar differ from the house cap |

**Campaign band** (below the four frames, same section). These frames are captioned only as studies and are not linked to a specific fragrance:

| File | Slot | Size | Status |
| --- | --- | --- | --- |
| `public/images/finishes/campaign-resin-basalt.jpg` | Full width: 21:9 on desktop, 16:9 below | 1920 × 900 | Supplied, unbranded (the cap texture is abstract, not lettering) |
| `public/images/finishes/campaign-clear-cold-light.jpg` | Pair, left (4:3, cropped toward the flacon on the right) | 1200 × 675 | Supplied, unbranded |
| `public/images/editorial/campaign-flacon-stone.jpg` | Pair, right (4:3, unmirrored) | 550 × 367 | **The same file as the homepage hero.** Replacing it at higher resolution updates both slots. Because it repeats the hero on the same page, a different frame from the same shoot would be stronger here |

Originals are kept untouched in `design/photography/source/` (`noir-finish-marble.png`, `ambre-finish-sunlit-stone.png`,
`blanc-finish-frosted.png`, `foret-finish-forest.png`, `resin-flacon-basalt.png`, `clear-flacon-cold-light.png`).

**For the final shoot:** all four are 550–800 px, so they look soft on large retina screens. Re-shoot or export them
at 2000 × 2500 (4:5) with the real MAISON NOIR label, so no retouching is needed. Note that the four bottles are
still four different shapes. The brand idea is one silhouette with four finishes, so the final set should use the
same flacon and cap throughout, varying only the glass and the setting.

## 2. Campaign & editorial

| File | Used on | Subject & composition | Min. size | Ratio | Status | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| `public/images/editorial/campaign-flacon-stone.jpg` | **Homepage hero** | Square amber flacon with a faceted black cap on a slab of dark stone, mineral rock on a second block, a thread of smoke. Shown **mirrored in CSS** (`-scale-x-100`) so the flacon sits on the open right side, clear of the headline; the file itself is unmirrored. Below 1024 px the photo fills the top ~half of the hero (42% on phones shorter than 700 px), so keep ~25% clear space above the cap. Supply it as a **3:2 landscape** with the flacon left of centre, as now; the CSS mirror and crops are tuned to that composition. No brand marks visible | 2880 × 1920 | 3:2 | Supplied by you, **low-res (550 × 367), visibly soft on large screens**: please supply the full-size original at the same path | **P1** |
| `public/images/editorial/oud-atomiser-smoke.jpg` | Noir Absolu story, Open Graph image, Our Maison studio gallery (former hero) | Matte black atomiser among split oud and resin on charred timber, smoke rising | 2048 × 2048 ✓ | 1:1 (cropped to the hero) | Supplied | — |
| `public/images/editorial/black-amber-resin.jpg` | Featured fragrance section, Ambre Sacré gallery & story, "Resin, slowly" article | Shard of amber resin glowing on dark paper | 1229 × 1692 ✓ | ≈ 0.73 | Supplied · check rights (crop of `amber-resin-still-life.jpeg`) | — |
| `public/images/editorial/amber-light-refraction.jpg` | Art of fragrance (wide), Discovery set story, journal lead and hero for "What the nose remembers" | Abstract amber light refracting across a dark surface | 1400 × 840 ✓ | 5:3 | Supplied · check rights (crop of `amber-light-beam-flacon.jpeg`) | P3 (2400 px wide preferred) |
| `public/images/editorial/travertine-shadow.jpg` | Art of fragrance, Blanc Silence gallery, "On wearing less" article | Leaf shadows on travertine with a wooden cap | 480 × 742 | ≈ 0.65 | Supplied · check rights, **low-res** (crop of `travertine-shadow-flacon.jpeg`) | P2 |
| `public/images/editorial/wild-botanical.jpg` | Forêt Mystique gallery & story, "After the rain" article (lead story in the homepage journal) | Wild umbellifer stem on deep forest green | 1155 × 1185 ✓ | ≈ 1:1 | Supplied · check rights (crop of `green-botanical-flacon.jpeg`) | — |
| `public/images/editorial/paper-trail.jpg` | Blanc Silence story (4:5), 404 page | A single ribbon of white paper curving down into soft light | 444 × 555 | 4:5 | Supplied · check rights, **low-res** (crop of `paper-sculpture-flacon.jpeg`, right side, no bottle) | P2 (1600 × 2000) |
| `public/images/editorial/paper-sculpture.jpg` | **Not used.** Retired because the wide crop read as an empty black frame in every slot | Curving white paper planes against darkness | 1024 × 512 | 2:1 | Supplied · check rights | — |
| *Recommended:* `public/images/editorial/memory-still-life.jpg` | Journal lead and hero for "What the nose remembers" (would free the light-refraction study, which is used three times) | An old room in low winter light: worn leather, a book, warm haze. Evocative, not literal; no bottle needed | 2400 × 1200 | 2:1 | Missing | P2 |
| `public/images/editorial/volcanic-stone.jpg` | Our Maison hero band | Dark volcanic stone slab on black, very wide strip | 1022 × 204 | 5:1 | Supplied · check rights, **low-res** (crop of `black-stone-flacon.jpeg`) | P2 (2880 × 576) |
| `public/images/editorial/amber-flacon-travertine.jpg` | Our Maison, "From the archive" | Amber-glass bottle on a travertine block. Shown deliberately as an *archive bottle study*, captioned "Not a current product", because it is not the collection flacon | 1000 × 1250 ✓ | 4:5 | Supplied | — |
| `public/images/editorial/oud-still-life.jpg` | Art of fragrance (small), Noir Absolu gallery | Raw oud, dried petals, amber vial on rough stone | 1600 × 1600 | 1:1 | Temporary · low-res (292 px) | P2 |
| `public/images/editorial/maison-arch.jpg` | Our Maison, atelier section (4:5 slot with parallax) | Stone archway opening onto a sunlit atelier with an olive tree | 1600 × 2000 | 4:5 | Temporary · low-res (292 px), **most visibly soft image on the site** | **P1** |

### Our Maison · "From the studio" gallery

A masonry of studies on noir, at each image's natural ratio: `oud-atomiser-smoke`, `travertine-shadow`,
`black-amber-resin`, `amber-light-refraction`, `wild-botanical` and `paper-trail`. It is the home for the rest of the
source photography. Only the brand-free full frame (the oud still life) and **label-free crops** of the others are
shown: the remaining originals carry Aesop, Ramón Bejar, Bamford, Orto Parisi and other marks, so they are never
shown full-frame. New studies can be added to the `studies` list in `src/app/our-maison/page.tsx`.

## 3. Source photographs

The originals supplied in `public/` were renamed and kept in `design/photography/source/`. Identical copies
also live in `public/images/source/`, which means they are reachable at public URLs (for example
`/images/source/oud-atomiser-smoke.jpeg`), although no page links to them.

Several show **visible third-party brand names** (Ramón Bejar "Black
Stone", Bamford "Woodland Moss", an Aesop-style label, Orto Parisi "Megamare", and faint lettering on the
paper-sculpture bottle). These were never presented as MAISON NOIR products; only label-free crops are used.

| Original filename (in `public/`) | Renamed to (`design/photography/source/` and `public/images/source/`) | Derived crop used by the site |
| --- | --- | --- |
| `32gbShHX60Ig…F_ua.jpeg` | `amber-light-beam-flacon.jpeg` | `editorial/amber-light-refraction.jpg` (lower 40%, no bottle) |
| `7dF8aWYHRn2C…hf1hI.jpeg` | `green-botanical-flacon.jpeg` | `editorial/wild-botanical.jpg` (botanical only) |
| `Ak1SVjVyLZZ7…de8R.jpeg` | `amber-resin-still-life.jpeg` | `editorial/black-amber-resin.jpg` (resin only) |
| `akEUif4jxNWC…Ipur.jpeg` | `black-stone-flacon.jpeg` | `editorial/volcanic-stone.jpg` (upper stone only) |
| `eFMk9RmpGlQ2…udS.jpeg` | `travertine-shadow-flacon.jpeg` | `editorial/travertine-shadow.jpg` (cap and stone only) |
| `faWmp4xcLOFm…hJQQ.jpeg` | `oud-atomiser-smoke.jpeg` | `editorial/oud-atomiser-smoke.jpg` (full frame, unbranded) |
| `GImaC_Bu_dXs…FAO4.jpeg` | `amber-flacon-travertine-plinth.jpeg` | `editorial/amber-flacon-travertine.jpg` (full frame, unbranded) |
| `gJ2eo-smgQX9…iF59.jpeg` | `paper-sculpture-flacon.jpeg` | `editorial/paper-trail.jpg` (x 580–1024, y 330–885, no bottle); `editorial/paper-sculpture.jpg` (upper half, retired) |
| *(pasted in conversation, 750 × 750; 800 × 533; 800 × 800; 572 × 759)* | `ambre-finish-sunlit-stone.png`, `noir-finish-marble.png`, `blanc-finish-frosted.png`, `foret-finish-forest.png` | `finishes/*.jpg` (two with retouched labels, see section 1b) |
| *(pasted in conversation, 550 × 367)* | `amber-flacon-stone-smoke.png` | `editorial/campaign-flacon-stone.jpg` (full frame, JPEG q92) |
| `Maison Noir · Design system.png` | moved to `design/figma/maison-noir-design-system.png` | Source of the temporary product crops |

To regenerate the derived crops, the coordinates are listed in the table above; any image tool can reproduce them.

## 4. Priority summary

1. **P1:** the full-resolution original of the new campaign hero, the four fragrance hero shots (4:5, one silhouette, four finishes), the discovery set and the atelier arch,
   at full resolution.
2. **P2:** gallery variants, plinth, oud still life, a wider volcanic stone strip, a larger travertine study,
   a larger paper-trail study and a memory still life for the journal.
3. **P3:** detail and on-skin shots, wider versions of the light-refraction and paper-sculpture studies.
4. **Before publishing:** confirm usage rights for every image marked "check rights", or replace it.
