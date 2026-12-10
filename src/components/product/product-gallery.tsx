"use client";

import Image from "next/image";
import { useRef, useState, ViewTransition, type KeyboardEvent } from "react";
import type { ProductImage } from "@/lib/products";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";

type Props = { slug: string; name: string; images: ProductImage[] };

/**
 * Interactive gallery: a main frame and a thumbnail rail that works as a
 * keyboard-operable tab list (arrow keys, Home, End). The first frame is
 * the shared-element target for the product card morph.
 */
export function ProductGallery({ slug, name, images }: Props) {
  const [active, setActive] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const changed = useRef(false);

  useGSAP(
    () => {
      // Never animate the first frame: it is the target of the card morph.
      if (!changed.current || prefersReducedMotion()) return;
      gsap.fromTo(
        frame.current?.querySelector("[data-active-image]") ?? null,
        { opacity: 0.001, scale: 1.015 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
      );
    },
    { dependencies: [active], scope: frame, revertOnUpdate: false },
  );

  const select = (index: number) => {
    const next = (index + images.length) % images.length;
    changed.current = true;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => select(active + 1),
      ArrowDown: () => select(active + 1),
      ArrowLeft: () => select(active - 1),
      ArrowUp: () => select(active - 1),
      Home: () => select(0),
      End: () => select(images.length - 1),
    };
    const handler = keys[event.key];
    if (handler) {
      event.preventDefault();
      handler();
    }
  };

  const current = images[active];
  const mainImage = (
    <div ref={frame} className="relative aspect-[4/5] overflow-hidden bg-stone">
      <Image
        key={current.src}
        data-active-image
        src={current.src}
        alt={current.alt}
        fill
        preload={active === 0}
        loading="eager"
        quality={85}
        sizes="(min-width: 1024px) 42vw, 100vw"
        className="object-cover"
        id={`gallery-panel-${slug}`}
      />
    </div>
  );

  return (
    <div className="flex flex-col gap-3 md:flex-row-reverse md:gap-4">
      <div className="flex-1" role="tabpanel" aria-label={`${name}, image ${active + 1} of ${images.length}`}>
        {active === 0 ? (
          <ViewTransition name={`product-${slug}`} share="mn-morph" default="none">
            {mainImage}
          </ViewTransition>
        ) : (
          mainImage
        )}
      </div>
      {images.length > 1 ? (
        <div
          role="tablist"
          aria-label={`${name} images`}
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="no-scrollbar flex gap-3 overflow-x-auto md:w-[4.75rem] md:flex-col md:overflow-visible"
        >
          {images.map((image, index) => (
            <button
              key={image.src + index}
              ref={(el) => {
                tabs.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls={`gallery-panel-${slug}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => {
                changed.current = true;
                setActive(index);
              }}
              className={cn(
                "relative aspect-square w-[4.5rem] shrink-0 overflow-hidden bg-stone transition-opacity duration-300 md:w-full",
                index === active
                  ? "opacity-100 outline outline-1 outline-offset-2 outline-noir focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-amber"
                  : "opacity-60 hover:opacity-100",
              )}
            >
              <span className="sr-only">Show image {index + 1}: {image.alt}</span>
              <Image src={image.src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
