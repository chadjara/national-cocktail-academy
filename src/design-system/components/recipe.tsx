import type { ReactNode } from "react";

import type { SpecRow } from "./spec";

/**
 * The recipe at reading distance: phone on the back bar, hands busy. Amounts
 * lead in the display face; everything else stays out of the way.
 */
export function Recipe({ rows, caption }: { rows: readonly SpecRow[]; caption: string }) {
  return (
    <table className="w-full border-collapse">
      <caption className="sr-only">{caption}</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Amount</th>
          <th scope="col">Ingredient</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={`${row.name}-${String(index)}`} className="border-b border-line last:border-b-0">
            <td className="w-13 py-1.5 pr-2 align-baseline whitespace-nowrap">
              <span className="font-display-optical text-display-sm text-ink tabular">
                {row.quantity}
              </span>
              {row.quantity !== "" && " "}
              <span className="text-base text-ink-muted">{row.unit}</span>
            </td>
            <td className="py-1.5 align-baseline">
              <span className="text-heading-md text-ink">{row.name}</span>
              {row.optional === true && (
                <span className="text-base text-ink-subtle"> (optional)</span>
              )}
              {row.note !== undefined && (
                <span className="block text-base text-ink-muted">{row.note}</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Glass, ice, garnish: what to reach for, as pictures with a word under each. */
export function ServeFacts({
  facts,
}: {
  facts: readonly { label: string; value: string; icon: ReactNode }[];
}) {
  return (
    <dl className="grid grid-cols-3 gap-2 large-text:grid-cols-1">
      {facts.map((fact) => (
        <div key={fact.label} className="flex flex-col gap-1">
          <dt>
            <span className="text-accent-text">{fact.icon}</span>
            <span className="sr-only">{fact.label}</span>
          </dt>
          <dd className="text-base leading-snug text-ink">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Steps to follow with your hands full: large, numbered, well apart. */
export function MethodSteps({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="flex flex-col gap-2.5">
      {steps.map((step, index) => (
        <li key={step} className="flex gap-2">
          <span
            aria-hidden
            className="w-2.5 shrink-0 font-display-optical text-heading-lg leading-none text-accent-text tabular"
          >
            {index + 1}
          </span>
          <span className="text-heading-md leading-[1.45] text-ink">{step}</span>
        </li>
      ))}
    </ol>
  );
}
