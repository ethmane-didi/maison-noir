import type { Metadata } from "next";
import { BagPageView } from "@/components/commerce/bag-page";

export const metadata: Metadata = {
  title: "Your bag",
  robots: { index: false },
  alternates: { canonical: "/bag" },
};

export default function BagPage() {
  return (
    <div className="shell pb-24 pt-[calc(var(--header-h)+3rem)] lg:pb-32 lg:pt-[calc(var(--header-h)+4rem)]">
      <h1 className="font-display text-display">Your bag</h1>
      <BagPageView />
    </div>
  );
}
