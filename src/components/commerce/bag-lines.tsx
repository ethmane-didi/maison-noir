"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatPrice, type ResolvedLine, type UnavailableLine } from "@/lib/pricing";
import { AVAILABILITY_LABEL } from "@/lib/products";
import { useBag } from "@/stores/bag";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { cn } from "@/lib/cn";

type Props = {
  lines: ResolvedLine[];
  /** Sold-out variants: listed so they can be seen and removed, but never priced. */
  unavailable?: UnavailableLine[];
  onNavigate?: () => void;
  size?: "compact" | "full";
};

export function BagLines({ lines, unavailable = [], onNavigate, size = "compact" }: Props) {
  const setQuantity = useBag((s) => s.setQuantity);
  const remove = useBag((s) => s.remove);
  const [announcement, setAnnouncement] = useState("");

  return (
    <>
      <ul className="flex flex-col">
        {lines.map((line) => {
          const href = `/products/${line.product.slug}`;
          return (
            <li key={line.key} className="flex gap-4 border-b border-line py-5 first:pt-0 sm:gap-5">
              <Link
                href={href}
                onClick={onNavigate}
                tabIndex={-1}
                aria-hidden="true"
                className={cn("relative shrink-0 overflow-hidden bg-stone", size === "full" ? "h-36 w-28 sm:h-44 sm:w-36" : "h-28 w-[5.5rem]")}
              >
                <Image src={line.product.image.src} alt="" fill sizes="144px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-ui uppercase tracking-[0.04em]">
                    <Link href={href} onClick={onNavigate} className="link-reveal">
                      {line.product.name}
                    </Link>
                  </h3>
                  <p className="text-ui tabular-nums" aria-label={`Line total ${formatPrice(line.lineTotal)}`}>
                    {formatPrice(line.lineTotal)}
                  </p>
                </div>
                <p className="mt-1 text-fine text-noir/65">
                  {line.product.kind === "set" ? line.product.concentration : `${line.product.concentration} · ${line.size.label}`}
                  {line.quantity > 1 ? ` · ${formatPrice(line.unitPrice)} each` : ""}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                  <QuantityStepper
                    size="sm"
                    label={`Quantity, ${line.product.name} ${line.size.label}`}
                    value={line.quantity}
                    onChange={(q) => {
                      setQuantity(line.key, q);
                      setAnnouncement(`${line.product.name} ${line.size.label}: quantity ${q}.`);
                    }}
                  />
                  <button
                    type="button"
                    className="link-reveal text-fine text-noir/70 hover:text-noir"
                    onClick={() => {
                      remove(line.key);
                      setAnnouncement(`${line.product.name} ${line.size.label} removed from your bag.`);
                    }}
                    aria-label={`Remove ${line.product.name} ${line.size.label} from bag`}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          );
        })}
        {unavailable.map((line) => {
          const href = `/products/${line.product.slug}`;
          return (
            <li key={line.key} className="flex gap-4 border-b border-line py-5 first:pt-0 sm:gap-5">
              <Link
                href={href}
                onClick={onNavigate}
                tabIndex={-1}
                aria-hidden="true"
                className={cn("relative shrink-0 overflow-hidden bg-stone opacity-60", size === "full" ? "h-36 w-28 sm:h-44 sm:w-36" : "h-28 w-[5.5rem]")}
              >
                <Image src={line.product.image.src} alt="" fill sizes="144px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-ui uppercase tracking-[0.04em]">
                    <Link href={href} onClick={onNavigate} className="link-reveal">
                      {line.product.name}
                    </Link>
                  </h3>
                  <p className="text-ui text-amber-deep">{AVAILABILITY_LABEL.sold_out}</p>
                </div>
                <p className="mt-1 text-fine text-noir/65">
                  {line.product.kind === "set" ? line.product.concentration : `${line.product.concentration} · ${line.size.label}`}
                  {line.quantity > 1 ? ` · ${line.quantity} requested` : ""}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                  <p className="text-fine text-noir/65">Not included in your total.</p>
                  <button
                    type="button"
                    className="link-reveal text-fine text-noir/70 hover:text-noir"
                    onClick={() => {
                      remove(line.key);
                      setAnnouncement(`${line.product.name} ${line.size.label} removed from your bag.`);
                    }}
                    aria-label={`Remove ${line.product.name} ${line.size.label} from bag`}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </>
  );
}
