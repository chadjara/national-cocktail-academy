import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

import { TERMS_ACCEPTANCE_KEY, termsAcceptance } from "../src/features/app-shell/terms-acceptance";
import { expect, test } from "./fixtures";

// Has accepted the terms (terms.spec.ts covers those), but not answered the age check.
test.use({
  storageState: {
    cookies: [],
    origins: [
      {
        origin: "http://localhost:4173",
        localStorage: [{ name: TERMS_ACCEPTANCE_KEY, value: termsAcceptance() }],
      },
    ],
  },
});

const question = (page: Page) =>
  page.getByRole("heading", { level: 1, name: "Are you 21 or older?" });
const yes = (page: Page) => page.getByRole("button", { name: "Yes, I'm 21 or older" });

/** The question is in index.html too, so wait for the one that answers. */
async function open(page: Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
  await expect(question(page)).toBeVisible();
}

test("asks once, then opens the app", async ({ page }) => {
  await open(page, "/");
  await expect(page.getByRole("navigation")).toHaveCount(0);
  await yes(page).click();
  await expect(page.getByRole("link", { name: "Start lesson" })).toBeVisible();
  await expect(question(page)).toHaveCount(0);
  await expect(page.locator("[data-launch]")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await page.reload();
  await expect(page.getByRole("link", { name: "Start lesson" })).toBeVisible();
  await expect(question(page)).toHaveCount(0);
});

test("the launch moment plays once, not again after Yes", async ({ page }) => {
  // Stands in for the iOS app, the only place the launch moment plays.
  await page.addInitScript(() => {
    Object.assign(window, { webkit: { messageHandlers: { bridge: { postMessage() {} } } } });
    const seen = new Set<Element>();
    new MutationObserver(() => {
      const shaker = document.querySelector("[data-launch] svg");
      if (shaker) seen.add(shaker);
      document.documentElement.dataset["launches"] = String(seen.size);
    }).observe(document, { childList: true, subtree: true });
  });
  await open(page, "/");
  await expect(page.locator("[data-launch]")).toHaveCount(0);
  await yes(page).click();
  await expect(page.getByRole("link", { name: "Start lesson" })).toBeVisible();
  await expect(page.locator("[data-launch]")).toHaveCount(0);
  await expect(page.locator("html")).toHaveAttribute("data-launches", "1");
});

test("No keeps the app closed, saves nothing, and can be taken back", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("button", { name: "No", exact: true }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Come back when you're 21" }),
  ).toBeFocused();
  await expect(page.getByRole("navigation")).toHaveCount(0);
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([TERMS_ACCEPTANCE_KEY]);
  await page.getByRole("button", { name: "Go back" }).click();
  await expect(question(page)).toBeFocused();
  await expect(yes(page)).toBeVisible();
});

for (const path of ["/library/negroni", "/learn/sours/margarita", "/settings", "/certificate"]) {
  test(`${path} can't be opened around the question`, async ({ page }) => {
    await open(page, path);
    await expect(page.getByRole("main")).toHaveCount(1);
    await yes(page).click();
    await expect(question(page)).toHaveCount(0);
    await expect(page).toHaveURL(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
}

test("the privacy policy can be read first, and leads nowhere else", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("link", { name: "Privacy policy" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeFocused();
  await expect(page.getByRole("navigation", { name: "Primary" })).toHaveCount(0);
  await page.getByRole("link", { name: "Back to Settings" }).click();
  await expect(question(page)).toBeVisible();
  await expect(page.getByRole("link", { name: "Privacy policy" })).toBeFocused();
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`has no WCAG 2.2 AA violations, and fits at twice the text size (${colorScheme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await open(page, "/");
    for (const answer of ["question", "refusal"]) {
      if (answer === "refusal") await page.getByRole("button", { name: "No", exact: true }).click();
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(violations.map((violation) => violation.id)).toEqual([]);
    }
    await page.getByRole("button", { name: "Go back" }).click();
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
      document.documentElement.toggleAttribute("data-large-text", true);
    });
    const extra = await page
      .getByRole("main")
      .evaluate((main) => main.scrollWidth - main.clientWidth);
    expect(extra).toBeLessThanOrEqual(1);
    await yes(page).click();
    await expect(question(page)).toHaveCount(0);
  });
}
