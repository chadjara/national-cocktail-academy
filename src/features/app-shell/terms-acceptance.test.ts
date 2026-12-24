import { afterEach, describe, expect, it } from "vitest";

import { exportBackup } from "~/lib/db/backup";

import {
  TERMS_ACCEPTANCE_KEY,
  isTermsAccepted,
  termsAcceptance,
  termsVersion,
} from "./terms-acceptance";

afterEach(() => {
  localStorage.clear();
});

describe("terms acceptance", () => {
  it("keeps the version and the date, and nothing else", () => {
    expect(termsAcceptance(new Date("2027-01-05T09:30:00Z"))).toBe(`${termsVersion} 2027-01-05`);
  });

  it("opens the app only for a real acceptance", () => {
    expect(isTermsAccepted(termsAcceptance())).toBe(true);
    for (const stored of [null, "", "true", termsVersion, `x${termsVersion} 2026-12-24`]) {
      expect(isTermsAccepted(stored), String(stored)).toBe(false);
    }
  });

  it("asks again when the terms change", () => {
    expect(isTermsAccepted("2026-12-24 2026-12-24", "2027-03-01")).toBe(false);
    expect(isTermsAccepted("2027-03-01 2027-03-02", "2027-03-01")).toBe(true);
  });

  it("stays out of backup files, so another phone asks for itself", async () => {
    localStorage.setItem(TERMS_ACCEPTANCE_KEY, termsAcceptance());
    expect(JSON.stringify(await exportBackup())).not.toContain("terms-accepted");
  });
});
