import Image from "next/image";
import { cn } from "@/lib/cn";
import Link from "next/link";
import { ARTICLES, formatArticleDate } from "@/lib/journal";
import { Reveal } from "@/components/animations/reveal";
import { SectionIndex } from "@/components/ui/section-heading";
import { ArrowLink } from "@/components/ui/button";

export function JournalPreview() {
  // Lead with the strongest image; the rest follow in date order.
  const lead = ARTICLES.find((a) => a.slug === "after-the-rain") ?? ARTICLES[0];
  const rest = ARTICLES.filter((a) => a !== lead);
  return (
    <section aria-labelledby="journal-title" className="shell py-20 lg:py-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
        <div data-reveal>
          <SectionIndex index="06" label="The journal" className="text-amber" />
          <h2 id="journal-title" className="font-display mt-5 text-headline">
            Notes on memory &amp; craft
          </h2>
        </div>
        <ArrowLink data-reveal href="/journal" arrow="→">
          All stories
        </ArrowLink>
      </Reveal>

      <div className="grid-editorial mt-10 gap-y-12 lg:mt-14">
        <article className="group relative col-span-4 md:col-span-8 lg:col-span-7">
          <div className="media-zoom relative aspect-[5/3] overflow-hidden bg-noir">
            <Image src={lead.image.src} alt={lead.image.alt} fill sizes="(min-width: 1024px) 56vw, 100vw" className={cn("object-cover", lead.image.position)} />
          </div>
          <p className="eyebrow mt-5 text-amber">
            {lead.category} · {lead.readingTime}
          </p>
          <h3 className="font-display mt-3 text-title">
            <Link href={`/journal/${lead.slug}`} className="after:absolute after:inset-0">
              <span className="link-reveal">{lead.title}</span>
            </Link>
          </h3>
          <p className="mt-3 max-w-xl text-body text-noir/75">{lead.excerpt}</p>
        </article>

        <ul className="col-span-4 flex flex-col md:col-span-8 lg:col-span-4 lg:col-start-9">
          {rest.map((a) => (
            <li key={a.slug} className="border-b border-line first:border-t lg:first:border-t-0">
              <article className="group relative grid grid-cols-[5.5rem_1fr] gap-5 py-5 lg:first:pt-0">
                <div className="media-zoom relative aspect-[4/5] overflow-hidden bg-stone">
                  <Image src={a.image.src} alt="" fill sizes="88px" className={cn("object-cover", a.image.position)} />
                </div>
                <div>
                  <p className="eyebrow text-amber">{a.category}</p>
                  <h3 className="font-display mt-2 text-[1.375rem] leading-tight">
                    <Link href={`/journal/${a.slug}`} className="after:absolute after:inset-0">
                      <span className="link-reveal">{a.title}</span>
                    </Link>
                  </h3>
                  <p className="mt-2 text-fine text-noir/60">
                    <time dateTime={a.date}>{formatArticleDate(a.date)}</time> · {a.readingTime}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
