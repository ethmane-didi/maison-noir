import type { Metadata } from "next";
import Image from "next/image";
import { cn } from "@/lib/cn";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ARTICLES, formatArticleDate, getArticle } from "@/lib/journal";
import { getProduct } from "@/lib/products";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { ProductCard } from "@/components/product/product-card";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: {
      type: "article",
      url: `/journal/${article.slug}`,
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      images: [{ url: article.image.src, width: article.image.width, height: article.image.height, alt: article.image.alt }],
    },
  };
}

export default function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden="true" className="min-h-screen" />}>
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: { params: PageProps<"/journal/[slug]">["params"] }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const index = ARTICLES.findIndex((a) => a.slug === article.slug);
  const next = ARTICLES[(index + 1) % ARTICLES.length];
  const prev = ARTICLES[(index - 1 + ARTICLES.length) % ARTICLES.length];
  const product = article.relatedProduct ? getProduct(article.relatedProduct) : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    image: absoluteUrl(article.image.src),
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: absoluteUrl(`/journal/${article.slug}`),
  };

  return (
    <article className="pb-24 pt-[calc(var(--header-h)+3rem)] lg:pb-32 lg:pt-[calc(var(--header-h)+4rem)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="shell grid-editorial gap-y-6">
        <div className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-3">
          <Link href="/journal" className="link-underline text-ui">
            ← Journal
          </Link>
          <p className="eyebrow mt-10 text-amber">
            {article.category} · <time dateTime={article.date}>{formatArticleDate(article.date)}</time> · {article.readingTime}
          </p>
          <h1 className="font-display mt-5 text-display">{article.title}</h1>
          <p className="mt-6 max-w-2xl text-lede text-noir/80">{article.excerpt}</p>
        </div>
      </header>

      <div className="shell mt-12 lg:mt-16">
        <div className="relative mx-auto aspect-[16/9] max-w-6xl overflow-hidden bg-noir">
          <Image src={article.image.src} alt={article.image.alt} fill preload sizes="(min-width: 1440px) 1152px, 100vw" className={cn("object-cover", article.image.position)} />
        </div>
      </div>

      <div className="shell grid-editorial mt-14 gap-y-12 lg:mt-20">
        <div className="prose-maison col-span-4 text-body text-noir/85 md:col-span-6 md:col-start-2 lg:col-span-6 lg:col-start-4">
          {article.body.map((block, i) => {
            if (block.type === "heading") return <h2 key={i}>{block.text}</h2>;
            if (block.type === "quote")
              return (
                <blockquote key={i}>
                  <p>“{block.text}”</p>
                  {block.cite ? <footer className="mt-3 font-sans text-micro not-italic tracking-normal text-noir/60">— {block.cite}</footer> : null}
                </blockquote>
              );
            return <p key={i}>{block.text}</p>;
          })}
        </div>
        {product ? (
          <aside aria-label="Featured in this story" className="col-span-4 md:col-span-4 lg:col-span-2 lg:col-start-11">
            <p className="eyebrow mb-4 text-noir/60">In this story</p>
            <ProductCard product={product} morph={false} sizes="(min-width: 1024px) 15vw, 50vw" />
          </aside>
        ) : null}
      </div>

      <nav aria-label="More stories" className="shell mt-24 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
        <Link href={`/journal/${prev.slug}`} className="group">
          <span className="eyebrow text-noir/60">Previous story</span>
          <span className="font-display mt-2 block text-title">
            <span className="link-reveal">{prev.title}</span>
          </span>
        </Link>
        <Link href={`/journal/${next.slug}`} className="group sm:text-right">
          <span className="eyebrow text-noir/60">Next story</span>
          <span className="font-display mt-2 block text-title">
            <span className="link-reveal">{next.title}</span>
          </span>
        </Link>
      </nav>
    </article>
  );
}
