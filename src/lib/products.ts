/**
 * MAISON NOIR — product catalogue.
 *
 * Every product, price and availability state on the site is fictional
 * demonstration data. This module is the single source of truth: cards,
 * product pages, search, the bag, checkout and the fragrance finder all
 * read from here so prices can never drift between views.
 */

/** Every catalogue slug. Typing references with it turns a typo in `related` or the finder into a compile error. */
export type ProductSlug = "noir-absolu" | "ambre-sacre" | "blanc-silence" | "foret-mystique" | "discovery-set";

export type ScentFamily = "woody" | "amber" | "floral" | "green";

export type Availability = "in_stock" | "low_stock" | "sold_out";

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProductSize = {
  id: string;
  label: string;
  /** Price in whole euros. */
  price: number;
  availability: Availability;
};

export type NotePyramid = {
  top: string[];
  heart: string[];
  base: string[];
};

export type Product = {
  id: string;
  slug: ProductSlug;
  name: string;
  kind: "fragrance" | "set";
  concentration: string;
  /** One-line signature used on cards, matching the creative brief. */
  shortDescription: string;
  /** A single evocative sentence for product pages and search. */
  tagline: string;
  /** Long-form fragrance story, one entry per paragraph. */
  story: string[];
  families: ScentFamily[];
  familyLabel: string;
  notes: NotePyramid;
  ingredients: string[];
  sizes: ProductSize[];
  defaultSizeId: string;
  image: ProductImage;
  gallery: ProductImage[];
  /** Large editorial image for the product story section. */
  storyImage: ProductImage;
  /** The fragrance's glass finish: one house silhouette, dressed differently for each scent. */
  finish?: Finish;
  related: ProductSlug[];
  /** Used by the fragrance finder to explain a recommendation. */
  character: string;
};

export const SCENT_FAMILIES: { id: ScentFamily; label: string; description: string }[] = [
  { id: "woody", label: "Woody", description: "Oud, leather, cedar and smoke." },
  { id: "amber", label: "Amber", description: "Resins, vanilla and warm woods." },
  { id: "floral", label: "Floral", description: "Iris, musk and powdered light." },
  { id: "green", label: "Green", description: "Vetiver, moss and citrus peel." },
];

const img = (src: string, alt: string, width: number, height: number): ProductImage => ({
  src,
  alt,
  width,
  height,
});

export type Finish = {
  /** Glass and setting, e.g. "Black lacquer, veined marble". */
  label: string;
  image: ProductImage;
};

const FINISHES = {
  "noir-absolu": {
    label: "Black lacquer, veined marble",
    image: img("/images/finishes/noir-absolu-black-marble.jpg", "A matte black rectangular flacon on black marble, window light falling across a pale wall", 800, 533),
  },
  "ambre-sacre": {
    label: "Amber glass, sunlit stone",
    image: img("/images/finishes/ambre-sacre-sunlit-stone.jpg", "The Ambre Sacré flacon in amber glass with an ivory label, on a sunlit stone ledge", 750, 750),
  },
  "blanc-silence": {
    label: "Frosted glass, raw paper",
    image: img("/images/finishes/blanc-silence-frosted.jpg", "The Blanc Silence flacon in frosted glass with a black cap, lying on textured ivory paper", 800, 800),
  },
  "foret-mystique": {
    label: "Green glass, forest after rain",
    image: img("/images/finishes/foret-mystique-forest.jpg", "A faceted green glass flacon on a mossy stone in a misty forest", 572, 759),
  },
} satisfies Record<string, Finish>;

