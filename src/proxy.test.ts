import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { getRewrittenUrl, isRewrite } from "next/experimental/testing/server";
import { proxy } from "./proxy";

const run = (path: string) => proxy(new NextRequest(`http://localhost${path}`));

describe("proxy", () => {
  it("lets known products and articles through", () => {
    expect(isRewrite(run("/products/noir-absolu"))).toBe(false);
    expect(isRewrite(run("/journal/resin-slowly"))).toBe(false);
  });

  it("answers unknown slugs with a 404 rewrite", () => {
    const response = run("/products/not-a-fragrance");
    expect(response.status).toBe(404);
    expect(getRewrittenUrl(response)).toBe("http://localhost/_maison-not-found");
  });

  it.each(["/products/%E0%A4%A", "/journal/%", "/products/%ZZ"])(
    "answers a malformed escape (%s) with a 404 instead of throwing",
    (path) => {
      const response = run(path);
      expect(response.status).toBe(404);
      expect(isRewrite(response)).toBe(true);
    },
  );
});
