import { expect, test } from "./fixtures";
import type { Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { AMBER, contrast, seedStorage, toRgba } from "./helpers";

const IVORY = "rgb(244, 240, 232)";
const NOIR = "rgb(20, 20, 18)";
const bagButton = (page: Page) => page.getByRole("button", { name: /^Shopping bag,/ });
const bagDialog = (page: Page) => page.getByRole("dialog", { name: "Your bag" });
// The quantity stepper's <output> is also a status region, so identify the notice by its Dismiss button.
const notice = (page: Page) =>
  page.getByRole("status").filter({ has: page.getByRole("button", { name: "Dismiss notification" }) });

/** Safari, like WebKit here, only tabs onto links with Option+Tab. */
const nextFocusKey = (browserName: string) => (browserName === "webkit" ? "Alt+Tab" : "Tab");

async function hydrated(page: Page) {
  // Persisted state is restored after hydration; the header count is the visible signal.
  await expect(bagButton(page)).toBeVisible();
  await page.waitForFunction(() => document.readyState === "complete");
  await page.waitForTimeout(300);
}

test.describe("malformed and unknown URLs", () => {
  for (const path of ["/products/%E0%A4%A", "/journal/%", "/products/does-not-exist"]) {
    test(`${path} answers 404, not 500`, async ({ request }) => {
      const response = await request.get(path);
      expect(response.status()).toBe(404);
    });
  }
});

test.describe("persisted state", () => {
  test("corrupt bag and wishlist storage does not break the page", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await seedStorage(page, { bag: { entries: {} }, wishlist: { slugs: "noir-absolu" } });
    await page.goto("/");
    await hydrated(page);
    await expect(bagButton(page)).toHaveAccessibleName("Shopping bag, 0 items");
    expect(errors).toEqual([]);
  });

  test("header count matches the bag when a stored variant is sold out", async ({ page }) => {
    await seedStorage(page, {
      bag: {
        entries: [
          { productId: "mn-003", sizeId: "100ml", quantity: 1 }, // Blanc Silence 100 ml is sold out
          { productId: "mn-001", sizeId: "50ml", quantity: 2 },
        ],
      },
    });
    await page.goto("/");
    await hydrated(page);
    await expect(bagButton(page)).toHaveAccessibleName("Shopping bag, 2 items");
    await bagButton(page).click();
    await expect(bagDialog(page)).toBeVisible();
    await expect(bagDialog(page).getByText("Noir Absolu").first()).toBeVisible();
  });
});

test.describe("drawers", () => {
  test("reopening the bag during its close animation leaves it open and visible", async ({ page }) => {
    await page.goto("/");
    await hydrated(page);
    await bagButton(page).click();
    await expect(bagDialog(page)).toBeVisible();
    const panel = page.locator("[role='dialog'][aria-labelledby='bag-title']");
    await page.waitForTimeout(600); // fully open
    const openLeft = await panel.evaluate((el) => el.getBoundingClientRect().left);
    await page.keyboard.press("Escape"); // focus returns to the Bag button
    // Reopen only once the close slide is visibly under way but not finished.
    await page.waitForFunction(
      ([left]) => {
        const el = document.querySelector("[role='dialog'][aria-labelledby='bag-title']");
        return !!el && el.getBoundingClientRect().left > left + 4 && !el.closest(".invisible");
      },
      [openLeft],
      { polling: "raf" },
    );
    await page.keyboard.press("Enter");
    await page.waitForTimeout(1000); // longer than the close tween that used to hide the reopened sheet
    await expect(bagDialog(page)).toBeVisible();
    await expect(bagDialog(page).getByRole("button", { name: "Close bag" })).toBeVisible();
  });

  // Safari (WebKit) does not focus a button when it is clicked, so the opener must be recovered another way.
  for (const { trigger, dialog } of [
    { trigger: /^Shopping bag,/, dialog: "Your bag" },
    { trigger: /^Search$/, dialog: "Search the collection" },
  ]) {
    test(`closing a dialog opened with the mouse returns focus to its trigger (${dialog})`, async ({ page }) => {
      await page.goto("/");
      await hydrated(page);
      const button = page.getByRole("button", { name: trigger });
      await button.click();
      await expect(page.getByRole("dialog", { name: dialog })).toBeVisible();
      await page.waitForTimeout(500);
      await page.keyboard.press("Escape");
      await expect(button).toBeFocused();
    });
  }
});

