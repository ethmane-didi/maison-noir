import Image from "next/image";
import { Parallax } from "@/components/animations/parallax";
import { Reveal } from "@/components/animations/reveal";
import { SectionIndex } from "@/components/ui/section-heading";
import { ArrowLink } from "@/components/ui/button";

const moments = [
  {
    title: "The ritual",
    body: "Two sprays on warm skin, at the wrist and the base of the throat. A pause before the day begins.",
  },
  {
    title: "Closeness",
    body: "Composed to be discovered at arm's length, never announced across a room.",
  },
  {
    title: "Memory",
    body: "Long after the evening ends, a collar, a scarf or a coat still holds it.",
  },
];

/**
 * The human campaign: a magazine spread about wearing fragrance rather than the bottle.
 * Oversized headline, a large campaign photograph beside the copy, then a staggered pair and three moments.
 */
export function Ritual() {
  return (
    <section aria-labelledby="ritual-title" className="overflow-hidden py-20 lg:py-32">
      <div className="shell">
        <Reveal className="grid-editorial gap-y-6">
          <div data-reveal className="col-span-4 md:col-span-8 lg:col-span-3">
            <SectionIndex index="03" label="The ritual" className="text-amber" />
          </div>
          <h2
            id="ritual-title"
            data-reveal
            className="font-display col-span-4 text-[clamp(2.75rem,1.5rem+5vw,6.25rem)] leading-[0.98] tracking-[-0.02em] md:col-span-8 lg:col-span-9"
          >
            Some things are felt, <br className="hidden sm:block" />
            <span className="sm:pl-[1.4em]">not spoken.</span>
          </h2>
        </Reveal>

        <div className="grid-editorial mt-12 gap-y-10 lg:mt-20">
          <figure className="col-span-4 md:col-span-8 lg:col-span-7">
            <Parallax className="aspect-[5/4] bg-stone">
              <Image
                src="/images/campaign/ritual-application.jpg"
                alt="A woman with her eyes closed, misting fragrance towards her throat in warm, low light"
                fill
                sizes="(min-width: 1024px) 56vw, 100vw"
                quality={85}
                className="object-cover object-[60%_35%]"
              />
            </Parallax>
            <figcaption className="mt-3 text-fine text-noir/60">The ritual. Campaign, autumn 2026.</figcaption>
          </figure>

          <Reveal className="col-span-4 md:col-span-6 lg:col-span-4 lg:col-start-9 lg:pt-10">
            <p data-reveal className="font-display text-[clamp(1.625rem,1.35rem+1vw,2.125rem)] leading-snug">
              An intimate gesture. A fleeting moment. A memory that stays.
            </p>
            <p data-reveal className="mt-6 text-body text-noir/80">
              A fragrance is only finished when someone wears it. It belongs to skin, and to the small distance between
              two people: noticed when someone leans in, remembered long after they have gone.
            </p>
            <ArrowLink data-reveal href="/journal/on-wearing-less" className="mt-6" arrow="→">
              On wearing less
            </ArrowLink>
          </Reveal>
        </div>

        <div className="grid-editorial mt-16 items-start gap-y-12 lg:mt-24">
          <figure className="col-span-2 md:col-span-3 lg:col-span-3">
            <div className="relative aspect-[2/3] overflow-hidden bg-stone">
              <Image
                src="/images/campaign/ritual-hands.jpg"
                alt="Two hands cradling a glass flacon of amber fragrance against soft window light"
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-fine text-noir/60">Held to the light.</figcaption>
          </figure>
          <figure className="col-span-2 mt-20 md:col-span-3 lg:col-span-3 lg:mt-32">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone">
              <Image
                src="/images/campaign/ritual-portrait.jpg"
                alt="A man in a black shirt applying fragrance in a dimly lit, wood-panelled room"
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-fine text-noir/60">Before the evening.</figcaption>
          </figure>

          <Reveal as="ul" className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8" stagger={0.1}>
            {moments.map((m) => (
              <li key={m.title} data-reveal className="border-t border-line py-6">
                <h3 className="text-base uppercase tracking-[0.06em]">{m.title}</h3>
                <p className="mt-2 text-body text-noir/75">{m.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
