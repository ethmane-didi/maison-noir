import { FRAGRANCES, getProduct, type Product } from "./products";

/**
 * Fragrance consultation. Every answer awards weights to one or more
 * fragrances; the recommendation is the highest total, with ties broken by
 * catalogue order. Fully deterministic: the same answers always produce
 * the same recommendation and explanation.
 */

type Slug = "noir-absolu" | "ambre-sacre" | "blanc-silence" | "foret-mystique";

export type FinderOption = {
  id: string;
  label: string;
  detail: string;
  /** Phrase used when explaining the recommendation. */
  reason: string;
  weights: Partial<Record<Slug, number>>;
};

export type FinderQuestion = {
  id: string;
  eyebrow: string;
  question: string;
  options: FinderOption[];
};

export const FINDER_QUESTIONS: FinderQuestion[] = [
  {
    id: "place",
    eyebrow: "Atmosphere",
    question: "Close your eyes. Where do you find yourself?",
    options: [
      {
        id: "library",
        label: "A library after midnight",
        detail: "Low light, old leather, the last of the fire.",
        reason: "you are drawn to rooms after dark",
        weights: { "noir-absolu": 3, "ambre-sacre": 1 },
      },
      {
        id: "terrace",
        label: "A stone terrace at dusk",
        detail: "Warm walls, the day's heat still held in the stone.",
        reason: "you are drawn to the warmth that lingers at dusk",
        weights: { "ambre-sacre": 3, "noir-absolu": 1 },
      },
      {
        id: "gallery",
        label: "An empty gallery at dawn",
        detail: "White walls, clean light, perfect quiet.",
        reason: "you are drawn to quiet, luminous spaces",
        weights: { "blanc-silence": 3 },
      },
      {
        id: "forest",
        label: "A forest after rain",
        detail: "Wet earth, moss underfoot, air that moves.",
        reason: "you are drawn to the outdoors after rain",
        weights: { "foret-mystique": 3 },
      },
    ],
  },
  {
    id: "material",
    eyebrow: "Material",
    question: "Which material would you keep close?",
    options: [
      {
        id: "leather",
        label: "Worn leather",
        detail: "Supple, smoky, softened by years.",
        reason: "you keep worn leather close",
        weights: { "noir-absolu": 3 },
      },
      {
        id: "resin",
        label: "Warm resin",
        detail: "Golden, sticky, faintly sweet.",
        reason: "you reach for golden resins",
        weights: { "ambre-sacre": 3, "noir-absolu": 1 },
      },
      {
        id: "linen",
        label: "Clean linen",
        detail: "Powdery, pale, freshly pressed.",
        reason: "you love the calm of clean linen",
        weights: { "blanc-silence": 3 },
      },
      {
        id: "bark",
        label: "Bark and roots",
        detail: "Earthy, green, a little wild.",
        reason: "you are drawn to roots and bark",
        weights: { "foret-mystique": 3, "blanc-silence": 1 },
      },
    ],
  },
  {
    id: "character",
    eyebrow: "Character",
    question: "How would you like to be remembered?",
    options: [
      {
        id: "magnetic",
        label: "Magnetic",
        detail: "A presence felt before it is seen.",
        reason: "you want to leave a magnetic impression",
        weights: { "noir-absolu": 2, "ambre-sacre": 1 },
      },
      {
        id: "tender",
        label: "Tender",
        detail: "Close, warm, quietly sensual.",
        reason: "you want to be remembered as tender",
        weights: { "ambre-sacre": 2, "blanc-silence": 1 },
      },
      {
        id: "precise",
        label: "Precise",
        detail: "Composed, understated, exact.",
        reason: "you value understatement",
        weights: { "blanc-silence": 2 },
      },
      {
        id: "free",
        label: "Free",
        detail: "Unhurried, curious, hard to pin down.",
        reason: "you want to feel free",
        weights: { "foret-mystique": 2, "blanc-silence": 1 },
      },
    ],
  },
  {
    id: "moment",
    eyebrow: "Moment",
    question: "When will you wear it most?",
    options: [
      {
        id: "evening",
        label: "Evenings out",
        detail: "Dinners, late conversations, the city at night.",
        reason: "it will be worn into the evening",
        weights: { "noir-absolu": 2, "ambre-sacre": 1 },
      },
      {
        id: "cold",
        label: "The colder months",
        detail: "Wool coats, early dark, candlelight.",
        reason: "it will keep you company through the colder months",
        weights: { "ambre-sacre": 2, "noir-absolu": 1 },
      },
      {
        id: "everyday",
        label: "Every day",
        detail: "Work, errands, a signature that never intrudes.",
        reason: "it needs to be wearable every day",
        weights: { "blanc-silence": 2, "foret-mystique": 1 },
      },
      {
        id: "travel",
        label: "Travelling",
        detail: "Trains, airports, long walks somewhere new.",
        reason: "it will travel with you",
        weights: { "foret-mystique": 2, "blanc-silence": 1 },
      },
    ],
  },
];

export type FinderAnswers = Record<string, string>;

export type FinderResult = {
  product: Product;
  alternate: Product;
  explanation: string;
  /** Percentage affinity for display, 0–100. */
  affinity: number;
};

export function recommend(answers: FinderAnswers): FinderResult {
  const totals = new Map<string, number>(FRAGRANCES.map((p) => [p.slug, 0]));
  const reasons: string[] = [];

  for (const question of FINDER_QUESTIONS) {
    const option = question.options.find((o) => o.id === answers[question.id]);
    if (!option) continue;
    for (const [slug, weight] of Object.entries(option.weights)) {
      totals.set(slug, (totals.get(slug) ?? 0) + (weight ?? 0));
    }
  }

  // Stable ranking: highest score first, catalogue order breaks ties.
  const ranked = FRAGRANCES.map((p, index) => ({ p, index, score: totals.get(p.slug) ?? 0 })).sort(
    (a, b) => b.score - a.score || a.index - b.index,
  );
  const winner = ranked[0].p;
  const alternate = ranked[1].p;

  for (const question of FINDER_QUESTIONS) {
    const option = question.options.find((o) => o.id === answers[question.id]);
    if (option && (option.weights[winner.slug as Slug] ?? 0) > 0) reasons.push(option.reason);
  }

  const maxPossible = FINDER_QUESTIONS.reduce(
    (sum, q) => sum + Math.max(...q.options.map((o) => o.weights[winner.slug as Slug] ?? 0)),
    0,
  );
  const affinity = maxPossible ? Math.round((ranked[0].score / maxPossible) * 100) : 0;

  const reasonText = joinReasons(reasons.slice(0, 3));
  const explanation = reasonText
    ? `Because ${reasonText}, we would begin with ${winner.name}: ${winner.character}, built on ${lowerList(
        winner.ingredients.slice(0, 3),
      )}.`
    : `We would begin with ${winner.name}: ${winner.character}, built on ${lowerList(
        winner.ingredients.slice(0, 3),
      )}.`;

  return { product: winner, alternate, explanation, affinity };
}

function joinReasons(parts: string[]): string {
  if (parts.length <= 1) return parts[0] ?? "";
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

function lowerList(items: string[]): string {
  const lower = items.map((i) => i.toLowerCase());
  return joinReasons(lower);
}

export function getDiscoverySet(): Product | undefined {
  return getProduct("discovery-set");
}
