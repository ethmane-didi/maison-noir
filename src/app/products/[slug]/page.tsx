import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getRelatedProducts, PRODUCTS, getDefaultSize } from "@/lib/products";
import { formatPrice } from "@/lib/pricing";
import { absoluteUrl, customerCare, siteConfig } from "@/lib/site";
import { ProductGallery } from "@/components/product/product-gallery";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { NotesReveal } from "@/components/product/notes-reveal";
import { ProductCard } from "@/components/product/product-card";
import { Reveal } from "@/components/animations/reveal";
import { Parallax } from "@/components/animations/parallax";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const size = getDefaultSize(product);
  const description = `${product.name}: ${product.shortDescription} ${product.tagline} ${product.concentration}, from ${formatPrice(
    Math.min(...product.sizes.map((s) => s.price)),
  )}. A fictional fragrance from MAISON NOIR.`;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      url: `/products/${product.slug}`,
      title: `${product.name} · ${siteConfig.name}`,
      description,
      images: [{ url: product.image.src, width: product.image.width, height: product.image.height, alt: product.image.alt }],
    },
    other: { "product:price:amount": String(size.price), "product:price:currency": "EUR" },
  };
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div aria-hidden="true" className="shell pt-[calc(var(--header-h)+1.5rem)] lg:pt-[calc(var(--header-h)+2rem)]">
      <div className="h-4 w-48 bg-stone/60" />
      <div className="grid-editorial mt-6 gap-y-10 lg:mt-8">
        <div className="col-span-4 aspect-[4/5] bg-stone/60 md:col-span-8 lg:col-span-6" />
        <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
          <div className="h-3 w-24 bg-stone/60" />
          <div className="mt-5 h-16 w-3/4 bg-stone/60" />
          <div className="mt-5 h-5 w-1/2 bg-stone/40" />
          <div className="mt-12 h-[3.25rem] w-full bg-stone/50" />
        </div>
      </div>
    </div>
  );
}

async function ProductContent({ params }: { params: PageProps<"/products/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const storyImage = product.storyImage;

  // Fictional product: described without offers so no purchase is implied to search engines.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: `${product.shortDescription} ${product.story[0]}`,
      image: absoluteUrl(product.image.src),
      sku: product.id,
      brand: { "@type": "Brand", name: siteConfig.name },
      category: "Fragrance",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Collection", item: absoluteUrl("/collection") },
        { "@type": "ListItem", position: 3, name: product.name, item: absoluteUrl(`/products/${product.slug}`) },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="shell pt-[calc(var(--header-h)+1.5rem)] lg:pt-[calc(var(--header-h)+2rem)]">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-fine text-noir/65">
            <li>
              <Link href="/" className="link-reveal">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/collection" className="link-reveal">
                Collection
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-noir">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid-editorial mt-6 gap-y-10 lg:mt-8">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <ProductGallery slug={product.slug} name={product.name} images={product.gallery} />
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <p className="eyebrow text-amber">{product.familyLabel}</p>
              <h1 className="font-display mt-4 text-display">{product.name}</h1>
              <p className="mt-4 text-lede text-amber">{product.shortDescription}</p>
              <div className="mt-8 border-t border-line pt-6">
                <PurchasePanel product={product} />
              </div>

              <div className="mt-8 border-t border-line">
                <details className="group border-b border-line" open>
                  <summary className="flex h-14 cursor-pointer list-none items-center justify-between text-ui [&::-webkit-details-marker]:hidden">
                    Key ingredients
                    <span aria-hidden="true" className="text-lg transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <ul className="flex flex-wrap gap-2 pb-6">
                    {product.ingredients.map((i) => (
                      <li key={i} className="border border-noir/15 px-3 py-1.5 text-fine">
                        {i}
                      </li>
                    ))}
                  </ul>
                  <p className="pb-6 text-fine text-noir/60">
                    Full INCI and allergen declarations would be confirmed by the perfumer before release.
                  </p>
                </details>
                <details className="group border-b border-line">
                  <summary className="flex h-14 cursor-pointer list-none items-center justify-between text-ui [&::-webkit-details-marker]:hidden">
                    Delivery &amp; returns
                    <span aria-hidden="true" className="text-lg transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <ul className="flex flex-col gap-2 pb-6 text-ui text-noir/75">
                    {[...customerCare.delivery, ...customerCare.returns].map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The story */}
      <section aria-labelledby="story-title" className="on-dark mt-24 bg-noir text-ivory lg:mt-32">
        <div className="shell grid-editorial gap-y-12 py-20 lg:py-28">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-6">
            <p data-reveal className="eyebrow text-taupe">
              The story
            </p>
            <h2 id="story-title" data-reveal className="font-display mt-5 text-headline">
              {product.tagline}
            </h2>
            <div data-reveal className="mt-8 max-w-xl space-y-5 text-body text-ivory/80">
              {product.story.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div data-reveal className="mt-12">
              <NotesReveal notes={product.notes} tone="dark" />
            </div>
          </Reveal>
          <div className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-8">
            <Parallax className="aspect-[4/5] bg-noir-soft">
              <Image src={storyImage.src} alt={storyImage.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </Parallax>
          </div>
        </div>
      </section>

      {related.length ? (
        <section aria-labelledby="related-title" className="shell py-20 lg:py-28">
          <div className="flex items-end justify-between gap-6 border-b border-line pb-6">
            <h2 id="related-title" className="font-display text-headline">
              Also in the collection
            </h2>
            <Link href="/collection" className="link-underline hidden text-ui sm:inline">
              The full collection
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-12 lg:grid-cols-3">
            {related.map((p, i) => (
              <li key={p.id} className={i === 2 ? "hidden lg:block" : undefined}>
                <ProductCard product={p} sizes="(min-width: 1024px) 30vw, 50vw" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
