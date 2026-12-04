import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/commerce/checkout-flow";

export const metadata: Metadata = {
  title: "Checkout (demonstration)",
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout" },
};

export default function CheckoutPage() {
  return (
    <div className="shell pb-24 pt-[calc(var(--header-h)+3rem)] lg:pb-32 lg:pt-[calc(var(--header-h)+4rem)]">
      <h1 className="font-display text-display">Checkout</h1>
      <CheckoutFlow />
    </div>
  );
}
