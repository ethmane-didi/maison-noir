import type { Metadata } from "next";
import Image from "next/image";
import { Parallax } from "@/components/animations/parallax";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Our Maison",
  description:
    "The philosophy and craft of MAISON NOIR, a fictional independent fragrance house composing gender-neutral fragrances inspired by memories, emotions and places.",
  alternates: { canonical: "/our-maison" },
};

const values = [
  { k: "Independent", v: "No investors, no seasons, no launches for their own sake. We release a fragrance when it is finished." },
  { k: "Gender-neutral", v: "A fragrance belongs to whoever it moves. Our compositions are made for skin, not for categories." },
  { k: "Small batches", v: "Each fragrance is macerated and bottled in runs of a few hundred, numbered by hand." },
  { k: "Honest materials", v: "Natural extracts where they are the most beautiful choice, and safe, modern molecules where they are kinder." },
];

/** Studies of light and material from the studio, shown at their natural proportions. */
const studies = [
  { src: "/images/editorial/oud-atomiser-smoke.jpg", w: 2048, h: 2048, alt: "A matte black atomiser among split oud wood, resin and curling smoke on charred timber", caption: "Oud, resin and smoke." },
  { src: "/images/editorial/travertine-shadow.jpg", w: 480, h: 742, alt: "Leaf shadows across honed travertine beside a wooden cap", caption: "Leaf shadow on honed travertine." },
  { src: "/images/editorial/black-amber-resin.jpg", w: 1229, h: 1692, alt: "A shard of amber resin glowing on dark paper", caption: "Amber resin, lit from below." },
  { src: "/images/editorial/amber-light-refraction.jpg", w: 1400, h: 840, alt: "Light passing through amber glass, scattering in streaks across a dark surface", caption: "Light through amber glass." },
  { src: "/images/editorial/wild-botanical.jpg", w: 1155, h: 1185, alt: "A stem of wild umbellifer against a deep forest-green ground", caption: "Wild umbellifer, after rain." },
  { src: "/images/finishes/campaign-clear-cold-light.jpg", w: 1200, h: 675, alt: "A clear square flacon with a black cap on dark volcanic rock, lit by a cold shaft of light and smoke", caption: "Clear glass, cold light." },
  { src: "/images/editorial/paper-trail.jpg", w: 444, h: 555, alt: "A single ribbon of white paper curving down into soft light", caption: "Paper, folded into light." },
];

