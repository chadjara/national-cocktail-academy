import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

import { ICON_STROKE } from "~/design-system";

import { useReviewSummary } from "../hooks/use-review";

/** On Today, only when there's something to review. */
export function TodayReview() {
  const summary = useReviewSummary();
  if (summary.status !== "ready") return null;
  const waiting = summary.data.dueCount + summary.data.newCount;
  if (waiting === 0) return null;
  return (
    <Link
      to="/practice/review"
      viewTransition
      className="flex min-h-8 press-soft items-center gap-2 rounded-lg"
    >
      <span className="w-6 font-display-optical text-display-md text-accent-text tabular">
        {waiting}
      </span>
      <span className="flex flex-1 flex-col">
        <span className="text-lg font-medium text-ink">Daily Review</span>
        <span className="text-base text-ink-muted">
          {waiting === 1 ? "One card due today" : "Cards due today"}
        </span>
      </span>
      <ChevronRight aria-hidden size={22} strokeWidth={ICON_STROKE} className="text-ink-subtle" />
    </Link>
  );
}
