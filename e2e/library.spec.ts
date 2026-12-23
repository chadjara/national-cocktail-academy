import { expect, test } from "./fixtures";

test("search, filter and open a drink, then switch units", async ({ page }) => {
  await page.goto("/library");
  await page.getByRole("searchbox", { name: "Search drinks" }).fill("negroni");
  const drinks = page.getByRole("list", { name: "Drinks" });
  await expect(drinks.getByRole("link").first()).toContainText("Negroni");

  await page.getByRole("button", { name: "Gin", exact: true }).click();
  await expect(page).toHaveURL(/base=gin/);
  await expect(drinks.getByRole("link", { name: /Boulevardier/ })).toHaveCount(0);

  await drinks.getByRole("link", { name: /^Negroni/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Negroni" })).toBeVisible();

  const recipe = page.getByRole("region", { name: "Recipe" });
  await expect(recipe).toContainText("1 oz");
  await page.getByRole("radio", { name: "ml" }).click();
  await expect(recipe).toContainText("30 ml");

  // Back returns to the same search, not to an empty Library.
  await page.getByRole("link", { name: "Back to the Library" }).click();
  await expect(page).toHaveURL(/base=gin/);
  await expect(page.getByRole("searchbox", { name: "Search drinks" })).toHaveValue("negroni");

  await page.goto("/library/negroni");
  await expect(page.getByRole("region", { name: "Recipe" })).toContainText("30 ml");
});

test("an empty result explains itself and can be cleared", async ({ page }) => {
  await page.goto("/library?q=zzzz");
  await expect(page.getByRole("heading", { name: "No drinks match" })).toBeVisible();
  await page.getByRole("button", { name: "Clear search and filters" }).click();
  await expect(page.getByText("105 drinks")).toBeVisible();
});

test("a saved drink is one tap from the Library", async ({ page }) => {
  await page.goto("/library/last-word");
  const save = page.getByRole("button", { name: "Save Last Word" });
  await save.click();
  await expect(save).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("link", { name: "Back to the Library" }).click();
  await page.getByRole("link", { name: /^Saved 1 drink/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Saved" })).toBeVisible();
  await expect(
    page.getByRole("list", { name: "Saved drinks" }).getByRole("link", { name: /Last Word/ }),
  ).toBeVisible();
});

test("an unknown drink gets a way back to the Library", async ({ page }) => {
  await page.goto("/library/not-a-drink");
  await expect(
    page.getByRole("heading", { name: "That drink isn't in the Library" }),
  ).toBeVisible();
});

test("My Bar shows what you can make and what to buy next", async ({ page }) => {
  await page.goto("/my-bar");
  await page.getByRole("checkbox", { name: "Bourbon" }).click();
  await expect(page.getByRole("tab", { name: /You can make · [1-9]/ })).toBeVisible();

  await page.getByRole("tab", { name: /You can make/ }).click();
  await expect(
    page
      .getByRole("list", { name: "Drinks you can make" })
      .getByRole("link", { name: /Gold Rush/ }),
  ).toBeVisible();

  await page.getByRole("tab", { name: "Next bottle" }).click();
  await page.getByRole("button", { name: /^Add / }).first().click();
  await expect(page.getByRole("tab", { name: /Bottles · 2/ })).toBeVisible();

  await page.reload();
  await expect(page.getByRole("tab", { name: /Bottles · 2/ })).toBeVisible();
});