test.describe("add-to-bag notice", () => {
  test("still dismisses itself after a notice was dismissed under the pointer", async ({ page }) => {
    await page.goto("/products/noir-absolu");
    await hydrated(page);
    const add = page.getByRole("button", { name: /^Add to bag/ });
    await add.click();
    await expect(notice(page)).toContainText("An invisible impression");
    await page.getByRole("button", { name: "Dismiss notification" }).click(); // pointer is over the notice
    await expect(notice(page)).toHaveCount(0);
    await add.click();
    await expect(notice(page)).toContainText("An invisible impression");
    await page.mouse.move(10, 450); // away from the notice
    await expect(notice(page)).toHaveCount(0, { timeout: 9000 }); // auto-dismiss is 6 s
  });

  test("reports the quantity that fit under the limit", async ({ page }) => {
    await seedStorage(page, { bag: { entries: [{ productId: "mn-001", sizeId: "50ml", quantity: 8 }] } });
    await page.goto("/products/noir-absolu");
    await hydrated(page);
    const increase = page.getByRole("button", { name: /increase/i }).first();
    for (let i = 0; i < 4; i++) await increase.click(); // quantity 5
    await page.getByRole("button", { name: /^Add to bag/ }).click();
    await expect(notice(page)).toContainText("(2)");
    await expect(bagButton(page)).toHaveAccessibleName("Shopping bag, 10 items");
  });

  test("returns focus to the Bag button after View bag → close", async ({ page }) => {
    await page.goto("/products/noir-absolu");
    await hydrated(page);
    await page.getByRole("button", { name: /^Add to bag/ }).click();
    await page.getByRole("button", { name: /^View bag/ }).click();
    await expect(bagDialog(page)).toBeVisible();
    await page.waitForTimeout(500);
    await page.keyboard.press("Escape");
    await expect(bagButton(page)).toBeFocused();
  });
});

