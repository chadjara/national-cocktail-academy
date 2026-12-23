import { getCocktail } from "~/content";
import type { Course, Lesson } from "~/content/curriculum";
import { scenePhotoSrc } from "~/content/photos";
import { drinkPicture } from "~/content/pictures";
import { familyTones } from "~/content/taxonomy";

import { courseArt, type CourseArt } from "./course-art";

/** Essentials covers a lot of ground, so each lesson opens on its own subject. */
const ESSENTIALS_SCENES: Record<string, string> = {
  "station-and-tools": "bar-tools",
  measuring: "bar-tools",
  "know-your-bottles": "spirits",
  glassware: "glassware-and-ice",
  ice: "glassware-and-ice",
  "shake-stir-build": "technique",
  "muddle-strain-finish": "technique",
  garnishes: "garnishes",
  "orders-and-rounds": "service",
  "clean-bar-and-allergens": "service",
};

/** The picture that leads a lesson: the drink it teaches, its subject, or its course's cover. */
export function lessonArt(course: Course, lesson: Lesson): CourseArt {
  const taught = lesson.blocks.find((block) => block.kind === "cocktail");
  const cocktail = taught ? getCocktail(taught.cocktailId) : undefined;
  const scene = course.id === "essentials" ? ESSENTIALS_SCENES[lesson.id] : undefined;
  if (scene) return { tone: courseArt(course).tone, image: scenePhotoSrc(scene) };
  if (!cocktail) return courseArt(course);
  return { tone: familyTones[cocktail.family], image: drinkPicture(cocktail.id) };
}
