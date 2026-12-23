import { Bookmark } from "lucide-react";
import { Link } from "react-router";

import { getCocktail, type Cocktail } from "~/content";
import { Button, EmptyState, ICON_STROKE } from "~/design-system";

import { useFavorites } from "../hooks/use-favorites";
import { DrinkGrid } from "./drink-grid";

/** The drinks a student saved, for quick reference mid-shift. */
export function SavedDrinks() {
  const { favorites } = useFavorites();
  if (favorites.status === "loading") return null;
  if (favorites.status === "error") {
    return (
      <p className="text-lg text-danger">
        Your saved drinks couldn't be read on this device. Close and reopen the app to try again.
      </p>
    );
  }
  if (favorites.data.length === 0) {
    return (
      <EmptyState
        headingLevel="h2"
        icon={<Bookmark aria-hidden size={24} strokeWidth={ICON_STROKE} />}
        title="Nothing saved yet"
        description="Tap the bookmark on any drink and it will be here, even offline."
        action={
          <Button variant="secondary" asChild>
            <Link to="/library" viewTransition>
              Browse the Library
            </Link>
          </Button>
        }
      />
    );
  }
  return (
    <DrinkGrid
      label="Saved drinks"
      cocktails={favorites.data.flatMap((id): Cocktail[] => {
        const cocktail = getCocktail(id);
        return cocktail ? [cocktail] : [];
      })}
    />
  );
}
