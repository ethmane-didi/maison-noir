import { FRAGRANCES } from "@/lib/products";
import { ProductCard } from "@/components/product/product-card";
import { Reveal } from "@/components/animations/reveal";
import { SectionIndex } from "@/components/ui/section-heading";
import { ArrowLink } from "@/components/ui/button";

export function SignatureCollection() {
  return (
    <section aria-labelledby="collection-title" className="shell py-20 lg:py-28">
      <Reveal className="grid-editorial items-end gap-y-6">
        <div data-reveal className="col-span-4 md:col-span-5 lg:col-span-6">
          <SectionIndex index="01" label="The signature collection" className="text-amber" />
          <h2 id="collection-title" className="font-display mt-5 text-headline">
            Find what
            <br />
            moves you.
          </h2>
        </div>
        <div data-reveal className="col-span-4 md:col-span-3 lg:col-span-4 lg:col-start-9">
          <p className="text-body text-noir/80">
            Four eaux de parfum, each composed around a single memory. Gender-neutral, concentrated at 20%, and made to be
            discovered slowly.
          </p>
          <ArrowLink href="/collection" className="mt-5" arrow="→">
            View the full collection
          </ArrowLink>
        </div>
      </Reveal>

      <Reveal as="ul" className="mt-12 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-12 lg:mt-16 lg:grid-cols-4" stagger={0.08}>
        {FRAGRANCES.map((product, index) => (
          <li key={product.id} data-reveal className={index % 2 === 1 ? "lg:mt-16" : undefined}>
            <ProductCard product={product} />
          </li>
        ))}
      </Reveal>
    </section>
  );
}
