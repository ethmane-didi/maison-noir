import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
/** Point at an already-running server (e.g. a baseline build) instead of starting one. */
const external = process.env.E2E_BASE_URL;

/**
 * Browser regression tests run against a production build (`npm run build` first).
 * Desktop viewports so Lenis smooth scrolling and the desktop header are active, in Chromium, Firefox and WebKit.
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: external ?? `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "firefox", use: { ...devices["Desktop Firefox"], viewport: { width: 1440, height: 900 } } },
    // WebKit needs one CSP directive relaxed on the local http preview: see e2e/fixtures.ts.
    { name: "webkit", use: { ...devices["Desktop Safari"], viewport: { width: 1440, height: 900 } } },
  ],
  webServer: external
    ? undefined
    : {
        command: `npx next start -p ${PORT}`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: true,
        timeout: 60_000,
      },
});
