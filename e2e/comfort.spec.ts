import type { Page } from "@playwright/test";

import { expect, routes, test } from "./fixtures";

/** What src/lib/text-size.ts does when the iPhone's text is set to its largest sizes. */
async function largestText(page: Page) {
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
    document.documentElement.toggleAttribute("data-large-text", true);
  });
}

async function expectNoSidewaysScroll(page: Page) {
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(extra).toBeLessThanOrEqual(1);
}

test.describe("text at twice the size", () => {
  // The design system page is for reference while building; no screen links to it.
  for (const route of routes.filter((path) => path !== "/design-system")) {
    test(`${route} fits the screen's width`, async ({ page }) => {
      await page.goto(route);
      await expect(page.getByRole("main")).toBeVisible();
      await page.waitForLoadState("networkidle");
      await largestText(page);
      await expectNoSidewaysScroll(page);
    });
  }

  test("a wrong answer's explanation can be read in full", async ({ page }) => {
    await page.goto("/learn/bar-tools/strainers");
    await page.getByRole("button", { name: "Start", exact: true }).click();
    const onward = page.getByRole("button", { name: "Continue", exact: true });
    while (await onward.isEnabled()) await onward.click();
    await largestText(page);
    await page.getByRole("button", { name: "Hawthorne strainer" }).click();
    await expectNoSidewaysScroll(page);
    // The footer scrolls with the page instead of covering the question.
    const heading = page.getByRole("heading", { level: 1 });
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeInViewport();
  });
});

test.describe("where focus goes", () => {
  test("a new screen starts at its heading, and going back returns to the link", async ({
    page,
  }) => {
    await page.goto("/learn");
    const course = page.getByRole("main").getByRole("link", { name: /^Essentials/ });
    await course.click();
    await expect(page.getByRole("heading", { level: 1, name: "Essentials" })).toBeFocused();
    await page
      .getByRole("listitem")
      .getByRole("link", { name: /Your station and tools/ })
      .click();
    await expect(
      page.getByRole("heading", { level: 1, name: "Your station and tools" }),
    ).toBeFocused();
    await page.goBack();
    await expect(page.getByRole("heading", { level: 1, name: "Essentials" })).toBeVisible();
    await expect(
      page.getByRole("listitem").getByRole("link", { name: /Your station and tools/ }),
    ).toBeFocused();
  });
});

test("a tap during a screen change still counts", async ({ page }, info) => {
  await page.goto("/");
  await expect(page.getByRole("main")).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Primary" }).filter({ visible: true });
  const library = nav.getByRole("link", { name: "Library" });
  const practice = await nav.getByRole("link", { name: "Practice" }).boundingBox();
  if (!practice) throw new Error("No Practice tab");
  await page.waitForTimeout(500);
  await library.click();
  await page.waitForTimeout(150);
  const [x, y] = [practice.x + practice.width / 2, practice.y + practice.height / 2];
  if (info.project.name === "phone") await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
  await expect(page).toHaveURL("/practice");
});

test("a tap before a screen change has started playing causes no error", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main")).toBeVisible();
  // Land a finger the instant the change begins, which a slow phone can do.
  await page.evaluate(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (...args) => {
      const transition = start(...args);
      document.body.dispatchEvent(
        new PointerEvent("pointerdown", { bubbles: true, isPrimary: true, button: 0 }),
      );
      document.documentElement.dataset["tapped"] = "";
      return transition;
    };
  });
  const nav = page.getByRole("navigation", { name: "Primary" }).filter({ visible: true });
  await nav.getByRole("link", { name: "Library" }).click();
  await expect(page).toHaveURL("/library");
  await expect(page.locator("html")).toHaveAttribute("data-tapped");
  // The fixture fails the test on any page error, so give one time to surface.
  await page.waitForTimeout(300);
});

test("the clock turns white over a picture, and back once it scrolls away", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "phone", "Pictures are inset on wide screens.");
  const root = page.locator("html");
  await page.goto("/library/negroni");
  await expect(root).toHaveAttribute("data-over-picture");
  await page.mouse.wheel(0, 900);
  await expect(root).not.toHaveAttribute("data-over-picture");
  await page.goto("/learn");
  await expect(page.getByRole("heading", { level: 1, name: "Learn" })).toBeVisible();
  await expect(root).not.toHaveAttribute("data-over-picture");
  await page
    .getByRole("main")
    .getByRole("link", { name: /^Essentials/ })
    .click();
  await expect(root).toHaveAttribute("data-over-picture");
});
