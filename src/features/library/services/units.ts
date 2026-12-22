import { appConfig } from "~/config/app.config";
import type { Amount } from "~/content/schema";

export type UnitSystem = "oz" | "ml";

/** The lines on a jigger. Every ounce figure in the app lands on one of these. */
const QUARTERS = ["", "¼", "½", "¾"] as const;

/** At or under this, a jigger is no help: it's a barspoon. */
export const BARSPOON_ML = 5;

/**
 * Reads ml as ounces the way a US bar measures: 30 ml to the ounce, to the
 * nearest quarter. The exact ml stay in the spec; only the display rounds.
 */
export function mlToOz(ml: number, mlPerOz: number = appConfig.units.mlPerOz): string {
  const quarters = Math.max(1, Math.round((ml / mlPerOz) * 4));
  const whole = Math.floor(quarters / 4);
  return `${whole > 0 ? String(whole) : ""}${QUARTERS[quarters % 4] ?? ""}`;
}

/** Any ml figure in running text, alone or as a range: "15 ml", "15–22.5 ml". Figures in parentheses stay. */
const ML_IN_TEXT = /(?<![(\d.])(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))? ml\b(?!\))/g;

/** Puts the measures in a sentence into the student's units, so text and recipe always agree. */
export function textInUnits(text: string, system: UnitSystem): string {
  if (system === "ml") return text;
  return text.replace(ML_IN_TEXT, (_, first: string, second?: string) => {
    if (second !== undefined) {
      const [low, high] = [mlToOz(Number(first)), mlToOz(Number(second))];
      return low === high ? `${low} oz` : `${low}–${high} oz`;
    }
    return Number(first) <= BARSPOON_ML ? "1 barspoon" : `${mlToOz(Number(first))} oz`;
  });
}

/** `textInUnits` for a whole piece of content: every string inside it, at any depth. */
export function inUnits<T>(value: T, system: UnitSystem): T {
  if (system === "ml") return value;
  const convert = (item: unknown): unknown => {
    if (typeof item === "string") return textInUnits(item, system);
    if (Array.isArray(item)) return item.map(convert);
    if (item !== null && typeof item === "object")
      return Object.fromEntries(Object.entries(item).map(([key, inner]) => [key, convert(inner)]));
    return item;
  };
  return convert(value) as T;
}

function formatNumber(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, "");
}

function formatSpoon(value: number): string {
  if (value === 0.25) return "¼";
  if (value === 0.5) return "½";
  return formatNumber(value);
}

/** Fractions read singular: "½ barspoon", "1 dash", "2 dashes". */
function plural(value: number, one: string, many: string): string {
  return value <= 1 ? one : many;
}

export type FormattedAmount = { quantity: string; unit: string };

/** Formats any spec amount for display. Non-volumetric units read the same in oz and ml. */
export function formatAmount(amount: Amount, system: UnitSystem): FormattedAmount {
  switch (amount.unit) {
    case "ml":
      if (system === "oz" && amount.value <= BARSPOON_ML)
        return { quantity: "1", unit: "barspoon" };
      return system === "oz"
        ? { quantity: mlToOz(amount.value), unit: "oz" }
        : { quantity: formatNumber(amount.value), unit: "ml" };
    case "dash":
      return { quantity: formatNumber(amount.value), unit: plural(amount.value, "dash", "dashes") };
    case "drop":
      return { quantity: formatNumber(amount.value), unit: plural(amount.value, "drop", "drops") };
    case "barspoon":
      return {
        quantity: formatSpoon(amount.value),
        unit: plural(amount.value, "barspoon", "barspoons"),
      };
    case "tsp":
      return { quantity: formatSpoon(amount.value), unit: "tsp" };
    case "piece":
      // The description ("mint leaves", "quarter-size slices") reads under the
      // ingredient name; the amount column stays a clean number.
      return { quantity: formatNumber(amount.value), unit: "" };
    case "pinch":
      return { quantity: "", unit: "Pinch" };
    case "few-drops":
      return { quantity: "", unit: "Few drops" };
    case "splash":
      return { quantity: "", unit: "Splash" };
    case "top":
      return { quantity: "", unit: "Top" };
    case "to-taste":
      return { quantity: "", unit: "To taste" };
  }
}

/** Total of the measured liquid in a spec, for "how big is this drink" at a glance. */
export function totalMl(amounts: readonly Amount[]): number {
  return amounts.reduce((sum, amount) => sum + (amount.unit === "ml" ? amount.value : 0), 0);
}
