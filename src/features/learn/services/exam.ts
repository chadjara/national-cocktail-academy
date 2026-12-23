import { appConfig } from "~/config/app.config";
import type { Course, Lesson, Question } from "~/content/curriculum";
import { seededRandom, shuffle } from "~/lib/rng";

import { inUnits, type UnitSystem } from "../../library/services/units";
import { drillQuestions, presentQuestion } from "./drill";
import { lessonsLeft, type Progress } from "./progress";

/** Questions per exam. A course with a smaller pool uses all of it. */
export const EXAM_SIZE = 10;

export type ExamQuestion = Question & { id: string; lessonId: string };

/**
 * Every question a course can ask in its exam: the authored questions from
 * each lesson, plus generated questions on every facet of every drink its
 * drills cover. Each is tagged with its lesson for the topic breakdown.
 */
export function examPool(course: Course, units: UnitSystem, seed: string): ExamQuestion[] {
  const pool = new Map<string, ExamQuestion>();
  for (const lesson of course.lessons) {
    lesson.blocks.forEach((block, index) => {
      if (block.kind === "question") {
        const id = `${lesson.id}/${String(index)}`;
        pool.set(id, { ...block.question, id, lessonId: lesson.id });
      }
      if (block.kind === "drill") {
        const generated = drillQuestions(
          { ...block, mode: "every-facet" },
          units,
          `${seed}/${lesson.id}/${String(index)}`,
        );
        for (const question of generated) {
          if (!pool.has(question.id)) pool.set(question.id, { ...question, lessonId: lesson.id });
        }
      }
    });
  }
  return [...pool.values()];
}

type Need = (question: ExamQuestion) => boolean;

/**
 * What every exam for a course must ask, whatever the shuffle: each critical
 * topic it teaches (checking ID, cutting off, allergens), and in a drink
 * course a recipe, a method and a "what went wrong?".
 */
function mustAsk(course: Course, pool: readonly ExamQuestion[]): Need[] {
  const critical = new Set(pool.flatMap((question) => question.critical ?? []));
  const needs: Need[] = [...critical].map((topic) => (question) => question.critical === topic);
  if (course.lessons.some((lesson) => lesson.blocks.some((block) => block.kind === "cocktail"))) {
    needs.push(
      (question) => /:(amount|spec)$/.test(question.id),
      (question) => question.id.endsWith(":method"),
      (question) => question.format === "situation",
    );
  }
  return needs;
}

/**
 * Deals an exam: first the questions it must ask, then the rest lesson by
 * lesson in turn, so every part of the course is covered, then shuffled. A new
 * seed deals a new exam.
 */
export function buildExam(course: Course, units: UnitSystem, seed: string): ExamQuestion[] {
  const random = seededRandom(seed);
  const pool = shuffle(examPool(course, units, seed), random);
  const picked = new Set<ExamQuestion>();
  const perLesson = new Map<string, number>();
  const pick = (question: ExamQuestion) => {
    picked.add(question);
    perLesson.set(question.lessonId, (perLesson.get(question.lessonId) ?? 0) + 1);
  };
  for (const need of mustAsk(course, pool)) {
    const matching = pool.filter((question) => need(question) && !picked.has(question));
    const chosen = matching.find((question) => !perLesson.has(question.lessonId)) ?? matching[0];
    if (chosen) pick(chosen);
  }
  const lessons = shuffle([...new Set(pool.map((question) => question.lessonId))], random);
  const size = Math.min(EXAM_SIZE, pool.length);
  for (let round = 1; picked.size < size; round += 1) {
    for (const lessonId of lessons) {
      if (picked.size >= size) break;
      if ((perLesson.get(lessonId) ?? 0) >= round) continue;
      const next = pool.find((question) => question.lessonId === lessonId && !picked.has(question));
      if (next) pick(next);
    }
  }
  return shuffle([...picked], random).map((question) =>
    inUnits({ ...question, ...presentQuestion(question, `${seed}/${question.id}`) }, units),
  );
}

export type TopicResult = { lessonId: string; right: number; total: number };

export type ExamResult = {
  score: number;
  total: number;
  percent: number;
  passed: boolean;
  topics: TopicResult[];
  missed: { question: ExamQuestion; chosen: number | undefined }[];
};

/** Grades an exam. Unanswered questions count as wrong. */
export function gradeExam(
  questions: readonly ExamQuestion[],
  answers: readonly (number | undefined)[],
  course: Course,
  passMarkPercent: number = appConfig.assessment.passMarkPercent,
): ExamResult {
  const topics = new Map<string, TopicResult>();
  const missed: ExamResult["missed"] = [];
  let score = 0;
  questions.forEach((question, index) => {
    const right = answers[index] === question.answer;
    if (right) score += 1;
    else missed.push({ question, chosen: answers[index] });
    const topic = topics.get(question.lessonId) ?? {
      lessonId: question.lessonId,
      right: 0,
      total: 0,
    };
    topics.set(question.lessonId, {
      ...topic,
      right: topic.right + (right ? 1 : 0),
      total: topic.total + 1,
    });
  });
  const order = course.lessons.map((lesson) => lesson.id);
  const percent = questions.length === 0 ? 0 : Math.round((score / questions.length) * 100);
  return {
    score,
    total: questions.length,
    percent,
    passed: percent >= passMarkPercent,
    topics: [...topics.values()].sort(
      (a, b) => order.indexOf(a.lessonId) - order.indexOf(b.lessonId),
    ),
    missed,
  };
}

/** A course's exam unlocks once every lesson in it is finished, and stays open once passed. */
export function examUnlock(
  course: Course,
  progress: Progress,
  passed = false,
): { unlocked: boolean; remaining: Lesson[] } {
  const remaining = lessonsLeft(course, progress);
  return { unlocked: passed || remaining.length === 0, remaining };
}

/** When a failed exam can be retaken. With no cooldown configured, that's right away. */
export function retakeAvailableAt(
  lastFailedAt: Date | undefined,
  cooldownHours: number = appConfig.assessment.retakeCooldownHours,
): Date | undefined {
  if (!lastFailedAt || cooldownHours <= 0) return undefined;
  return new Date(lastFailedAt.getTime() + cooldownHours * 3_600_000);
}
