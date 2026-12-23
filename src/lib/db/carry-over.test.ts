import Dexie from "dexie";
import { afterEach, describe, expect, it } from "vitest";

import { getCourse, listProgramCourses } from "~/content/curriculum";
import { ADDED_LESSONS, EARLIER_LESSONS, MOVED_LESSONS } from "~/content/curriculum/moves";
import { certificateEligibility } from "~/features/certificate/services/eligibility";
import { summarizeExams } from "~/features/learn/hooks/use-exams";
import { examRepository } from "~/features/learn/repositories/exam-repository";
import { progressRepository } from "~/features/learn/repositories/progress-repository";
import { lessonsLeft, type Progress } from "~/features/learn/services/progress";
import { seededRandom } from "~/lib/rng";

import { eraseProgress, exportBackup, parseBackup, restoreBackup } from "./backup";
import { carryOver } from "./carry-over";
import { AcademyDatabase, setDatabaseForTesting } from "./database";
import type { ExamAttemptRecord, LessonPlaceRecord, LessonProgressRecord } from "./records";

const at = "2026-12-10T10:00:00.000Z";
const later = "2026-12-12T10:00:00.000Z";

const ALL = Object.entries(EARLIER_LESSONS).flatMap(([courseId, lessons]) =>
  lessons.map((lesson) => `${courseId}/${lesson}`),
);
const EXAMS = Object.keys(EARLIER_LESSONS);

function row(id: string, completedAt = at): LessonProgressRecord {
  const [courseId = "", lessonId = ""] = id.split("/");
  return { id, courseId, lessonId, completedAt };
}

function exam(courseId: string, passed = true): ExamAttemptRecord {
  return {
    courseId,
    seed: "1",
    questionIds: ["a"],
    score: passed ? 9 : 5,
    total: 10,
    passed,
    topics: [{ lessonId: "a", right: passed ? 9 : 5, total: 10 }],
    startedAt: at,
    submittedAt: at,
  };
}

type Student = { lessons: string[]; exams: string[]; places?: LessonPlaceRecord[] };

function carry({ lessons, exams, places = [] }: Student) {
  const carried = carryOver({
    meta: [{ key: "units", value: "oz" }],
    lessonProgress: lessons.map((id) => row(id)),
    lessonPlaces: places,
    examAttempts: exams.map((id) => exam(id)),
  });
  const ids = (key: string) =>
    carried.meta.find((record) => record.key === key)?.value.split(" ") ?? [];
  const progress: Progress = {
    completed: new Set(carried.lessonProgress.map((record) => record.id)),
    waived: new Set(ids("waived-lessons")),
    latest: undefined,
  };
  const statuses = summarizeExams(
    exams.map((id) => exam(id)),
    ids("credited-exams"),
  );
  const left = listProgramCourses().reduce(
    (sum, course) =>
      statuses.get(course.id)?.passed ? sum : sum + 1 + lessonsLeft(course, progress).length,
    0,
  );
  return { carried, progress, statuses, left };
}

/** Lessons and exams an 0.8.0 student still had to do for the certificate. */
function leftBefore({ lessons, exams }: Student): number {
  const done = new Set(lessons);
  return (
    ALL.filter((id) => !done.has(id)).length + EXAMS.filter((id) => !exams.includes(id)).length
  );
}

