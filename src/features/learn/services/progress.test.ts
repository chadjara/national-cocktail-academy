import { describe, expect, it } from "vitest";

/** Narrows away undefined, failing the test with a clear message instead. */
function defined<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("expected a value");
  return value;
}

import { getCourse, listProgramCourses } from "~/content/curriculum";

import {
  courseProgress,
  emptyProgress,
  programProgress,
  recommendNext,
  type Progress,
} from "./progress";

function progress(keys: string[], latest?: [string, string]): Progress {
  return {
    completed: new Set(keys),
    latest: latest && { courseId: latest[0], lessonId: latest[1] },
  };
}

describe("progress", () => {
  it("starts a new student at the first lesson of Essentials", () => {
    const next = recommendNext(listProgramCourses(), emptyProgress, new Set());
    expect(next?.course.id).toBe("essentials");
    expect(next).toMatchObject({
      kind: "lesson",
      lesson: { id: "station-and-tools" },
      started: false,
    });
  });

  it("continues in the course the student was last working in", () => {
    const next = recommendNext(
      listProgramCourses(),
      progress(["sours/the-sour-template"], ["sours", "the-sour-template"]),
      new Set(),
    );
    expect(next?.course.id).toBe("sours");
    expect(next).toMatchObject({ kind: "lesson", lesson: { id: "margarita" }, started: true });
  });

  it("moves on in the recommended order once that course is finished", () => {
    const tools = defined(getCourse("essentials"));
    const keys = tools.lessons.map((lesson) => `essentials/${lesson.id}`);
    const finished = progress(keys, ["essentials", "cutting-someone-off"]);
    const exam = recommendNext(listProgramCourses(), finished, new Set());
    expect(exam).toMatchObject({ kind: "exam", course: { id: "essentials" } });
    const next = recommendNext(listProgramCourses(), finished, new Set(["essentials"]));
    expect(next?.course.id).toBe("sours");
    expect(courseProgress(tools, progress(keys))).toEqual({
      done: tools.lessons.length,
      total: tools.lessons.length,
    });
  });

  it("treats a course as finished once its exam is passed, even with a lesson added since", () => {
    const sours = defined(getCourse("sours"));
    const keys = sours.lessons
      .filter((lesson) => lesson.id !== "lemon-drop-martini")
      .map((lesson) => `sours/${lesson.id}`);
    const student = progress(keys, ["sours", "review"]);
    const passed = new Set(["sours"]);
    expect(recommendNext([sours], student, passed)).toBeUndefined();
    expect(programProgress([sours], student, passed)).toEqual({
      lessons: { done: 10, total: 10 },
      exams: { done: 1, total: 1 },
    });
    expect(recommendNext([sours], student, new Set())).toMatchObject({
      kind: "lesson",
      lesson: { id: "lemon-drop-martini" },
    });
  });

  it("doesn't ask for a waived lesson", () => {
    const sours = defined(getCourse("sours"));
    const keys = sours.lessons
      .filter((lesson) => lesson.id !== "lemon-drop-martini")
      .map((lesson) => `sours/${lesson.id}`);
    const student = { ...progress(keys), waived: new Set(["sours/lemon-drop-martini"]) };
    expect(recommendNext([sours], student, new Set())).toMatchObject({ kind: "exam" });
    expect(courseProgress(sours, student)).toEqual({ done: 10, total: 10 });
  });

  it("has nothing to recommend once every lesson is finished and every exam passed", () => {
    const keys = listProgramCourses().flatMap((course) =>
      course.lessons.map((lesson) => `${course.id}/${lesson.id}`),
    );
    const allPassed = new Set(listProgramCourses().map((course) => course.id));
    expect(recommendNext(listProgramCourses(), progress(keys), allPassed)).toBeUndefined();
    expect(recommendNext(listProgramCourses(), progress(keys), new Set())?.kind).toBe("exam");
  });
});
