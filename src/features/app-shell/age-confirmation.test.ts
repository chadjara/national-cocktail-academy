import { afterEach, describe, expect, it } from "vitest";

import { exportBackup } from "~/lib/db/backup";

import {
  AGE_CONFIRMATION_KEY,
  ageConfirmation,
  isAgeConfirmed,
  minimumAge,
} from "./age-confirmation";

afterEach(() => {
  localStorage.clear();
});

describe("age confirmation", () => {
  it("asks for 21", () => {
    expect(minimumAge).toBe(21);
  });

  it("keeps the age and the date, and nothing else", () => {
    expect(ageConfirmation(new Date("2026-12-24T09:30:00Z"))).toBe("21 2026-12-24");
  });

  it("opens the app only for a real answer", () => {
    expect(isAgeConfirmed(ageConfirmation())).toBe(true);
    for (const stored of [null, "", "true", "21", "x21 2026-12-24"]) {
      expect(isAgeConfirmed(stored), String(stored)).toBe(false);
    }
  });

  it("asks again if the minimum age goes up", () => {
    expect(isAgeConfirmed("18 2026-12-24", 21)).toBe(false);
    expect(isAgeConfirmed("21 2026-12-24", 18)).toBe(true);
  });

  it("stays out of backup files, so another phone asks for itself", async () => {
    localStorage.setItem(AGE_CONFIRMATION_KEY, "21 2026-12-24");
    expect(JSON.stringify(await exportBackup())).not.toMatch(/age-confirmed|21 2026-12-24/);
  });
});
