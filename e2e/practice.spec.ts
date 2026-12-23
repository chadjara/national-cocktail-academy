import { expect, test } from "./fixtures";
import { buildTicket, finishLesson } from "./helpers";

test("a finished drink lesson becomes review cards that can be graded", async ({ page }) => {
  await page.goto("/practice");
  await expect(page.getByRole("link", { name: "Start with Sours" })).toBeVisible();

  await finishLesson(page, "/learn/sours/daiquiri");

  await page.goto("/");
  await page.getByRole("link", { name: /3 Daily Review/ }).click();
  await expect(page).toHaveURL("/practice/review");

  for (let i = 0; i < 3; i += 1) {
    await page.getByRole("button", { name: "Show answer" }).click();
    await page.getByRole("button", { name: /^Easy/ }).click();
  }
  await expect(page.getByRole("heading", { level: 1, name: /3 cards reviewed/ })).toBeVisible();

  await page.getByRole("link", { name: "Back to Practice" }).last().click();
  await expect(page.getByText("All done for today. 3 reviewed.")).toBeVisible();
});

test("a drink can be added to review from the Library", async ({ page }) => {
  await page.goto("/library/negroni");
  await page.getByRole("button", { name: "Add to Daily Review" }).click();
  await expect(page.getByRole("button", { name: "In your Daily Review" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.goto("/practice");
  await expect(page.getByRole("region", { name: "Daily Review" })).toContainText(
    /3\s*cards to review/,
  );
});

test("a Speed Round deals five tickets, scores them and records a personal best", async ({
  page,
}) => {
  await page.goto("/practice/speed-round");
  await page.getByRole("button", { name: "Start the clock" }).click();

  for (let ticket = 1; ticket <= 5; ticket += 1) {
    await expect(
      page.getByRole("progressbar", { name: `Ticket ${String(ticket)} of 5` }),
    ).toBeVisible();
    await buildTicket(page);
    await expect(page.getByRole("list", { name: /results/ })).toBeVisible();
    await page.getByRole("button", { name: ticket < 5 ? "Next ticket" : "See your score" }).click();
  }

  await expect(page.getByRole("heading", { level: 1, name: /New personal best/ })).toBeVisible();
  // Navigate in the app rather than reloading, and wait for the saved run to show.
  await page.getByRole("link", { name: "Back to Practice" }).last().click();
  await expect(page.getByText(/Best \d+ of 30/)).toBeVisible();
});

test("Bar Math checks an answer and shows the worked solution", async ({ page }) => {
  await page.goto("/practice/math");
  await page.getByRole("button", { name: "Start" }).click();
  await page.getByLabel("Your answer").fill("not a number");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Enter a number.")).toBeVisible();

  await page.getByLabel("Your answer").fill("1");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByRole("heading", { name: "How to work it out" })).toBeVisible();
  await page.getByRole("button", { name: "Next problem" }).click();
  await expect(page.getByRole("progressbar", { name: "Problem 2 of 5" })).toBeVisible();
});

test("the water pour log gives feedback on a reading", async ({ page }) => {
  await page.goto("/practice/pour");
  await page.getByRole("button", { name: "Pour with water" }).click();
  await page.getByRole("button", { name: /^1 oz/ }).click();
  await page
    .getByRole("group", { name: "What did the jigger read?" })
    .getByRole("button", { name: "1¼ oz" })
    .click();
  await expect(page.getByRole("status")).toContainText("¼ oz over");
});

test("the count drill calibrates, then measures a held pour", async ({ page }) => {
  await page.goto("/practice/pour");
  await page.getByRole("button", { name: "Practice the count" }).click();
  const hold = page.getByRole("button", { name: /Hold for a 4-count/ });
  for (let i = 0; i < 3; i += 1) {
    await hold.focus();
    await page.keyboard.down(" ");
    await page.waitForTimeout(400);
    await page.keyboard.up(" ");
  }
  const pour = page.getByRole("button", { name: /Hold to pour/ });
  await expect(pour).toBeVisible();
  await pour.focus();
  await page.keyboard.down(" ");
  await page.waitForTimeout(400);
  await page.keyboard.up(" ");
  await expect(page.getByText(/Last pour:/)).toBeVisible();
});
