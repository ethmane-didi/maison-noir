import type { Metadata } from "next";
import { FragranceFinder } from "@/components/commerce/fragrance-finder";

export const metadata: Metadata = {
  title: "Fragrance finder",
  description: "A short, private consultation that recommends a MAISON NOIR fragrance from four thoughtful questions.",
  alternates: { canonical: "/fragrance-finder" },
};

export default function FinderPage() {
  return (
    <div className="shell pb-24 pt-[calc(var(--header-h)+3rem)] lg:pb-32 lg:pt-[calc(var(--header-h)+4rem)]">
      <header className="grid-editorial items-baseline gap-y-3 border-b border-line pb-6">
        <h1 className="font-display col-span-4 text-title md:col-span-4 lg:col-span-6">A private consultation</h1>
        <p className="col-span-4 text-ui text-noir/70 md:col-span-4 lg:col-span-5 lg:col-start-8 lg:text-right">
          Four questions, no right answers. We will suggest the fragrance that fits — and explain why.
        </p>
      </header>
      <div className="mt-12 lg:mt-16">
        <FragranceFinder />
      </div>
    </div>
  );
}
