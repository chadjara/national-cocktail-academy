import { Bookmark, Wine, type LucideIcon } from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router";

import { getIngredient, isBottle, listCocktails } from "~/content";
import { ICON_STROKE } from "~/design-system";
import { useBar } from "~/features/my-bar/hooks/use-bar";
import { analyzeBar } from "~/features/my-bar/services/bar-analysis";

import { useFavorites } from "../hooks/use-favorites";

function Shortcut({
  to,
  icon: Icon,
  title,
  detail,
}: {
  to: string;
  icon: LucideIcon;
  title: string;
  detail: string;
}) {
  return (
    <Link
      to={to}
      viewTransition
      className="flex min-h-8 press-soft items-center gap-1.5 rounded-xl bg-surface px-2 py-1.5"
    >
      <Icon aria-hidden size={22} strokeWidth={ICON_STROKE} className="shrink-0 text-accent-text" />
      <span className="flex min-w-0 flex-col">
        <span className="text-lg leading-snug font-medium text-ink">{title}</span>
        <span className="text-base text-ink-muted">{detail}</span>
      </span>
    </Link>
  );
}

/** The student's own two lists, above everything else in the Library. */
export function LibraryShortcuts() {
  const { favorites } = useFavorites();
  const { stocked } = useBar();
  const canMake = useMemo(
    () =>
      stocked.status === "ready" && stocked.data.size > 0
        ? analyzeBar(listCocktails(), stocked.data, (id) => isBottle(getIngredient(id))).canMake
            .length
        : 0,
    [stocked],
  );
  const saved = favorites.status === "ready" ? favorites.data.length : 0;
  return (
    <nav aria-label="Your drinks" className="grid grid-cols-2 gap-1.5 large-text:grid-cols-1">
      <Shortcut
        to="/saved"
        icon={Bookmark}
        title="Saved"
        detail={saved === 0 ? "None yet" : `${String(saved)} ${saved === 1 ? "drink" : "drinks"}`}
      />
      <Shortcut
        to="/my-bar"
        icon={Wine}
        title="My Bar"
        detail={canMake === 0 ? "Add bottles" : `Make ${String(canMake)}`}
      />
    </nav>
  );
}
