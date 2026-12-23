# 0015. Every drink rendered from its own recipe

**Status:** Accepted · 2026-12-23. Replaces the drink photos and line illustrations of
[0014](0014-imagery.md).

## Context

Only 33 of 105 drinks had an open-licensed photo that matched the recipe. Those photos came from
many photographers, so light, angle and quality changed from drink to drink, and the other 72 were
line drawings. The owner asked for one professional look and approved six test renders.

## Decision

- **Every drink is modeled and rendered in 3D** with Blender's Python module (free, run on our own
  machines, not an AI image tool). One bar, one light, one camera.
- **The recipe drives the picture.** `drinkArt()` in `src/features/library/services/drink-art.ts`
  works out the glass, color, ice, layers, foam and garnish from the spec.
  `scripts/images/export-drinks.mjs` passes that to `scripts/images/render-drinks.py`.
- **`LOOKS` corrects the color** where mixing ingredient colors doesn't give the real drink, such as
  a shaken Margarita turning cloudy. The recipe itself is never changed to suit a picture.
- **A person checks every render** against its recipe before it ships.
- **One lookup:** `drinkPicture(id)` in `src/content/pictures.ts`. The owner's own photo, if there is
  one, wins over the render.
- **Captions say "Illustration made from this recipe",** so nobody takes a render for a photograph.

## Consequences

- The whole Library looks like one photo shoot, and a picture can't show the wrong glass or garnish
  without the recipe saying so.
- A recipe change means rendering that drink again. `pictures.test.ts` checks that every drink has
  both sizes and that the folder stays under 15 MB, but only a person can check the look.
- Rendering all 105 takes about three hours, so it's done by hand and the results are committed.
