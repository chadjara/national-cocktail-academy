import { Calculator, Droplets, Timer, Wine, type LucideIcon } from "lucide-react";
import { Link } from "react-router";

import { listProgramCourses } from "~/content/curriculum";
import { Button, Disclosure, Heading, ICON_STROKE, Row, RowList, Skeleton } from "~/design-system";
import { useExamStatuses } from "~/features/learn/hooks/use-exams";
import { useProgress } from "~/features/learn/hooks/use-progress";
import { passedExamIds } from "~/features/learn/services/exam-status";
import { lessonsLeft, programProgress } from "~/features/learn/services/progress";

import { useCapstoneStatus } from "../hooks/use-capstone";
import { useReviewSummary } from "../hooks/use-review";
import { useRuns } from "../hooks/use-runs";

/** The day's review, first and largest: how many cards, and one button. */
function ReviewLead() {
  const summary = useReviewSummary();
  if (summary.status === "loading") return <Skeleton className="h-26" />;
  if (summary.status === "error") return null;
  const { dueCount, newCount, drinks, reviewedToday } = summary.data;
  const waiting = dueCount + newCount;

  return (
    <section
      aria-labelledby="review-heading"
      className="flex flex-col gap-2.5 rounded-xl bg-surface p-3"
    >
      <div className="flex flex-col gap-0.5">
        <Heading as="h2" size="lg" id="review-heading">
          Daily Review
        </Heading>
        {waiting > 0 ? (
          <p className="flex items-baseline gap-1 text-lg text-ink-muted">
            <span className="font-display-optical text-display-xl text-ink tabular">{waiting}</span>
            {waiting === 1 ? "card to review" : "cards to review"}
          </p>
        ) : (
          <p className="text-lg text-ink-muted">
            {drinks === 0
              ? "Finish a drink lesson and its recipe comes back here, just before you'd forget it."
              : reviewedToday > 0
                ? `All done for today. ${String(reviewedToday)} reviewed.`
                : "Nothing due today."}
          </p>
        )}
      </div>
      {waiting > 0 ? (
        <Button size="xl" asChild>
          <Link to="/practice/review" viewTransition>
            Start review
          </Link>
        </Button>
      ) : (
        drinks === 0 && (
          <Button size="xl" variant="secondary" asChild>
            <Link to="/learn/sours" viewTransition>
              Start with Sours
            </Link>
          </Button>
        )
      )}
    </section>
  );
}

function RowIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="inline-flex size-5.5 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent-text">
      <Icon aria-hidden size={22} strokeWidth={ICON_STROKE} />
    </span>
  );
}

function Drills() {
  const speed = useRuns("speed-round");
  const pour = useRuns("pour-timing");
  const math = useRuns("bar-math");
  const sim = useCapstoneStatus();
  const best = (stats: typeof speed) => {
    const run = stats.status === "ready" ? stats.data.best : undefined;
    return run && `Best ${String(run.score)} of ${String(run.total)}`;
  };
  const simBest = sim.status === "ready" ? sim.data.best : undefined;

  return (
    <section aria-labelledby="drills-heading" className="flex flex-col gap-0.5">
      <Heading as="h2" size="lg" id="drills-heading">
        Drills
      </Heading>
      <RowList labelledBy="drills-heading">
        <Row
          to="/practice/speed-round"
          leading={<RowIcon icon={Timer} />}
          title="Speed Round"
          detail={best(speed) ?? "Five drinks from memory"}
        />
        <Row
          to="/capstone"
          leading={<RowIcon icon={Wine} />}
          title="Service Sim"
          detail={
            simBest
              ? `Best ${String(Math.round((simBest.score / simBest.total) * 100))}%`
              : "A full shift, with guests"
          }
        />
        <Row
          to="/practice/pour"
          leading={<RowIcon icon={Droplets} />}
          title="Pour Trainer"
          detail={best(pour) ?? "Find a steady count"}
        />
        <Row
          to="/practice/math"
          leading={<RowIcon icon={Calculator} />}
          title="Bar Math"
          detail={best(math) ?? "Pour cost, pricing and batches"}
        />
      </RowList>
    </section>
  );
}

function ProgressSummary() {
  const progress = useProgress();
  const review = useReviewSummary();
  const exams = useExamStatuses();
  if (progress.status !== "ready") return null;
  const courses = listProgramCourses();
  const passed = passedExamIds(exams);
  const program = programProgress(courses, progress.data, passed);
  const finishedCourses = courses.filter(
    (course) => passed.has(course.id) || lessonsLeft(course, progress.data).length === 0,
  ).length;
  const stats = [
    {
      label: "Lessons finished",
      value: `${String(program.lessons.done)} of ${String(program.lessons.total)}`,
    },
    {
      label: "Courses with every lesson done",
      value: `${String(finishedCourses)} of ${String(courses.length)}`,
    },
    {
      label: "Exams passed",
      value: `${String(program.exams.done)} of ${String(program.exams.total)}`,
    },
    {
      label: "Drinks in review",
      value: review.status === "ready" ? String(review.data.drinks) : "–",
    },
  ];
  return (
    <div className="border-t border-line">
      <Disclosure title="Your progress">
        <dl className="flex flex-col gap-1">
          {stats.map((stat) => (
            <div key={stat.label} className="flex justify-between gap-2">
              <dt>{stat.label}</dt>
              <dd className="font-medium text-ink tabular">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Disclosure>
    </div>
  );
}

export function PracticeHome() {
  return (
    <div className="flex flex-col gap-4">
      <ReviewLead />
      <Drills />
      <ProgressSummary />
    </div>
  );
}
