import type { Course, Lesson } from "~/content/curriculum";

/** What the student has finished, as read from the device. */
export type Progress = {
  /** Keys of finished lessons: `${courseId}/${lessonId}`. */
  completed: ReadonlySet<string>;
  /** Unfinished lessons that aren't owed: new in 0.9.0, for a student who was nearly done. */
  waived?: ReadonlySet<string>;
  /** The most recently finished lesson in the program, if any. */
  latest: { courseId: string; lessonId: string } | undefined;
};

export const emptyProgress: Progress = { completed: new Set(), latest: undefined };

export function lessonKey(courseId: string, lessonId: string): string {
  return `${courseId}/${lessonId}`;
}

export function isLessonComplete(progress: Progress, courseId: string, lessonId: string): boolean {
  return progress.completed.has(lessonKey(courseId, lessonId));
}

/** The lessons in a course still to finish, leaving out any that are waived. */
export function lessonsLeft(course: Course, progress: Progress): Lesson[] {
  return course.lessons.filter(
    (lesson) =>
      !isLessonComplete(progress, course.id, lesson.id) &&
      !progress.waived?.has(lessonKey(course.id, lesson.id)),
  );
}

export function courseProgress(
  course: Course,
  progress: Progress,
): { done: number; total: number } {
  const done = course.lessons.filter((lesson) =>
    isLessonComplete(progress, course.id, lesson.id),
  ).length;
  return { done, total: done + lessonsLeft(course, progress).length };
}

/**
 * How far through a set of courses the student is. A passed exam settles its
 * course, even if a lesson has been added to it since.
 */
export function programProgress(
  courses: readonly Course[],
  progress: Progress,
  passedExams: ReadonlySet<string>,
): { lessons: { done: number; total: number }; exams: { done: number; total: number } } {
  const lessons = { done: 0, total: 0 };
  for (const course of courses) {
    const { done, total } = courseProgress(course, progress);
    lessons.done += done;
    lessons.total += passedExams.has(course.id) ? done : total;
  }
  const passed = courses.filter((course) => passedExams.has(course.id)).length;
  return { lessons, exams: { done: passed, total: courses.length } };
}

/** The first unfinished lesson in a course, or undefined if it's finished. */
export function nextLessonIn(course: Course, progress: Progress): Lesson | undefined {
  return lessonsLeft(course, progress)[0];
}

export type Recommendation =
  | { kind: "lesson"; course: Course; lesson: Lesson; started: boolean }
  | { kind: "exam"; course: Course };

/**
 * Where to pick up: the course the student was last working in, if it still
 * has a lesson left or an exam to pass; otherwise the first course in the
 * recommended order that does. A course whose exam is passed is finished.
 * Undefined once every exam is passed.
 */
export function recommendNext(
  courses: readonly Course[],
  progress: Progress,
  passedExams: ReadonlySet<string>,
): Recommendation | undefined {
  const current =
    progress.latest && courses.find((course) => course.id === progress.latest?.courseId);
  const ordered = current ? [current, ...courses.filter((course) => course !== current)] : courses;
  for (const course of ordered) {
    if (passedExams.has(course.id)) continue;
    const lesson = nextLessonIn(course, progress);
    if (lesson) {
      return { kind: "lesson", course, lesson, started: courseProgress(course, progress).done > 0 };
    }
    return { kind: "exam", course };
  }
  return undefined;
}
