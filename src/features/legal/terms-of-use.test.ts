import { describe, expect, it } from "vitest";

import { appConfig } from "~/config/app.config";

import { legalWords } from "./legal-text";
import { termsLastUpdated, termsSections, termsSummary } from "./terms-of-use";

const words = [...termsSummary, legalWords(termsSections)].join("\n");
const section = (id: string) => legalWords(termsSections.filter((s) => s.id === id));

describe("terms of use", () => {
  it("shows the date of the version the student accepts", () => {
    expect(new Date(`${termsLastUpdated} UTC`).toISOString().slice(0, 10)).toBe(
      appConfig.terms.version,
    );
  });

  it("asks for the same age as the age check", () => {
    const { ageGate } = appConfig;
    const age = ageGate.mode === "confirm-age" ? String(ageGate.minimumAge) : "";
    expect(section("who-can-use")).toContain(`${age} or older`);
  });

  it("says the certificate isn't a credential", () => {
    expect(section("training")).toContain(appConfig.academy.disclaimer);
    expect(section("training")).toMatch(/not a license, permit, academic credential/);
  });

  it("makes no promises", () => {
    expect(words).not.toMatch(/\bwe will\b|\bour best\b|\bnever\b/i);
    expect(words).not.toMatch(/\b(we|NCA) (guarantee|ensure|promise)s?\b/i);
  });

  it("covers everyone behind the app, as far as the law allows", () => {
    for (const who of ["CJaraTech", appConfig.academy.name, "owners", "operators", "creators"]) {
      expect(section("limits")).toContain(who);
    }
    expect(section("limits")).toMatch(/fullest extent the law allows/);
    expect(section("limits")).toMatch(/Nothing in these Terms takes away rights/);
  });

  it("has unique section ids", () => {
    expect(new Set(termsSections.map((s) => s.id)).size).toBe(termsSections.length);
  });
});
