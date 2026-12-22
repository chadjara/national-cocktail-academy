import { getCocktail, type Cocktail } from "~/content";
import type { Course, Lesson } from "~/content/curriculum";
import { drinkPhotoSrc, getDrinkPhoto, getScenePhoto, scenePhotoSrc } from "~/content/photos";
import { familyTones } from "~/content/taxonomy";
import type { Tone } from "~/design-system";

import { courseArt } from "./course-art";

export type LessonArt = { tone: Tone; image?: string; cocktail?: Cocktail };

/** The picture that leads a lesson: the drink it teaches, or its course's scene. */
export function lessonArt(course: Course, lesson: Lesson): LessonArt {
  const taught = lesson.blocks.find((block) => block.kind === "cocktail");
  const cocktail = taught ? getCocktail(taught.cocktailId) : undefined;
  if (cocktail) {
    const tone = familyTones[cocktail.family];
    return getDrinkPhoto(cocktail.id)
      ? { tone, cocktail, image: drinkPhotoSrc(cocktail.id) }
      : { tone, cocktail };
  }
  const { tone, photo } = courseArt(course);
  if (getScenePhoto(course.id)) return { tone, image: scenePhotoSrc(course.id) };
  return photo ? { tone, image: photo.src } : { tone };
}
