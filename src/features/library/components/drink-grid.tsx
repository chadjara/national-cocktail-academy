import { Link, useViewTransitionState } from "react-router";

import type { Cocktail } from "~/content";
import { drinkPicture } from "~/content/pictures";
import { baseSpiritLabels, familyTones } from "~/content/taxonomy";
import { toneVar } from "~/design-system";

/** How many pictures are in view before any scrolling, on the largest screens. */
const FIRST_SCREEN = 6;

function DrinkCard({ cocktail, eager }: { cocktail: Cocktail; eager: boolean }) {
  const to = `/library/${cocktail.id}`;
  // Only the drink being opened or closed carries the name, so its picture glides.
  const gliding = useViewTransitionState(to);
  return (
    <li>
      <Link to={to} data-nav="open" viewTransition className="flex press-soft flex-col gap-1">
        <span
          className="block aspect-[4/5] overflow-hidden rounded-xl"
          style={{
            backgroundColor: toneVar(familyTones[cocktail.family]),
            ...(gliding ? { viewTransitionName: "drink-picture" } : {}),
          }}
        >
          <img
            src={drinkPicture(cocktail.id, "small")}
            alt=""
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="size-full object-cover"
          />
        </span>
        <span className="flex flex-col px-0.5">
          <span className="text-lg leading-snug font-medium text-ink">{cocktail.name}</span>
          <span className="text-base text-ink-muted">{baseSpiritLabels[cocktail.base]}</span>
        </span>
      </Link>
    </li>
  );
}

/** Drinks as large pictures, two across on a phone. */
export function DrinkGrid({ cocktails, label }: { cocktails: readonly Cocktail[]; label: string }) {
  return (
    <ul
      aria-label={label}
      className="grid grid-cols-2 gap-x-1.5 gap-y-3 sm:grid-cols-3 sm:gap-x-2 large-text:grid-cols-1 large-text:sm:grid-cols-2"
    >
      {cocktails.map((cocktail, index) => (
        <DrinkCard key={cocktail.id} cocktail={cocktail} eager={index < FIRST_SCREEN} />
      ))}
    </ul>
  );
}
