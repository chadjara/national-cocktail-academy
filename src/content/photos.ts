import "../lib/zod-setup";

import { z } from "zod";

import { slugSchema } from "./schema";

/**
 * Every photo in the app, with its credit and license. Photos are bundled in
 * public/images (nothing is fetched), and only licenses that allow use in an
 * app are accepted: CC0, public domain, CC BY, or the owner's own photos.
 * Drink photos were chosen only where they match the spec: glass, color and
 * garnish. Every other drink uses its illustration.
 *
 * To replace a photo with your own: run `pnpm images:process <photo> drink <id>`,
 * then set its entry's author to "National Cocktail Academy" and its license
 * to "Owner's photo". photos.test.ts checks every entry has its files.
 */

export const photoLicenseSchema = z.enum([
  "CC0",
  "Public domain",
  "CC BY 2.0",
  "CC BY 3.0",
  "CC BY 4.0",
  "Owner's photo",
]);

export const photoCreditSchema = z.object({
  id: slugSchema,
  author: z.string().min(1),
  title: z.string().min(1),
  source: z.string().min(1),
  sourceUrl: z.url().startsWith("https://"),
  license: photoLicenseSchema,
  /** Required for Creative Commons licenses; owner's photos have none. */
  licenseUrl: z.url().optional(),
});
export type PhotoCredit = z.infer<typeof photoCreditSchema>;

export const scenePhotoSchema = photoCreditSchema.extend({ alt: z.string().min(10) });
export type ScenePhoto = z.infer<typeof scenePhotoSchema>;

/**
 * The owner's own photos of drinks, keyed by cocktail id. Each one replaces
 * that drink's illustration. Files: public/images/drink-photos/<id>.webp and <id>-small.webp.
 */
export const drinkPhotos: readonly PhotoCredit[] = [];

/** Scene photos for covers. Files: public/images/scenes/<id>.webp and <id>-small.webp. */
export const scenePhotos: readonly ScenePhoto[] = [
  {
    id: "bar-tools",
    alt: "A bartender's station: shaker tins, Hawthorne and julep strainers and a muddler on a bar mat",
    author: "Southern Foodways Alliance",
    title: "tools of the trade",
    source: "Flickr",
    sourceUrl: "https://www.flickr.com/photos/25257922@N07/2653182894",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    id: "garnishes",
    alt: "Whole limes and lemons with cut citrus wheels",
    author: "robbophotos",
    title: "Lemon and lime",
    source: "Flickr",
    sourceUrl: "https://www.flickr.com/photos/87994713@N00/486896510",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    id: "glassware-and-ice",
    alt: "Clear ice cubes in a rocks glass",
    author: "nattu",
    title: "What you try, everyday.",
    source: "Flickr",
    sourceUrl: "https://www.flickr.com/photos/33345813@N00/3165716469",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    id: "learn",
    alt: "Glasses on a dark bar table lit by candles",
    author: "mripp",
    title: "Talk Talk",
    source: "Flickr",
    sourceUrl: "https://www.flickr.com/photos/56218409@N03/14470639002",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    id: "practice",
    alt: "A tall glass of soda beside a lemon on a citrus press",
    author: "jfeuchter",
    title: "Grapefruit Drink.jpg",
    source: "Flickr",
    sourceUrl: "https://www.flickr.com/photos/76614238@N00/2630104904",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    id: "service",
    alt: "A curved wooden bar counter with shelves of bottles behind it",
    author: "kawanet",
    title: "Bar Counter - Club Med Sahoro",
    source: "Flickr",
    sourceUrl: "https://www.flickr.com/photos/50902562@N00/4165211369",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    id: "spirits",
    alt: "Oak barrels stacked in a warehouse",
    author: "WilsonB",
    title: "Whiskey Barrel Beatz",
    source: "Flickr",
    sourceUrl: "https://www.flickr.com/photos/27504933@N00/4213614101",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    id: "technique",
    alt: "A row of shaker tins lined up on a bar",
    author: "walknboston",
    title: "Cocktail Shakers",
    source: "Flickr",
    sourceUrl: "https://www.flickr.com/photos/60309882@N00/3564428389",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    id: "tiki",
    alt: "Glowing glass float lamps hanging in a tiki bar",
    author: "jericl cat",
    title: "Bahooka Restaurant and Tiki Bar",
    source: "Flickr",
    sourceUrl: "https://www.flickr.com/photos/79761301@N00/5347856807",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    id: "today",
    alt: "A pale cocktail in a stemmed glass beside a shaker on a candlelit bar",
    author: "Leslie Kalohi / nevercoolinschool.com",
    title: "The HollyHood",
    source: "Flickr",
    sourceUrl: "https://www.flickr.com/photos/45502281@N00/3025732567",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
];

const drinkPhotoById = new Map(drinkPhotos.map((photo) => [photo.id, photo]));
const scenePhotoById = new Map(scenePhotos.map((photo) => [photo.id, photo]));

export function getDrinkPhoto(cocktailId: string): PhotoCredit | undefined {
  return drinkPhotoById.get(cocktailId);
}

export function getScenePhoto(id: string): ScenePhoto | undefined {
  return scenePhotoById.get(id);
}

/** Root-relative paths: the app bundle and the preview server both serve public/ at the root. */
export function drinkPhotoSrc(cocktailId: string, size: "full" | "small" = "full"): string {
  return `/images/drink-photos/${cocktailId}${size === "small" ? "-small" : ""}.webp`;
}

export function scenePhotoSrc(id: string, size: "full" | "small" = "full"): string {
  return `/images/scenes/${id}${size === "small" ? "-small" : ""}.webp`;
}
