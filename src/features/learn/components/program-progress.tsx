import { listProgramCourses } from "~/content/curriculum";
import { ProgressLine } from "~/design-system";

import { useExamStatuses } from "../hooks/use-exams";
import { useProgress } from "../hooks/use-progress";
import { passedExamIds } from "../services/exam-status";
import { programProgress } from "../services/progress";

/** How far along the program is, leaving out the optional courses: one line and one sentence. */
export function ProgramProgress() {
  const progress = useProgress();
  const exams = useExamStatuses();
  if (progress.status !== "ready" || exams.status !== "ready") return <div className="h-9" />;

  const { lessons, exams: passed } = programProgress(
    listProgramCourses(),
    progress.data,
    passedExamIds(exams),
  );

  return (
    <section aria-labelledby="program-heading" className="flex flex-col gap-1.5">
      <h2 id="program-heading" className="text-lg font-medium text-ink">
        Your certificate
      </h2>
      <ProgressLine
        label={`${String(lessons.done)} of ${String(lessons.total)} lessons finished`}
        value={lessons.done}
        max={lessons.total}
        tone="brass"
      />
      <p className="text-base text-ink-muted">
        {lessons.done} of {lessons.total} lessons, {passed.done} of {passed.total} exams
      </p>
    </section>
  );
}