describe("carrying progress into the focused program", () => {
  it("gives a new student the whole program, with nothing waived", () => {
    const { left, progress, carried } = carry({ lessons: [], exams: [] });
    expect(left).toBe(66 + 7);
    expect(progress.waived?.size).toBe(0);
    expect(carried.meta).toEqual([{ key: "units", value: "oz" }]);
  });

  it("leaves nothing to do but the Service Sim for a student who had passed every exam", () => {
    const { left, statuses } = carry({ lessons: ALL, exams: EXAMS });
    expect(left).toBe(0);
    const capstone = { attempts: 1, passed: true, best: undefined };
    expect(certificateEligibility(listProgramCourses(), statuses, capstone).eligible).toBe(true);
    expect(statuses.get("essentials")).toMatchObject({ passed: true, credited: true, attempts: 0 });
    expect(statuses.get("sours")).toMatchObject({ passed: true, attempts: 1 });
  });

  it("moves finished lessons and keeps every one", () => {
    const { progress } = carry({ lessons: ALL, exams: [] });
    for (const id of ALL) {
      const moved = MOVED_LESSONS.get(id);
      expect(progress.completed.has(moved ?? id), id).toBe(true);
      if (moved) expect(progress.completed.has(id), id).toBe(false);
    }
    const added = new Set(ADDED_LESSONS);
    for (const course of listProgramCourses())
      for (const lesson of course.lessons) {
        const key = `${course.id}/${lesson.id}`;
        expect(progress.completed.has(key), key).toBe(!added.has(key));
      }
  });

  it("finishes an Essentials lesson only when every lesson it condenses was finished", () => {
    const some = carry({ lessons: ["technique/shaking", "technique/stirring"], exams: [] });
    expect(some.progress.completed.has("essentials/shake-stir-build")).toBe(false);
    const { carried } = carry({ lessons: [], exams: [] });
    expect(carried.lessonProgress).toEqual([]);
    const all = carryOver({
      meta: [],
      lessonProgress: [
        row("technique/shaking"),
        row("technique/stirring", later),
        row("technique/building"),
      ],
      lessonPlaces: [],
      examAttempts: [],
    });
    expect(all.lessonProgress).toContainEqual(row("essentials/shake-stir-build", later));
    expect(all.lessonProgress).toHaveLength(4);
  });

  it("credits a combined exam only when both old ones were passed", () => {
    const one = carry({
      lessons: ALL.filter((id) => id.startsWith("old-fashioneds/")),
      exams: ["old-fashioneds"],
    });
    expect(one.statuses.get("stirred")?.passed ?? false).toBe(false);
    expect(one.progress.completed.has("stirred/sazerac")).toBe(true);
    const both = carry({ lessons: [], exams: ["old-fashioneds", "martinis-and-manhattans"] });
    expect(both.statuses.get("stirred")?.passed).toBe(true);
    // A failed attempt is not a pass.
    const failed = carryOver({
      meta: [],
      lessonProgress: [],
      lessonPlaces: [],
      examAttempts: [exam("old-fashioneds"), exam("martinis-and-manhattans", false)],
    });
    expect(failed.meta).toEqual([]);
  });

  it("waives the new drinks only for a student they'd leave with more to do", () => {
    const nearly = carry({ lessons: ALL, exams: EXAMS.filter((id) => id !== "sours") });
    expect([...(nearly.progress.waived ?? [])]).toEqual(ADDED_LESSONS);
    expect(nearly.left).toBe(1);
    const halfway = carry({
      lessons: ALL.filter((id) => id.startsWith("sours/")),
      exams: [],
    });
    expect(halfway.progress.waived?.size).toBe(0);
  });

  it("never leaves anyone with more to do than before", () => {
    const random = seededRandom("students");
    for (let i = 0; i < 3000; i += 1) {
      const share = random();
      const missing = i % 2 === 0 ? share : share * 0.03;
      const lessons = ALL.filter(() => random() >= missing);
      const done = new Set(lessons);
      // An exam could only be passed once its lessons were finished.
      const exams = EXAMS.filter(
        (id) =>
          (EARLIER_LESSONS[id] ?? []).every((lesson) => done.has(`${id}/${lesson}`)) &&
          random() > 0.3,
      );
      const student = { lessons, exams };
      expect(carry(student).left, JSON.stringify(exams)).toBeLessThanOrEqual(leftBefore(student));
    }
  });

  it("keeps a student's place in a lesson that moved", () => {
    const place: LessonPlaceRecord = {
      id: "highballs/paloma",
      courseId: "highballs",
      stepKey: "highballs/paloma/2",
      solved: ["highballs/paloma/1"],
      updatedAt: at,
    };
    const { carried } = carry({ lessons: [], exams: [], places: [place] });
    expect(carried.lessonPlaces).toEqual([
      {
        id: "long-drinks/paloma",
        courseId: "long-drinks",
        stepKey: "long-drinks/paloma/2",
        solved: ["long-drinks/paloma/1"],
        updatedAt: at,
      },
    ]);
    expect(getCourse("long-drinks")?.lessons.some((lesson) => lesson.id === "paloma")).toBe(true);
  });
});

