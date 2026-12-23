import { getIngredient, type Cocktail } from "~/content";
import type { SpecRow } from "~/design-system";

import { formatAmount, type UnitSystem } from "./units";

/** A cocktail's spec as display rows, in the student's units. */
export function specRows(cocktail: Cocktail, units: UnitSystem): SpecRow[] {
  return cocktail.spec.map((line) => {
    const { name } = getIngredient(line.ingredient);
    const piece = line.amount.unit === "piece" ? line.amount.label : undefined;
    // "1 sugar cube" of "Sugar cube" only needs saying once.
    const label = piece?.toLowerCase() === name.toLowerCase() ? undefined : piece;
    return {
      ...formatAmount(line.amount, units),
      name,
      note: [label, line.note].filter(Boolean).join(", ") || undefined,
      optional: line.optional,
    };
  });
}