export const PRODUCTS: Product[] = [
  {
    id: "mn-001",
    slug: "noir-absolu",
    name: "Noir Absolu",
    kind: "fragrance",
    concentration: "Eau de parfum",
    shortDescription: "Oud, black amber and leather.",
    tagline: "A room after midnight, lit by one candle.",
    story: [
      "Noir Absolu began as a memory of an old library in winter: worn leather chairs, a fire burning down to embers, the faint sweetness of resin rising from the grain of the wood.",
      "Oud gives the composition its gravity. Black amber softens it into something closer to skin, and a thread of smoked leather keeps it from ever settling. It is dark without being heavy, and it lingers like a sentence left unfinished.",
    ],
    families: ["woody", "amber"],
    familyLabel: "Woody leather",
    notes: {
      top: ["Black pepper", "Saffron", "Bergamot"],
      heart: ["Oud", "Smoked leather", "Rose absolute"],
      base: ["Black amber", "Labdanum", "Vetiver"],
    },
    ingredients: ["Oud", "Black amber", "Leather", "Saffron", "Labdanum", "Rose absolute"],
    sizes: [
      { id: "30ml", label: "30 ml", price: 95, availability: "in_stock" },
      { id: "50ml", label: "50 ml", price: 145, availability: "in_stock" },
      { id: "100ml", label: "100 ml", price: 210, availability: "low_stock" },
    ],
    defaultSizeId: "50ml",
    image: img(
      "/images/products/noir-absolu.jpg",
      "Noir Absolu flacon with a deep mahogany juice, standing on travertine in raking afternoon light",
      344,
      390,
    ),
    gallery: [
      img(
        "/images/products/noir-absolu.jpg",
        "Noir Absolu flacon on travertine, front view",
        344,
        390,
      ),
      FINISHES["noir-absolu"].image,
      img(
        "/images/products/noir-absolu-plinth.jpg",
        "Noir Absolu on a dark stone plinth in low, directional light",
        292,
        292,
      ),
      img(
        "/images/products/noir-absolu-light.jpg",
        "Noir Absolu flacon with window shadows falling across the wall",
        292,
        292,
      ),
      img(
        "/images/editorial/oud-still-life.jpg",
        "Raw oud wood, dried petals and an amber vial on rough stone",
        292,
        292,
      ),
    ],
    storyImage: img("/images/editorial/oud-atomiser-smoke.jpg", "Split oud wood, resin and curling smoke on charred timber", 2048, 2048),
    finish: FINISHES["noir-absolu"],
    related: ["ambre-sacre", "foret-mystique", "discovery-set"],
    character: "magnetic and nocturnal",
  },
  {
    id: "mn-002",
    slug: "ambre-sacre",
    name: "Ambre Sacré",
    kind: "fragrance",
    concentration: "Eau de parfum",
    shortDescription: "Amber, vanilla and sandalwood.",
    tagline: "Warm stone at the end of a long afternoon.",
    story: [
      "Ambre Sacré is the warmth that stays in a stone wall after the sun has gone. It was composed around a single resin, aged until it lost every trace of sharpness.",
      "Bourbon vanilla and creamy sandalwood wrap the amber in something tender and close. It is a fragrance for the hours that are only yours: unhurried, golden and quietly sensual.",
    ],
    families: ["amber"],
    familyLabel: "Amber",
    notes: {
      top: ["Pink pepper", "Mandarin", "Cardamom"],
      heart: ["Amber resin", "Benzoin", "Orris"],
      base: ["Bourbon vanilla", "Sandalwood", "Tonka bean"],
    },
    ingredients: ["Amber resin", "Bourbon vanilla", "Sandalwood", "Benzoin", "Tonka bean", "Cardamom"],
    sizes: [
      { id: "30ml", label: "30 ml", price: 90, availability: "in_stock" },
      { id: "50ml", label: "50 ml", price: 135, availability: "in_stock" },
      { id: "100ml", label: "100 ml", price: 195, availability: "in_stock" },
    ],
    defaultSizeId: "50ml",
    image: img(
      "/images/products/ambre-sacre.jpg",
      "Ambre Sacré flacon with a honeyed juice, standing on travertine beneath window light",
      344,
      390,
    ),
    gallery: [
      img("/images/products/ambre-sacre.jpg", "Ambre Sacré flacon on travertine, front view", 344, 390),
      FINISHES["ambre-sacre"].image,
      img(
        "/images/products/ambre-sacre-light.jpg",
        "Ambre Sacré flacon with soft window shadows",
        292,
        292,
      ),
      img(
        "/images/editorial/black-amber-resin.jpg",
        "A shard of amber resin glowing on dark paper",
        1229,
        1692,
      ),
    ],
    storyImage: img("/images/editorial/black-amber-resin.jpg", "A shard of amber resin glowing on dark paper", 1229, 1692),
    finish: FINISHES["ambre-sacre"],
    related: ["noir-absolu", "blanc-silence", "discovery-set"],
    character: "warm and enveloping",
  },
  {
    id: "mn-003",
    slug: "blanc-silence",
    name: "Blanc Silence",
    kind: "fragrance",
    concentration: "Eau de parfum",
    shortDescription: "Iris, white musk and cedar.",
    tagline: "Early light in an empty gallery.",
    story: [
      "Blanc Silence is built on restraint. A powdery iris, cool and almost mineral, rests on clean white musk like chalk on paper.",
      "Atlas cedar gives it structure and a dry, pencil-shaving quiet. It is the fragrance of clean linen, bare walls and the calm that comes before anyone else is awake.",
    ],
    families: ["floral", "woody"],
    familyLabel: "Powdery floral",
    notes: {
      top: ["Aldehydes", "Pear", "Violet leaf"],
      heart: ["Orris butter", "Iris", "Heliotrope"],
      base: ["White musk", "Atlas cedar", "Ambrette"],
    },
    ingredients: ["Iris", "Orris butter", "White musk", "Atlas cedar", "Ambrette", "Violet leaf"],
    sizes: [
      { id: "30ml", label: "30 ml", price: 85, availability: "in_stock" },
      { id: "50ml", label: "50 ml", price: 125, availability: "in_stock" },
      { id: "100ml", label: "100 ml", price: 180, availability: "sold_out" },
    ],
    defaultSizeId: "50ml",
    image: img(
      "/images/products/blanc-silence.jpg",
      "Blanc Silence flacon with a pale golden juice, standing on travertine in warm light",
      344,
      390,
    ),
    gallery: [
      img("/images/products/blanc-silence.jpg", "Blanc Silence flacon on travertine, front view", 344, 390),
      FINISHES["blanc-silence"].image,
      img(
        "/images/products/blanc-silence-light.jpg",
        "Blanc Silence flacon with a lattice of window shadow",
        292,
        292,
      ),
      img(
        "/images/editorial/travertine-shadow.jpg",
        "Leaf shadows moving across a travertine surface",
        480,
        742,
      ),
    ],
    storyImage: img("/images/editorial/paper-trail.jpg", "A single ribbon of white paper curving down into soft light", 444, 555),
    finish: FINISHES["blanc-silence"],
    related: ["ambre-sacre", "foret-mystique", "discovery-set"],
    character: "luminous and composed",
  },
  {
    id: "mn-004",
    slug: "foret-mystique",
    name: "Forêt Mystique",
    kind: "fragrance",
    concentration: "Eau de parfum",
    shortDescription: "Vetiver, moss and bergamot.",
    tagline: "A forest path in the hour after rain.",
    story: [
      "Forêt Mystique opens like a door onto wet ground. Calabrian bergamot catches the light first, bright and brief, before the forest closes around it.",
      "Haitian vetiver and oakmoss bring an earthy, almost smoky depth, while a trace of cypress keeps the air moving. It is green without being fresh, and wild without being loud.",
    ],
    families: ["green", "woody"],
    familyLabel: "Green woody",
    notes: {
      top: ["Bergamot", "Cypress", "Juniper berry"],
      heart: ["Vetiver", "Violet leaf", "Clary sage"],
      base: ["Oakmoss", "Patchouli", "Birch tar"],
    },
    ingredients: ["Vetiver", "Oakmoss", "Bergamot", "Cypress", "Patchouli", "Birch tar"],
    sizes: [
      { id: "30ml", label: "30 ml", price: 95, availability: "in_stock" },
      { id: "50ml", label: "50 ml", price: 140, availability: "in_stock" },
      { id: "100ml", label: "100 ml", price: 205, availability: "in_stock" },
    ],
    defaultSizeId: "50ml",
    image: img(
      "/images/products/foret-mystique.jpg",
      "Forêt Mystique flacon with an olive-gold juice, standing on travertine in late light",
      344,
      390,
    ),
    gallery: [
      img("/images/products/foret-mystique.jpg", "Forêt Mystique flacon on travertine, front view", 344, 390),
      FINISHES["foret-mystique"].image,
      img(
        "/images/products/foret-mystique-light.jpg",
        "Forêt Mystique flacon in warm, angled light",
        292,
        292,
      ),
      img(
        "/images/editorial/wild-botanical.jpg",
        "A stem of wild umbellifer against a deep forest-green ground",
        1155,
        1185,
      ),
    ],
    storyImage: img("/images/editorial/wild-botanical.jpg", "A stem of wild umbellifer against a deep forest-green ground", 1155, 1185),
    finish: FINISHES["foret-mystique"],
    related: ["noir-absolu", "blanc-silence", "discovery-set"],
    character: "untamed and contemplative",
  },
  {
    id: "mn-005",
    slug: "discovery-set",
    name: "Discovery Set",
    kind: "set",
    concentration: "4 × 2 ml eau de parfum",
    shortDescription: "Four signatures in miniature.",
    tagline: "Begin with curiosity.",
    story: [
      "Four miniature vials of our signature eaux de parfum, presented in a black linen-textured case. Wear each one for a full day before you decide: a fragrance changes as it settles into your skin.",
      "The set includes Noir Absolu, Ambre Sacré, Blanc Silence and Forêt Mystique, each in 2 ml.",
    ],
    families: ["woody", "amber", "floral", "green"],
    familyLabel: "All four families",
    notes: {
      top: ["Bergamot", "Saffron", "Pink pepper", "Aldehydes"],
      heart: ["Oud", "Amber resin", "Iris", "Vetiver"],
      base: ["Black amber", "Vanilla", "White musk", "Oakmoss"],
    },
    ingredients: ["Oud", "Amber resin", "Iris", "Vetiver", "Vanilla", "White musk"],
    sizes: [{ id: "set", label: "4 × 2 ml", price: 35, availability: "in_stock" }],
    defaultSizeId: "set",
    image: img(
      "/images/products/discovery-set.jpg",
      "The Discovery Set: an open black case holding four miniature vials on travertine",
      292,
      292,
    ),
    gallery: [
      img(
        "/images/products/discovery-set.jpg",
        "The Discovery Set: an open black case holding four miniature vials",
        292,
        292,
      ),
      img(
        "/images/editorial/travertine-shadow.jpg",
        "Leaf shadows moving across a travertine surface",
        480,
        742,
      ),
    ],
    storyImage: img("/images/editorial/amber-light-refraction.jpg", "Amber light refracted through glass across a dark surface", 1400, 840),
    related: ["noir-absolu", "ambre-sacre", "blanc-silence"],
    character: "curious and open",
  },
];