describe("carrying over on the device", () => {
  let db: AcademyDatabase | undefined;
  afterEach(async () => {
    await db?.delete();
    db = undefined;
  });

  const certificate = {
    key: "current",
    displayName: "Alex Rivera",
    certificateId: "NCA-ABCD-2345",
    issuedAt: at,
    appVersion: "0.8.0",
  };
  const card = {
    id: "ramos-fizz:spec",
    cocktailId: "ramos-fizz",
    facet: "spec",
    due: at,
    addedAt: at,
    scheduler: {
      due: at,
      stability: 1,
      difficulty: 1,
      elapsedDays: 0,
      scheduledDays: 0,
      learningSteps: 0,
      reps: 1,
      lapses: 0,
      state: 2,
    },
  };

  async function installed080(name: string) {
    const v7 = new Dexie(name);
    v7.version(7).stores({
      meta: "key",
      favorites: "cocktailId, addedAt",
      barItems: "ingredientId",
      lessonProgress: "id, courseId, completedAt",
      reviewCards: "id, due, cocktailId",
      reviewLogs: "++id, cardId, reviewedAt",
      practiceRuns: "++id, kind, finishedAt",
      examAttempts: "++id, courseId, submittedAt",
      capstoneAttempts: "++id, finishedAt",
      certificate: "key",
      lessonPlaces: "id, courseId",
    });
    await v7.table("meta").put({ key: "units", value: "ml" });
    await v7.table("lessonProgress").bulkPut(ALL.map((id) => row(id)));
    await v7.table("examAttempts").bulkAdd(EXAMS.map((id) => exam(id)));
    await v7.table("certificate").put(certificate);
    await v7.table("reviewCards").put(card);
    v7.close();
  }

  it("upgrades a graduate's 0.8.0 device, certificate, exams, settings and cards untouched", async () => {
    const name = `carry-${crypto.randomUUID()}`;
    await installed080(name);
    db = new AcademyDatabase(name);
    setDatabaseForTesting(db);
    await db.open();

    expect(await db.certificate.get("current")).toEqual(certificate);
    expect(await db.reviewCards.get(card.id)).toEqual(card);
    expect(await db.examAttempts.count()).toBe(EXAMS.length);
    expect((await db.meta.get("units"))?.value).toBe("ml");
    expect(await examRepository.credited()).toEqual([
      "essentials",
      "stirred",
      "long-drinks",
      "mint-and-tropical",
    ]);
    expect((await progressRepository.list()).some((r) => r.id === "stirred/negroni")).toBe(true);

    // It all goes into a new backup, and erasing clears the credit too.
    const text = JSON.stringify(await exportBackup());
    await eraseProgress();
    expect(await examRepository.credited()).toEqual([]);
    expect((await db.meta.get("units"))?.value).toBe("ml");
    const parsed = parseBackup(text);
    if (!parsed.ok) throw new Error(parsed.reason);
    await restoreBackup(parsed.backup);
    expect(await examRepository.credited()).toHaveLength(4);
  });

  it("restores a 0.8.0 backup with the same result as the upgrade", async () => {
    db = new AcademyDatabase(`carry-${crypto.randomUUID()}`);
    setDatabaseForTesting(db);
    const parsed = parseBackup(
      JSON.stringify({
        format: "nca-backup",
        version: 1,
        exportedAt: at,
        appVersion: "0.8.0",
        tables: {
          meta: [{ key: "units", value: "oz" }],
          lessonProgress: ALL.map((id) => row(id)),
          examAttempts: EXAMS.map((id) => exam(id)),
          certificate: [certificate],
        },
      }),
    );
    if (!parsed.ok) throw new Error(parsed.reason);
    await restoreBackup(parsed.backup);
    const restored = (await db.lessonProgress.toArray()).map((r) => r.id).sort();

    const name = `carry-${crypto.randomUUID()}`;
    await installed080(name);
    const upgraded = new AcademyDatabase(name);
    expect((await upgraded.lessonProgress.toArray()).map((r) => r.id).sort()).toEqual(restored);
    await upgraded.delete();
    expect(await db.certificate.get("current")).toEqual(certificate);
    expect(await examRepository.credited()).toHaveLength(4);
  });
});
