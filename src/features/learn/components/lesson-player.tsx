import { ArrowLeft, Check } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";

import {
  getTool,
  listCourses,
  nextLessonInCourse,
  type Course,
  type Lesson,
} from "~/content/curriculum";
import { glassLabels } from "~/content/taxonomy";
import {
  AnswerList,
  Button,
  DrinkIllustration,
  GlassIcon,
  ICON_STROKE,
  IconButton,
  MethodSteps,
  StepScreen,
  ToolIcon,
  cn,
  toneVar,
} from "~/design-system";
import { RecipeView, UnitsToggle } from "~/features/library/components/recipe-view";
import { useUnits } from "~/features/library/hooks/use-units";
import { drinkArt } from "~/features/library/services/drink-art";
import { errorFeedback, selectFeedback, successFeedback } from "~/lib/native";

import { useLessonActions } from "../hooks/use-progress";
import { lessonArt } from "../services/lesson-art";
import { isTask, lessonSteps, type LessonStep } from "../services/lesson-steps";
import { ScenarioPlayer } from "./scenario-player";

const NO_PICKS: ReadonlySet<number> = new Set();

/** A step's heading. Takes focus when the step arrives, so VoiceOver starts there. */
function StepHeading({
  id,
  size = "md",
  children,
}: {
  id?: string;
  size?: "xl" | "md" | "sm";
  children: ReactNode;
}) {
  return (
    <h1
      id={id}
      data-step-heading
      tabIndex={-1}
      className={cn(
        "font-display-optical font-normal tracking-[-0.02em] text-ink outline-none",
        size === "xl" && "text-display-lg",
        size === "md" && "text-display-sm sm:text-display-md",
        size === "sm" && "text-heading-lg sm:text-display-sm",
      )}
    >
      {children}
    </h1>
  );
}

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
      className="relative isolate h-[50svh] min-h-34 shrink-0 overflow-hidden"
      style={{ backgroundColor: toneVar(art.tone) }}
    >
      {art.image !== undefined ? (
        <img
          src={art.image}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-10 size-full animate-settle object-cover"
        />
      ) : (
        art.cocktail && (
          <div className="absolute inset-0 -z-10 flex items-center justify-center pt-5">
            <DrinkIllustration art={drinkArt(art.cocktail)} className="h-[72%] text-on-image" />
          </div>
        )
      )}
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
      <span className="inline-flex size-10 animate-panel-up items-center justify-center rounded-full bg-success text-canvas">
        <Check aria-hidden size={40} strokeWidth={2} />
      </span>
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
  const courses = listCourses();
  const nextCourse = courses[courses.findIndex((c) => c.id === course.id) + 1];
  const to = next
    ? { href: `/learn/${course.id}/${next.id}`, label: `Next: ${next.title}` }
    : nextCourse
      ? { href: `/learn/${nextCourse.id}`, label: `Next course: ${nextCourse.title}` }
      : undefined;
  return (
    <div className="flex flex-col gap-1">
      {to && (
        <Button size="xl" fullWidth asChild>
          <Link to={to.href} viewTransition>
            {to.label}
          </Link>
        </Button>
      )}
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
 * tries as it takes. The lesson is saved on the device once they all are.
 */
export function LessonPlayer({ course, lesson }: { course: Course; lesson: Lesson }) {
  const { units } = useUnits();
  const { complete } = useLessonActions();
  const steps = useMemo(() => lessonSteps(course, lesson, units), [course, lesson, units]);
  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">();
  const [solved, setSolved] = useState<ReadonlySet<string>>(new Set());
  const [wrong, setWrong] = useState<ReadonlyMap<string, ReadonlySet<number>>>(new Map());
  const container = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const index = Math.min(position, steps.length - 1);
  const step = steps[index];
  const tasks = steps.filter(isTask);
  const finished = tasks.every((task) => solved.has(task.key));

  useEffect(() => {
    if (finished) complete(course.id, lesson.id);
  }, [finished, complete, course.id, lesson.id]);

  // Each step starts at its top, with focus on its heading.
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo(0, 0);
    container.current
      ?.querySelector<HTMLElement>("[data-step-heading]")
      ?.focus({ preventScroll: true });
  }, [index]);

  const go = (by: 1 | -1) => {
    selectFeedback();
    moved.current = true;
    setDirection(by === 1 ? "forward" : "back");
    setPosition(Math.max(0, Math.min(steps.length - 1, index + by)));
  };

  const solve = useCallback((key: string) => {
    setSolved((current) => new Set([...current, key]));
  }, []);

  if (!step) return null;

  const picks = wrong.get(step.key) ?? NO_PICKS;
  const isSolved = solved.has(step.key);
  const waiting = isTask(step) && !isSolved;
  const answered = step.kind === "question" && isSolved;

  function pick(option: number) {
    if (step?.kind !== "question") return;
    if (option === step.question.answer) {
      successFeedback();
      solve(step.key);
    } else {
      errorFeedback();
      setWrong((current) => new Map(current).set(step.key, new Set([...picks, option])));
    }
  }

  return (
    <div ref={container}>
      <StepScreen
        closeTo={`/learn/${course.id}`}
        closeLabel={`Leave the lesson and go back to ${course.title}`}
        progressLabel="Lesson progress"
        value={index}
        max={steps.length - 1}
        stepKey={step.key}
        direction={direction}
        {...(step.kind === "intro"
          ? { picture: <LessonPicture course={course} lesson={lesson} /> }
          : {})}
        footer={
          <div
            className={cn(
              answered ? "bg-success-subtle" : "bg-canvas",
              "transition-colors duration-(--duration-slow)",
            )}
          >
            <div className="mx-auto flex max-w-80 flex-col gap-2 px-2.5 pt-1.5 pb-[calc(env(safe-area-inset-bottom)+16px)]">
              <div role="status" aria-live="polite" className="empty:hidden">
                {answered && (
                  <div className="flex animate-panel-up flex-col gap-0.5 pt-1">
                    <p className="text-lg font-semibold text-success">Correct</p>
                    <p className="text-base text-ink">{step.question.explanation}</p>
                  </div>
                )}
                {step.kind === "question" && !isSolved && picks.size > 0 && (
                  <p key={picks.size} className="animate-panel-up text-lg font-medium text-danger">
                    Not quite. Try another answer.
                  </p>
                )}
              </div>
              {step.kind === "finish" ? (
                <FinishActions course={course} lesson={lesson} />
              ) : (
                <div className="flex gap-1">
                  {index > 0 && (
                    <IconButton
                      label="Previous step"
                      onClick={() => go(-1)}
                      icon={<ArrowLeft aria-hidden size={22} strokeWidth={ICON_STROKE} />}
                      className="size-7 rounded-lg"
                    />
                  )}
                  <Button size="xl" className="flex-1" disabled={waiting} onClick={() => go(1)}>
                    {index === 0 ? "Start" : "Continue"}
                  </Button>
                </div>
              )}
            </div>
          </div>
        }
      >
        <StepBody
          step={step}
          course={course}
          lesson={lesson}
          picks={picks}
          solved={isSolved}
          onPick={pick}
          onScenarioPassed={() => {
            successFeedback();
            solve(step.key);
          }}
        />
      </StepScreen>
    </div>
  );
}

function StepBody({
  step,
  course,
  lesson,
  picks,
  solved,
  onPick,
  onScenarioPassed,
}: {
  step: LessonStep;
  course: Course;
  lesson: Lesson;
  picks: ReadonlySet<number>;
  solved: boolean;
  onPick: (option: number) => void;
  onScenarioPassed: () => void;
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
    case "scenario":
      return (
        <ScenarioPlayer
          scenario={step.scenario}
          onFinish={(passed) => {
            if (passed) onScenarioPassed();
          }}
        />
      );
    case "finish":
      return <Finish course={course} lesson={lesson} />;
  }
}
