import Image from "next/image";
import { Parallax } from "@/components/animations/parallax";
import { Reveal } from "@/components/animations/reveal";
import { SectionIndex } from "@/components/ui/section-heading";
import { ArrowLink } from "@/components/ui/button";

const principles = [
  {
    title: "Raw materials first",
    body: "Each composition begins with one material we cannot stop returning to — an oud, an iris butter, a vetiver root — and is built outward from it.",
  },
  {
    title: "Time as an ingredient",
    body: "Our accords are macerated for weeks before bottling, so every fragrance arrives settled, rounded and already familiar.",
  },
  {
    title: "Restraint",
    body: "Fewer materials, given room to speak. A Maison Noir fragrance is noticed when someone comes closer.",
  },
];

/** A magazine spread: oversized headline, a wide photograph, a column of text and a small still life. */
export function ArtOfFragrance() {
  return (
    <section aria-labelledby="art-title" className="overflow-hidden py-20 lg:py-32">
      <div className="shell">
        <Reveal className="grid-editorial gap-y-6">
          <div data-reveal className="col-span-4 md:col-span-8 lg:col-span-3">
            <SectionIndex index="03" label="The art of fragrance" className="text-amber" />
          </div>
          <h2
            id="art-title"
            data-reveal
            className="font-display col-span-4 text-[clamp(2.5rem,1.4rem+4.6vw,5.75rem)] leading-[0.98] tracking-[-0.02em] md:col-span-8 lg:col-span-9"
          >
            Composed to be <br className="hidden sm:block" />
            <span className="sm:pl-[1.4em]">remembered.</span>
          </h2>
        </Reveal>

        <div className="grid-editorial mt-12 gap-y-10 lg:mt-20">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <Parallax className="aspect-[5/3] bg-noir">
              <Image
                src="/images/editorial/amber-light-refraction.jpg"
                alt="Light passing through amber glass, scattering in streaks across a dark surface"
                fill
                sizes="(min-width: 1024px) 56vw, 100vw"
                quality={85}
                className="object-cover"
              />
            </Parallax>
            <p className="mt-3 text-fine text-noir/60">Light through amber glass. Atelier study, 2026.</p>
          </div>

          <Reveal className="col-span-4 md:col-span-5 lg:col-span-4 lg:col-start-9 lg:pt-10">
            <p data-reveal className="font-display text-[1.5rem] leading-snug">
              We think of a fragrance the way an architect thinks of a room: the materials, the light, and the space left
              empty between them.
            </p>
            <p data-reveal className="mt-6 text-body text-noir/80">
              Maison Noir is a small, independent house. We compose slowly, in small batches, with a perfumer and a
              handful of trusted suppliers. Nothing is designed for a season; everything is designed to stay.
            </p>
            <ArrowLink data-reveal href="/our-maison" className="mt-6" arrow="→">
              Inside the maison
            </ArrowLink>
          </Reveal>
        </div>

        <div className="grid-editorial mt-16 items-start gap-y-12 lg:mt-24">
          <div className="relative col-span-2 md:col-span-3 lg:col-span-3">
            <div className="relative aspect-[480/742] overflow-hidden bg-stone">
              <Image
                src="/images/editorial/travertine-shadow.jpg"
                alt="Leaf shadows across honed travertine"
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="col-span-2 mt-20 md:col-span-2 lg:col-span-2 lg:mt-32">
            <div className="relative aspect-square overflow-hidden bg-stone">
              <Image
                src="/images/editorial/oud-still-life.jpg"
                alt="Raw oud wood, dried petals and an amber vial on rough stone"
                fill
                sizes="(min-width: 1024px) 15vw, 45vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-fine text-noir/60">Oud, aged in the atelier.</p>
          </div>

          <Reveal as="ol" className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7" stagger={0.1}>
            {principles.map((p, i) => (
              <li key={p.title} data-reveal className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-line py-6">
                <span className="font-display text-[1.25rem] italic text-amber">0{i + 1}</span>
                <div>
                  <h3 className="text-base uppercase tracking-[0.06em]">{p.title}</h3>
                  <p className="mt-2 text-body text-noir/75">{p.body}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
