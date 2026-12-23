import { Link } from "react-router";

import { appConfig } from "~/config/app.config";
import type { Course } from "~/content/curriculum";
import { AnswerMark, Button, Heading } from "~/design-system";

import type { ExamStatus } from "../hooks/use-exams";
import { examUnlock } from "../services/exam";
import type { Progress } from "../services/progress";

/** The exam's state on a course page: locked, ready, or passed. */
export function CourseExam({
  course,
  progress,
  status,
}: {
  course: Course;
  progress: Progress;
  status: ExamStatus | undefined;
}) {
  const { unlocked, remaining } = examUnlock(course, progress, status?.passed);
  const best = status?.best && Math.round((status.best.score / status.best.total) * 100);
  const passMark = `${String(appConfig.assessment.passMarkPercent)}%`;

  return (
    <section
      aria-labelledby="exam-heading"
      className="flex flex-col gap-2 rounded-xl bg-surface p-3"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <Heading as="h2" size="lg" id="exam-heading">
            Course exam
          </Heading>
          <p className="text-base text-ink-muted">
            {!unlocked
              ? `Opens after ${String(remaining.length)} more ${remaining.length === 1 ? "lesson" : "lessons"}.`
              : status?.credited
                ? "Passed, thanks to the exams you'd already taken."
                : status?.passed
                  ? `Passed. Your best is ${String(best)}%.`
                  : best !== undefined
                    ? `Your best is ${String(best)}%. You need ${passMark}.`
                    : `Ten questions. You need ${passMark}.`}
          </p>
        </div>
        {status?.passed && <AnswerMark kind="right" size={28} />}
      </div>
      {unlocked && (
        <Button size="xl" asChild variant={status?.passed ? "secondary" : "primary"}>
          <Link to={`/learn/${course.id}/exam`} viewTransition>
            {status?.passed ? "Take it again" : "Take the exam"}
          </Link>
        </Button>
      )}
    </section>
  );
}
