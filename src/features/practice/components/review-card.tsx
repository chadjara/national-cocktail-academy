import { getCocktail } from "~/content";
import { glassLabels, iceLabels, methodLabels } from "~/content/taxonomy";
import { MethodSteps, SpecSheet, StepHeading } from "~/design-system";
import { specRows } from "~/features/library/services/spec-rows";
import { inUnits, type UnitSystem } from "~/features/library/services/units";
import type { ReviewFacet } from "~/lib/db/records";

import { facetLabels } from "../services/cards";

/** The answer side of a card: exactly the facet being reviewed, from the Library spec. */
function Answer({
  cocktailId,
  facet,
  units,
}: {
  cocktailId: string;
  facet: ReviewFacet;
  units: UnitSystem;
}) {
  const cocktail = getCocktail(cocktailId);
  if (!cocktail) return null;
  switch (facet) {
    case "spec":
      return <SpecSheet caption={`${cocktail.name} spec`} rows={specRows(cocktail, units)} />;
    case "service":
      return (
        <dl className="flex flex-col divide-y divide-line">
          {[
            { label: "Glass", value: glassLabels[cocktail.glass] },
            { label: "Ice", value: iceLabels[cocktail.ice] },
            { label: "Garnish", value: cocktail.garnish ?? "None" },
          ].map((fact) => (
            <div key={fact.label} className="flex justify-between gap-3 py-1.5 text-lg">
              <dt className="text-ink-muted">{fact.label}</dt>
              <dd className="text-right font-medium text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "method":
      return (
        <div className="flex flex-col gap-2">
          <p className="text-lg font-medium text-ink">{methodLabels[cocktail.method]}</p>
          <MethodSteps steps={inUnits(cocktail.steps, units)} />
        </div>
      );
  }
}

/** A flashcard: the question, and once revealed, the answer from the Library. */
export function ReviewCard({
  cocktailId,
  facet,
  revealed,
  units,
}: {
  cocktailId: string;
  facet: ReviewFacet;
  revealed: boolean;
  units: UnitSystem;
}) {
  const cocktail = getCocktail(cocktailId);
  if (!cocktail) return null;
  return (
    <div className="flex flex-col gap-3">
      <StepHeading id="review-prompt">{facetLabels[facet].prompt(cocktail.name)}</StepHeading>
      <div aria-live="polite">
        {revealed ? (
          <div className="animate-step-forward">
            <Answer cocktailId={cocktailId} facet={facet} units={units} />
          </div>
        ) : (
          <p className="text-lg text-ink-muted">Say it out loud, then check yourself.</p>
        )}
      </div>
    </div>
  );
}
