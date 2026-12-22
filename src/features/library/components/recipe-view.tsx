import { Snowflake, Sparkles } from "lucide-react";

import type { Cocktail } from "~/content";
import { glassLabels, iceLabels } from "~/content/taxonomy";
import { GlassIcon, ICON_STROKE, Recipe, SegmentedControl, ServeFacts } from "~/design-system";
import { selectFeedback } from "~/lib/native";

import { useUnits } from "../hooks/use-units";
import { specRows } from "../services/spec-rows";
import type { UnitSystem } from "../services/units";

export function UnitsToggle() {
  const { units, setUnits } = useUnits();
  return (
    <SegmentedControl<UnitSystem>
      label="Units"
      value={units}
      onValueChange={(next) => {
        selectFeedback();
        setUnits(next);
      }}
      options={[
        { value: "oz", label: "oz" },
        { value: "ml", label: "ml" },
      ]}
    />
  );
}

/** A drink's amounts, then what to serve it in. Shared by the Library and lessons. */
export function RecipeView({ cocktail }: { cocktail: Cocktail }) {
  const { units } = useUnits();
  return (
    <div className="flex flex-col gap-4">
      <Recipe caption={`${cocktail.name} recipe`} rows={specRows(cocktail, units)} />
      <ServeFacts
        facts={[
          {
            label: "Glass",
            value: glassLabels[cocktail.glass],
            icon: <GlassIcon glass={cocktail.glass} size={28} />,
          },
          {
            label: "Ice",
            value: iceLabels[cocktail.ice],
            icon: <Snowflake aria-hidden size={28} strokeWidth={ICON_STROKE} />,
          },
          {
            label: "Garnish",
            value: cocktail.garnish ?? "No garnish",
            icon: <Sparkles aria-hidden size={28} strokeWidth={ICON_STROKE} />,
          },
        ]}
      />
    </div>
  );
}
