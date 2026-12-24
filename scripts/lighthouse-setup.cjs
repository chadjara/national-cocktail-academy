/**
 * Answers the age check before Lighthouse measures a screen, or it would only
 * ever measure the question. Lighthouse keeps localStorage between pages.
 * Any date does; the age only has to be at least app.config.ts's minimum.
 *
 * @param {import("puppeteer-core").Browser} browser
 * @param {{ url: string }} context
 */
module.exports = async (browser, { url }) => {
  const page = await browser.newPage();
  // A picture, so none of the app's code is loaded early.
  await page.goto(new URL("/images/scenes/bar-tools.webp", url).href);
  await page.evaluate(() => {
    localStorage.setItem("academy.age-confirmed", "99 2026-01-01");
  });
  await page.close();
};
