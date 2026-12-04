"use client";

import { useState } from "react";
import { AVAILABILITY_LABEL, type Product } from "@/lib/products";
import { formatPrice, FREE_SHIPPING_THRESHOLD } from "@/lib/pricing";
import { useBag } from "@/stores/bag";
import { useUi } from "@/stores/ui";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { WishlistButton } from "@/components/commerce/wishlist-button";
import { cn } from "@/lib/cn";

export function PurchasePanel({ product }: { product: Product }) {
  const firstAvailable = product.sizes.find((s) => s.availability !== "sold_out");
  const initial =
    product.sizes.find((s) => s.id === product.defaultSizeId && s.availability !== "sold_out") ??
    firstAvailable ??
    product.sizes[0];
  const [sizeId, setSizeId] = useState(initial.id);
  const [quantity, setQuantity] = useState(1);
  const add = useBag((s) => s.add);
  const notify = useUi((s) => s.notify);

  const size = product.sizes.find((s) => s.id === sizeId) ?? initial;
  const soldOut = size.availability === "sold_out";
  const total = size.price * quantity;

  const onAdd = () => {
    if (soldOut) return;
    add(product.id, size.id, quantity);
    notify({ kind: "bag", productId: product.id, sizeId: size.id, quantity });
    setQuantity(1);
  };

  return (
    <div className="flex flex-col gap-7">
      <p className="flex items-baseline justify-between gap-4">
        <span className="font-display text-[1.75rem] leading-none tabular-nums">{formatPrice(size.price)}</span>
        <span className="text-fine text-noir/65">
          {product.kind === "set" ? product.concentration : `${product.concentration} · ${size.label} · 20% concentration`}
        </span>
      </p>
      {product.sizes.length > 1 ? (
        <fieldset>
          <legend className="text-fine">
            Size <span className="text-noir/60">· {size.label}</span>
          </legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {product.sizes.map((option) => {
              const unavailable = option.availability === "sold_out";
              const selected = option.id === sizeId;
              return (
                <label
                  key={option.id}
                  className={cn(
                    "relative flex h-[3.25rem] cursor-pointer flex-col justify-center border px-4 text-ui transition-colors duration-200",
                    "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-amber",
                    selected ? "border-noir bg-noir text-ivory" : "border-noir/20 hover:border-noir/60",
                    unavailable && "cursor-not-allowed text-noir/45 line-through decoration-noir/40",
                    unavailable && selected && "bg-stone text-noir/60",
                  )}
                >
                  <input
                    type="radio"
                    name={`size-${product.slug}`}
                    value={option.id}
                    checked={selected}
                    onChange={() => setSizeId(option.id)}
                    className="sr-only"
                    aria-describedby={unavailable ? `${product.slug}-${option.id}-status` : undefined}
                  />
                  <span>{option.label}</span>
                  <span className={cn("text-fine tabular-nums", selected ? "text-ivory/70" : "text-noir/60")}>
                    {formatPrice(option.price)}
                  </span>
                  {unavailable ? (
                    <span id={`${product.slug}-${option.id}-status`} className="sr-only">
                      Sold out
                    </span>
                  ) : null}
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <QuantityStepper
          label={`Quantity, ${product.name}`}
          value={quantity}
          onChange={setQuantity}
          className="h-[3.25rem] self-start sm:self-auto"
        />
        <Button
          variant="primary"
          size="lg"
          className="w-full sm:w-auto sm:flex-1"
          onClick={onAdd}
          disabled={soldOut}
          aria-describedby={`${product.slug}-availability`}
        >
          {soldOut ? (
            "Sold out in this size"
          ) : (
            <>
              Add to bag <span aria-hidden="true">·</span> <span className="tabular-nums">{formatPrice(total)}</span>
            </>
          )}
        </Button>
      </div>

      <div className="-mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <p id={`${product.slug}-availability`} className="flex items-center gap-2 text-fine text-noir/75">
          <span
            aria-hidden="true"
            className={cn(
              "inline-block size-1.5 rounded-full",
              size.availability === "in_stock" && "bg-[#5d6b4a]",
              size.availability === "low_stock" && "bg-amber",
              size.availability === "sold_out" && "bg-noir/40",
            )}
          />
          {AVAILABILITY_LABEL[size.availability]}
          {size.availability !== "sold_out" ? " · Dispatched within 2 working days" : " · Try another size"}
        </p>
        <WishlistButton slug={product.slug} name={product.name} variant="text" />
      </div>

      <p className="text-fine text-noir/65">
        Complimentary standard delivery over {formatPrice(FREE_SHIPPING_THRESHOLD)}. Demonstration store: no payment is taken.
      </p>
    </div>
  );
}
