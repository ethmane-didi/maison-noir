import Image from "next/image";
import { getProduct } from "@/lib/products";
import { Parallax } from "@/components/animations/parallax";
import { Reveal } from "@/components/animations/reveal";
import { NotesReveal } from "@/components/product/notes-reveal";
import { AddDefaultButton } from "@/components/commerce/add-default-button";
import { ArrowLink } from "@/components/ui/button";
import { SectionIndex } from "@/components/ui/section-heading";

export function FeaturedFragrance() {
  const product = getProduct("noir-absolu");
  if (!product) return null;

  return (
    <section aria-labelledby="featured-title" className="on-dark bg-noir text-ivory">
      <div className="shell grid-editorial gap-y-14 py-20 lg:py-28">
        {/* Image composition: resin study with the flacon set into its lower edge */}
        <div className="relative col-span-4 md:col-span-6 lg:col-span-5">
          <Parallax className="aspect-[4/5] bg-noir-soft">
            <Image
              src="/images/editorial/black-amber-resin.jpg"
              alt="A shard of black amber resin catching low light on dark paper"
              fill
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 75vw, 100vw"
              quality={85}
              className="object-cover"
            />
          </Parallax>
          <div className="absolute -bottom-10 right-0 w-[42%] max-w-[15rem] border-[6px] border-noir md:-right-10 lg:-right-16">
            <div className="relative aspect-[4/5] bg-stone">
              <Image src={product.image.src} alt={product.image.alt} fill sizes="240px" className="object-cover" />
            </div>
          </div>
        </div>

        <Reveal className="col-span-4 md:col-span-7 lg:col-span-6 lg:col-start-7 lg:pt-6">
          <div data-reveal>
            <SectionIndex index="02" label="The featured fragrance" className="text-taupe" />
          </div>
          <h2 id="featured-title" data-reveal className="font-display mt-6 text-headline">
            Depth without limits.
          </h2>
          <p data-reveal className="mt-3 text-ui uppercase tracking-[0.12em] text-ivory/70">
            Noir Absolu · {product.familyLabel}
          </p>
          <div data-reveal className="mt-8 max-w-xl space-y-4 text-body text-ivory/80">
            {product.story.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <div data-reveal className="mt-12">
            <NotesReveal notes={product.notes} tone="dark" />
          </div>

          <div data-reveal className="mt-6 flex flex-wrap gap-x-3 gap-y-2 text-fine text-ivory/70">
            <span className="text-taupe">Key materials</span>
            {product.ingredients.map((i) => (
              <span key={i}>{i}</span>
            ))}
          </div>

          <div data-reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <AddDefaultButton product={product} variant="ivory" />
            <ArrowLink href={`/products/${product.slug}`} arrow="→">
              Discover Noir Absolu
            </ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
