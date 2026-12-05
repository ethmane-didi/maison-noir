export type JournalBlock =
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "heading"; text: string };

export type JournalArticle = {
  slug: string;
  title: string;
  category: "Memory" | "Craft" | "Scent culture" | "Ritual";
  excerpt: string;
  readingTime: string;
  /** ISO date. */
  date: string;
  /** `position` is a Tailwind object-position class that keeps faces in frame when the image is cropped. */
  image: { src: string; alt: string; width: number; height: number; position?: string };
  relatedProduct?: string;
  body: JournalBlock[];
};

export const ARTICLES: JournalArticle[] = [
  {
    slug: "what-the-nose-remembers",
    title: "What the nose remembers",
    category: "Memory",
    excerpt:
      "Smell is the only sense wired almost directly to the parts of the brain that hold emotion and memory. That is why a scent can return a whole afternoon to you.",
    readingTime: "6 min read",
    date: "2026-10-14",
    image: {
      src: "/images/campaign/memory-couple.jpg",
      alt: "In black and white, a woman with her eyes closed mists fragrance at her throat as a man leans in behind her",
      width: 1200,
      height: 1000,
      position: "object-[50%_28%]",
    },
    relatedProduct: "noir-absolu",
    body: [
      {
        type: "paragraph",
        text: "Ask anyone to describe the smell of their grandmother's house and they will rarely answer with a list of materials. They will tell you about a staircase, a coat, a Sunday. Scent does not arrive as information. It arrives as a place.",
      },
      {
        type: "paragraph",
        text: "Unlike sight or sound, smell travels a remarkably short route to the brain's emotional centres. Before we have named what we are smelling, we already feel something about it. This is the quiet power perfumers work with: not the description of a memory, but the trigger for one.",
      },
      { type: "heading", text: "Composing for recollection" },
      {
        type: "paragraph",
        text: "When we began Noir Absolu, the brief was a single line: a library in winter. Rather than reproducing leather or wood literally, the composition looks for the feeling of the room — the warmth held in old materials, the stillness, the faint sweetness of resin.",
      },
      {
        type: "quote",
        text: "A fragrance should not describe a memory. It should leave room for yours.",
        cite: "Notes from the atelier",
      },
      {
        type: "paragraph",
        text: "This is why our fragrances are deliberately open. They are built around a few strong materials, with space between them, so that the person wearing them can fill in the rest.",
      },
    ],
  },
  {
    slug: "resin-slowly",
    title: "Resin, slowly",
    category: "Craft",
    excerpt:
      "Amber in perfumery is not a single material but an accord of resins, balsams and time. A short study of the warmth at the heart of Ambre Sacré.",
    readingTime: "5 min read",
    date: "2026-09-02",
    image: {
      src: "/images/editorial/black-amber-resin.jpg",
      alt: "A shard of amber resin glowing on dark paper in low light",
      width: 1229,
      height: 1692,
    },
    relatedProduct: "ambre-sacre",
    body: [
      {
        type: "paragraph",
        text: "The word amber does two jobs in perfumery. It names the fossilised resin we know as a gemstone, which has almost no smell, and it names a warm, balsamic accord built from labdanum, benzoin and vanilla. It is the second that perfumers mean.",
      },
      {
        type: "paragraph",
        text: "Labdanum is gathered from the sticky leaves of the rockrose shrub. Benzoin weeps from the bark of the styrax tree. Both are dark, viscous and slow, and both improve with patience.",
      },
      { type: "heading", text: "Time as an ingredient" },
      {
        type: "paragraph",
        text: "For Ambre Sacré, the amber accord is macerated for several weeks before it meets the rest of the formula. The sharper, medicinal edges soften and the warmth rounds out, so the fragrance feels worn-in from the first moment.",
      },
      {
        type: "quote",
        text: "Some materials can be rushed. Resins cannot.",
      },
    ],
  },
  {
    slug: "after-the-rain",
    title: "After the rain",
    category: "Scent culture",
    excerpt:
      "Petrichor, vetiver and the long tradition of fragrances that smell of wet earth. On the green, quiet world behind Forêt Mystique.",
    readingTime: "4 min read",
    date: "2026-07-21",
    image: {
      src: "/images/editorial/wild-botanical.jpg",
      alt: "A stem of wild umbellifer against a deep forest-green ground",
      width: 1155,
      height: 1185,
    },
    relatedProduct: "foret-mystique",
    body: [
      {
        type: "paragraph",
        text: "There is a name for the smell of the first rain on dry ground: petrichor. It comes from oils released by plants during dry spells and from compounds produced in the soil, carried into the air as the drops land.",
      },
      {
        type: "paragraph",
        text: "Perfumers have chased it for a century. Vetiver, a grass whose roots smell of damp earth and smoke, is one of the most faithful ways to suggest it. Oakmoss — a lichen, not a moss — adds the shade beneath the trees.",
      },
      { type: "heading", text: "Green, not fresh" },
      {
        type: "paragraph",
        text: "Many green fragrances aim to feel crisp and clean. Forêt Mystique goes the other way: towards the darker, quieter green of a forest floor, where everything is slowly turning back into earth.",
      },
    ],
  },
  {
    slug: "on-wearing-less",
    title: "On wearing less",
    category: "Ritual",
    excerpt:
      "One spray, applied with intention, says more than five. A short guide to wearing fragrance so it is discovered rather than announced.",
    readingTime: "3 min read",
    date: "2026-05-30",
    image: {
      src: "/images/campaign/memory-portrait.jpg",
      alt: "In black and white, a woman with her eyes closed holds a crystal flacon close to her face",
      width: 832,
      height: 1248,
      position: "object-[50%_38%]",
    },
    relatedProduct: "blanc-silence",
    body: [
      {
        type: "paragraph",
        text: "The most memorable fragrances are rarely the loudest in the room. They are noticed when someone leans in, or in the scarf you take off at the end of the day.",
      },
      { type: "heading", text: "Where to apply" },
      {
        type: "paragraph",
        text: "Warm skin carries fragrance best: the inside of the wrists, the base of the throat, behind the ears. Avoid rubbing your wrists together — it does not damage the fragrance, but it does hurry its first notes.",
      },
      {
        type: "paragraph",
        text: "For a softer trail, spray once into the air and walk through it, or mist the inside of a coat. Fabric holds fragrance longer than skin and releases it gently through the day.",
      },
      {
        type: "quote",
        text: "An invisible signature is one that others have to come closer to read.",
      },
    ],
  },
];

export function getArticle(slug: string): JournalArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function formatArticleDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
