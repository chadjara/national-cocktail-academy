import { afterEach, describe, expect, it } from "vitest";

import { applyTextScale, textScale } from "./text-size";

const root = document.documentElement;

afterEach(() => {
  applyTextScale(1);
});

describe("textScale", () => {
  it("changes nothing at the iPhone's default size", () => {
    expect(textScale(17)).toBe(1);
  });

  it("follows larger settings up to twice the size", () => {
    expect(textScale(23)).toBeCloseTo(1.35, 2);
    expect(textScale(53)).toBe(2);
  });

  it("never shrinks small print past reading", () => {
    expect(textScale(14)).toBe(0.9);
  });
});

describe("applyTextScale", () => {
  it("leaves the page alone at the default size", () => {
    applyTextScale(1);
    expect(root.style.fontSize).toBe("");
    expect(root.hasAttribute("data-large-text")).toBe(false);
  });

  it("scales the text, and says when it's large", () => {
    applyTextScale(1.2);
    expect(root.style.fontSize).toBe("120%");
    expect(root.hasAttribute("data-large-text")).toBe(false);
    applyTextScale(2);
    expect(root.style.fontSize).toBe("200%");
    expect(root.hasAttribute("data-large-text")).toBe(true);
  });
});
