import { useEffect, useState } from "react";
import { Link } from "react-router";

import {
  AnswerMark,
  Button,
  CountUp,
  Medal,
  ResultHeader,
  StepFooter,
  StepHeading,
  StepScreen,
} from "~/design-system";
import { useUnits } from "~/features/library/hooks/use-units";
import type { ReviewCardRecord } from "~/lib/db/records";
import { selectFeedback, tapFeedback } from "~/lib/native";

import { reviewRepository } from "../repositories/review-repository";
import { buildQueue, startOfDay } from "../services/cards";
import { formatInterval, previewDue, REVIEW_GRADES, type ReviewGrade } from "../services/scheduler";
import { ReviewCard } from "./review-card";

/** Cards due again within this window come back in the same session. */
const RELEARN_WINDOW_MS = 20 * 60_000;

/** True when a card is due again soon enough to come back in this session. */
function dueSoon(card: ReviewCardRecord): boolean {
  return new Date(card.due).getTime() - Date.now() < RELEARN_WINDOW_MS;
}

/** The grade buttons' labels: how long until the card comes back for each grade. */
function intervalLabels(card: ReviewCardRecord): Record<ReviewGrade, string> {
  const now = new Date();
  const due = previewDue(card.scheduler, now);
  return {
    again: formatInterval(now, due.again),
    hard: formatInterval(now, due.hard),
    good: formatInterval(now, due.good),
    easy: formatInterval(now, due.easy),
  };
}

const gradeLabels: Record<ReviewGrade, string> = {
  again: "Again",
  hard: "Hard",
  good: "Good",
  easy: "Easy",
};

const close = { to: "/practice", label: "Back to Practice" };

function Session({ initial }: { initial: ReviewCardRecord[] }) {
  const { units } = useUnits();
  const [queue, setQueue] = useState(initial);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(0);
  const [busy, setBusy] = useState(false);
  const current = queue[0];

  if (!current) {
    return (
      <StepScreen close={close} stepKey="done" direction={done > 0 ? "forward" : undefined}>
        <div className="flex flex-1 flex-col justify-center">
          <ResultHeader
            mark={
              <Medal>
                <AnswerMark kind="right" size={44} className="text-canvas" />
              </Medal>
            }
            score={<CountUp value={done} />}
            title={done === 1 ? "card reviewed" : "cards reviewed"}
          >
            You're done for today. Each one comes back just before you'd forget it.
          </ResultHeader>
        </div>
        <StepFooter>
          <Button size="xl" fullWidth asChild>
            <Link to="/practice" data-nav="back" viewTransition>
              Back to Practice
            </Link>
          </Button>
        </StepFooter>
      </StepScreen>
    );
  }

  const intervals = intervalLabels(current);

  async function grade(value: ReviewGrade) {
    if (!current || busy) return;
    setBusy(true);
    tapFeedback();
    const updated = await reviewRepository.grade(current.id, value);
    const rest = queue.slice(1);
    const again = updated !== undefined && dueSoon(updated);
    setQueue(again ? [...rest, updated] : rest);
    setDone((count) => count + 1);
    setRevealed(false);
    setBusy(false);
  }

  return (
    <StepScreen
      close={close}
      progress={{
        label: `${String(done)} reviewed, ${String(queue.length)} to go`,
        value: done,
        max: done + queue.length,
      }}
      stepKey={`${current.id}-${String(done)}`}
      direction={done > 0 ? "forward" : undefined}
    >
      <ReviewCard
        cocktailId={current.cocktailId}
        facet={current.facet}
        revealed={revealed}
        units={units}
      />
      <StepFooter>
        {revealed ? (
          <div className="flex flex-col gap-1.5">
            <p id="grade-help" className="text-base text-ink-muted">
              How well did you know it?
            </p>
            <div role="group" aria-describedby="grade-help" className="grid grid-cols-4 gap-1">
              {REVIEW_GRADES.map((value) => (
                <Button
                  key={value}
                  size="stack"
                  variant={value === "good" ? "primary" : "secondary"}
                  disabled={busy}
                  onClick={() => void grade(value)}
                >
                  <span>{gradeLabels[value]}</span>
                  <span className="text-sm font-normal opacity-80">{intervals[value]}</span>
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <Button
            size="xl"
            fullWidth
            onClick={() => {
              selectFeedback();
              setRevealed(true);
            }}
          >
            Show answer
          </Button>
        )}
      </StepFooter>
    </StepScreen>
  );
}

type Snapshot = { cards: ReviewCardRecord[]; drinks: number };

/** Loads today's queue once: grading mid-session must not reshuffle the cards under the student. */
async function loadSnapshot(): Promise<Snapshot> {
  await reviewRepository.syncFromLessons();
  const now = new Date();
  const [cards, today] = await Promise.all([
    reviewRepository.list(),
    reviewRepository.reviewedSince(startOfDay(now)),
  ]);
  return {
    cards: buildQueue(cards, now, today.newCards).cards,
    drinks: new Set(cards.map((card) => card.cocktailId)).size,
  };
}

/** A single message with one way on. */
function Notice({
  title,
  children,
  action,
}: {
  title: string;
  children: string;
  action: { to: string; label: string };
}) {
  return (
    <StepScreen close={close} stepKey="notice">
      <div className="flex flex-1 flex-col justify-center gap-1.5">
        <StepHeading size="xl">{title}</StepHeading>
        <p className="text-heading-md leading-[1.5] text-ink-muted">{children}</p>
      </div>
      <StepFooter>
        <Button size="xl" fullWidth asChild>
          <Link to={action.to} viewTransition>
            {action.label}
          </Link>
        </Button>
      </StepFooter>
    </StepScreen>
  );
}

/** Daily Review: today's queue, snapshotted when the session starts. */
export function ReviewSession() {
  const [snapshot, setSnapshot] = useState<Snapshot | "error" | null>(null);

  useEffect(() => {
    let active = true;
    loadSnapshot().then(
      (loaded) => active && setSnapshot(loaded),
      () => active && setSnapshot("error"),
    );
    return () => {
      active = false;
    };
  }, []);

  if (snapshot === null) {
    return (
      <StepScreen close={close} stepKey="loading">
        {null}
      </StepScreen>
    );
  }
  if (snapshot === "error") {
    return (
      <Notice title="Cards not loaded" action={{ to: "/practice", label: "Back to Practice" }}>
        Your review cards couldn't be loaded. Close and reopen the app to try again.
      </Notice>
    );
  }
  if (snapshot.drinks === 0) {
    return (
      <Notice
        title="Nothing to review yet"
        action={{ to: "/learn/sours", label: "Start with Sours" }}
      >
        Finish a drink lesson, or add a drink from the Library, and its cards appear here.
      </Notice>
    );
  }
  if (snapshot.cards.length === 0) {
    return (
      <Notice title="Nothing due today" action={{ to: "/practice", label: "Back to Practice" }}>
        You're up to date. Each card comes back just before you'd forget it.
      </Notice>
    );
  }
  return <Session initial={snapshot.cards} />;
}
