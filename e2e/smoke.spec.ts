import { expect, test } from "./fixtures";

const ROUTES = ["/", "/collection", "/products/noir-absolu", "/products/discovery-set", "/fragrance-finder", "/journal", "/journal/resin-slowly", "/our-maison", "/bag", "/wishlist", "/checkout"];

for (const route of ROUTES) {
  test(`${route} renders without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();
    await page.waitForTimeout(500);
    expect(errors).toEqual([]);
  });
}

test("add to bag, review the bag and reach checkout", async ({ page }) => {
  await page.goto("/products/ambre-sacre");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: /^Add to bag/ }).click();
  await expect(page.getByRole("button", { name: /^Shopping bag,/ })).toHaveAccessibleName("Shopping bag, 1 item");
  await page.goto("/bag");
  await expect(page.getByText("Ambre Sacré").first()).toBeVisible();
  await page.goto("/checkout");
  await expect(page.locator("main").getByRole("textbox", { name: /Email address/ })).toBeVisible();
});
