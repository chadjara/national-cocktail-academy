import { barTools } from "./courses/bar-tools";
import { afterDinner } from "./courses/core/after-dinner";
import { longDrinks } from "./courses/core/long-drinks";
import { mintAndTropical } from "./courses/core/mint-and-tropical";
import { sours } from "./courses/core/sours";
import { sparkling } from "./courses/core/sparkling";
import { stirred } from "./courses/core/stirred";
import { moreClassics } from "./courses/deeper/more-classics";
import { tiki } from "./courses/deeper/tiki";
import { essentials } from "./courses/essentials";
import { garnishes } from "./courses/garnishes";
import { glasswareAndIce } from "./courses/glassware-and-ice";
import { service } from "./courses/service";
import { spirits } from "./courses/spirits";
import { technique } from "./courses/technique";
import type {
  Block,
  BlockInput,
  Course,
  CourseGroup,
  CourseInput,
  Lesson,
  ToolId,
  Tool,
} from "./schema";
import { tools } from "./tools";

/**
 * The read-only curriculum API. Like the cocktail content, courses are
 * validated against their schema in curriculum.test.ts rather than parsed on
 * every launch; this module only fills in the schema's defaults.
 */

/** Every authored course: the program in order, then the optional ones. Exported for the schema tests. */
export const rawCourses: readonly CourseInput[] = [
  essentials,
  sours,
  stirred,
  longDrinks,
  mintAndTropical,
  sparkling,
  afterDinner,
  barTools,
  glasswareAndIce,
  technique,
  spirits,
  garnishes,
  service,
  tiki,
  moreClassics,
];

function withBlockDefaults(block: BlockInput): Block {
  switch (block.kind) {
    case "key-points":
      return { ...block, title: block.title ?? "Remember" };
    case "drill":
      return { ...block, mode: block.mode ?? "every-facet" };
    default:
      return block;
  }
}

const courses: readonly Course[] = rawCourses.map((course) => ({
  ...course,
  lessons: course.lessons.map((lesson) => ({
    ...lesson,
    blocks: lesson.blocks.map(withBlockDefaults),
  })),
}));

const courseById = new Map(courses.map((course) => [course.id, course]));
const toolById = new Map(tools.map((tool) => [tool.id, tool]));

export const courseGroupLabels: Record<CourseGroup, { label: string; summary: string }> = {
  essentials: {
    label: "Essentials",
    summary: "Tools, measuring, technique and safe service. Start here.",
  },
  core: {
    label: "Core Cocktails",
    summary: "The forty drinks guests order most, from the template to the spec.",
  },
  deeper: {
    label: "Go Deeper",
    summary: "Optional courses, whenever you like. Your certificate doesn't need them.",
  },
};

/** Every course, required and optional. */
export function listCourses(): readonly Course[] {
  return courses;
}

const program = courses.filter((course) => course.group !== "deeper");

/** The program: the courses the certificate needs, in order. */
export function listProgramCourses(): readonly Course[] {
  return program;
}

export function getCourse(id: string): Course | undefined {
  return courseById.get(id);
}

export function getLesson(courseId: string, lessonId: string): Lesson | undefined {
  return getCourse(courseId)?.lessons.find((lesson) => lesson.id === lessonId);
}

export function getTool(id: ToolId): Tool {
  const tool = toolById.get(id);
  if (!tool) throw new Error(`Unknown tool: ${id}`);
  return tool;
}

export function listTools(): readonly Tool[] {
  return tools;
}

export type LessonRef = { courseId: string; lessonId: string };

/** Every lesson in the recommended order, across all courses. */
export function listLessonRefs(): readonly LessonRef[] {
  return courses.flatMap((course) =>
    course.lessons.map((lesson) => ({ courseId: course.id, lessonId: lesson.id })),
  );
}

/** The lesson after this one in its course, if any. */
export function nextLessonInCourse(courseId: string, lessonId: string): Lesson | undefined {
  const lessons = getCourse(courseId)?.lessons ?? [];
  const index = lessons.findIndex((lesson) => lesson.id === lessonId);
  return index === -1 ? undefined : lessons[index + 1];
}

export type {
  Block,
  Course,
  CourseGroup,
  DrillFacet,
  Lesson,
  Question,
  Tool,
  ToolId,
} from "./schema";
