import type { Metadata } from "next";
import { WishlistView } from "@/components/commerce/wishlist-view";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved fragrances from MAISON NOIR.",
  robots: { index: false },
  alternates: { canonical: "/wishlist" },
};

export default function WishlistPage() {
  return (
    <div className="shell pb-24 pt-[calc(var(--header-h)+3rem)] lg:pb-32 lg:pt-[calc(var(--header-h)+4rem)]">
      <h1 className="font-display text-display">Wishlist</h1>
      <WishlistView />
    </div>
  );
}
