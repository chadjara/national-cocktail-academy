import { listProgramCourses } from "~/content/curriculum";
import {
  ADDED_LESSONS,
  COMBINED_EXAMS,
  COMBINED_LESSONS,
  EARLIER_LESSONS,
  MOVED_LESSONS,
} from "~/content/curriculum/moves";

import type {
  ExamAttemptRecord,
  LessonPlaceRecord,
  LessonProgressRecord,
  MetaRecord,
} from "./records";

export type CarriedTables = {
  meta: MetaRecord[];
  lessonProgress: LessonProgressRecord[];
  lessonPlaces: LessonPlaceRecord[];
};

function split(key: string): { courseId: string; lessonId: string } {
  const [courseId = "", lessonId = ""] = key.split("/");
  return { courseId, lessonId };
}

/** Lessons and exams still to do in a set of courses. A passed exam settles its course. */
function leftToDo(
  courses: readonly (readonly [string, readonly string[]])[],
  done: ReadonlySet<string>,
  passed: ReadonlySet<string>,
): number {
  return courses.reduce((sum, [courseId, lessons]) => {
    if (passed.has(courseId)) return sum;
    return sum + 1 + lessons.filter((lesson) => !done.has(`${courseId}/${lesson}`)).length;
  }, 0);
}

/**
 * Brings progress saved before 0.9.0 into the focused program. Finished
 * lessons follow their lesson to its new course, and stand in for the
 * condensed ones. Exam attempts are only read: the exams they add up to are
 * noted beside the settings, never invented as attempts. And if the two
 * brand-new drink lessons would leave a student with more to do than they had,
 * those lessons are waived.
 *
 * Pure, so the database upgrade and an old backup get the same result.
 */
export function carryOver(
  tables: CarriedTables & { examAttempts: readonly ExamAttemptRecord[] },
): CarriedTables {
  const earlier = new Map(tables.lessonProgress.map((row) => [row.id, row]));
  const progress = new Map<string, LessonProgressRecord>();
  for (const row of earlier.values()) {
    const id = MOVED_LESSONS.get(row.id) ?? row.id;
    progress.set(id, { ...row, id, ...split(id) });
  }
  for (const [id, sources] of Object.entries(COMBINED_LESSONS)) {
    const rows = sources.flatMap((source) => earlier.get(source) ?? []);
    if (rows.length < sources.length || progress.has(id)) continue;
    const completedAt =
      rows
        .map((row) => row.completedAt)
        .sort()
        .at(-1) ?? "";
    progress.set(id, { id, ...split(id), completedAt });
  }

  const lessonPlaces = tables.lessonPlaces.map((row): LessonPlaceRecord => {
    const id = MOVED_LESSONS.get(row.id);
    if (id === undefined) return row;
    // Step keys start with the lesson's key, so they move with it.
    const rekey = (key: string) =>
      key.startsWith(`${row.id}/`) ? `${id}${key.slice(row.id.length)}` : key;
    return {
      ...row,
      id,
      courseId: split(id).courseId,
      stepKey: rekey(row.stepKey),
      solved: row.solved.map(rekey),
    };
  });

  const passedBefore = new Set(
    tables.examAttempts.flatMap((attempt) => (attempt.passed ? [attempt.courseId] : [])),
  );
  const exams = Object.entries(COMBINED_EXAMS).flatMap(([courseId, sources]) =>
    sources.every((source) => passedBefore.has(source)) ? [courseId] : [],
  );
  const before = leftToDo(Object.entries(EARLIER_LESSONS), new Set(earlier.keys()), passedBefore);
  const after = leftToDo(
    listProgramCourses().map((course) => [course.id, course.lessons.map((lesson) => lesson.id)]),
    new Set(progress.keys()),
    new Set([...passedBefore, ...exams]),
  );

  const meta = [...tables.meta];
  if (exams.length > 0) meta.push({ key: "credited-exams", value: exams.join(" ") });
  if (after > before) meta.push({ key: "waived-lessons", value: ADDED_LESSONS.join(" ") });
  return { meta, lessonProgress: [...progress.values()], lessonPlaces };
}
