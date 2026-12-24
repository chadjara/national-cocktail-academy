import { describe, expect, it } from "vitest";

import { appConfig } from "~/config/app.config";

import { legalWords } from "./legal-text";
import { policyLastUpdated, policySections, policySummary, storedOnDevice } from "./privacy-policy";

describe("privacy policy content", () => {
  it("is dated", () => {
    expect(Number.isNaN(Date.parse(policyLastUpdated))).toBe(false);
  });

  it("has a summary and a non-empty body for every section", () => {
    expect(policySummary.length).toBeGreaterThan(0);
    expect(new Set(policySections.map((s) => s.id)).size).toBe(policySections.length);
    for (const section of policySections) {
      expect(section.blocks.length, section.id).toBeGreaterThan(0);
    }
  });

  it("lists everything NCA stores on the device today", () => {
    const items = storedOnDevice.map((entry) => entry.item).join("\n");
    for (const stored of [
      "confirmed your age",
      "accepted the Terms of Use",
      "Saved specs",
      "My Bar",
      "theme",
      "last picture",
      "certificate files",
    ]) {
      expect(items).toContain(stored);
    }
  });

  it("says what erasing progress leaves behind", () => {
    const text = legalWords(policySections.filter((s) => s.id === "keeping-and-deleting"));
    expect(text).toMatch(/does not clear your age confirmation, your acceptance of the Terms/);
    expect(text).toMatch(/does not clear copies of backup or certificate files/);
  });

  it("keeps the official copy's address in one place", () => {
    expect(appConfig.academy.privacyPolicyUrl).toBe(
      "https://cjaratech.com/national-cocktail-academy/privacy",
    );
  });

  it("points people to the configured contact page", () => {
    const contact = policySections.find((s) => s.id === "contact");
    const links = (contact?.blocks ?? []).flatMap((b) => (b.kind === "link" ? [b.link.href] : []));
    expect(links).toEqual([appConfig.academy.contactUrl]);
  });

  it("makes no promises about security or the future", () => {
    const words = [
      ...policySummary,
      ...storedOnDevice.flatMap((entry) => [entry.item, entry.why]),
      legalWords(policySections),
    ].join("\n");
    expect(words).not.toMatch(/\bnever\b|\bis protected\b|\bcannot (access|see)\b|\bonly on\b/i);
    expect(words).not.toMatch(/\bour best\b|\bwe will\b/i);
    expect(words).not.toMatch(/\b(we|NCA) (guarantee|ensure|promise)s?\b/i);
    // Saying what we attempt is fine, as long as the policy says what it doesn't promise.
    expect(words).toMatch(/attempt to prevent[^\n]*do not (promise or )?guarantee/i);
    const headings = policySections.map((section) => section.id);
    expect(headings).toEqual(expect.arrayContaining(["no-guarantees", "limits"]));
  });

  it("covers everyone behind the app", () => {
    const limits = JSON.stringify(policySections.find((section) => section.id === "limits"));
    for (const who of ["CJaraTech", appConfig.academy.name, "owners", "operators", "creators"]) {
      expect(limits).toContain(who);
    }
  });

  it("only links out over https", () => {
    for (const section of policySections) {
      for (const block of section.blocks) {
        if (block.kind === "link") expect(block.link.href).toMatch(/^https:\/\//);
      }
    }
  });
});
