"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/button";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

/**
 * Campaign hero: ~78% of the viewport. The photograph unmasks upward while
 * the headline lines rise in sequence. The CTA is never delayed behind the
 * headline: it starts with the second line. Reduced motion: visible at once.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!document.documentElement.classList.contains("motion-ok")) return;
      const tl = gsap.timeline({ defaults: { ease: MOTION.ease } });
      tl.to("[data-hero-mask]", { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power3.inOut" }, 0)
        .fromTo("[data-hero-photo]", { scale: 1.08 }, { scale: 1, duration: 1.8, ease: "power2.out" }, 0)
        .to("[data-hero-item]", { opacity: 1, y: 0, duration: MOTION.reveal, stagger: 0.08 }, 0.35);
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex h-[84svh] min-h-[36rem] md:h-[78svh] max-h-[56rem] overflow-hidden bg-noir text-ivory"
    >
      <div data-hero-mask className="absolute inset-x-0 top-0 h-[52%] max-md:[@media(max-height:700px)]:h-[42%] md:h-[58%] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[58%]">
        {/* On desktop the panel's left edge falls on a fractional pixel; starting the photo 1px inside keeps
            anti-aliasing from leaking a bright hairline past the noir gradient. */}
        <div data-hero-photo className="absolute inset-0 lg:left-px">
          <Image
            src="/images/editorial/campaign-flacon-stone.jpg"
            alt="A square amber flacon with a faceted black cap on a slab of dark stone, smoke drifting beside it"
            fill
            preload
            quality={85}
            sizes="(min-width: 1024px) 58vw, 100vw"
            /* Mirrored so the flacon sits in the open side of the frame, clear of the headline. */
            className="-scale-x-100 object-cover object-[0%_60%] lg:object-[0%_50%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-noir via-noir/20 to-noir/10 lg:bg-gradient-to-r lg:from-noir lg:via-noir/10 lg:to-transparent"
        />
      </div>

      <div className="shell relative flex w-full flex-col justify-end pb-10 pt-[var(--header-h)] lg:pb-16">
        <div className="grid-editorial items-end">
          <div className="col-span-4 md:col-span-6 lg:col-span-6">
            <p data-hero-item className="eyebrow text-taupe">
              Autumn 2026
            </p>
            <h1 id="hero-title" className="font-display mt-6 text-[clamp(3rem,1.6rem+5.4vw,6.25rem)] leading-[0.94] tracking-[-0.025em]">
              <span data-hero-item className="block">
                The invisible
              </span>
              <span data-hero-item className="block pl-[0.9em] italic">
                signature.
              </span>
            </h1>
          </div>
          <div className="col-span-4 mt-8 md:col-span-5 lg:col-span-4 lg:col-start-1 lg:mt-10">
            <p data-hero-item className="max-w-sm text-lede text-ivory/85">
              Fragrances for the things words cannot express.
            </p>
            <div data-hero-item className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href="/collection" variant="ivory" size="lg">
                Discover the collection
              </ButtonLink>
              <Link href="/fragrance-finder" className="link-underline text-ui">
                Find your fragrance
              </Link>
            </div>
          </div>
          <p data-hero-item className="col-span-3 col-start-10 hidden justify-self-end text-right text-ui xl:block">
            <span className="block text-ivory/60">Pictured: smoked stone, resin</span>
            <Link href="/products/noir-absolu" className="link-underline mt-1 inline-block">
              Noir Absolu, €145
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
