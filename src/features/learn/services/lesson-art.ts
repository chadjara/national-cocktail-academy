import { getCocktail } from "~/content";
import type { Course, Lesson } from "~/content/curriculum";
import { drinkPicture } from "~/content/pictures";
import { familyTones } from "~/content/taxonomy";

import { courseArt, type CourseArt } from "./course-art";

/** The picture that leads a lesson: the drink it teaches, or its course's cover. */
export function lessonArt(course: Course, lesson: Lesson): CourseArt {
  const taught = lesson.blocks.find((block) => block.kind === "cocktail");
  const cocktail = taught ? getCocktail(taught.cocktailId) : undefined;
  if (!cocktail) return courseArt(course);
  return { tone: familyTones[cocktail.family], image: drinkPicture(cocktail.id) };
}
