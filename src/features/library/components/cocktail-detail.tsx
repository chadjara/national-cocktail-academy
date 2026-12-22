import { ArrowLeft, Bookmark, Check, Plus, Share as ShareIcon } from "lucide-react";
import { Link } from "react-router";

import type { Cocktail } from "~/content";
import { drinkPhotoSrc, getDrinkPhoto } from "~/content/photos";
import { familyLabels, familyTones, ibaLabels, methodLabels } from "~/content/taxonomy";
import {
  Button,
  Disclosure,
  Display,
  DrinkIllustration,
  ICON_STROKE,
  IconButton,
  MethodSteps,
  TextLink,
  cn,
  toneVar,
} from "~/design-system";
import { useReviewEnrollment } from "~/features/practice/hooks/use-review";
import { canShare, selectFeedback, share } from "~/lib/native";
import { useHydrated } from "~/lib/use-hydrated";

import { useFavorites } from "../hooks/use-favorites";
import { useUnits } from "../hooks/use-units";
import { drinkArt } from "../services/drink-art";
import { inUnits } from "../services/units";
import { buildShareText } from "../services/share-text";
import { drinkAlt } from "./drink-image";
import { RecipeView, UnitsToggle } from "./recipe-view";

function ShareButton({ cocktail }: { cocktail: Cocktail }) {
  const { units } = useUnits();
  // navigator.share and the native bridge only exist after hydration.
  const hydrated = useHydrated();
  if (!hydrated || !canShare()) return null;
  return (
    <IconButton
      variant="float"
      label={`Share ${cocktail.name}`}
      onClick={() => void share(buildShareText(cocktail, units))}
      icon={<ShareIcon aria-hidden size={20} strokeWidth={ICON_STROKE} />}
    />
  );
}

function SaveButton({ cocktail }: { cocktail: Cocktail }) {
  const { favorites, toggle } = useFavorites();
  const saved = favorites.status === "ready" && favorites.data.includes(cocktail.id);
  return (
    <IconButton
      variant="float"
      label={`Save ${cocktail.name}`}
      aria-pressed={saved}
      disabled={favorites.status === "loading"}
      onClick={() => {
        selectFeedback();
        toggle(cocktail.id, saved);
      }}
      icon={
        <Bookmark
          aria-hidden
          size={20}
          strokeWidth={ICON_STROKE}
          fill="currentColor"
          className={cn(
            "transition-[fill-opacity,color] duration-(--duration-slow)",
            saved ? "text-accent-text [fill-opacity:1]" : "[fill-opacity:0]",
          )}
        />
      }
    />
  );
}

function ReviewButton({ cocktail }: { cocktail: Cocktail }) {
  const { enrolled, setEnrolled } = useReviewEnrollment(cocktail.id);
  const added = enrolled.status === "ready" && enrolled.data;
  return (
    <Button
      size="xl"
      fullWidth
      variant={added ? "secondary" : "primary"}
      aria-pressed={added}
      disabled={enrolled.status === "loading"}
      onClick={() => setEnrolled(!added)}
      leadingIcon={
        added ? (
          <Check aria-hidden size={20} strokeWidth={2.25} className="text-success" />
        ) : (
          <Plus aria-hidden size={20} strokeWidth={2.25} />
        )
      }
    >
      {added ? "In your Daily Review" : "Add to Daily Review"}
    </Button>
  );
}

