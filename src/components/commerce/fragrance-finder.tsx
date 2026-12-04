"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { FINDER_QUESTIONS, getDiscoverySet, recommend, type FinderAnswers } from "@/lib/finder";
import { formatPrice } from "@/lib/pricing";
import { getDefaultSize } from "@/lib/products";
import { AddDefaultButton } from "./add-default-button";
import { Button, ArrowLink } from "@/components/ui/button";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";

/** A four-question consultation with a deterministic recommendation. */
export function FragranceFinder() {
  const [answers, setAnswers] = useState<FinderAnswers>({});
  const [index, setIndex] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const done = index >= FINDER_QUESTIONS.length;

  useGSAP(
    () => {
      heading.current?.focus({ preventScroll: true });
      if (prefersReducedMotion()) return;
      gsap.from("[data-step]", { autoAlpha: 0, y: 14, duration: 0.5, stagger: 0.05, ease: "power2.out", clearProps: "all" });
    },
    { dependencies: [index], scope: root, revertOnUpdate: false },
  );

  const choose = (questionId: string, optionId: string) => {
    setAnswers((a) => ({ ...a, [questionId]: optionId }));
    setIndex((i) => i + 1);
  };

  const restart = () => {
    setAnswers({});
    setIndex(0);
  };

  if (done) {
    const result = recommend(answers);
    const set = getDiscoverySet();
    const { product, alternate } = result;
    return (
      <div ref={root} className="grid-editorial gap-y-10">
        <div data-step className="col-span-4 md:col-span-4 lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-stone">
            <Image src={product.image.src} alt={product.image.alt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-7">
          <p data-step className="eyebrow text-amber">
            Your consultation · {result.affinity}% affinity
          </p>
          <h2 ref={heading} tabIndex={-1} data-step className="font-display mt-5 text-display outline-none">
            {product.name}
          </h2>
          <p data-step className="mt-3 text-lede text-amber">
            {product.shortDescription}
          </p>
          <p data-step className="mt-6 max-w-lg text-body text-noir/80">
            {result.explanation}
          </p>
          <p data-step className="font-display mt-6 text-[1.375rem] italic">
            “{product.tagline}”
          </p>
          <div data-step className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <AddDefaultButton product={product} />
            <ArrowLink href={`/products/${product.slug}`} arrow="→">
              Discover {product.name}
            </ArrowLink>
          </div>
          <div data-step className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <p className="eyebrow text-noir/60">Also consider</p>
              <Link href={`/products/${alternate.slug}`} className="mt-2 block text-ui">
                <span className="link-reveal uppercase tracking-[0.04em]">{alternate.name}</span>
                <span className="block text-amber">{alternate.shortDescription}</span>
              </Link>
            </div>
            {set ? (
              <div>
                <p className="eyebrow text-noir/60">Still deciding?</p>
                <Link href={`/products/${set.slug}`} className="mt-2 block text-ui">
                  <span className="link-reveal">Try all four with the Discovery Set</span>
                  <span className="block text-noir/65">{formatPrice(getDefaultSize(set).price)} · 4 × 2 ml</span>
                </Link>
              </div>
            ) : null}
          </div>
          <button data-step type="button" onClick={restart} className="link-underline mt-10 text-ui">
            Begin the consultation again
          </button>
        </div>
      </div>
    );
  }

  const question = FINDER_QUESTIONS[index];
  return (
    <div ref={root}>
      <div className="flex items-center justify-between gap-6">
        <p className="eyebrow text-amber" aria-live="polite">
          Question {index + 1} of {FINDER_QUESTIONS.length} · {question.eyebrow}
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          {FINDER_QUESTIONS.map((q, i) => (
            <span key={q.id} className={cn("h-px w-8 transition-colors duration-500", i <= index ? "bg-noir" : "bg-noir/20")} />
          ))}
        </div>
      </div>
      <fieldset className="mt-8">
        <legend className="w-full">
          <h2 ref={heading} tabIndex={-1} data-step className="font-display max-w-4xl text-display outline-none">
            {question.question}
          </h2>
        </legend>
        <ul className="mt-10 border-t border-line">
          {question.options.map((option) => {
            const selected = answers[question.id] === option.id;
            return (
              <li key={option.id} data-step className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => choose(question.id, option.id)}
                  className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 text-left md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto] md:py-7"
                >
                  <span
                    className={cn(
                      "font-display text-[clamp(1.5rem,1.2rem+1.1vw,2.125rem)] leading-tight transition-[color,transform] duration-300 ease-[var(--ease-maison)] group-hover:translate-x-2",
                      selected ? "text-amber" : "text-noir",
                    )}
                  >
                    {option.label}
                  </span>
                  <span className="col-start-1 text-ui text-noir/65 md:col-start-2 md:row-start-1">{option.detail}</span>
                  <span
                    aria-hidden="true"
                    className="col-start-2 row-span-2 row-start-1 self-center text-ui opacity-40 transition-[opacity,transform] duration-300 group-hover:translate-x-1 group-hover:opacity-100 md:col-start-3 md:row-span-1"
                  >
                    →
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </fieldset>
      {index > 0 ? (
        <Button variant="ghost" size="sm" className="mt-8 px-0" onClick={() => setIndex((i) => i - 1)}>
          <span className="link-underline">Previous question</span>
        </Button>
      ) : null}
    </div>
  );
}