test.describe("accessibility", () => {
  test("newsletter success keeps focus on the form region", async ({ page }) => {
    await page.goto("/");
    await hydrated(page);
    const email = page.getByRole("textbox", { name: "Email address" });
    await email.fill("reader@example.com");
    await page.getByRole("button", { name: "Subscribe" }).click();
    await expect(page.getByText("Thank you. Your first letter is on its way.")).toBeVisible();
    const focusedInside = await page.evaluate(() => {
      const el = document.activeElement;
      return Boolean(el && el !== document.body && el.textContent?.includes("Thank you"));
    });
    expect(focusedInside).toBe(true);
  });

  test("the active gallery thumbnail shows the amber focus ring", async ({ page }) => {
    await page.goto("/products/noir-absolu");
    await hydrated(page);
    const tab = page.getByRole("tab", { selected: true });
    await page.keyboard.press("Shift"); // make the next programmatic focus keyboard-modality
    await tab.focus();
    const style = await tab.evaluate((el) => {
      const s = getComputedStyle(el);
      return { color: s.outlineColor, width: s.outlineWidth };
    });
    expect(style).toEqual({ color: AMBER, width: "2px" });
  });

  test("wishlist buttons have names that include their visible text and stay stable when pressed", async ({ page }) => {
    await page.goto("/products/noir-absolu");
    await hydrated(page);
    const text = page.getByRole("button", { name: /wishlist/i }).filter({ hasText: /wishlist/i }).first();
    const visible = (await text.locator(".link-reveal").innerText()).trim();
    expect(visible).toBe("Save to wishlist");
    await expect(text).toHaveAccessibleName(new RegExp(`^${visible}\\b.*Noir Absolu`));

    await page.goto("/collection");
    await hydrated(page);
    const icon = page.getByRole("button", { name: "Save Noir Absolu to wishlist" }).first();
    await expect(icon).toHaveAttribute("aria-pressed", "false");
    await icon.click();
    await expect(icon).toHaveAttribute("aria-pressed", "true");
    await expect(icon).toHaveAccessibleName("Save Noir Absolu to wishlist");
  });

  test("keyboard focus is not hidden under the fixed header", async ({ page, browserName }) => {
    await page.goto("/collection");
    await hydrated(page);
    const headerBottom = await page.locator("header").first().evaluate((h) => h.getBoundingClientRect().bottom);
    // Focus the element just before a product link in tab order, park the link under the header, then Tab onto it.
    await page.evaluate(() => {
      const tabbable = Array.from(
        document.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input, select, [tabindex='0']"),
      ).filter((el) => el.tabIndex >= 0 && el.offsetParent !== null && !el.closest("[inert]"));
      const target = tabbable.filter((el) => el.matches("main a[href^='/products/']"))[4];
      target.dataset.testTarget = "true";
      tabbable[tabbable.indexOf(target) - 1].focus();
      window.scrollBy(0, target.getBoundingClientRect().top - 8);
    });
    await page.waitForTimeout(400);
    await page.keyboard.press(nextFocusKey(browserName));
    await page.waitForTimeout(600);
    const target = page.locator("[data-test-target]");
    await expect(target).toBeFocused();
    const top = await target.evaluate((el) => el.getBoundingClientRect().top);
    expect(top).toBeGreaterThanOrEqual(headerBottom);
  });

  test("form boundaries and placeholders meet contrast minimums", async ({ page }) => {
    await page.goto("/");
    await hydrated(page);
    const news = page.getByRole("textbox", { name: "Email address" });
    const darkBorder = await toRgba(page, await news.evaluate((el) => getComputedStyle(el).borderTopColor));
    const darkPlaceholder = await toRgba(page, await news.evaluate((el) => getComputedStyle(el, "::placeholder").color));
    expect(contrast(darkBorder, NOIR)).toBeGreaterThanOrEqual(3);
    expect(contrast(darkPlaceholder, NOIR)).toBeGreaterThanOrEqual(4.5);

    await seedStorage(page, { bag: { entries: [{ productId: "mn-001", sizeId: "50ml", quantity: 1 }] } });
    await page.goto("/checkout");
    await hydrated(page);
    const email = page.locator("main").getByRole("textbox", { name: /Email address/ });
    const lightBorder = await toRgba(page, await email.evaluate((el) => getComputedStyle(el).borderTopColor));
    const lightPlaceholder = await toRgba(page, await email.evaluate((el) => getComputedStyle(el, "::placeholder").color));
    expect(contrast(lightBorder, IVORY)).toBeGreaterThanOrEqual(3);
    expect(contrast(lightPlaceholder, IVORY)).toBeGreaterThanOrEqual(4.5);

    await bagButton(page).focus();
    await page.getByRole("button", { name: "Search" }).click();
    const search = page.getByRole("combobox");
    const searchPlaceholder = await toRgba(page, await search.evaluate((el) => getComputedStyle(el, "::placeholder").color));
    expect(contrast(searchPlaceholder, IVORY)).toBeGreaterThanOrEqual(3); // large text
  });

  for (const { name, path, open } of [
    { name: "checkout", path: "/checkout", open: undefined },
    { name: "bag drawer", path: "/", open: "bag" },
    { name: "search results", path: "/", open: "search" },
  ] as const) {
    test(`text contrast passes axe on ${name}`, async ({ page }) => {
      await seedStorage(page, { bag: { entries: [{ productId: "mn-001", sizeId: "50ml", quantity: 1 }] } });
      await page.goto(path);
      await hydrated(page);
      let scope = "main";
      if (open === "bag") {
        await bagButton(page).click();
        scope = "[role='dialog']:not([inert])";
      }
      if (open === "search") {
        await page.getByRole("button", { name: "Search" }).click();
        await page.getByRole("combobox").fill("oud");
        scope = "[role='dialog']:not([inert])";
      }
      await page.waitForTimeout(700);
      const results = await new AxeBuilder({ page }).include(scope).withRules(["color-contrast"]).analyze();
      expect(results.violations.flatMap((v) => v.nodes.map((n) => n.target.join(" ")))).toEqual([]);
    });
  }

  test("text contrast passes axe on the bag page", async ({ page }) => {
    await seedStorage(page, {
      bag: {
        entries: [
          { productId: "mn-001", sizeId: "50ml", quantity: 1 },
          { productId: "mn-003", sizeId: "100ml", quantity: 1 }, // sold out: status text must be readable too
        ],
      },
    });
    await page.goto("/bag");
    await hydrated(page);
    await page.waitForTimeout(700);
    const results = await new AxeBuilder({ page }).include("main").withRules(["color-contrast"]).analyze();
    expect(results.violations.flatMap((v) => v.nodes.map((n) => n.target.join(" ")))).toEqual([]);
  });

  test("sold-out size options keep readable text, selected or not", async ({ page }) => {
    await page.goto("/products/blanc-silence"); // 100 ml is sold out but still selectable
    await hydrated(page);
    const sizes = page.getByRole("radiogroup").or(page.locator("fieldset")).first();
    let results = await new AxeBuilder({ page }).include("fieldset").withRules(["color-contrast"]).analyze();
    expect(results.violations.flatMap((v) => v.nodes.map((n) => n.target.join(" ")))).toEqual([]);
    await sizes.getByText("100 ml").click();
    await page.waitForTimeout(400);
    results = await new AxeBuilder({ page }).include("fieldset").withRules(["color-contrast"]).analyze();
    expect(results.violations.flatMap((v) => v.nodes.map((n) => n.target.join(" ")))).toEqual([]);
  });

  test("keyboard focus is not hidden under the mobile filter bar on the collection", async ({ page, browserName }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/collection");
    await hydrated(page);
    const barBottom = await page.evaluate(() => {
      const bar = document.querySelector<HTMLElement>("[data-sticky-filters]") ??
        Array.from(document.querySelectorAll<HTMLElement>("main .sticky")).find((el) => getComputedStyle(el).top !== "auto");
      return bar ? bar.getBoundingClientRect().height + parseFloat(getComputedStyle(bar).top) : 0;
    });
    expect(barBottom).toBeGreaterThan(0);
    await page.evaluate((bottom) => {
      const tabbable = Array.from(
        document.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input, select, [tabindex='0']"),
      ).filter((el) => el.tabIndex >= 0 && el.offsetParent !== null && !el.closest("[inert]"));
      const target = tabbable.filter((el) => el.matches("main a[href^='/products/']"))[2];
      target.dataset.testTarget = "true";
      tabbable[tabbable.indexOf(target) - 1].focus();
      // Park it under the filter bar, below the header: the zone the header-only padding misses.
      window.scrollBy(0, target.getBoundingClientRect().top - (bottom - 20));
    }, barBottom);
    await page.waitForTimeout(400);
    await page.keyboard.press(nextFocusKey(browserName));
    await page.waitForTimeout(600);
    const target = page.locator("[data-test-target]");
    await expect(target).toBeFocused();
    expect(await target.evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(barBottom);
  });
});
