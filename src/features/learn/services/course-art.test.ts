import { existsSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { listCourses } from "~/content/curriculum";

import { courseArt } from "./course-art";
import { lessonArt } from "./lesson-art";

const publicDir = join(__dirname, "../../../../public");

describe("course covers", () => {
  it("every course and lesson has a tone and a picture that exists", () => {
    for (const course of listCourses()) {
      for (const art of [
        courseArt(course),
        courseArt(course, "small"),
        ...course.lessons.map((lesson) => lessonArt(course, lesson)),
      ]) {
        expect(art.tone, course.id).toBeTruthy();
        expect(existsSync(join(publicDir, art.image)), art.image).toBe(true);
      }
    }
  });
});
