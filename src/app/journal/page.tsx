import type { Metadata } from "next";
import Image from "next/image";
import { cn } from "@/lib/cn";
import Link from "next/link";
import { ARTICLES, formatArticleDate } from "@/lib/journal";
import { Reveal } from "@/components/animations/reveal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Stories on fragrance, memory, craftsmanship and scent culture from MAISON NOIR.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  const [lead, ...rest] = ARTICLES;
  return (
    <div className="shell pb-24 pt-[calc(var(--header-h)+3rem)] lg:pb-32 lg:pt-[calc(var(--header-h)+4rem)]">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-noir pb-6">
        <h1 className="font-display text-[clamp(3.5rem,2rem+7vw,8.5rem)] leading-[0.85] tracking-[-0.03em]">Journal</h1>
        <p className="max-w-xs text-ui text-noir/70">
          On memory, craft and the culture of scent. Issue nº 04, autumn 2026.
        </p>
      </header>

      <article className="group relative mt-10 grid-editorial gap-y-6 lg:mt-14">
        <div className="media-zoom relative col-span-4 aspect-[2/1] overflow-hidden bg-noir md:col-span-8 lg:col-span-8">
          <Image src={lead.image.src} alt={lead.image.alt} fill preload sizes="(min-width: 1024px) 66vw, 100vw" className={cn("object-cover", lead.image.position)} />
        </div>
        <div className="col-span-4 flex flex-col justify-end md:col-span-8 lg:col-span-4">
          <p className="eyebrow text-amber">
            {lead.category} · <time dateTime={lead.date}>{formatArticleDate(lead.date)}</time>
          </p>
          <h2 className="font-display mt-4 text-headline">
            <Link href={`/journal/${lead.slug}`} className="after:absolute after:inset-0">
              {lead.title}
            </Link>
          </h2>
          <p className="mt-4 text-body text-noir/75">{lead.excerpt}</p>
          <p className="mt-5 text-ui">
            <span className="link-underline">Read the story</span> <span aria-hidden="true">→</span>
          </p>
        </div>
      </article>

      <Reveal as="ul" className="mt-20 grid gap-x-[var(--gutter)] gap-y-14 md:grid-cols-3 lg:mt-28">
        {rest.map((a, i) => (
          <li key={a.slug} data-reveal className={i === 1 ? "md:mt-16" : undefined}>
            <article className="group relative">
              <div className="media-zoom relative aspect-[4/5] overflow-hidden bg-stone">
                <Image src={a.image.src} alt={a.image.alt} fill sizes="(min-width: 768px) 32vw, 100vw" className={cn("object-cover", a.image.position)} />
              </div>
              <p className="eyebrow mt-5 text-amber">
                {a.category} · {a.readingTime}
              </p>
              <h2 className="font-display mt-3 text-title">
                <Link href={`/journal/${a.slug}`} className="after:absolute after:inset-0">
                  <span className="link-reveal">{a.title}</span>
                </Link>
              </h2>
              <p className="mt-3 text-ui text-noir/75">{a.excerpt}</p>
            </article>
          </li>
        ))}
      </Reveal>
    </div>
  );
}
