import Image from "next/image";
import Link from "next/link";
import { FRAGRANCES } from "@/lib/products";
import { Reveal } from "@/components/animations/reveal";
import { SectionIndex } from "@/components/ui/section-heading";

/** A wide campaign study that closes the four finishes. Not captioned as a specific fragrance. */
const study = {
  src: "/images/finishes/campaign-resin-basalt.jpg",
  alt: "A clear square flacon of amber juice holding dark resin stones, standing on basalt between dry grasses",
  caption: "Resin held in amber, on basalt.",
};

/**
 * The brand idea in four frames: one house, each fragrance dressed in the glass of its memory.
 * A quiet gallery on noir: same 4:5 frame, same caption, staggered like the collection grid.
 */
export function FourFinishes() {
  const finishes = FRAGRANCES.flatMap((product) => (product.finish ? [{ product, finish: product.finish }] : []));

  return (
    <section aria-labelledby="finishes-title" className="on-dark bg-noir py-20 text-ivory lg:py-32">
      <div className="shell">
        <Reveal className="grid-editorial items-end gap-y-6">
          <div data-reveal className="col-span-4 md:col-span-5 lg:col-span-6">
            <SectionIndex index="04" label="The four finishes" className="text-taupe" />
            <h2 id="finishes-title" className="font-display mt-5 text-headline">
              One house,
              <br />
              four kinds of glass.
            </h2>
          </div>
          <p data-reveal className="col-span-4 text-body text-ivory/75 md:col-span-3 lg:col-span-4 lg:col-start-9">
            Each fragrance is dressed in the glass of its memory: black lacquer for a library after midnight, amber for a
            stone terrace at dusk, frosted for an empty gallery at dawn, green for a forest after rain.
          </p>
        </Reveal>

        <Reveal as="ul" className="mt-12 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-10 lg:mt-16 lg:grid-cols-4" stagger={0.08}>
          {finishes.map(({ product, finish }, index) => (
            <li key={product.id} data-reveal className={index % 2 === 1 ? "lg:mt-16" : undefined}>
              <Link href={`/products/${product.slug}`} prefetch className="group block">
                <div className="media-zoom relative aspect-[4/5] overflow-hidden bg-noir-soft">
                  <Image
                    src={finish.image.src}
                    alt={finish.image.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, 45vw"
                    quality={85}
                    className="object-cover"
                  />
                </div>
                <p className="font-display mt-4 text-[1.375rem] leading-tight">
                  <span className="link-reveal">{product.name}</span>
                </p>
                <p className="mt-1 text-ui text-ivory/60">{finish.label}</p>
              </Link>
            </li>
          ))}
        </Reveal>

        <div className="mt-16 lg:mt-28">
          <figure>
            <div className="relative aspect-[16/9] overflow-hidden bg-noir-soft lg:aspect-[21/9]">
              <Image src={study.src} alt={study.alt} fill sizes="(min-width: 1440px) 1312px, 100vw" quality={85} className="object-cover" />
            </div>
            <figcaption className="mt-3 text-fine text-ivory/60">{study.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
