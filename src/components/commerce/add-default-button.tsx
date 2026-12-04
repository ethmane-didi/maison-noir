"use client";

import { useBag } from "@/stores/bag";
import { useUi } from "@/stores/ui";
import { getDefaultSize, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/pricing";
import { Button, type ButtonVariant } from "@/components/ui/button";

/** "Add to bag · €145" for the product's default size. */
export function AddDefaultButton({
  product,
  variant = "primary",
  className,
}: {
  product: Product;
  variant?: ButtonVariant;
  className?: string;
}) {
  const add = useBag((s) => s.add);
  const notify = useUi((s) => s.notify);
  const size = getDefaultSize(product);
  return (
    <Button
      variant={variant}
      size="lg"
      className={className}
      disabled={size.availability === "sold_out"}
      aria-label={`Add ${product.name}, ${size.label}, to bag, ${formatPrice(size.price)}`}
      onClick={() => {
        add(product.id, size.id, 1);
        notify({ kind: "bag", productId: product.id, sizeId: size.id, quantity: 1 });
      }}
    >
      Add to bag <span aria-hidden="true">·</span> {formatPrice(size.price)}
    </Button>
  );
}
