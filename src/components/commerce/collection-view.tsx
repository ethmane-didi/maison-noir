"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getDefaultSize, SCENT_FAMILIES, type Product, type ScentFamily } from "@/lib/products";
import { formatPrice } from "@/lib/pricing";
import { QuickAdd } from "./quick-add";
import {
  activeFilterCount,
  applyCollection,
  parseCollectionParams,
  PRICE_BANDS,
  serialiseCollectionState,
  SORTS,
  type CollectionState,
  type PriceBand,
  type SortKey,
} from "@/lib/collection";
import { ProductCard } from "@/components/product/product-card";
import { Sheet } from "@/components/ui/sheet";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "./empty-state";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";

export function CollectionView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const grid = useRef<HTMLDivElement>(null);

  const state = parseCollectionParams(new URLSearchParams(searchParams.toString()));
  const products = applyCollection(state);
  // The discovery set closes the collection as its own band rather than an orphaned card.
  const fragrances = products.filter((p) => p.kind === "fragrance");
  const set = products.find((p) => p.kind === "set");
  const activeCount = activeFilterCount(state);
  const stateKey = serialiseCollectionState(state);

  const update = (next: Partial<CollectionState>) => {
    const qs = serialiseCollectionState({ ...state, ...next });
    startTransition(() => router.replace(`${pathname}${qs}`, { scroll: false }));
  };

  const toggleFamily = (id: ScentFamily) =>
    update({ families: state.families.includes(id) ? state.families.filter((f) => f !== id) : [...state.families, id] });
  const setPrice = (id: PriceBand) => update({ price: state.price === id ? null : id });
  const clear = () => update({ families: [], price: null });

  // Smooth category filtering: re-entering cards rise softly.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-card]", { autoAlpha: 0, y: 14, duration: 0.45, stagger: 0.05, ease: "power2.out", clearProps: "all" });
    },
    { dependencies: [stateKey], scope: grid },
  );

  const familyControls = (
    <fieldset>
      <legend className="eyebrow text-noir/70">Scent family</legend>
      <div className="mt-1 flex flex-wrap gap-x-6 gap-y-0">
        {SCENT_FAMILIES.map((family) => {
          const on = state.families.includes(family.id);
          return (
            <button
              key={family.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggleFamily(family.id)}
              title={family.description}
              className={cn(
                "relative h-11 text-ui transition-colors duration-200",
                "after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300",
                on ? "text-noir after:scale-x-100" : "text-noir/70 after:scale-x-0 hover:text-noir",
              )}
            >
              {family.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );

  const priceControls = (
    <fieldset>
      <legend className="eyebrow text-noir/70">Price</legend>
      <div className="mt-1 flex flex-wrap gap-x-6 gap-y-0">
        {PRICE_BANDS.map((band) => {
          const on = state.price === band.id;
          return (
            <button
              key={band.id}
              type="button"
              aria-pressed={on}
              onClick={() => setPrice(band.id)}
              className={cn(
                "relative h-11 text-ui transition-colors duration-200",
                "after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300",
                on ? "text-noir after:scale-x-100" : "text-noir/70 after:scale-x-0 hover:text-noir",
              )}
            >
              {band.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );

  const sortControl = (
    <div className="relative">
      <label htmlFor="collection-sort" className="sr-only">
        Sort by
      </label>
      <select
        id="collection-sort"
        value={state.sort}
        onChange={(e) => update({ sort: e.target.value as SortKey })}
        className="h-11 w-full appearance-none border border-noir/50 bg-transparent pl-4 pr-10 text-ui hover:border-noir/70"
      >
        {SORTS.map((s) => (
          <option key={s.id} value={s.id}>
            Sort: {s.label}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" size={14} strokeWidth={1.25} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
    </div>
  );

  const count = (
    <p className="text-ui text-noir/70" role="status" aria-live="polite">
      {products.length} {products.length === 1 ? "fragrance" : "fragrances"}
      {activeCount ? " match your selection" : ""}
    </p>
  );

  return (
    <>
      {/* Desktop filter bar */}
      <div className="hidden border-y border-line py-6 lg:block">
        <div className="flex items-end justify-between gap-10">
          <div className="flex flex-wrap items-end gap-10">
            {familyControls}
            {priceControls}
          </div>
          <div className="flex w-64 shrink-0 flex-col gap-3">{sortControl}</div>
        </div>
        <div className="mt-5 flex items-center justify-between">
          {count}
          {activeCount ? (
            <button type="button" onClick={clear} className="link-underline text-ui">
              Clear filters ({activeCount})
            </button>
          ) : null}
        </div>
      </div>

      {/* Mobile / tablet filter bar */}
      <div data-sticky-filters className="sticky top-[var(--header-h)] z-30 -mx-[var(--margin)] flex items-center justify-between gap-3 border-y border-line bg-ivory/95 px-[var(--margin)] py-3 backdrop-blur-sm lg:hidden">
        <Button variant="outline" size="sm" onClick={() => setFiltersOpen(true)} aria-haspopup="dialog">
          <SlidersHorizontal aria-hidden="true" size={15} strokeWidth={1.25} />
          Filter{activeCount ? ` (${activeCount})` : ""}
        </Button>
        <div className="w-48">{sortControl}</div>
      </div>
      <div className="mt-4 flex items-center justify-between lg:hidden">
        {count}
        {activeCount ? (
          <button type="button" onClick={clear} className="link-underline text-ui">
            Clear
          </button>
        ) : null}
      </div>

      {products.length === 0 ? (
        <EmptyState
          className="mt-10 max-w-xl"
          title="Not quite a match."
          action={
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={clear}>
                Clear filters
              </Button>
              <ButtonLink href="/fragrance-finder" variant="outline" size="lg">
                Find your fragrance
              </ButtonLink>
            </div>
          }
        >
          No fragrance matches this combination of family and price. Widen your selection, or let us guide you to a
          scent.
        </EmptyState>
      ) : (
        <div ref={grid}>
          {fragrances.length ? (
            <ul className="mt-8 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-14 lg:mt-12 lg:grid-cols-4">
              {fragrances.map((product, i) => (
                <li key={product.id} data-card>
                  <ProductCard product={product} eager={i < 4} sizes="(min-width: 1024px) 23vw, 50vw" />
                </li>
              ))}
            </ul>
          ) : null}
          {set ? <SetBand product={set} /> : null}
        </div>
      )}

      <Sheet open={filtersOpen} onClose={() => setFiltersOpen(false)} labelledBy="filters-title">
        <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-6">
          <h2 id="filters-title" className="font-display text-[1.5rem]">
            Filter
          </h2>
          <button
            type="button"
            onClick={() => setFiltersOpen(false)}
            className="-mr-2 flex h-11 w-11 items-center justify-center"
            aria-label="Close filters"
          >
            <X aria-hidden="true" size={20} strokeWidth={1.25} />
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-8 px-6 py-8">
          {familyControls}
          {priceControls}
        </div>
        <div className="sticky bottom-0 flex gap-3 border-t border-line bg-ivory p-6">
          <Button variant="outline" size="lg" className="flex-1" onClick={clear} disabled={!activeCount}>
            Clear
          </Button>
          <Button size="lg" className="flex-[2]" onClick={() => setFiltersOpen(false)}>
            Show {products.length} {products.length === 1 ? "result" : "results"}
          </Button>
        </div>
      </Sheet>
    </>
  );
}

export function CollectionSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="hidden h-[9.5rem] border-y border-line lg:block" />
      <ul className="mt-8 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-14 lg:mt-12 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <li key={i}>
            <div className="aspect-[4/5] bg-stone/60" />
            <div className="mt-4 h-4 w-2/3 bg-stone/60" />
            <div className="mt-2 h-4 w-1/2 bg-stone/40" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function SetBand({ product }: { product: Product }) {
  const size = getDefaultSize(product);
  return (
    <section
      data-card
      aria-label={product.name}
      className="group relative mt-16 grid items-center gap-6 border-t border-line pt-10 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-10 lg:mt-24 lg:grid-cols-[minmax(0,17rem)_1fr]"
    >
      <Link href={`/products/${product.slug}`} prefetch tabIndex={-1} aria-hidden="true" className="media-zoom relative block aspect-square overflow-hidden bg-stone">
        <Image src={product.image.src} alt="" fill sizes="(min-width: 640px) 17rem, 100vw" className="object-cover" />
      </Link>
      <div>
        <h2 className="font-display text-title">
          <Link href={`/products/${product.slug}`} prefetch className="link-reveal">
            Not ready to choose?
          </Link>
        </h2>
        <p className="mt-3 max-w-md text-body text-noir/75">
          The {product.name}: all four signatures in 2 ml vials, to wear for a day each before you decide.
        </p>
        <div className="mt-6 flex items-center gap-6">
          <p className="text-ui tabular-nums">
            {formatPrice(size.price)} <span className="text-noir/60">· {size.label}</span>
          </p>
          <QuickAdd product={product} className="text-noir" />
        </div>
      </div>
    </section>
  );
}
