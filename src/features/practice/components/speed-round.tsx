import { useMemo, useState } from "react";
import { Link } from "react-router";

import {
  Button,
  CountUp,
  ResultHeader,
  Row,
  RowList,
  StepFooter,
  StepScreen,
} from "~/design-system";
import { useLiveQuery } from "~/lib/db/use-live-query";
import { selectFeedback, successFeedback, tapFeedback } from "~/lib/native";

import { useRecordRun, useRuns } from "../hooks/use-runs";
import { reviewRepository } from "../repositories/review-repository";
import {
  formatDuration,
  isBetterRun,
  makeRound,
  POINTS_PER_TICKET,
  scoreTicket,
  type TicketAnswer,
  type TicketScore,
} from "../services/speed-round";
import { DrillIntro } from "./drill-intro";
import { Clock, TicketBuilder, TicketResult } from "./ticket-builder";

type Phase =
  | { kind: "ready" }
  | { kind: "building"; startedAt: number }
  | { kind: "checked" }
  | { kind: "finished"; newBest: boolean };

const close = { to: "/practice", label: "Back to Practice" };

/**
 * Speed Round: five tickets, built from memory against the clock. Each ticket
 * is a short sequence (ingredients, then glass, ice, method and garnish); a
 * tap on an answer moves straight on, the way a bartender works down a build.
 */
export function SpeedRound() {
  const learned = useLiveQuery(async () => [...(await reviewRepository.enrolledCocktailIds())], []);
  const stats = useRuns("speed-round");
  const record = useRecordRun();

  const [seed, setSeed] = useState<string | null>(null);
  const tickets = useMemo(
    () => (seed === null ? [] : makeRound(learned.status === "ready" ? learned.data : [], seed)),
    // A round is dealt once per seed; a drink learned mid-round must not redeal it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [seed],
  );
  const [phase, setPhase] = useState<Phase>({ kind: "ready" });
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<{ answer: TicketAnswer; score: TicketScore }[]>([]);
  const [banked, setBanked] = useState(0);

  const ticket = tickets[index];
  const best = stats.status === "ready" ? stats.data.best : undefined;
  const totalPoints = results.reduce((sum, result) => sum + result.score.points, 0);
  const maxPoints = tickets.length * POINTS_PER_TICKET;

  function start() {
    tapFeedback();
    setSeed(String(Date.now()));
    setIndex(0);
    setResults([]);
    setBanked(0);
    setPhase({ kind: "building", startedAt: Date.now() });
  }

  function check(answer: TicketAnswer) {
    if (!ticket || phase.kind !== "building") return;
    const score = scoreTicket(ticket, answer);
    if (score.points === POINTS_PER_TICKET) successFeedback();
    else selectFeedback();
    setBanked((ms) => ms + Date.now() - phase.startedAt);
    setResults((list) => [...list, { answer, score }]);
    setPhase({ kind: "checked" });
  }

  function nextTicket() {
    if (index + 1 < tickets.length) {
      setIndex(index + 1);
      setPhase({ kind: "building", startedAt: Date.now() });
      return;
    }
    const run = { score: totalPoints, total: maxPoints, durationMs: banked };
    record({ kind: "speed-round", ...run });
    setPhase({ kind: "finished", newBest: isBetterRun(run, best) });
  }

  if (phase.kind === "ready") {
    return (
      <StepScreen close={close} stepKey="intro">
        <DrillIntro
          title="Speed Round"
          best={
            best &&
            `Your best is ${String(best.score)} of ${String(best.total)} in ${formatDuration(best.durationMs)}.`
          }
        >
          Five drinks, built from memory while the clock runs.
        </DrillIntro>
        <StepFooter>
          <Button size="xl" fullWidth onClick={start} disabled={learned.status === "loading"}>
            Start the clock
          </Button>
        </StepFooter>
      </StepScreen>
    );
  }

  if (phase.kind === "finished") {
    return (
      <StepScreen close={close} stepKey="finished" direction="forward">
        <ResultHeader
          score={
            <>
              <CountUp value={totalPoints} />
              <span className="text-display-sm text-ink-muted"> of {maxPoints}</span>
            </>
          }
          title={phase.newBest ? "New personal best" : "Round complete"}
        >
          In {formatDuration(banked)}.
        </ResultHeader>
        <RowList label="Tickets" className="pt-2">
          {tickets.map((t, i) => (
            <Row
              key={t.cocktailId}
              to={`/library/${t.cocktailId}`}
              title={t.name}
              value={`${String(results[i]?.score.points ?? 0)} of ${String(POINTS_PER_TICKET)}`}
            />
          ))}
        </RowList>
        <StepFooter>
          <div className="flex flex-col gap-1">
            <Button size="xl" fullWidth onClick={start}>
              Play again
            </Button>
            <Button size="lg" variant="ghost" fullWidth asChild>
              <Link to="/practice" data-nav="back" viewTransition>
                Back to Practice
              </Link>
            </Button>
          </div>
        </StepFooter>
      </StepScreen>
    );
  }

  if (!ticket) return null;
  const result = results[index];
  const checked = phase.kind === "checked";

  return (
    <StepScreen
      close={close}
      progress={{
        label: `Ticket ${String(index + 1)} of ${String(tickets.length)}`,
        value: index + (checked ? 1 : 0),
        max: tickets.length,
      }}
      meta={
        phase.kind === "building" ? (
          <Clock startedAt={phase.startedAt} banked={banked} />
        ) : (
          formatDuration(banked)
        )
      }
      stepKey={`${String(index)}-${phase.kind}`}
      direction="forward"
    >
      {checked && result ? (
        <>
          <TicketResult ticket={ticket} answer={result.answer} score={result.score} />
          <StepFooter>
            <Button size="xl" fullWidth onClick={nextTicket}>
              {index + 1 < tickets.length ? "Next ticket" : "See your score"}
            </Button>
          </StepFooter>
        </>
      ) : (
        <TicketBuilder ticket={ticket} onSubmit={check} />
      )}
    </StepScreen>
  );
}
