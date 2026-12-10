"use client";

import Link from "next/link";
import { useResolvedBag } from "@/hooks/use-resolved-bag";
import { totalsFor } from "@/lib/pricing";
import { BagLines } from "./bag-lines";
import { FreeShippingProgress, TotalsTable } from "./bag-summary";
import { EmptyState } from "./empty-state";
import { ButtonLink } from "@/components/ui/button";

export function BagPageView() {
  const { hydrated, lines, unavailable, count } = useResolvedBag();
  const totals = totalsFor(lines);

  if (!hydrated) {
    return <div aria-hidden="true" className="mt-10 h-64 bg-stone/40" />;
  }

  if (lines.length === 0 && unavailable.length === 0) {
    return (
      <EmptyState
        className="mt-10 max-w-xl"
        title="A little space for possibility."
        action={
          <ButtonLink href="/collection" size="lg" className="w-full sm:w-auto">
            Explore the collection
          </ButtonLink>
        }
      >
        Your bag is currently empty. Explore the collection or begin with our{" "}
        <Link href="/products/discovery-set" className="link-underline">
          discovery set
        </Link>
        .
      </EmptyState>
    );
  }

  return (
    <div className="grid-editorial mt-10 gap-y-12">
      <section aria-label={`Bag contents, ${count} items`} className="col-span-4 md:col-span-8 lg:col-span-7">
        <BagLines lines={lines} unavailable={unavailable} size="full" />
        <Link href="/collection" className="link-underline mt-8 inline-block text-ui">
          Continue shopping
        </Link>
      </section>
      {lines.length > 0 ? (
        <aside aria-labelledby="summary-title" className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9">
          <div className="bg-ivory-deep p-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:p-8">
            <h2 id="summary-title" className="font-display text-[1.75rem]">
              Summary
            </h2>
            <div className="mt-6">
              <FreeShippingProgress subtotal={totals.subtotal} />
            </div>
            <div className="mt-6">
              <TotalsTable totals={totals} />
            </div>
            <ButtonLink href="/checkout" size="lg" className="mt-6 w-full">
              Proceed to checkout
            </ButtonLink>
            <p className="mt-4 text-fine text-noir/65">
              A demonstration checkout. No payment details are requested and no order is placed.
            </p>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
