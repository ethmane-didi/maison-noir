import { formatPrice, FREE_SHIPPING_THRESHOLD, type Totals } from "@/lib/pricing";

export function FreeShippingProgress({ subtotal }: { subtotal: number }) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  return (
    <div>
      <p className="text-fine text-noir/75">
        {remaining > 0
          ? `${formatPrice(remaining)} away from complimentary standard delivery.`
          : "Your order qualifies for complimentary standard delivery."}
      </p>
      <div className="mt-2 h-px w-full bg-noir/15" aria-hidden="true">
        <div className="h-px bg-amber transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function TotalsTable({ totals, shippingLabel = "Standard delivery" }: { totals: Totals; shippingLabel?: string }) {
  return (
    <dl className="flex flex-col gap-2 text-ui">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd>
      </div>
      <div className="flex justify-between text-noir/75">
        <dt>{shippingLabel}</dt>
        <dd className="tabular-nums">{totals.shipping === 0 ? "Complimentary" : formatPrice(totals.shipping)}</dd>
      </div>
      <div className="mt-2 flex items-baseline justify-between border-t border-line pt-3">
        <dt className="text-base">Total</dt>
        <dd className="font-display text-[1.5rem] tabular-nums">{formatPrice(totals.total)}</dd>
      </div>
      <p className="text-fine text-noir/65">Prices include VAT. Illustrative totals only.</p>
    </dl>
  );
}
