import { defineConfig, devices } from "@playwright/test";

import { AGE_CONFIRMATION_KEY, ageConfirmation } from "./src/features/app-shell/age-confirmation";
import { TERMS_ACCEPTANCE_KEY, termsAcceptance } from "./src/features/app-shell/terms-acceptance";

const port = 4173;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "off",
    // Every test is a student who has answered the age check and accepted the terms.
    // age-check.spec.ts and terms.spec.ts start without.
    storageState: {
      cookies: [],
      origins: [
        {
          origin: `http://localhost:${port}`,
          localStorage: [
            { name: AGE_CONFIRMATION_KEY, value: ageConfirmation() },
            { name: TERMS_ACCEPTANCE_KEY, value: termsAcceptance() },
          ],
        },
      ],
    },
  },
  projects: [
    {
      name: "phone",
      use: { ...devices["Pixel 7"] },
    },
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } },
    },
  ],
  webServer: {
    command: "node scripts/serve.mjs",
    url: `http://localhost:${port}/`,
    reuseExistingServer: !process.env.CI,
    env: { PORT: String(port) },
  },
});
