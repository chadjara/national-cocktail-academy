import { ArrowLeft } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router";

import {
  getTool,
  listProgramCourses,
  nextLessonInCourse,
  type Course,
  type Lesson,
} from "~/content/curriculum";
import { getStandard } from "~/content/standards";
import { glassLabels } from "~/content/taxonomy";
import {
  AnswerList,
  Button,
  GlassIcon,
  ICON_STROKE,
  IconButton,
  Logo,
  MethodSteps,
  StepFooter,
  StepHeading,
  StepScreen,
  ToolIcon,
  cn,
  toneVar,
} from "~/design-system";
import { RecipeView, UnitsToggle } from "~/features/library/components/recipe-view";
import { useUnits } from "~/features/library/hooks/use-units";
import { errorFeedback, selectFeedback, successFeedback } from "~/lib/native";

import { useLessonActions, useLessonPlace, type LessonPlace } from "../hooks/use-progress";
import { lessonArt } from "../services/lesson-art";
import { isTask, lessonSteps, type LessonStep } from "../services/lesson-steps";
import { ScenarioPlayer } from "./scenario-player";

const NO_PICKS: ReadonlySet<number> = new Set();

function PlainList({
  items,
}: {
  items: readonly { key: string; lead?: ReactNode; title?: string; text: string }[];
}) {
  return (
    <ul className="flex flex-col divide-y divide-line">
      {items.map((item) => (
        <li key={item.key} className="flex gap-2 py-2">
          {item.lead !== undefined && (
            <span className="shrink-0 text-accent-text">{item.lead}</span>
          )}
          <div className="flex flex-col gap-0.5">
            {item.title !== undefined && (
              <span className="text-lg font-medium text-ink">{item.title}</span>
            )}
            <span
              className={cn("text-lg", item.title === undefined ? "text-ink" : "text-ink-muted")}
            >
              {item.text}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Reading({ block }: { block: Extract<LessonStep, { kind: "reading" }>["block"] }) {
  switch (block.kind) {
    case "key-points":
      return (
        <div className="flex flex-col gap-2">
          <StepHeading>{block.title}</StepHeading>
          <PlainList items={block.items.map((text) => ({ key: text, text }))} />
        </div>
      );
    case "callout":
      return (
        <div className="flex flex-col gap-2">
          <StepHeading>{block.title}</StepHeading>
          <p className="text-heading-md leading-[1.55] text-ink-muted">{block.text}</p>
        </div>
      );
    case "steps":
      return (
        <div className="flex flex-col gap-3">
          <StepHeading>{block.title}</StepHeading>
          <MethodSteps steps={block.items} />
        </div>
      );
    case "standard": {
      const { title, steps, varies } = getStandard(block.standard);
      return (
        <div className="flex flex-col gap-3">
          <StepHeading>{title}</StepHeading>
          <MethodSteps steps={steps} />
          <p className="border-t border-line pt-2 text-lg text-ink-muted">
            <span className="font-medium text-ink">Bars vary.</span> {varies}
          </p>
        </div>
      );
    }
    case "tools":
      return (
        <div className="flex flex-col gap-2">
          <StepHeading>The tools</StepHeading>
          <PlainList
            items={block.tools.map((id) => {
              const tool = getTool(id);
              return {
                key: id,
                title: tool.name,
                text: tool.summary,
                lead: <ToolIcon tool={id} size={40} />,
              };
            })}
          />
        </div>
      );
    case "glasses":
      return (
        <div className="flex flex-col gap-2">
          <StepHeading>The glasses</StepHeading>
          <PlainList
            items={block.items.map(({ glass, use }) => ({
              key: glass,
              title: glassLabels[glass],
              text: use,
              lead: <GlassIcon glass={glass} size={40} />,
            }))}
          />
        </div>
      );
  }
}

/** The lesson's picture, bleeding to the top of the screen. */
function LessonPicture({ course, lesson }: { course: Course; lesson: Lesson }) {
  const art = lessonArt(course, lesson);
  return (
    <div
      data-picture-top
      className="relative isolate h-[50svh] min-h-34 shrink-0 overflow-hidden"
      style={{ backgroundColor: toneVar(art.tone) }}
    >
      <img
        src={art.image}
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 size-full animate-settle object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-16"
        style={{ backgroundImage: "linear-gradient(to bottom, rgb(14 11 9 / 0.6), transparent)" }}
      />
    </div>
  );
}

function Finish({ course, lesson }: { course: Course; lesson: Lesson }) {
  const index = course.lessons.findIndex((l) => l.id === lesson.id);
  const drink = lesson.blocks.some((block) => block.kind === "cocktail");
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
      <Logo className="size-14 animate-shake" />
      <div className="flex flex-col items-center gap-1">
        <StepHeading size="xl">{lesson.title}</StepHeading>
        <p className="max-w-48 text-lg text-ink-muted">
          Lesson {index + 1} of {course.lessons.length} finished.
          {drink && " It's in your Daily Review now, so it stays with you."}
        </p>
      </div>
    </div>
  );
}

function FinishActions({ course, lesson }: { course: Course; lesson: Lesson }) {
  const next = nextLessonInCourse(course.id, lesson.id);
  const program = listProgramCourses();
  const place = program.findIndex((c) => c.id === course.id);
  // Optional courses, and the last one in the program, lead to their own exam.
  const nextCourse = place === -1 ? undefined : program[place + 1];
  const to = next
    ? { href: `/learn/${course.id}/${next.id}`, label: `Next: ${next.title}` }
    : nextCourse
      ? { href: `/learn/${nextCourse.id}`, label: `Next course: ${nextCourse.title}` }
      : { href: `/learn/${course.id}/exam`, label: `${course.title} exam` };
  return (
    <div className="flex flex-col gap-1">
      <Button size="xl" fullWidth asChild>
        <Link to={to.href} viewTransition>
          {to.label}
        </Link>
      </Button>
      <Button size="lg" variant="ghost" fullWidth asChild>
        <Link to={`/learn/${course.id}`} data-nav="back" viewTransition>
          Back to {course.title}
        </Link>
      </Button>
    </div>
  );
}

/**
 * Plays a lesson one step at a time: an idea, the recipe, then each question
 * on its own. A question must be answered correctly to move on, with as many
 * tries as it takes. The lesson is saved on the device once they all are, and
 * leaving partway keeps the student's place.
 */
export function LessonPlayer({ course, lesson }: { course: Course; lesson: Lesson }) {
  const place = useLessonPlace(course.id, lesson.id);
  // Read once, in a few milliseconds; the background is already the page's.
  if (place === "loading") return <div className="min-h-dvh" />;
  return <Player course={course} lesson={lesson} place={place} />;
}

function Player({
  course,
  lesson,
  place,
}: {
  course: Course;
  lesson: Lesson;
  place: LessonPlace | undefined;
}) {
  const { units } = useUnits();
  const { complete, savePlace, clearPlace } = useLessonActions();
  const steps = useMemo(() => lessonSteps(course, lesson, units), [course, lesson, units]);
  const [position, setPosition] = useState(() =>
    Math.max(
      0,
      steps.findIndex((s) => s.key === place?.stepKey),
    ),
  );
  const [direction, setDirection] = useState<"forward" | "back">();
  const [solved, setSolved] = useState<ReadonlySet<string>>(() => new Set(place?.solved));
  const [wrong, setWrong] = useState<ReadonlyMap<string, ReadonlySet<number>>>(new Map());

  const index = Math.min(position, steps.length - 1);
  const step = steps[index];
  const stepKey = step?.key;
  const finished = steps.filter(isTask).every((task) => solved.has(task.key));

  useEffect(() => {
    if (finished) complete(course.id, lesson.id);
  }, [finished, complete, course.id, lesson.id]);

  useEffect(() => {
    if (stepKey === undefined || index === 0) return;
    if (finished) clearPlace(course.id, lesson.id);
    else savePlace(course.id, lesson.id, stepKey, [...solved]);
  }, [index, stepKey, solved, finished, savePlace, clearPlace, course.id, lesson.id]);

  const solve = useCallback((key: string) => {
    successFeedback();
    setSolved((current) => new Set([...current, key]));
  }, []);

  if (!step) return null;

  const go = (by: 1 | -1) => {
    selectFeedback();
    setDirection(by === 1 ? "forward" : "back");
    setPosition(Math.max(0, Math.min(steps.length - 1, index + by)));
  };

  const picks = wrong.get(step.key) ?? NO_PICKS;
  const isSolved = solved.has(step.key);

  function pick(option: number) {
    if (step?.kind !== "question") return;
    if (option === step.question.answer) {
      solve(step.key);
    } else {
      errorFeedback();
      setWrong((current) => new Map(current).set(step.key, new Set([...picks, option])));
    }
  }

  const previous = index > 0 && (
    <IconButton
      label="Previous step"
      onClick={() => go(-1)}
      icon={<ArrowLeft aria-hidden size={22} strokeWidth={ICON_STROKE} />}
      className="size-7 rounded-lg"
    />
  );

  return (
    <StepScreen
      close={{
        to: `/learn/${course.id}`,
        label: `Leave the lesson and go back to ${course.title}`,
      }}
      progress={{ label: "Lesson progress", value: index, max: steps.length - 1 }}
      stepKey={step.key}
      direction={direction}
      {...(step.kind === "intro"
        ? { picture: <LessonPicture course={course} lesson={lesson} /> }
        : {})}
    >
      {step.kind === "scenario" ? (
        <ScenarioPlayer
          scenario={step.scenario}
          solved={isSolved}
          previous={previous}
          onPassed={() => solve(step.key)}
          onContinue={() => go(1)}
        />
      ) : (
        <>
          <StepBody
            step={step}
            course={course}
            lesson={lesson}
            picks={picks}
            solved={isSolved}
            onPick={pick}
          />
          {step.kind === "finish" ? (
            <StepFooter>
              <FinishActions course={course} lesson={lesson} />
            </StepFooter>
          ) : (
            <StepFooter
              {...(step.kind === "question" && isSolved
                ? {
                    tone: "success",
                    feedback: { title: "Correct", text: step.question.explanation },
                  }
                : picks.size > 0
                  ? {
                      tone: "danger",
                      feedback: { key: picks.size, title: "Not quite. Try another answer." },
                    }
                  : {})}
            >
              <div className="flex gap-1">
                {previous}
                <Button
                  size="xl"
                  className="flex-1"
                  disabled={isTask(step) && !isSolved}
                  onClick={() => go(1)}
                >
                  {index === 0 ? "Start" : "Continue"}
                </Button>
              </div>
            </StepFooter>
          )}
        </>
      )}
    </StepScreen>
  );
}

function StepBody({
  step,
  course,
  lesson,
  picks,
  solved,
  onPick,
}: {
  step: Exclude<LessonStep, { kind: "scenario" }>;
  course: Course;
  lesson: Lesson;
  picks: ReadonlySet<number>;
  solved: boolean;
  onPick: (option: number) => void;
}) {
  switch (step.kind) {
    case "intro":
      return (
        <div className="flex flex-col gap-1.5">
          <StepHeading size="xl">{lesson.title}</StepHeading>
          <p className="text-heading-md leading-[1.5] text-ink-muted">
            {step.text ?? lesson.summary}
          </p>
        </div>
      );
    case "idea":
      return (
        <p
          data-step-heading
          tabIndex={-1}
          className="font-display-optical text-heading-lg leading-[1.45] text-ink outline-none sm:text-display-sm sm:leading-[1.4]"
        >
          {step.text}
        </p>
      );
    case "reading":
      return <Reading block={step.block} />;
    case "recipe":
      return (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <StepHeading>The recipe</StepHeading>
            <UnitsToggle />
          </div>
          <RecipeView cocktail={step.cocktail} />
        </div>
      );
    case "method":
      return (
        <div className="flex flex-col gap-3">
          <StepHeading>The method</StepHeading>
          <MethodSteps steps={step.cocktail.steps} />
          {step.cocktail.note !== undefined && (
            <p className="border-t border-line pt-2 text-lg text-ink-muted">{step.cocktail.note}</p>
          )}
        </div>
      );
    case "question":
      return (
        <div className="flex flex-col gap-3">
          <StepHeading id="step-question" size="sm">
            {step.question.prompt}
          </StepHeading>
          <AnswerList
            labelledBy="step-question"
            options={step.question.options}
            answer={step.question.answer}
            wrong={picks}
            solved={solved}
            onPick={onPick}
          />
        </div>
      );
    case "finish":
      return <Finish course={course} lesson={lesson} />;
  }
}
