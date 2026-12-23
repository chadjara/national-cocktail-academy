import { getCocktail, type Cocktail } from "~/content";
import type { Block, Course, Lesson, Question } from "~/content/curriculum";
import { getScenario, type Scenario } from "~/content/scenarios";
import { inUnits, type UnitSystem } from "~/features/library/services/units";

import { drillQuestions, presentQuestion } from "./drill";

type ReadingBlock = Extract<
  Block,
  | { kind: "key-points" }
  | { kind: "callout" }
  | { kind: "steps" }
  | { kind: "standard" }
  | { kind: "tools" }
  | { kind: "glasses" }
>;

export type LessonStep =
  | { kind: "intro"; key: string; text: string | undefined }
  | { kind: "idea"; key: string; text: string }
  | { kind: "reading"; key: string; block: ReadingBlock }
  | { kind: "recipe"; key: string; cocktail: Cocktail }
  | { kind: "method"; key: string; cocktail: Cocktail }
  | { kind: "question"; key: string; question: Question }
  | { kind: "scenario"; key: string; scenario: Scenario }
  | { kind: "finish"; key: string };

/**
 * Lays a lesson out as single steps, one idea or question each. Keys double as
 * the seeds that shuffle answers, so a lesson reads the same each time it's opened.
 */
export function lessonSteps(course: Course, lesson: Lesson, units: UnitSystem): LessonStep[] {
  const base = `${course.id}/${lesson.id}`;
  const first = lesson.blocks[0];
  const opening = first?.kind === "text" ? first.paragraphs[0] : undefined;

  const steps = lesson.blocks.flatMap((block, index): LessonStep[] => {
    const seed = `${base}/${String(index)}`;
    switch (block.kind) {
      case "text":
        return block.paragraphs
          .slice(index === 0 ? 1 : 0)
          .map((text, n) => ({ kind: "idea", key: `${seed}/${String(n)}`, text }));
      case "cocktail": {
        const cocktail = getCocktail(block.cocktailId);
        if (!cocktail) throw new Error(`Unknown cocktail: ${block.cocktailId}`);
        return [
          { kind: "recipe", key: `${seed}/recipe`, cocktail },
          { kind: "method", key: `${seed}/method`, cocktail },
        ];
      }
      case "question":
        return [{ kind: "question", key: seed, question: presentQuestion(block.question, seed) }];
      case "drill":
        // Units change the wording of amounts, so a unit switch asks afresh.
        return drillQuestions(block, units, seed).map((question) => ({
          kind: "question",
          key: `${seed}/${units}/${question.id}`,
          question,
        }));
      case "scenario": {
        const scenario = getScenario(block.scenarioId);
        if (!scenario) throw new Error(`Unknown scenario: ${block.scenarioId}`);
        return [{ kind: "scenario", key: `${seed}/scenario`, scenario }];
      }
      default:
        return [{ kind: "reading", key: seed, block }];
    }
  });

  const all: LessonStep[] = [
    { kind: "intro", key: `${base}/intro`, text: opening },
    ...steps,
    { kind: "finish", key: `${base}/finish` },
  ];
  return inUnits(all, units);
}

/** Steps that must be solved before the lesson counts as finished. */
export function isTask(step: LessonStep): boolean {
  return step.kind === "question" || step.kind === "scenario";
}
