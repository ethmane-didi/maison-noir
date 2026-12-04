import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { getDefaultSize, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/pricing";
import { WishlistButton } from "@/components/commerce/wishlist-button";
import { QuickAdd } from "@/components/commerce/quick-add";
import { cn } from "@/lib/cn";

type Props = {
  product: Product;
  sizes?: string;
  className?: string;
  /** Only one element per page may carry a product's view-transition name. */
  morph?: boolean;
  eager?: boolean;
  aspect?: "portrait" | "tall";
};

export function ProductCard({
  product,
  sizes = "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 50vw",
  className,
  morph = true,
  eager = false,
  aspect = "portrait",
}: Props) {
  const size = getDefaultSize(product);
  const href = `/products/${product.slug}`;

  const image = (
    <div className={cn("media-zoom relative overflow-hidden bg-stone", aspect === "tall" ? "aspect-[3/4]" : "aspect-[4/5]")}>
      <Image
        src={product.image.src}
        alt={product.image.alt}
        fill
        sizes={sizes}
        quality={85}
        loading={eager ? "eager" : "lazy"}
        className="object-cover"
      />
    </div>
  );

  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="relative">
        <Link href={href} prefetch tabIndex={-1} aria-hidden="true">
          {morph ? (
            <ViewTransition name={`product-${product.slug}`} share="mn-morph" default="none">
              {image}
            </ViewTransition>
          ) : (
            image
          )}
        </Link>
        <WishlistButton slug={product.slug} name={product.name} className="absolute right-1 top-1 z-10" />
        {/* Pointer devices: a quiet add bar rises from the image edge on hover or keyboard focus. */}
        <div className="absolute inset-x-0 bottom-0 z-10 hidden overflow-hidden [@media(hover:hover)]:block">
          <div className="translate-y-full transition-transform duration-300 ease-[var(--ease-maison)] group-hover:translate-y-0 group-focus-within:translate-y-0">
            <QuickAdd product={product} variant="bar" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-base uppercase leading-snug tracking-[0.04em] sm:text-[1.0625rem]">
          <Link href={href} prefetch className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-amber">
            {product.name}
          </Link>
        </h3>
        <p className="shrink-0 text-ui tabular-nums sm:text-[1.0625rem]">{formatPrice(size.price)}</p>
      </div>
      <p className="mt-1.5 text-ui text-amber sm:text-[1.0625rem]">{product.shortDescription}</p>
      <p className="mt-2 text-fine text-noir/75">
        {product.kind === "set" ? product.concentration : `${product.concentration} · ${size.label}`}
      </p>
      <div className="relative z-10 mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
        <span className="inline-flex items-baseline gap-1.5 text-ui" aria-hidden="true">
          <span className="link-reveal group-hover:bg-[length:100%_1px]">Discover</span>
          <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
        </span>
        {/* Touch devices have no hover, so the add action stays visible. */}
        <QuickAdd product={product} className="text-noir/70 hover:text-noir [@media(hover:hover)]:hidden" />
      </div>
    </article>
  );
}
