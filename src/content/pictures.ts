import { drinkPhotoSrc, getDrinkPhoto } from "./photos";

/** How large a picture is needed: "small" for lists and grids, "full" for the top of a screen. */
export type PictureSize = "full" | "small";

/**
 * The picture of a drink. Every drink has an illustration rendered from its own
 * recipe (public/images/drinks); one of the owner's photos, if there is one,
 * takes its place.
 */
export function drinkPicture(cocktailId: string, size: PictureSize = "full"): string {
  if (getDrinkPhoto(cocktailId)) return drinkPhotoSrc(cocktailId, size);
  return `/images/drinks/${cocktailId}${size === "small" ? "-small" : ""}.webp`;
}
