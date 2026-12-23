import type { Cocktail } from "~/content";
import { drinkPicture } from "~/content/pictures";
import { familyTones, glassLabels } from "~/content/taxonomy";
import { cn, toneVar } from "~/design-system";

/** Alt text written from the spec, so it describes what the guest would see. */
export function drinkAlt(cocktail: Cocktail): string {
  const garnish = cocktail.garnish
    ? ` with ${cocktail.garnish.charAt(0).toLowerCase()}${cocktail.garnish.slice(1)}`
    : "";
  return `${cocktail.name} in a ${glassLabels[cocktail.glass].toLowerCase()}${garnish}`;
}

/** A small square picture of a drink for lists. The name beside it says what it is. */
export function DrinkThumb({ cocktail, className }: { cocktail: Cocktail; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("relative inline-flex shrink-0 overflow-hidden rounded-lg", className)}
      style={{ backgroundColor: toneVar(familyTones[cocktail.family]) }}
    >
      <img
        src={drinkPicture(cocktail.id, "small")}
        alt=""
        loading="lazy"
        decoding="async"
        className="size-full object-cover"
      />
    </span>
  );
}
