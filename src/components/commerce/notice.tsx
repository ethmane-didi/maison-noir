"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useUi } from "@/stores/ui";
import { useResolvedBag } from "@/hooks/use-resolved-bag";
import { getProductById, getSize } from "@/lib/products";
import { formatPrice } from "@/lib/pricing";
import { Button } from "@/components/ui/button";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

const DURATION = 6000;

/**
 * Add-to-bag and wishlist feedback ("An invisible impression. Yours.").
 * Non-modal, announced politely, paused while hovered or focused.
 */
export function Notice() {
  const notice = useUi((s) => s.notice);
  const dismiss = useUi((s) => s.dismissNotice);
  const openPanel = useUi((s) => s.open);
  const { count: bagCount } = useResolvedBag();
  const ref = useRef<HTMLDivElement>(null);
  // Pausing is tied to one notice: dismissing it under the pointer fires no mouseleave/blur,
  // so a plain boolean would stay true and freeze every later notice.
  const [pausedId, setPausedId] = useState<number | null>(null);
  const paused = notice !== null && pausedId === notice.id;

  useEffect(() => {
    if (!notice || paused) return;
    const t = window.setTimeout(dismiss, DURATION);
    return () => window.clearTimeout(t);
  }, [notice, paused, dismiss]);

  useGSAP(
    () => {
      if (!notice || prefersReducedMotion()) return;
      gsap.fromTo(ref.current, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" });
    },
    { dependencies: [notice?.id] },
  );

  let title = "";
  let lines: string[] = [];
  if (notice?.kind === "bag") {
    const product = getProductById(notice.productId);
    const size = product ? getSize(product, notice.sizeId) : undefined;
    title = "An invisible impression. Yours.";
    if (product && size) {
      lines = [
        `${product.name} · ${size.label} · ${formatPrice(size.price * notice.quantity)}${notice.quantity > 1 ? ` (${notice.quantity})` : ""}`,
        "Added to your bag.",
      ];
    }
  } else if (notice?.kind === "message") {
    title = notice.title;
    lines = [notice.body];
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-end p-3 sm:p-6">
      <div role="status" aria-live="polite" aria-atomic="true" className="w-full max-w-sm">
        {notice ? (
          <div
            ref={ref}
            key={notice.id}
            className="pointer-events-auto relative bg-stone p-6 text-noir shadow-[0_24px_60px_-30px_rgb(20_20_18/0.45)]"
            onMouseEnter={() => setPausedId(notice.id)}
            onMouseLeave={() => setPausedId(null)}
            onFocus={() => setPausedId(notice.id)}
            onBlur={() => setPausedId(null)}
          >
            <button
              type="button"
              onClick={dismiss}
              className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center"
              aria-label="Dismiss notification"
            >
              <X aria-hidden="true" size={16} strokeWidth={1.25} />
            </button>
            <p className="font-display pr-8 text-[1.5rem] leading-tight">{title}</p>
            <div className="mt-2 text-ui text-noir/80">
              {lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            {notice.kind === "bag" ? (
              <Button
                className="mt-5 w-full"
                onClick={() => {
                  // This button disappears with the notice, so hand focus to the header Bag
                  // button first: the drawer returns focus there when it closes.
                  document.querySelector<HTMLElement>("[data-bag-trigger]")?.focus({ preventScroll: true });
                  dismiss();
                  openPanel("bag");
                }}
              >
                View bag ({bagCount})
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
