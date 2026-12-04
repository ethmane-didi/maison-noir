import Image from "next/image";
import { getProduct, FRAGRANCES } from "@/lib/products";
import { formatPrice } from "@/lib/pricing";
import { AddDefaultButton } from "@/components/commerce/add-default-button";
import { ArrowLink } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";
import { SectionIndex } from "@/components/ui/section-heading";

export function DiscoverySet() {
  const product = getProduct("discovery-set");
  if (!product) return null;
  return (
    <section aria-labelledby="discovery-title" className="bg-stone">
      <div className="shell grid-editorial items-center gap-y-12 py-20 lg:py-24">
        <div className="col-span-4 md:col-span-4 lg:col-span-5">
          <div className="relative mx-auto aspect-square max-w-[30rem] overflow-hidden bg-taupe">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              fill
              sizes="(min-width: 1024px) 34vw, (min-width: 768px) 45vw, 100vw"
              quality={85}
              className="object-cover"
            />
          </div>
        </div>
        <Reveal className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-7">
          <div data-reveal>
            <SectionIndex index="05" label="The discovery set" className="text-amber-deep" />
          </div>
          <h2 id="discovery-title" data-reveal className="font-display mt-6 text-headline">
            Begin with curiosity.
          </h2>
          <p data-reveal className="mt-6 max-w-md text-body text-noir/80">
            Four 2 ml vials of our signature eaux de parfum. Wear each one for a full day; a fragrance only tells you
            the truth once it has settled into your skin.
          </p>
          <ol data-reveal className="mt-8 grid grid-cols-2 gap-x-6 border-t border-noir/20">
            {FRAGRANCES.map((f) => (
              <li key={f.id} className="flex flex-col border-b border-noir/20 py-3 text-ui">
                <span className="uppercase tracking-[0.04em]">{f.name}</span>
                <span className="text-fine text-noir/65">{f.shortDescription}</span>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <AddDefaultButton product={product} />
            <ArrowLink href={`/products/${product.slug}`} arrow="→">
              Details
            </ArrowLink>
          </div>
          <p data-reveal className="mt-4 text-fine text-noir/70">
            {formatPrice(product.sizes[0].price)} · Credited against your first full-size bottle (illustrative offer).
          </p>
        </Reveal>
      </div>
    </section>
  );
}
