import type { Page } from "@playwright/test";

import { expect } from "./fixtures";

/** Taps answers until one is marked correct. */
export async function solveQuestion(page: Page) {
  const footer = page.getByRole("status");
  for (const option of await page.getByRole("main").getByRole("listitem").all()) {
    await option.getByRole("button").click();
    await expect(footer).toContainText(/Correct|Not quite/);
    if ((await footer.innerText()).includes("Correct")) return;
  }
}

/**
 * Plays a lesson to its end, one step at a time, trying each answer until it's
 * marked correct. Returns once the finished lesson shows on its course page,
 * so it's saved and a reload can't lose it.
 */
export async function finishLesson(page: Page, path: string) {
  await page.goto(path);
  await page.getByRole("button", { name: "Start", exact: true }).click();
  const onward = page.getByRole("button", { name: "Continue", exact: true });
  const back = page.getByRole("link", { name: /^Back to / });
  for (;;) {
    await expect(onward.or(back)).toBeVisible();
    if (await back.isVisible()) break;
    if (await onward.isDisabled()) await solveQuestion(page);
    // The step's own heading changes when the next one has arrived.
    const bar = page.getByRole("progressbar", { name: "Lesson progress" });
    const before = await bar.getAttribute("aria-valuenow");
    await onward.click();
    await expect(bar).not.toHaveAttribute("aria-valuenow", before ?? "");
  }
  await back.click();
  const slug = path.split("/").at(-1) ?? "";
  await expect(page.locator(`a[href$="/${slug}"]`).filter({ hasText: "(complete)" })).toBeVisible();
}

/** Builds one ticket with whatever comes first, right or wrong. */
export async function buildTicket(page: Page) {
  await page.getByRole("toolbar", { name: "Ingredients" }).getByRole("button").first().click();
  await page.getByRole("button", { name: "That's all of them" }).click();
  for (const question of ["glass", "ice", "method", "garnish"]) {
    await page
      .getByRole("list", { name: `Which ${question}?` })
      .getByRole("button")
      .first()
      .click();
  }
}
