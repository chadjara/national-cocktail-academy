import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

import type { Course } from "~/content/curriculum";
import {
  AnswerMark,
  BackLink,
  Button,
  Dialog,
  Heading,
  ICON_STROKE,
  ProgressLine,
  Stage,
  cn,
  useToast,
} from "~/design-system";

import { useExamStatuses } from "../hooks/use-exams";
import { useLessonActions, useProgress } from "../hooks/use-progress";
import { courseArt } from "../services/course-art";
import {
  courseProgress,
  emptyProgress,
  isLessonComplete,
  nextLessonIn,
} from "../services/progress";
import { CourseExam } from "./course-exam";

/** A course: what's next over its picture, then every lesson in order, then the exam. */
export function CourseView({ course }: { course: Course }) {
  const state = useProgress();
  const ready = state.status === "ready";
  const progress = ready ? state.data : emptyProgress;
  const { done, total } = courseProgress(course, progress);
  const next = nextLessonIn(course, progress);
  const { resetCourse } = useLessonActions();
  const exams = useExamStatuses();
  const { show } = useToast();
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <Stage
        {...courseArt(course)}
        height="short"
        top={
          <BackLink
            to="/learn"
            aria-label="All courses"
            className="-ml-0.5 inline-flex size-5.5 press items-center justify-center rounded-full bg-canvas/85 text-ink backdrop-blur-xl"
          >
            <ArrowLeft aria-hidden size={20} strokeWidth={ICON_STROKE} />
          </BackLink>
        }
      >
        <div className="flex flex-col gap-0.5">
          <h1 className="font-display-optical text-display-lg font-normal tracking-[-0.025em] text-on-image">
            {course.title}
          </h1>
          <p className="text-base text-on-image/85">{course.summary}</p>
        </div>
        {ready && done > 0 && (
          <ProgressLine
            label={`${String(done)} of ${String(total)} lessons complete`}
            value={done}
            max={total}
            tone="on-image"
          />
        )}
        {ready && next && (
          <Button variant="on-image" size="xl" asChild className="sm:self-start sm:px-6">
            <Link to={`/learn/${course.id}/${next.id}`} viewTransition>
              {done === 0 ? "Start the course" : "Continue"}
            </Link>
          </Button>
        )}
      </Stage>

      <section aria-labelledby="lessons-heading" className="flex flex-col gap-0.5 px-0.5">
        <Heading as="h2" size="lg" id="lessons-heading">
          {ready && done > 0
            ? `${String(done)} of ${String(total)} lessons`
            : `${String(total)} lessons`}
        </Heading>
        <ol aria-labelledby="lessons-heading" className="flex flex-col divide-y divide-line">
          {course.lessons.map((lesson, index) => {
            const complete = ready && isLessonComplete(progress, course.id, lesson.id);
            const isNext = ready && next?.id === lesson.id;
            return (
              <li key={lesson.id}>
                <Link
                  to={`/learn/${course.id}/${lesson.id}`}
                  viewTransition
                  className="flex min-h-8 press-soft items-center gap-2 py-1.5"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "w-3 shrink-0 font-display-optical text-heading-md tabular",
                      isNext ? "text-accent-text" : "text-ink-subtle",
                    )}
                  >
                    {index + 1}
                  </span>
                  <span
                    className={cn(
                      "min-w-0 flex-1 text-lg leading-snug",
                      isNext ? "font-semibold text-ink" : "text-ink",
                    )}
                  >
                    {lesson.title}
                    <span className="sr-only">
                      {complete ? " (complete)" : isNext ? " (up next)" : ""}
                    </span>
                  </span>
                  {complete && <AnswerMark kind="right" size={22} />}
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {ready && exams.status === "ready" && (
        <CourseExam course={course} progress={progress} status={exams.data.get(course.id)} />
      )}

      {ready && done > 0 && (
        <Button variant="ghost" className="-ml-0.5 self-start" onClick={() => setConfirming(true)}>
          Reset progress for this course
        </Button>
      )}

      <Dialog
        open={confirming}
        onOpenChange={setConfirming}
        title={`Reset ${course.title}?`}
        description="Every lesson in this course will be marked as not done. Other courses aren't affected."
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirming(false)}>
              Keep progress
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                resetCourse(course.id);
                setConfirming(false);
                show({ title: `${course.title} progress reset` });
              }}
            >
              Reset course
            </Button>
          </>
        }
      >
        {null}
      </Dialog>
    </div>
  );
}
