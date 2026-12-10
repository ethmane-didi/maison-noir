import { test as base } from "@playwright/test";

export { expect } from "@playwright/test";

/**
 * The production CSP includes `upgrade-insecure-requests`. Chromium and Firefox exempt http://localhost from it,
 * but WebKit upgrades every localhost subresource to https and fails TLS. Production is served over HTTPS, so for
 * WebKit runs against the local http preview only that one directive is removed; the rest of the CSP still applies.
 */
export const test = base.extend<{ webkitLocalHttp: void }>({
  webkitLocalHttp: [
    async ({ page, browserName }, use) => {
      if (browserName === "webkit") {
        await page.route("**/*", async (route) => {
          try {
            const response = await route.fetch();
            const headers = { ...response.headers() };
            const csp = headers["content-security-policy"];
            if (csp) {
              headers["content-security-policy"] = csp
                .split(";")
                .filter((d) => d.trim() !== "upgrade-insecure-requests")
                .join(";");
            }
            await route.fulfill({ response, headers });
          } catch {
            await route.continue().catch(() => {});
          }
        });
      }
      await use();
    },
    { auto: true },
  ],
});
