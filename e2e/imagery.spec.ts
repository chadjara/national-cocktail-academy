import { expect, test } from "./fixtures";

test("a drink shows its own picture, described from its recipe", async ({ page }) => {
  await page.goto("/library/negroni");
  const picture = page.getByRole("img", { name: /^Negroni in a rocks glass/ });
  await expect(picture).toBeVisible();
  await expect
    .poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  await page.getByRole("button", { name: "Sources and credits" }).click();
  await expect(page.getByText("Illustration made from this recipe.")).toBeVisible();
});

test("photos are credited with their licenses", async ({ page }) => {
  await page.goto("/settings");
  await page.getByRole("link", { name: "Photo credits" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Photo credits" })).toBeVisible();
  await expect(
    page.getByRole("list", { name: "Photos" }).getByRole("link", { name: /CC BY/ }).first(),
  ).toHaveAttribute("href", /creativecommons\.org/);
});

test("covers and thumbnails load across Today, Learn and the Library", async ({ page }) => {
  for (const path of ["/", "/learn", "/library"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeAttached();
    const images = page.locator("main img");
    await expect.poll(() => images.count()).toBeGreaterThan(0);
    const first = images.first();
    await first.scrollIntoViewIfNeeded();
    await expect
      .poll(() => first.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
});
