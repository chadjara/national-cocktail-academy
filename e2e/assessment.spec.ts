import { getCourse } from "../src/content/curriculum";
import { expect, test } from "./fixtures";
import { finishLesson } from "./helpers";

test("a course exam unlocks after its lessons, grades by lesson, and deals new questions on retake", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await page.goto("/learn/bar-tools/exam");
  const lessons = getCourse("bar-tools")?.lessons ?? [];
  await expect(page.getByText(`Opens after ${String(lessons.length)} more lessons.`)).toBeVisible();

  for (const lesson of lessons) await finishLesson(page, `/learn/bar-tools/${lesson.id}`);

  await page.getByRole("link", { name: "Take the exam" }).click();
  await page.getByRole("button", { name: "Start the exam" }).click();

  async function answerAll(): Promise<string> {
    const prompts: string[] = [];
    for (let i = 0; i < 10; i += 1) {
      const bar = page.getByRole("progressbar", { name: "Exam progress" });
      await expect(bar).toHaveAttribute("aria-valuenow", String(i + 1));
      prompts.push(await page.getByRole("heading", { level: 1 }).innerText());
      await page.getByRole("radio").first().click();
      if (i < 9) await page.getByRole("button", { name: "Next", exact: true }).click();
    }
    return prompts.join("|");
  }

  const first = await answerAll();
  await page.getByRole("button", { name: "Finish the exam" }).click();
  await expect(page.getByRole("heading", { level: 1, name: /\d+%/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Worth another look" })).toBeVisible();

  await page.getByRole("button", { name: /Take a new exam|Take it again/ }).click();
  expect(await answerAll()).not.toBe(first);

  await page.getByRole("button", { name: "Leave the exam" }).click();
  await page
    .getByRole("dialog", { name: "Leave the exam?" })
    .getByRole("button", { name: "Leave" })
    .click();
  await expect(page).toHaveURL("/learn/bar-tools");
  await expect(page.getByRole("region", { name: "Course exam" })).toContainText(/best is \d+%/);
});

test("an unsafe choice in a scenario means replaying it before the lesson completes", async ({
  page,
}) => {
  await page.goto("/learn/service/scenarios-safe-ride");
  await page.getByRole("button", { name: "Start", exact: true }).click();
  const onward = page.getByRole("button", { name: "Continue", exact: true });
  const unsafe = page.getByRole("button", { name: /Wish them a good night/ });
  while (!(await unsafe.isVisible())) {
    await onward.click();
    await page.waitForTimeout(100);
  }

  await unsafe.click();
  await expect(page.getByRole("status")).toContainText("Unsafe");
  await onward.click();
  await expect(page.getByRole("heading", { name: "Try it again" })).toBeVisible();

  await page.getByRole("button", { name: "Play it again" }).click();
  await page.getByRole("button", { name: /Say you're worried/ }).click();
  await expect(page.getByRole("status")).toContainText("Good call");
  await onward.click();
  await page.getByRole("button", { name: /Get your manager right away/ }).click();
  await onward.click();
  await expect(page.getByRole("heading", { name: "Handled safely" })).toBeVisible();

  // The lesson also asks one question after the scenario.
  await onward.click();
  await page.getByRole("button", { name: /Suggest a taxi or rideshare/ }).click();
  await onward.click();
  await expect(page.getByText(/Lesson \d+ of \d+ finished/)).toBeVisible();
});

test("the Spirits & Products course is there to go deeper with", async ({ page }) => {
  await page.goto("/learn");
  await page.getByRole("link", { name: /^Spirits & Products/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Spirits & Products" })).toBeVisible();
  await page.getByRole("link", { name: /American whiskey/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "American whiskey" })).toBeVisible();
});
