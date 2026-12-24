import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

import { TERMS_ACCEPTANCE_KEY, termsVersion } from "../src/features/app-shell/terms-acceptance";
import { expect, test } from "./fixtures";

// A phone the app has never been opened on.
test.use({ storageState: { cookies: [], origins: [] } });

const yes = (page: Page) => page.getByRole("button", { name: "Yes, I'm 21 or older" });
const terms = (page: Page) => page.getByRole("heading", { level: 1, name: "Before you start" });
const agree = (page: Page) => page.getByRole("button", { name: "I agree to the Terms of Use" });

/** Answers the age check. It's in index.html too, so wait for the one that answers. */
async function reachTerms(page: Page, path = "/") {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
  await yes(page).click();
  await expect(terms(page)).toBeFocused();
}

test("first use asks for age, then the terms, then opens the app for good", async ({ page }) => {
  await reachTerms(page);
  await expect(page.getByRole("navigation")).toHaveCount(0);
  const stored = () => page.evaluate((key) => localStorage.getItem(key), TERMS_ACCEPTANCE_KEY);
  expect(await stored()).toBeNull();
  await agree(page).click();
  await expect(page.getByRole("link", { name: "Start lesson" })).toBeVisible();
  await expect(page.locator("[data-launch]")).toHaveCount(0);
  expect(await stored()).toMatch(new RegExp(`^${termsVersion} \\d{4}-\\d{2}-\\d{2}$`));
  await page.reload();
  await expect(page.getByRole("link", { name: "Start lesson" })).toBeVisible();
  await expect(terms(page)).toHaveCount(0);
});

test("leaving before agreeing asks for the terms again, not the age", async ({ page }) => {
  await reachTerms(page, "/library/negroni");
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expect(terms(page)).toBeVisible();
  await expect(yes(page)).toHaveCount(0);
  await agree(page).click();
  await expect(page).toHaveURL("/library/negroni");
  await expect(page.getByRole("heading", { level: 1, name: "Negroni" })).toBeVisible();
});

test("the button is in view without scrolling, even on the smallest iPhone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await reachTerms(page);
  await expect(agree(page)).toBeInViewport({ ratio: 1 });
});

test("a new version of the terms asks again", async ({ page }) => {
  await page.addInitScript((key) => {
    localStorage.setItem("academy.age-confirmed", "21 2026-12-24");
    localStorage.setItem(key, "2020-01-01 2020-01-01");
  }, TERMS_ACCEPTANCE_KEY);
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(agree(page)).toBeVisible();
});

test("the terms and the policy can be read first, and lead nowhere else", async ({ page }) => {
  await reachTerms(page);
  for (const [link, title] of [
    ["Read the Terms of Use", "Terms of Use"],
    ["Privacy policy", "Privacy Policy"],
  ] as const) {
    await page.getByRole("link", { name: link }).click();
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeFocused();
    await expect(page.getByRole("navigation", { name: "Primary" })).toHaveCount(0);
    await page.getByRole("link", { name: "Back to Settings" }).click();
    await expect(terms(page)).toBeVisible();
    await expect(page.getByRole("link", { name: link })).toBeFocused();
  }
});

test("the terms can be found in Settings later", async ({ page }) => {
  await reachTerms(page, "/settings");
  await agree(page).click();
  await page.getByRole("main").getByRole("link", { name: "Terms of Use" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Terms of Use" })).toBeVisible();
  await expect(page.getByText(/^Last updated /)).toBeVisible();
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`has no WCAG 2.2 AA violations, and fits at twice the text size (${colorScheme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await reachTerms(page);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((violation) => violation.id)).toEqual([]);
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
      document.documentElement.toggleAttribute("data-large-text", true);
    });
    const extra = await page
      .getByRole("main")
      .evaluate((main) => main.scrollWidth - main.clientWidth);
    expect(extra).toBeLessThanOrEqual(1);
    await agree(page).click();
    await expect(terms(page)).toHaveCount(0);
  });
}
