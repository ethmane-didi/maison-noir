"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { X } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { Button, ButtonLink } from "@/components/ui/button";
import { useUi } from "@/stores/ui";
import { useResolvedBag } from "@/hooks/use-resolved-bag";
import { totalsFor } from "@/lib/pricing";
import { BagLines } from "./bag-lines";
import { FreeShippingProgress, TotalsTable } from "./bag-summary";
import { EmptyState } from "./empty-state";

export function BagDrawer() {
  const panel = useUi((s) => s.panel);
  const close = useUi((s) => s.close);
  const pathname = usePathname();
  const { lines, unavailable, count } = useResolvedBag();
  const totals = totalsFor(lines);

  useEffect(() => {
    if (useUi.getState().panel === "bag") useUi.getState().close();
  }, [pathname]);

  return (
    <Sheet open={panel === "bag"} onClose={close} labelledBy="bag-title">
      <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-6 sm:px-8">
        <h2 id="bag-title" className="font-display text-[1.5rem]">
          Your bag <span className="font-sans text-ui tabular-nums text-noir/60">({count})</span>
        </h2>
        <button type="button" onClick={close} className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label="Close bag">
          <X aria-hidden="true" size={20} strokeWidth={1.25} />
        </button>
      </div>

      {lines.length === 0 && unavailable.length === 0 ? (
        <div className="flex flex-1 flex-col px-6 py-8 sm:px-8">
          <EmptyState
            title="A little space for possibility."
            action={
              <ButtonLink href="/collection" onClick={close} className="w-full" size="lg">
                Explore the collection
              </ButtonLink>
            }
          >
            Your bag is currently empty. Explore the collection or begin with our{" "}
            <Link href="/products/discovery-set" onClick={close} className="link-underline">
              discovery set
            </Link>
            .
          </EmptyState>
        </div>
      ) : (
        <>
          {lines.length > 0 ? (
            <div className="px-6 pt-6 sm:px-8">
              <FreeShippingProgress subtotal={totals.subtotal} />
            </div>
          ) : null}
          <div className="flex-1 px-6 py-6 sm:px-8">
            <BagLines lines={lines} unavailable={unavailable} onNavigate={close} />
          </div>
          {lines.length > 0 ? (
            <div className="sticky bottom-0 border-t border-line bg-ivory px-6 pb-6 pt-5 sm:px-8">
              <TotalsTable totals={totals} />
              <div className="mt-5 flex flex-col gap-2">
                <ButtonLink href="/checkout" size="lg" onClick={close}>
                  Proceed to checkout
                </ButtonLink>
                <div className="flex items-center justify-between pt-2 text-ui">
                  <Button variant="ghost" size="sm" className="-ml-0 h-10 px-0" onClick={close}>
                    <span className="link-underline">Continue shopping</span>
                  </Button>
                  <Link href="/bag" onClick={close} className="link-underline">
                    View full bag
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            // Only sold-out items: nothing to pay for, so no totals or checkout.
            <div className="sticky bottom-0 border-t border-line bg-ivory px-6 pb-6 pt-5 sm:px-8">
              <ButtonLink href="/collection" onClick={close} className="w-full" size="lg">
                Explore the collection
              </ButtonLink>
            </div>
          )}
        </>
      )}
    </Sheet>
  );
}
