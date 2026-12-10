import { expect, test } from "./fixtures";
import type { Page } from "@playwright/test";
import { seedStorage } from "./helpers";

const SOLD_OUT = { productId: "mn-003", sizeId: "100ml", quantity: 1 }; // Blanc Silence 100 ml
const NOIR = { productId: "mn-001", sizeId: "50ml", quantity: 1 }; // Noir Absolu 50 ml, €145

const bagButton = (page: Page) => page.getByRole("button", { name: /^Shopping bag,/ });

async function ready(page: Page) {
  await expect(bagButton(page)).toBeVisible();
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(300);
}

test.describe("sold-out items in the bag", () => {
  test("the drawer shows a sold-out item with its status and a way to remove it", async ({ page }) => {
    await seedStorage(page, { bag: { entries: [NOIR, SOLD_OUT] } });
    await page.goto("/");
    await ready(page);
    await bagButton(page).click();
    const drawer = page.getByRole("dialog", { name: /Your bag/ });
    const item = drawer.getByRole("listitem").filter({ hasText: "Blanc Silence" });
    await expect(item).toBeVisible();
    await expect(item).toContainText("Sold out");
    await expect(item).not.toContainText("€180");
    await expect(drawer.getByText("Subtotal").locator("..")).toContainText("€145");
    await item.getByRole("button", { name: "Remove Blanc Silence 100 ml from bag" }).click();
    await expect(item).toHaveCount(0);
    await expect(drawer.getByRole("listitem").filter({ hasText: "Noir Absolu" })).toBeVisible();
  });

  test("a bag holding only sold-out items lists them instead of the empty state", async ({ page }) => {
    await seedStorage(page, { bag: { entries: [SOLD_OUT] } });
    await page.goto("/bag");
    await ready(page);
    const item = page.locator("main").getByRole("listitem").filter({ hasText: "Blanc Silence" });
    await expect(item).toContainText("Sold out");
    await expect(page.locator("main").getByText("Your bag is currently empty.")).toHaveCount(0);
    await expect(page.locator("main").getByRole("link", { name: "Proceed to checkout" })).toHaveCount(0);
    await item.getByRole("button", { name: /^Remove Blanc Silence/ }).click();
    await expect(page.locator("main").getByText("Your bag is currently empty.")).toBeVisible();
  });

  test("checkout confirms only available items, first time, and keeps the sold-out one in the bag", async ({ page }) => {
    await seedStorage(page, { bag: { entries: [NOIR, SOLD_OUT] } });
    await page.goto("/checkout");
    await ready(page);
    const main = page.locator("main");
    await main.getByRole("textbox", { name: /Email address/ }).fill("reader@example.com");
    await main.getByRole("textbox", { name: /First name/ }).fill("Ada");
    await main.getByRole("textbox", { name: /Last name/ }).fill("Noir");
    await main.getByRole("button", { name: "Continue to delivery" }).click();
    await main.getByRole("textbox", { name: /Street address/ }).fill("12 Rue des Archives");
    await main.getByRole("textbox", { name: /Town or city/ }).fill("Paris");
    await main.getByRole("textbox", { name: /Postcode/ }).fill("75004");
    await main.getByRole("button", { name: "Review order" }).click();
    await main.getByRole("checkbox").check();
    await main.getByRole("button", { name: /^Confirm demonstration order · €153$/ }).click();

    const confirmation = page.getByRole("heading", { name: "Thank you, Ada." });
    await expect(confirmation).toBeVisible();
    const summary = main.locator("section", { has: confirmation });
    await expect(summary).toContainText("Noir Absolu");
    await expect(summary).not.toContainText("Blanc Silence");
    await expect(summary).toContainText("€153"); // €145 + €8 standard delivery

    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("maison-noir-bag") ?? "{}").state?.entries);
    expect(stored).toEqual([{ productId: "mn-003", sizeId: "100ml", quantity: 1 }]);
  });
});
