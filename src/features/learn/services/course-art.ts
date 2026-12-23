import type { Course } from "~/content/curriculum";
import { getScenePhoto, scenePhotoSrc } from "~/content/photos";
import { drinkPicture, type PictureSize } from "~/content/pictures";
import { familyTones } from "~/content/taxonomy";
import type { Tone } from "~/design-system";

export type CourseArt = { tone: Tone; image: string };

/** Courses on the craft get a scene; drink courses get a signature drink. */
const COVERS: Record<string, { tone: Tone; scene: string } | { tone: Tone; drink: string }> = {
  essentials: { tone: "amber", scene: "learn" },
  "bar-tools": { tone: "charcoal", scene: "bar-tools" },
  "glassware-and-ice": { tone: "slate", scene: "glassware-and-ice" },
  technique: { tone: "charcoal", scene: "technique" },
  spirits: { tone: "amber", scene: "spirits" },
  garnishes: { tone: "emerald", scene: "garnishes" },
  service: { tone: "oxblood", scene: "service" },
  sours: { tone: "citrus", drink: "margarita" },
  stirred: { tone: "crimson", drink: "manhattan" },
  "long-drinks": { tone: "copper", drink: "cuba-libre" },
  "mint-and-tropical": { tone: "emerald", drink: "mojito" },
  tiki: { tone: "teal", scene: "tiki" },
  sparkling: { tone: "champagne", drink: "spritz" },
  "after-dinner": { tone: "mocha", drink: "espresso-martini" },
  "more-classics": { tone: "amber", drink: "vieux-carre" },
};

export function courseArt(course: Course, size: PictureSize = "full"): CourseArt {
  const cover = COVERS[course.id];
  if (!cover) throw new Error(`No cover for course: ${course.id}`);
  const tone = course.family ? familyTones[course.family] : cover.tone;
  if ("drink" in cover) return { tone, image: drinkPicture(cover.drink, size) };
  const scene = getScenePhoto(cover.scene);
  if (!scene) throw new Error(`Unknown scene: ${cover.scene}`);
  return { tone, image: scenePhotoSrc(scene.id, size) };
}
