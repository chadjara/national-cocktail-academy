import { expect, test } from "./fixtures";
import { finishLesson, solveQuestion } from "./helpers";

test("a new student is pointed at the first lesson, from Today and from Learn", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Your station and tools" })).toBeVisible();
  await page.getByRole("link", { name: "Start lesson" }).click();
  await expect(page).toHaveURL("/learn/essentials/station-and-tools");
  await expect(
    page.getByRole("heading", { level: 1, name: "Your station and tools" }),
  ).toBeVisible();

  await page.goto("/learn");
  await expect(
    page.getByRole("heading", { level: 2, name: "Essentials", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Core Cocktails" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Go Deeper" })).toBeVisible();
  await expect(page.getByText("Your certificate doesn't need them")).toBeVisible();
  await expect(page.getByRole("link", { name: /^Bar Tools/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /^Sours/ })).toBeVisible();
});

test("a wrong answer can be retried, and only a right one moves on", async ({ page }) => {
  await page.goto("/learn/bar-tools/strainers");
  await page.getByRole("button", { name: "Start", exact: true }).click();
  const onward = page.getByRole("button", { name: "Continue", exact: true });
  while (await onward.isEnabled()) {
    await onward.click();
    await page.waitForTimeout(100);
  }
  await expect(page.getByRole("heading", { level: 1, name: /shaped to sit/ })).toBeVisible();
  await page.getByRole("button", { name: "Hawthorne strainer" }).click();
  await expect(page.getByRole("status")).toContainText("Not quite");
  await expect(onward).toBeDisabled();
  await page.getByRole("button", { name: /^Julep strainer/ }).click();
  await expect(page.getByRole("status")).toContainText("Correct");
  await expect(onward).toBeEnabled();
});

test("finishing a lesson saves it and leads to the next", async ({ page }) => {
  await finishLesson(page, "/learn/essentials/station-and-tools");
  await expect(page.getByRole("heading", { name: "1 of 12 lessons" })).toBeVisible();

  await page.goto("/");
  await expect(page.getByText("Essentials, lesson 2 of 12")).toBeVisible();
  await expect(page.getByRole("link", { name: "Continue lesson" })).toBeVisible();
});

test("an optional course never takes over Today", async ({ page }) => {
  await finishLesson(page, "/learn/bar-tools/your-station");
  await page.goto("/");
  await expect(page.getByText("Essentials, lesson 1 of 12")).toBeVisible();
  await expect(page.getByText("0 of 66 lessons, 0 of 7 exams")).toBeVisible();
});

test("leaving a lesson partway keeps the student's place", async ({ page }) => {
  await page.goto("/learn/bar-tools/strainers");
  await page.getByRole("button", { name: "Start", exact: true }).click();
  const onward = page.getByRole("button", { name: "Continue", exact: true });
  while (await onward.isEnabled()) {
    await onward.click();
    await page.waitForTimeout(100);
  }
  await solveQuestion(page);
  const heading = await page.getByRole("heading", { level: 1 }).innerText();

  await page.getByRole("link", { name: /^Leave the lesson/ }).click();
  await expect(page).toHaveURL("/learn/bar-tools");
  await page.getByRole("link", { name: /Strainers/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
  // Already answered, so there's no need to answer it again.
  await expect(onward).toBeEnabled();
});

test("a drink lesson teaches the live recipe in the student's units", async ({ page }) => {
  await page.goto("/learn/sours/margarita");
  await expect(page.getByRole("heading", { level: 1, name: "Margarita" })).toBeVisible();
  await page.getByRole("button", { name: "Start", exact: true }).click();
  const recipe = page.getByRole("radio", { name: "ml" });
  while (!(await recipe.isVisible())) {
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page.waitForTimeout(100);
  }
  await expect(page.getByRole("main")).toContainText("1¾ oz");
  await recipe.click();
  await expect(page.getByRole("main")).toContainText("50 ml");
});

test("resetting a course asks first", async ({ page }) => {
  await finishLesson(page, "/learn/bar-tools/your-station");
  await page.getByRole("button", { name: "Reset progress for this course" }).click();
  const dialog = page.getByRole("dialog", { name: "Reset Bar Tools?" });
  await dialog.getByRole("button", { name: "Reset course" }).click();
  await expect(page.getByRole("link", { name: "Start the course" })).toBeVisible();
});

test("an unknown lesson gets a way back to the program", async ({ page }) => {
  await page.goto("/learn/sours/not-a-lesson");
  await expect(
    page.getByRole("heading", { name: "That lesson isn't in the program" }),
  ).toBeVisible();
});
