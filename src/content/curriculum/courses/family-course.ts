import { getCocktail } from "../../index";
import { glassLabels, iceLabels, methodLabels } from "../../taxonomy";
import { points, text, tip, warning } from "../helpers";
import type { BlockInput, CourseInput, DrillFacet, LessonInput } from "../schema";

/**
 * One drink taught in a family course. Every field is required, so no drink
 * lesson can go back to being a single sentence.
 */
export type CoreDrink = {
  id: string;
  /** What the drink is, in a sentence or two. */
  focus: string;
  /** Why the spec is built the way it is: the ratio, the method, the glass. */
  why: string;
  /** The one or two mistakes new bartenders make with it most. */
  mistakes: readonly [string, ...string[]];
  /** What the finished drink should look and taste like before it goes out. */
  finish: string;
  /** Two or three authored questions, at least one of them a situation. */
  questions: readonly BlockInput[];
  /** Adds a whole-spec recall question: for the drinks a bartender pours most. */
  specRecall?: boolean;
};

type FamilyCourseDefinition = Omit<CourseInput, "group" | "lessons"> & {
  intro: LessonInput;
  drinks: readonly CoreDrink[];
};

const DRINK_FACETS: DrillFacet[] = ["amount", "method", "glass", "ice", "garnish"];
const REVIEW_FACETS: DrillFacet[] = ["ingredient", "glass", "amount", "garnish", "method", "ice"];

/**
 * A drink-family course: an authored introduction to the family, one lesson
 * per core drink (the live spec plus questions generated from it), and a
 * review across every drink. Because the lessons read the Library spec, the
 * course and the Library can never disagree.
 */
export function familyCourse({ intro, drinks, ...course }: FamilyCourseDefinition): CourseInput {
  const drinkLessons = drinks.map(
    ({ id, focus, why, mistakes, finish, questions, specRecall }): LessonInput => {
      const cocktail = getCocktail(id);
      if (!cocktail) throw new Error(`Course ${course.id} teaches an unknown cocktail: ${id}`);
      return {
        id,
        title: cocktail.name,
        summary: `${methodLabels[cocktail.method]} · ${glassLabels[cocktail.glass].toLowerCase()} · ${iceLabels[cocktail.ice].toLowerCase()}`,
        blocks: [
          text(focus, why),
          { kind: "cocktail", cocktailId: id },
          mistakes.length === 1
            ? warning("The common mistake", mistakes[0])
            : points([...mistakes], "Common mistakes"),
          tip("The finished drink", finish),
          ...questions,
          {
            kind: "drill",
            cocktailIds: [id],
            facets: specRecall ? [...DRINK_FACETS, "spec"] : DRINK_FACETS,
          },
        ],
      };
    },
  );

  const names = drinks.map(({ id }) => getCocktail(id)?.name ?? id);
  const review: LessonInput = {
    id: "review",
    title: `${course.title} review`,
    summary: `Specs, glasses and garnishes across all ${drinks.length} drinks.`,
    blocks: [
      text(
        `One question for each drink in the course, drawn from its spec. Get them all right and you can make every one of them from memory.`,
      ),
      points(names, "In this review"),
      {
        kind: "drill",
        cocktailIds: drinks.map(({ id }) => id),
        facets: REVIEW_FACETS,
        mode: "rotate",
      },
    ],
  };

  return { ...course, group: "families", lessons: [intro, ...drinkLessons, review] };
}
