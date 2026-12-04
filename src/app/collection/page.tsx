import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionSkeleton, CollectionView } from "@/components/commerce/collection-view";

export const metadata: Metadata = {
  title: "The collection",
  description:
    "Four gender-neutral eaux de parfum and a discovery set from MAISON NOIR, a fictional independent fragrance house. Filter by scent family and price.",
  alternates: { canonical: "/collection" },
  openGraph: { url: "/collection", title: "The collection · MAISON NOIR" },
};

export default function CollectionPage() {
  return (
    <div className="shell pb-24 pt-[calc(var(--header-h)+3rem)] lg:pb-32 lg:pt-[calc(var(--header-h)+4.5rem)]">
      <header className="grid-editorial items-end gap-y-6 pb-10 lg:pb-14">
        <div className="col-span-4 md:col-span-5 lg:col-span-7">
          <p className="eyebrow text-amber">The collection</p>
          <h1 className="font-display mt-5 text-display">
            Every scent begins as a memory.
          </h1>
        </div>
        <p className="col-span-4 text-body text-noir/80 md:col-span-3 lg:col-span-4 lg:col-start-9">
          Four eaux de parfum and a discovery set. Composed in small batches, gender-neutral and concentrated at 20% for
          a close, lasting trail.
        </p>
      </header>
      <Suspense fallback={<CollectionSkeleton />}>
        <CollectionView />
      </Suspense>
    </div>
  );
}
