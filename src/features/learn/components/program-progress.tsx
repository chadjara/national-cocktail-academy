import { listCourses } from "~/content/curriculum";
import { ProgressLine } from "~/design-system";

import { useExamStatuses } from "../hooks/use-exams";
import { useProgress } from "../hooks/use-progress";
import { passedExamIds } from "../services/exam-status";
import { courseProgress } from "../services/progress";

/** How far along the whole program is: one line and one sentence. */
export function ProgramProgress() {
  const progress = useProgress();
  const exams = useExamStatuses();
  if (progress.status !== "ready" || exams.status !== "ready") return <div className="h-9" />;

  const courses = listCourses();
  const lessons = courses.reduce(
    (sum, course) => {
      const { done, total } = courseProgress(course, progress.data);
      return { done: sum.done + done, total: sum.total + total };
    },
    { done: 0, total: 0 },
  );
  const passed = passedExamIds(exams);
  const examsDone = courses.filter((course) => passed.has(course.id)).length;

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
        {lessons.done} of {lessons.total} lessons, {examsDone} of {courses.length} exams
      </p>
    </section>
  );
}
