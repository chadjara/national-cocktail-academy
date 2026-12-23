import { Link } from "react-router";

import {
  courseGroupLabels,
  listCourses,
  listProgramCourses,
  type Course,
  type CourseGroup,
} from "~/content/curriculum";
import { scenePhotoSrc } from "~/content/photos";
import { AnswerMark, Heading, ProgressLine, cn, toneVar } from "~/design-system";
import { useCertificate } from "~/features/certificate/hooks/use-certificate";
import { useCapstoneStatus } from "~/features/practice/hooks/use-capstone";

import { useExamStatuses } from "../hooks/use-exams";
import { useProgress } from "../hooks/use-progress";
import { courseArt } from "../services/course-art";
import { passedExamIds } from "../services/exam-status";
import { courseProgress, emptyProgress, recommendNext } from "../services/progress";

type Stop = {
  to: string;
  title: string;
  detail: string;
  image: string;
  tone: Parameters<typeof toneVar>[0];
  state: "done" | "current" | "ahead";
  progress?: { value: number; max: number } | undefined;
};

/** One stop on the path: a picture, a name, and where the student stands. */
function PathStop({ stop, last }: { stop: Stop; last: boolean }) {
  const current = stop.state === "current";
  return (
    <li className="relative">
      {!last && (
        <span
          aria-hidden
          className={cn(
            "absolute top-6 -bottom-2 left-5 w-px large-text:hidden",
            stop.state === "done" ? "bg-success" : "bg-line-strong",
          )}
        />
      )}
      <Link
        to={stop.to}
        viewTransition
        className="relative flex min-h-12 press-soft items-center gap-2 py-1"
      >
        <span
          className={cn(
            "relative size-10 shrink-0 overflow-hidden rounded-xl large-text:size-6",
            current && "outline-2 outline-offset-2 outline-accent",
          )}
          style={{ backgroundColor: toneVar(stop.tone) }}
        >
          <img
            src={stop.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="font-display-optical text-heading-lg wrap-break-word hyphens-auto text-ink">
            {stop.title}
          </span>
          <span className={cn("text-base", current ? "text-accent-text" : "text-ink-muted")}>
            {stop.detail}
          </span>
          {stop.progress && (
            <ProgressLine
              label={`${stop.title}: ${stop.detail}`}
              {...stop.progress}
              className="mt-1 max-w-28"
            />
          )}
        </span>
        {stop.state === "done" && <AnswerMark kind="right" size={24} />}
      </Link>
    </li>
  );
}

function Path({
  id,
  title,
  summary,
  stops,
}: {
  id: string;
  title: string;
  summary?: string;
  stops: readonly Stop[];
}) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-1.5">
      <div className="flex flex-col gap-0.5">
        <Heading as="h2" size="lg" id={id}>
          {title}
        </Heading>
        {summary !== undefined && <p className="text-base text-ink-muted">{summary}</p>}
      </div>
      <ol aria-labelledby={id} className="flex flex-col">
        {stops.map((stop, index) => (
          <PathStop key={stop.to} stop={stop} last={index === stops.length - 1} />
        ))}
      </ol>
    </section>
  );
}

/**
 * The program as one path: Essentials, Core Cocktails, then the final shift and
 * the certificate. The optional courses come after it, set apart.
 */
export function CourseList() {
  const state = useProgress();
  const exams = useExamStatuses();
  const capstone = useCapstoneStatus();
  const { certificate } = useCertificate();
  const progress = state.status === "ready" ? state.data : emptyProgress;
  const passed = passedExamIds(exams);
  const ready = state.status === "ready" && exams.status === "ready";
  const next = ready ? recommendNext(listProgramCourses(), progress, passed) : undefined;

  function courseStop(course: Course): Stop {
    const { done, total } = courseProgress(course, progress);
    const { image, tone } = courseArt(course, "small");
    const base = { to: `/learn/${course.id}`, title: course.title, image, tone };
    const isNext = next?.course.id === course.id;
    if (passed.has(course.id)) return { ...base, detail: "Exam passed", state: "done" };
    if (done === total && ready) {
      return { ...base, detail: "Ready for the exam", state: isNext ? "current" : "ahead" };
    }
    if (done === 0) {
      return { ...base, detail: `${String(total)} lessons`, state: isNext ? "current" : "ahead" };
    }
    return {
      ...base,
      detail: `${String(done)} of ${String(total)} lessons`,
      state: isNext ? "current" : "ahead",
      progress: { value: done, max: total },
    };
  }

  const simPassed = capstone.status === "ready" && capstone.data.passed;
  const issued = certificate.status === "ready" && certificate.data !== undefined;
  const examsDone = ready && next === undefined;
  const finish: Stop[] = [
    {
      to: "/capstone",
      title: "Service Sim",
      detail: simPassed ? "Passed" : "A full shift, start to finish",
      image: scenePhotoSrc("practice", "small"),
      tone: "copper",
      state: simPassed ? "done" : examsDone ? "current" : "ahead",
    },
    {
      to: "/certificate",
      title: "Your certificate",
      detail: issued
        ? "Earned"
        : simPassed && examsDone
          ? "Ready for your name"
          : "Every exam, then the Service Sim",
      image: scenePhotoSrc("today", "small"),
      tone: "oxblood",
      state: issued ? "done" : simPassed && examsDone ? "current" : "ahead",
    },
  ];

  const group = (id: CourseGroup) => (
    <Path
      id={`group-${id}`}
      title={courseGroupLabels[id].label}
      summary={courseGroupLabels[id].summary}
      stops={listCourses()
        .filter((course) => course.group === id)
        .map(courseStop)}
    />
  );
  return (
    <div className="flex flex-col gap-5">
      {group("essentials")}
      {group("core")}
      <Path id="group-finish" title="The finish" stops={finish} />
      <div className="border-t border-line pt-4">{group("deeper")}</div>
    </div>
  );
}