export default function OurMaisonPage() {
  return (
    <>
      <section className="on-dark bg-noir pb-20 pt-[calc(var(--header-h)+4rem)] text-ivory lg:pb-28 lg:pt-[calc(var(--header-h)+6rem)]">
        <div className="shell grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <p className="eyebrow text-taupe">Our Maison</p>
            <h1 className="font-display mt-6 text-[clamp(2.75rem,1.6rem+4.8vw,6rem)] leading-[0.96] tracking-[-0.02em]">
              A house for the things words cannot express.
            </h1>
          </div>
          <p className="col-span-4 self-end text-lede text-ivory/80 md:col-span-6 lg:col-span-4 lg:col-start-9">
            MAISON NOIR began with a simple conviction: that a fragrance can hold a memory more faithfully than a
            photograph. Everything we make starts there.
          </p>
        </div>
        <div className="shell mt-14 lg:mt-20">
          <div className="relative h-24 overflow-hidden sm:h-36 lg:h-44">
            <Image src="/images/editorial/volcanic-stone.jpg" alt="A slab of dark volcanic stone suspended against black" fill sizes="100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="atelier" aria-labelledby="atelier-title" className="shell scroll-mt-24 py-20 lg:py-28">
        <div className="grid-editorial gap-y-12">
          <div className="col-span-4 md:col-span-4 lg:col-span-5">
            <Parallax className="aspect-[4/5] bg-stone">
              <Image src="/images/editorial/maison-arch.jpg" alt="A stone archway opening onto a quiet, sunlit atelier with an olive tree" fill sizes="(min-width: 1024px) 40vw, 50vw" className="object-cover" />
            </Parallax>
          </div>
          <Reveal className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-7 lg:pt-16">
            <p data-reveal className="eyebrow text-amber">
              The atelier
            </p>
            <h2 id="atelier-title" data-reveal className="font-display mt-5 text-headline">
              Stone, light and patience.
            </h2>
            <div data-reveal className="mt-8 space-y-5 text-body text-noir/80">
              <p>
                Our atelier is a former workshop with thick stone walls that keep the temperature steady through the
                year — ideal for the slow maceration our accords need.
              </p>
              <p>
                It is a small team: a perfumer, a bottler, and the people who answer your letters. We prefer it that
                way. Every fragrance passes through the same few pairs of hands.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="values-title" className="bg-ivory-deep py-20 lg:py-28">
        <div className="shell">
          <h2 id="values-title" className="font-display max-w-2xl text-headline">
            What we hold to.
          </h2>
          <Reveal as="dl" className="mt-12 grid gap-x-[var(--gutter)] md:grid-cols-2 lg:grid-cols-4">
            {values.map((item) => (
              <div key={item.k} data-reveal className="border-t border-noir/20 py-6 lg:pr-6">
                <dt className="text-base uppercase tracking-[0.06em]">{item.k}</dt>
                <dd className="mt-3 text-body text-noir/75">{item.v}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="study-title" className="shell py-20 lg:py-28">
        <div className="grid-editorial items-center gap-y-12">
          <Reveal className="col-span-4 md:col-span-4 lg:col-span-4 lg:col-start-2">
            <p data-reveal className="eyebrow text-amber">
              From the archive
            </p>
            <h2 id="study-title" data-reveal className="font-display mt-5 text-title">
              Before the flacon was settled.
            </h2>
            <p data-reveal className="mt-6 text-body text-noir/80">
              An early bottle study in amber glass. Dozens of forms were tried before we chose the simple, weighted
              square we use today — one that sits in the hand like a piece of stone.
            </p>
          </Reveal>
          <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-7">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone">
              <Image src="/images/editorial/amber-flacon-travertine.jpg" alt="An early amber-glass bottle study on a travertine block, with a leaf shadow on the wall" fill sizes="(min-width: 1024px) 40vw, 50vw" className="object-cover" />
            </div>
            <p className="mt-3 text-fine text-noir/60">Archive study. Not a current product.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="studio-title" className="on-dark bg-noir py-20 text-ivory lg:py-28">
        <div className="shell">
          <Reveal className="grid-editorial items-end gap-y-6">
            <div data-reveal className="col-span-4 md:col-span-5 lg:col-span-6">
              <p className="eyebrow text-taupe">From the studio</p>
              <h2 id="studio-title" className="font-display mt-5 text-headline">
                Light, stone, resin.
              </h2>
            </div>
            <p data-reveal className="col-span-4 text-body text-ivory/75 md:col-span-3 lg:col-span-4 lg:col-start-9">
              Before a fragrance has a bottle, it has a mood board of materials and light. A few of the studies we keep
              returning to.
            </p>
          </Reveal>
          <ul className="mt-12 columns-2 gap-x-[var(--gutter)] lg:mt-16 lg:columns-3">
            {studies.map((study) => (
              <li key={study.src} className="mb-[var(--gutter)] break-inside-avoid lg:mb-10">
                <figure>
                  <Image
                    src={study.src}
                    alt={study.alt}
                    width={study.w}
                    height={study.h}
                    sizes="(min-width: 1024px) 30vw, 45vw"
                    className="h-auto w-full bg-noir-soft"
                  />
                  <figcaption className="mt-3 text-fine text-ivory/60">{study.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell py-24 lg:py-32">
        <div className="flex flex-col items-start gap-6 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display max-w-xl text-title">Begin with the collection, or let us guide you.</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/collection" size="lg">
              The collection
            </ButtonLink>
            <ButtonLink href="/fragrance-finder" variant="outline" size="lg">
              Fragrance finder
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
