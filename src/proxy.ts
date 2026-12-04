import { NextResponse, type NextRequest } from "next/server";
import { PRODUCTS } from "@/lib/products";
import { ARTICLES } from "@/lib/journal";

const PRODUCT_SLUGS = new Set(PRODUCTS.map((p) => p.slug));
const ARTICLE_SLUGS = new Set(ARTICLES.map((a) => a.slug));

/**
 * Product and journal pages stream inside Suspense, which fixes the HTTP
 * status at 200 before notFound() can run. This fast catalogue lookup
 * returns a genuine 404 for unknown slugs before streaming starts.
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const known = section === "products" ? PRODUCT_SLUGS : ARTICLE_SLUGS;
  if (slug && !known.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/_maison-not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/products/:slug", "/journal/:slug"],
};
