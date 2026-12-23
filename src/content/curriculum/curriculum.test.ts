import { describe, expect, it } from "vitest";

import { getCocktail } from "../index";
import type { Glass } from "../schema";
import { getScenario, listScenarios } from "../scenarios";
import { standards } from "../standards";
import {
  getCourse,
  listCourses,
  listLessonRefs,
  listProgramCourses,
  nextLessonInCourse,
  rawCourses,
} from "./index";
import {
  ADDED_LESSONS,
  COMBINED_EXAMS,
  COMBINED_LESSONS,
  EARLIER_LESSONS,
  MOVED_LESSONS,
} from "./moves";
import {
  courseSchema,
  criticalTopicSchema,
  toolIdSchema,
  toolSchema,
  type Block,
  type Lesson,
} from "./schema";
import { tools } from "./tools";

describe("curriculum", () => {
  it("every course matches the schema", () => {
    for (const course of rawCourses) {
      const result = courseSchema.safeParse(course);
      expect(result.success, `${course.id}: ${result.error?.message ?? ""}`).toBe(true);
    }
  });

  it("course ids are unique, and lesson ids are unique within each course", () => {
    const ids = listCourses().map((course) => course.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const course of listCourses()) {
      const lessonIds = course.lessons.map((lesson) => lesson.id);
      expect(new Set(lessonIds).size, course.id).toBe(lessonIds.length);
      // "exam" is the course exam's route segment.
      expect(lessonIds, course.id).not.toContain("exam");
    }
  });

  it("every cocktail a lesson references exists in the library", () => {
    for (const course of listCourses()) {
      for (const lesson of course.lessons) {
        for (const block of lesson.blocks) {
          const ids =
            block.kind === "cocktail"
              ? [block.cocktailId]
              : block.kind === "drill"
                ? block.cocktailIds
                : [];
          for (const id of ids)
            expect(getCocktail(id), `${course.id}/${lesson.id} → ${id}`).toBeDefined();
        }
      }
    }
  });

  it("family courses only teach drinks from their family", () => {
    for (const course of listCourses()) {
      if (!course.family) continue;
      for (const lesson of course.lessons) {
        for (const block of lesson.blocks) {
          if (block.kind !== "cocktail") continue;
          expect(getCocktail(block.cocktailId)?.family, `${course.id} → ${block.cocktailId}`).toBe(
            course.family,
          );
        }
      }
    }
  });

  it("every lesson asks at least one question or plays a scenario", () => {
    for (const course of listCourses()) {
      for (const lesson of course.lessons) {
        const asks = lesson.blocks.some(
          (block) =>
            block.kind === "question" || block.kind === "drill" || block.kind === "scenario",
        );
        expect(asks, `${course.id}/${lesson.id}`).toBe(true);
      }
    }
  });

  it("every scenario a lesson plays exists, and every scenario is taught", () => {
    const used = new Set<string>();
    for (const course of listCourses()) {
      for (const lesson of course.lessons) {
        for (const block of lesson.blocks) {
          if (block.kind !== "scenario") continue;
          expect(
            getScenario(block.scenarioId),
            `${course.id}/${lesson.id} → ${block.scenarioId}`,
          ).toBeDefined();
          used.add(block.scenarioId);
        }
      }
    }
    expect([...used].sort()).toEqual(
      listScenarios()
        .map((s) => s.id)
        .sort(),
    );
  });

  it("teaches these forty core drinks, each in one lesson, and nothing more", () => {
    const taught = listProgramCourses().flatMap((course) =>
      course.lessons.flatMap((lesson) =>
        lesson.blocks.flatMap((block) => (block.kind === "cocktail" ? [block.cocktailId] : [])),
      ),
    );
    expect(taught).toEqual([
      ...["margarita", "daiquiri", "whiskey-sour", "cosmopolitan", "lemon-drop-martini"],
      ...["gimlet", "sidecar", "pisco-sour", "last-word"],
      ...["dry-martini", "manhattan", "negroni", "boulevardier", "old-fashioned", "sazerac"],
      ...["gin-and-tonic", "cuba-libre", "moscow-mule", "paloma", "dark-n-stormy"],
      ...["bloody-mary", "americano", "long-island-iced-tea", "john-collins", "gin-fizz"],
      ...["mojito", "mint-julep", "caipirinha", "whiskey-smash", "gin-basil-smash"],
      ...["mai-tai", "pina-colada"],
      ...["spritz", "french-75", "mimosa", "bellini"],
      ...["espresso-martini", "black-russian", "alexander", "irish-coffee"],
    ]);
    expect(taught).toHaveLength(40);
  });

  it("asks for 66 lessons and 7 exams, with 12 lessons before the first cocktail", () => {
    const program = listProgramCourses();
    expect(program).toHaveLength(7);
    expect(program[0]).toMatchObject({ id: "essentials", group: "essentials" });
    expect(program[0]?.lessons).toHaveLength(12);
    expect(program.reduce((sum, course) => sum + course.lessons.length, 0)).toBe(66);
    expect(listLessonRefs()).toHaveLength(131);
  });

  it("keeps every lesson from 0.8.0, in its old course or its new one", () => {
    const now = new Set(listLessonRefs().map((ref) => `${ref.courseId}/${ref.lessonId}`));
    const combined = new Set(Object.values(COMBINED_LESSONS).flat());
    const earlier = Object.entries(EARLIER_LESSONS).flatMap(([courseId, lessons]) =>
      lessons.map((lesson) => `${courseId}/${lesson}`),
    );
    expect(earlier).toHaveLength(117);
    for (const key of earlier)
      expect(now.has(MOVED_LESSONS.get(key) ?? key) || combined.has(key), key).toBe(true);
  });

  it("maps old lessons and exams onto real ones, using each only once", () => {
    const now = new Set(listLessonRefs().map((ref) => `${ref.courseId}/${ref.lessonId}`));
    const earlier = new Set(
      Object.entries(EARLIER_LESSONS).flatMap(([id, lessons]) => lessons.map((l) => `${id}/${l}`)),
    );
    for (const target of [...MOVED_LESSONS.values(), ...Object.keys(COMBINED_LESSONS)])
      expect(now.has(target), target).toBe(true);
    for (const target of ADDED_LESSONS) expect(now.has(target), target).toBe(true);
    const sources = [...MOVED_LESSONS.keys(), ...Object.values(COMBINED_LESSONS).flat()];
    for (const source of sources) expect(earlier.has(source), source).toBe(true);
    expect(new Set(sources).size).toBe(sources.length);
    const exams = Object.values(COMBINED_EXAMS).flat();
    for (const exam of exams) expect(EARLIER_LESSONS[exam], exam).toBeDefined();
    expect(new Set(exams).size).toBe(exams.length);
    for (const id of Object.keys(COMBINED_EXAMS)) expect(getCourse(id), id).toBeDefined();
  });

  it("asks at least two questions on every critical topic in Essentials", () => {
    const topics = getCourse("essentials")?.lessons.flatMap((lesson) =>
      lesson.blocks.flatMap((block) =>
        block.kind === "question" && block.question.critical ? [block.question.critical] : [],
      ),
    );
    for (const topic of criticalTopicSchema.options)
      expect(topics?.filter((t) => t === topic).length, topic).toBeGreaterThanOrEqual(2);
  });

  describe("teaching rules", () => {
    /** Every string anywhere in a value: prose, options, explanations, scenario text. */
    function strings(value: unknown): string[] {
      if (typeof value === "string") return [value];
      if (Array.isArray(value)) return value.flatMap(strings);
      if (value && typeof value === "object") return Object.values(value).flatMap(strings);
      return [];
    }
    const authored = (lesson: Lesson) =>
      lesson.blocks.filter((block) => block.kind === "question" || block.kind === "scenario");
    const isSituation = (block: Block) =>
      block.kind === "scenario" ||
      (block.kind === "question" && block.question.format === "situation");

    it("keeps the head bartender's voice: no exclamation marks, no emoji", () => {
      for (const text of strings([rawCourses, listScenarios(), Object.values(standards)])) {
        expect(text, text).not.toMatch(/!/);
        expect(text, text).not.toMatch(/\p{Extended_Pictographic}/u);
      }
    });

    it("gives every teaching lesson two to four questions or scenarios", () => {
      for (const course of listCourses()) {
        for (const lesson of course.lessons) {
          const drillOnly =
            authored(lesson).length === 0 && lesson.blocks.some((b) => b.kind === "drill");
          if (drillOnly) continue; // Generated drills and course reviews.
          const count = authored(lesson).length;
          expect(count, `${course.id}/${lesson.id}`).toBeGreaterThanOrEqual(2);
          expect(count, `${course.id}/${lesson.id}`).toBeLessThanOrEqual(4);
        }
      }
    });

    it("makes at least a third of each course's questions situations", () => {
      for (const course of listCourses()) {
        const blocks = course.lessons.flatMap(authored);
        const situations = blocks.filter(isSituation).length;
        expect(
          situations * 3,
          `${course.id}: ${situations} of ${blocks.length}`,
        ).toBeGreaterThanOrEqual(blocks.length);
      }
    });

    it("never asks the same question twice in a course", () => {
      const normalize = (prompt: string) =>
        prompt
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, " ")
          .trim();
      for (const course of listCourses()) {
        const prompts = course.lessons.flatMap((lesson) =>
          lesson.blocks.flatMap((block) =>
            block.kind === "question" ? [normalize(block.question.prompt)] : [],
          ),
        );
        const repeated = prompts.filter((prompt, i) => prompts.indexOf(prompt) !== i);
        expect(repeated, course.id).toEqual([]);
      }
    });

    it("never makes the right answer the obviously longest option", () => {
      for (const course of listCourses()) {
        for (const lesson of course.lessons) {
          for (const block of lesson.blocks) {
            if (block.kind !== "question") continue;
            const { options, answer, prompt } = block.question;
            const correct = options[answer] ?? "";
            const longestWrong = Math.max(
              ...options.filter((_, i) => i !== answer).map((option) => option.length),
            );
            expect(correct.length, `${course.id}/${lesson.id}: ${prompt}`).toBeLessThanOrEqual(
              longestWrong * 1.6,
            );
          }
        }
      }
    });

    describe("drink lessons", () => {
      const drinkLessons = listCourses().flatMap((course) =>
        course.lessons.flatMap((lesson) => {
          const card = lesson.blocks.find((block) => block.kind === "cocktail");
          return card?.kind === "cocktail" ? [{ course, lesson, cocktailId: card.cocktailId }] : [];
        }),
      );

      it("explain the spec, its common mistakes and the finished drink", () => {
        expect(drinkLessons.length).toBeGreaterThan(40);
        for (const { course, lesson } of drinkLessons) {
          const where = `${course.id}/${lesson.id}`;
          const intro = lesson.blocks.find((block) => block.kind === "text");
          expect(intro?.kind === "text" && intro.paragraphs.length, where).toBeGreaterThanOrEqual(
            2,
          );
          expect(
            lesson.blocks.some(
              (block) =>
                (block.kind === "key-points" && block.title === "Common mistakes") ||
                (block.kind === "callout" && block.title === "The common mistake"),
            ),
            where,
          ).toBe(true);
          expect(
            lesson.blocks.some(
              (block) => block.kind === "callout" && block.title === "The finished drink",
            ),
            where,
          ).toBe(true);
          expect(authored(lesson).filter(isSituation).length, where).toBeGreaterThanOrEqual(1);
        }
      });

      it("describe the finished drink in its own glass and ice", () => {
        const glassWords: Record<Glass, string> = {
          cocktail: "cocktail glass",
          coupe: "coupe",
          rocks: "rocks glass",
          highball: "highball glass",
          collins: "collins glass",
          flute: "flute",
          wine: "wine glass",
          "copper-mug": "copper mug",
          "julep-cup": "julep cup",
          hurricane: "hurricane",
          "irish-coffee": "irish coffee glass",
        };
        for (const { course, lesson, cocktailId } of drinkLessons) {
          const cocktail = getCocktail(cocktailId);
          const finish = lesson.blocks.find(
            (block) => block.kind === "callout" && block.title === "The finished drink",
          );
          if (!cocktail || finish?.kind !== "callout") continue;
          const text = finish.text.toLowerCase();
          const where = `${course.id}/${lesson.id}: ${finish.text}`;
          for (const [glass, words] of Object.entries(glassWords))
            if (glass !== cocktail.glass) expect(text, where).not.toContain(words);
          if (cocktail.ice !== "large-cube") expect(text, where).not.toContain("large cube");
          if (cocktail.ice !== "crushed") expect(text, where).not.toContain("crushed ice");
        }
      });
    });
  });

  it("the tool catalog covers every tool exactly once", () => {
    for (const tool of tools) expect(toolSchema.safeParse(tool).success, tool.id).toBe(true);
    expect(tools.map((tool) => tool.id).sort()).toEqual([...toolIdSchema.options].sort());
  });

  it("every tool is taught in the Bar Tools course", () => {
    const taught = new Set(
      getCourse("bar-tools")?.lessons.flatMap((lesson) =>
        lesson.blocks.flatMap((block) => (block.kind === "tools" ? block.tools : [])),
      ),
    );
    for (const id of toolIdSchema.options) expect(taught.has(id), id).toBe(true);
  });

  it("walks lessons in order", () => {
    const refs = listLessonRefs();
    expect(refs[0]).toEqual({ courseId: "essentials", lessonId: "station-and-tools" });
    expect(nextLessonInCourse("bar-tools", "your-station")?.id).toBe("measuring");
    expect(nextLessonInCourse("bar-tools", "tools-review")).toBeUndefined();
  });
});
