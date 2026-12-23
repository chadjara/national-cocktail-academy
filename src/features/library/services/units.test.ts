import { describe, expect, it } from "vitest";

import { listCocktails } from "~/content";
import { listCourses } from "~/content/curriculum";
import { listScenarios } from "~/content/scenarios";

import { formatAmount, inUnits, mlToOz, textInUnits, totalMl } from "./units";

describe("mlToOz (30 ml = 1 oz, to the nearest quarter)", () => {
  it.each([
    [7.5, "¼"],
    [10, "¼"],
    [15, "½"],
    [20, "¾"],
    [22.5, "¾"],
    [25, "¾"],
    [30, "1"],
    [35, "1¼"],
    [40, "1¼"],
    [45, "1½"],
    [50, "1¾"],
    [60, "2"],
    [90, "3"],
    [120, "4"],
  ])("%s ml reads %s oz", (ml, oz) => {
    expect(mlToOz(ml)).toBe(oz);
  });

  it("puts every measure in the Library on a jigger line, or calls it a barspoon", () => {
    for (const cocktail of listCocktails()) {
      for (const line of cocktail.spec) {
        if (line.amount.unit !== "ml") continue;
        const { quantity, unit } = formatAmount(line.amount, "oz");
        const where = `${cocktail.id} ${line.ingredient}`;
        if (unit === "barspoon") expect(line.amount.value, where).toBeLessThanOrEqual(5);
        else expect(quantity, where).toMatch(/^(\d+[¼½¾]?|[¼½¾])$/);
      }
    }
  });
});

describe("textInUnits", () => {
  it("follows the student's units in running text", () => {
    const note = "Use 15–22.5 ml syrup, 60 ml rum and 5 ml lime.";
    expect(textInUnits(note, "oz")).toBe("Use ½–¾ oz syrup, 2 oz rum and 1 barspoon lime.");
    expect(textInUnits(note, "ml")).toBe(note);
  });

  it("leaves a metric figure given in parentheses alone", () => {
    expect(textInUnits("About a teaspoon (5 ml)", "oz")).toBe("About a teaspoon (5 ml)");
  });

  it("reaches every string in a piece of content", () => {
    expect(inUnits({ prompt: "30 ml", options: ["15 ml", "45 ml"], answer: 1 }, "oz")).toEqual({
      prompt: "1 oz",
      options: ["½ oz", "1½ oz"],
      answer: 1,
    });
  });

  it("leaves no stray ml in any lesson, scenario or note once the app is in ounces", () => {
    const everything = [listCourses(), listScenarios(), listCocktails().map((c) => c.note ?? "")];
    const text = JSON.stringify(inUnits(everything, "oz")).replace(/\(\d+(?:\.\d+)? ml\)/g, "");
    expect(text.match(/.{0,40}\d ?ml\b.{0,20}/g)).toBeNull();
    expect(text).not.toMatch(/[⅛⅓⅔⅜⅝⅞⅙≈]/);
  });
});

describe("formatAmount", () => {
  it("switches ml amounts between systems", () => {
    expect(formatAmount({ unit: "ml", value: 22.5 }, "oz")).toEqual({ quantity: "¾", unit: "oz" });
    expect(formatAmount({ unit: "ml", value: 22.5 }, "ml")).toEqual({
      quantity: "22.5",
      unit: "ml",
    });
  });

  it("keeps bar units the same in both systems and pluralizes them", () => {
    expect(formatAmount({ unit: "dash", value: 1 }, "oz")).toEqual({ quantity: "1", unit: "dash" });
    expect(formatAmount({ unit: "dash", value: 2 }, "ml")).toEqual({
      quantity: "2",
      unit: "dashes",
    });
    expect(formatAmount({ unit: "barspoon", value: 0.5 }, "oz")).toEqual({
      quantity: "½",
      unit: "barspoon",
    });
    expect(formatAmount({ unit: "piece", value: 6, label: "mint leaves" }, "oz")).toEqual({
      quantity: "6",
      unit: "",
    });
    expect(formatAmount({ unit: "top" }, "oz")).toEqual({ quantity: "", unit: "Top" });
  });
});

describe("totalMl", () => {
  it("adds only measured liquid", () => {
    expect(
      totalMl([
        { unit: "ml", value: 60 },
        { unit: "ml", value: 22.5 },
        { unit: "dash", value: 2 },
        { unit: "top" },
      ]),
    ).toBe(82.5);
  });
});
