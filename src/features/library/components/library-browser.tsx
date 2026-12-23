import { SearchX, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";

import { listCocktails } from "~/content";
import type { BaseSpirit, Family, Method } from "~/content/schema";
import { baseSpiritLabels, difficultyLabels, familyLabels, methodLabels } from "~/content/taxonomy";
import {
  Button,
  Checkbox,
  ChipGroup,
  EmptyState,
  ICON_STROKE,
  IconButton,
  SearchField,
  Sheet,
  cn,
} from "~/design-system";

import { useHydrated } from "~/lib/use-hydrated";

import {
  activeFilterCount,
  createCocktailSearch,
  emptyFilters,
  filtersFromSearchParams,
  filtersToSearchParams,
  type LibraryFilters,
} from "../services/search";
import { DrinkGrid } from "./drink-grid";
import { LibraryShortcuts } from "./library-shortcuts";

const search = createCocktailSearch(listCocktails());

const baseOptions = (Object.keys(baseSpiritLabels) as BaseSpirit[]).map((value) => ({
  value,
  label: baseSpiritLabels[value],
}));

function toggle<T>(list: readonly T[], value: T, on: boolean): T[] {
  return on ? [...list, value] : list.filter((item) => item !== value);
}

function FilterGroup<V extends string | number>({
  legend,
  options,
  selected,
  onChange,
}: {
  legend: string;
  options: ReadonlyArray<{ value: V; label: string }>;
  selected: readonly V[];
  onChange: (next: V[]) => void;
}) {
  return (
    <fieldset className="flex flex-col border-b border-line pb-2 last:border-b-0">
      <legend className="mb-0.5 pt-2 text-lg font-semibold text-ink">{legend}</legend>
      {options.map((option) => (
        <Checkbox
          key={option.value}
          label={option.label}
          checked={selected.includes(option.value)}
          onCheckedChange={(on) => onChange(toggle(selected, option.value, on))}
        />
      ))}
    </fieldset>
  );
}

/**
 * Search and filter the Library. Filters live in the URL, so they
 * survive a reload, work with the back button, and can be shared.
 */
export function LibraryBrowser() {
  const [params, setParams] = useSearchParams();
  // Prerendered HTML has no query string. Match it during hydration, then
  // apply the URL's filters.
  const hydrated = useHydrated();
  const filters = useMemo(
    () => (hydrated ? filtersFromSearchParams(params) : emptyFilters),
    [hydrated, params],
  );
  const results = useMemo(() => search(filters), [filters]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const sheetFilterCount =
    filters.family.length + filters.method.length + filters.difficulty.length;

  const update = (next: Partial<LibraryFilters>) => {
    setParams(filtersToSearchParams({ ...filters, ...next }), {
      replace: true,
      preventScrollReset: true,
    });
  };

  const narrowed = activeFilterCount(filters) + (filters.q ? 1 : 0) > 0;

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex gap-1">
        <SearchField
          className="flex-1"
          label="Search drinks"
          placeholder="Drink or ingredient"
          value={filters.q}
          onValueChange={(q) => update({ q })}
        />
        <IconButton
          label={sheetFilterCount > 0 ? `Filters, ${String(sheetFilterCount)} on` : "Filters"}
          onClick={() => setSheetOpen(true)}
          icon={<SlidersHorizontal aria-hidden size={22} strokeWidth={ICON_STROKE} />}
          className={cn("size-6.5 rounded-lg", sheetFilterCount > 0 && "text-accent-text")}
        />
      </div>

      {!narrowed && <LibraryShortcuts />}

      <ChipGroup<BaseSpirit>
        label="Base spirit"
        value={filters.base}
        onValueChange={(base) => update({ base })}
        options={baseOptions}
      />

      <div className="flex min-h-5.5 items-center justify-between">
        <p className="text-base text-ink-muted" aria-live="polite">
          {results.length === 1 ? "1 drink" : `${String(results.length)} drinks`}
        </p>
        {narrowed && (
          <Button variant="ghost" onClick={() => update(emptyFilters)}>
            Clear all
          </Button>
        )}
      </div>

      {results.length > 0 ? (
        <DrinkGrid cocktails={results} label="Drinks" />
      ) : (
        <EmptyState
          icon={<SearchX aria-hidden size={24} strokeWidth={ICON_STROKE} />}
          title="No drinks match"
          description="Check the spelling, or take a filter off."
          action={
            <Button variant="secondary" onClick={() => update(emptyFilters)}>
              Clear search and filters
            </Button>
          }
        />
      )}

      <Sheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="Filters"
        actions={
          <Button size="xl" fullWidth onClick={() => setSheetOpen(false)}>
            Show {results.length === 1 ? "1 drink" : `${String(results.length)} drinks`}
          </Button>
        }
      >
        <FilterGroup<Family>
          legend="Family"
          options={(Object.keys(familyLabels) as Family[]).map((value) => ({
            value,
            label: familyLabels[value].label,
          }))}
          selected={filters.family}
          onChange={(family) => update({ family })}
        />
        <FilterGroup<Method>
          legend="Method"
          options={(Object.keys(methodLabels) as Method[]).map((value) => ({
            value,
            label: methodLabels[value],
          }))}
          selected={filters.method}
          onChange={(method) => update({ method })}
        />
        <FilterGroup<1 | 2 | 3>
          legend="Difficulty"
          options={([1, 2, 3] as const).map((value) => ({
            value,
            label: difficultyLabels[value],
          }))}
          selected={filters.difficulty}
          onChange={(difficulty) => update({ difficulty })}
        />
      </Sheet>
    </div>
  );
}
