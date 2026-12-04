"use client";

import { useBag } from "@/stores/bag";
import { useUi } from "@/stores/ui";
import { getDefaultSize, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/pricing";
import { cn } from "@/lib/cn";

/** Adds the default size straight from a card or editorial section. */
export function QuickAdd({
  product,
  className,
  label,
  variant = "text",
}: {
  product: Product;
  className?: string;
  label?: string;
  variant?: "text" | "bar";
}) {
  const add = useBag((s) => s.add);
  const notify = useUi((s) => s.notify);
  const size = getDefaultSize(product);
  const soldOut = size.availability === "sold_out";

  return (
    <button
      type="button"
      disabled={soldOut}
      onClick={() => {
        add(product.id, size.id, 1);
        notify({ kind: "bag", productId: product.id, sizeId: size.id, quantity: 1 });
      }}
      className={cn(
        variant === "bar"
          ? "flex h-12 w-full items-center justify-between bg-noir/90 px-4 text-ui text-ivory backdrop-blur-sm transition-colors hover:bg-noir disabled:bg-noir/60"
          : "link-reveal text-ui disabled:opacity-50",
        className,
      )}
      aria-label={soldOut ? `${product.name} ${size.label} is sold out` : `Add ${product.name}, ${size.label}, to bag`}
    >
      {variant === "bar" ? (
        <>
          <span>{soldOut ? "Sold out" : (label ?? "Add to bag")}</span>
          <span className="tabular-nums text-ivory/70">
            {size.label} · {formatPrice(size.price)}
          </span>
        </>
      ) : soldOut ? (
        "Sold out"
      ) : (
        (label ?? "Add to bag")
      )}
    </button>
  );
}