/** The drink, edge to edge, with the way back and the save button floating over it. */
function RecipePicture({ cocktail }: { cocktail: Cocktail }) {
  const photo = getDrinkPhoto(cocktail.id);
  return (
    <div
      className="relative isolate -mx-2 h-[46svh] min-h-36 overflow-hidden sm:mx-0 sm:rounded-xl"
      style={{ backgroundColor: toneVar(familyTones[cocktail.family]) }}
    >
      {photo ? (
        <img
          src={drinkPhotoSrc(cocktail.id)}
          alt={drinkAlt(cocktail)}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-10 size-full animate-settle object-cover"
        />
      ) : (
        <div
          className="absolute inset-0 -z-10 flex items-center justify-center pt-[env(safe-area-inset-top)]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 42%, rgb(255 255 255 / 0.18), transparent 62%)",
          }}
        >
          <DrinkIllustration
            art={drinkArt(cocktail)}
            label={drinkAlt(cocktail)}
            className="h-[74%] text-on-image"
          />
        </div>
      )}
      <div className="flex items-center justify-between px-2 pt-[calc(env(safe-area-inset-top)+8px)] sm:p-2">
        <Link
          to="/library"
          data-nav="back"
          viewTransition
          aria-label="Back to the Library"
          className="inline-flex size-5.5 press items-center justify-center rounded-full bg-canvas/85 text-ink backdrop-blur-xl"
        >
          <ArrowLeft aria-hidden size={20} strokeWidth={ICON_STROKE} />
        </Link>
        <div className="flex gap-1">
          <ShareButton cocktail={cocktail} />
          <SaveButton cocktail={cocktail} />
        </div>
      </div>
    </div>
  );
}

export function CocktailDetail({ cocktail: spec }: { cocktail: Cocktail }) {
  const { units } = useUnits();
  // Steps and notes mention measures too, so they follow the same units as the recipe.
  const cocktail = inUnits(spec, units);
  const photo = getDrinkPhoto(cocktail.id);
  return (
    <article className="flex flex-col gap-3 sm:gap-4">
      <RecipePicture cocktail={cocktail} />

      <div className="flex flex-col gap-5 px-0.5">
        <header className="flex items-end justify-between gap-2">
          <div className="flex min-w-0 flex-col gap-0.5">
            <Display size="xl">{cocktail.name}</Display>
            <p className="text-lg text-ink-muted">{methodLabels[cocktail.method]}</p>
          </div>
          <div className="shrink-0 pb-0.5">
            <UnitsToggle />
          </div>
        </header>

        <div className="flex flex-col gap-5 sm:grid sm:grid-cols-2 sm:gap-6">
          <section aria-label="Recipe">
            <RecipeView cocktail={cocktail} />
          </section>

          <section aria-labelledby="method-heading" className="flex flex-col gap-2.5 sm:pt-1.5">
            <h2 id="method-heading" className="sr-only">
              Method
            </h2>
            <MethodSteps steps={cocktail.steps} />
            <div className="pt-2.5">
              <ReviewButton cocktail={cocktail} />
            </div>
          </section>
        </div>

        <div className="border-t border-line">
          {cocktail.note !== undefined && (
            <Disclosure title="Behind the bar">{cocktail.note}</Disclosure>
          )}
          {cocktail.variations.length > 0 && (
            <Disclosure title="Variations">
              <ul className="flex flex-col gap-1.5">
                {cocktail.variations.map((variation) => (
                  <li key={variation.name}>
                    <span className="font-medium text-ink">{variation.name}.</span>{" "}
                    {variation.detail}
                  </li>
                ))}
              </ul>
            </Disclosure>
          )}
          {cocktail.history !== undefined && (
            <Disclosure title="History">{cocktail.history}</Disclosure>
          )}
          <Disclosure title="Sources and credits">
            <div className="flex flex-col gap-1">
              <p>
                {familyLabels[cocktail.family].label}
                {cocktail.iba !== undefined && `, ${ibaLabels[cocktail.iba]}`}
              </p>
              <ul className="flex flex-col gap-0.5">
                {cocktail.sources.map((source) => (
                  <li key={source.url}>
                    <TextLink href={source.url} target="_blank" rel="noopener noreferrer">
                      {source.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </TextLink>
                  </li>
                ))}
              </ul>
              {photo ? (
                <p>
                  Photo: {photo.author}, {photo.license}.{" "}
                  <Link
                    to="/credits"
                    viewTransition
                    className="font-medium text-accent-text underline decoration-1 underline-offset-[3px]"
                  >
                    All credits
                  </Link>
                </p>
              ) : (
                <p>Illustration drawn from the recipe.</p>
              )}
            </div>
          </Disclosure>
        </div>
      </div>
    </article>
  );
}
