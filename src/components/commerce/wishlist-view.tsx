"use client";

import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "@/stores/wishlist";
import { useBag } from "@/stores/bag";
import { useUi } from "@/stores/ui";
import { useHydrated } from "@/hooks/use-hydrated";
import { getDefaultSize, getProduct, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/pricing";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "./empty-state";

export function WishlistView() {
  const hydrated = useHydrated();
  const slugs = useWishlist((s) => s.slugs);
  const remove = useWishlist((s) => s.remove);
  const add = useBag((s) => s.add);
  const notify = useUi((s) => s.notify);

  if (!hydrated) return <div aria-hidden="true" className="mt-10 h-64 bg-stone/40" />;

  const products = slugs.map(getProduct).filter((p): p is Product => Boolean(p));

  if (products.length === 0) {
    return (
      <EmptyState
        className="mt-10 max-w-xl"
        title="Nothing saved, yet."
        action={
          <ButtonLink href="/collection" size="lg">
            Explore the collection
          </ButtonLink>
        }
      >
        Save the fragrances that stay with you — tap the heart on any fragrance and it will wait for you here, even
        after you close this page.
      </EmptyState>
    );
  }

  const moveToBag = (product: Product) => {
    const size = getDefaultSize(product);
    add(product.id, size.id, 1);
    remove(product.slug);
    notify({ kind: "bag", productId: product.id, sizeId: size.id, quantity: 1 });
  };

  return (
    <>
      <p className="mt-6 text-ui text-noir/70" role="status" aria-live="polite">
        {products.length} saved {products.length === 1 ? "fragrance" : "fragrances"}
      </p>
      <ul className="mt-8 grid gap-x-[var(--gutter)] gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => {
          const size = getDefaultSize(product);
          const available = size.availability !== "sold_out";
          return (
            <li key={product.id} className="flex flex-col">
              <Link href={`/products/${product.slug}`} className="group block">
                <div className="media-zoom relative aspect-[4/5] overflow-hidden bg-stone">
                  <Image src={product.image.src} alt={product.image.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h2 className="text-base uppercase tracking-[0.04em]">
                    <span className="link-reveal">{product.name}</span>
                  </h2>
                  <span className="text-ui tabular-nums">{formatPrice(size.price)}</span>
                </div>
              </Link>
              <p className="mt-1 text-ui text-amber">{product.shortDescription}</p>
              <p className="mt-1 text-fine text-noir/65">
                {product.kind === "set" ? product.concentration : `${product.concentration} · ${size.label}`}
              </p>
              <div className="mt-5 flex items-center gap-5">
                <Button size="sm" onClick={() => moveToBag(product)} disabled={!available} className="flex-1">
                  {available ? "Move to bag" : "Sold out"}
                </Button>
                <button
                  type="button"
                  className="link-underline text-ui"
                  onClick={() => {
                    remove(product.slug);
                    notify({ kind: "message", title: "Removed from your wishlist.", body: `${product.name} is no longer saved.` });
                  }}
                  aria-label={`Remove ${product.name} from wishlist`}
                >
                  Remove
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
