import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

import { expect, routes, test } from "./fixtures";
import { buildTicket } from "./helpers";

async function expectAccessible(page: Page) {
  // Colors are measured at rest, not halfway through an entrance.
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        // A scroll-driven animation finishes only on a scroll, and a loading shimmer never does.
        .filter(
          (animation) =>
            animation.timeline === document.timeline &&
            animation.effect?.getTiming().iterations !== Infinity,
        )
        .map((animation) => animation.finished.catch(() => null)),
    ),
  );
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`),
  ).toEqual([]);
}

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`${colorScheme} mode`, () => {
    test.use({ colorScheme });

    for (const route of routes) {
      test(`${route} has no WCAG 2.2 AA violations`, async ({ page }) => {
        await page.goto(route);
        await page.waitForLoadState("networkidle");
        await expectAccessible(page);
      });
    }

    test("a lesson has no violations on any step, right or wrong", async ({ page }) => {
      await page.goto("/learn/bar-tools/strainers");
      await page.getByRole("button", { name: "Start", exact: true }).click();
      const onward = page.getByRole("button", { name: "Continue", exact: true });
      while (await onward.isEnabled()) {
        await expectAccessible(page);
        await onward.click();
      }
      await page.getByRole("button", { name: "Hawthorne strainer" }).click();
      await expectAccessible(page);
      await page.getByRole("button", { name: /^Julep strainer/ }).click();
      await expectAccessible(page);
    });

    test("a Speed Round ticket has no violations", async ({ page }) => {
      await page.goto("/practice/speed-round");
      await page.getByRole("button", { name: "Start the clock" }).click();
      await page.getByRole("toolbar", { name: "Ingredients" }).getByRole("button").first().click();
      await expectAccessible(page);
      await page.getByRole("toolbar", { name: "Ingredients" }).getByRole("button").first().click();
      await buildTicket(page);
      await expectAccessible(page);
    });
  });
}