export const FRAGRANCES = PRODUCTS.filter((p) => p.kind === "fragrance");

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getSize(product: Product, sizeId: string): ProductSize | undefined {
  return product.sizes.find((s) => s.id === sizeId);
}

export function getDefaultSize(product: Product): ProductSize {
  return getSize(product, product.defaultSizeId) ?? product.sizes[0];
}

/** The price shown on cards and used for price filtering and sorting. */
export function getDisplayPrice(product: Product): number {
  return getDefaultSize(product).price;
}

export function isPurchasable(product: Product): boolean {
  return product.sizes.some((s) => s.availability !== "sold_out");
}

export function getRelatedProducts(product: Product): Product[] {
  return product.related
    .map((slug) => getProduct(slug))
    .filter((p): p is Product => Boolean(p));
}

export function getFamilyLabel(id: ScentFamily): string {
  return SCENT_FAMILIES.find((f) => f.id === id)?.label ?? id;
}

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  in_stock: "In stock",
  low_stock: "Only a few remain",
  sold_out: "Sold out",
};

/**
 * Deterministic, accent-insensitive catalogue search across names, scent
 * families, notes and ingredients. Name matches rank above note matches.
 */
export function normalise(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

export type SearchResult = { product: Product; matchedOn: string };

export function searchProducts(query: string): SearchResult[] {
  const q = normalise(query);
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);

  const scored = PRODUCTS.map((product) => {
    const name = normalise(product.name);
    const families = product.families.map(getFamilyLabel).concat(product.familyLabel).map(normalise);
    const notes = [...product.notes.top, ...product.notes.heart, ...product.notes.base];

    let score = 0;
    let matchedOn = "";
    for (const term of terms) {
      if (name.includes(term)) {
        score += 10;
        matchedOn ||= product.familyLabel;
        continue;
      }
      const family = families.find((f) => f.includes(term));
      if (family) {
        score += 6;
        matchedOn ||= `${product.familyLabel} family`;
        continue;
      }
      // Signature ingredients outrank supporting notes.
      const ingredient = product.ingredients.find((m) => normalise(m).includes(term));
      if (ingredient) {
        score += 5;
        matchedOn ||= `Key ingredient · ${ingredient}`;
        continue;
      }
      const note = notes.find((m) => normalise(m).includes(term));
      if (note) {
        score += 3;
        matchedOn ||= `Note of ${note.toLowerCase()}`;
        continue;
      }
      return { product, score: 0, matchedOn };
    }
    return { product, score, matchedOn };
  });

  return scored
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ product, matchedOn }) => ({ product, matchedOn }));
}
