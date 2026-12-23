import { useMemo, useState } from "react";
import { Link } from "react-router";

import type { GuestMoment } from "~/content/service-sim";
import {
  AnswerMark,
  Button,
  CountUp,
  Disclosure,
  JudgedList,
  Medal,
  ResultHeader,
  StepFooter,
  StepHeading,
  StepScreen,
} from "~/design-system";
import { judge, outcomeFeedback } from "~/features/learn/services/outcomes";
import { useUnits } from "~/features/library/hooks/use-units";
import { useLiveQuery } from "~/lib/db/use-live-query";
import { errorFeedback, selectFeedback, successFeedback, tapFeedback } from "~/lib/native";

import { useCapstoneStatus, useSaveCapstone } from "../hooks/use-capstone";
import { reviewRepository } from "../repositories/review-repository";
import {
  makeShift,
  PASS_PERCENT,
  POINTS_PER_MOMENT,
  scoreShift,
  SHIFT_MOMENTS,
  SHIFT_TICKETS,
  type EventResult,
  type ShiftScore,
} from "../services/service-sim";
import {
  formatDuration,
  POINTS_PER_TICKET,
  scoreTicket,
  type TicketAnswer,
  type TicketScore,
} from "../services/speed-round";
import { DrillIntro } from "./drill-intro";
import { Clock, TicketBuilder, TicketResult } from "./ticket-builder";

const close = { to: "/learn", label: "Leave the shift" };

type Phase =
  | { kind: "ready" }
  | { kind: "working"; startedAt: number }
  | { kind: "feedback" }
  | { kind: "finished"; score: ShiftScore };

type Outcome =
  | { kind: "ticket"; answer: TicketAnswer; score: TicketScore }
  | { kind: "moment"; choice: GuestMoment["choices"][number] };

/**
 * The capstone: a simulated shift of eight tickets with four guest moments
 * between them. The clock runs and your time is kept, but you pass on accuracy
 * (80%+) with no unsafe call.
 */
export function ServiceSim() {
  const { units } = useUnits();
  const learned = useLiveQuery(async () => [...(await reviewRepository.enrolledCocktailIds())], []);
  const status = useCapstoneStatus();
  const save = useSaveCapstone();

  const [seed, setSeed] = useState<string | null>(null);
  const events = useMemo(
    () =>
      seed === null ? [] : makeShift(learned.status === "ready" ? learned.data : [], units, seed),
    // A shift is dealt once per seed; changing units mid-shift must not redeal it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [seed],
  );
  const [phase, setPhase] = useState<Phase>({ kind: "ready" });
  const [index, setIndex] = useState(0);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [banked, setBanked] = useState(0);
  const event = events[index];

  function start() {
    tapFeedback();
    setSeed(String(Date.now()));
    setIndex(0);
    setOutcomes([]);
    setBanked(0);
    setPhase({ kind: "working", startedAt: Date.now() });
  }

  function record(outcome: Outcome) {
    if (phase.kind !== "working") return;
    setBanked((ms) => ms + Date.now() - phase.startedAt);
    setOutcomes((list) => [...list, outcome]);
    if (outcome.kind === "moment" && outcome.choice.outcome === "unsafe") errorFeedback();
    else selectFeedback();
    setPhase({ kind: "feedback" });
  }

  function next() {
    if (index + 1 < events.length) {
      setIndex(index + 1);
      setPhase({ kind: "working", startedAt: Date.now() });
      return;
    }
    const results: EventResult[] = outcomes.map((o) =>
      o.kind === "ticket"
        ? { kind: "ticket", points: o.score.points }
        : { kind: "moment", outcome: o.choice.outcome },
    );
    const score = scoreShift(events, results);
    if (score.passed) successFeedback();
    else tapFeedback();
    void save({ ...score, durationMs: Math.round(banked), finishedAt: new Date().toISOString() });
    setPhase({ kind: "finished", score });
  }

  if (phase.kind === "ready") {
    const best = status.status === "ready" ? status.data.best : undefined;
    const passed = status.status === "ready" && status.data.passed;
    return (
      <StepScreen close={{ to: "/learn", label: "Back to Learn" }} stepKey="intro">
        <DrillIntro
          title="Service Sim"
          best={
            best &&
            `${passed ? "Already passed. " : ""}Your best is ${String(Math.round((best.score / best.total) * 100))}% in ${formatDuration(best.durationMs)}.`
          }
        >
          A full shift: {SHIFT_TICKETS} drinks from memory, and {SHIFT_MOMENTS} guests who need the
          right call. You need {PASS_PERCENT}% and no unsafe calls. Accuracy counts, not speed.
        </DrillIntro>
        <StepFooter>
          <Button size="xl" fullWidth onClick={start} disabled={learned.status === "loading"}>
            Start the shift
          </Button>
        </StepFooter>
      </StepScreen>
    );
  }

  if (phase.kind === "finished") {
    const { score } = phase;
    return (
      <StepScreen
        close={{ to: "/learn", label: "Back to Learn" }}
        stepKey="finished"
        direction="forward"
      >
        <ResultHeader
          mark={
            score.passed && (
              <Medal>
                <AnswerMark kind="right" size={44} className="text-canvas" />
              </Medal>
            )
          }
          score={<CountUp value={score.percent} suffix="%" />}
          title={score.passed ? "Service Sim passed" : "Not passed yet"}
        >
          {score.passed
            ? `${String(score.score)} of ${String(score.total)} points in ${formatDuration(banked)}.`
            : score.unsafe
              ? "One call with a guest was unsafe. A shift with an unsafe call doesn't pass, whatever the score."
              : `You need ${String(PASS_PERCENT)}%. Go over the drinks you missed, then run another shift.`}
        </ResultHeader>
        <div className="border-t border-line">
          <Disclosure title="Your shift, start to finish">
            <ol aria-label="Your shift" className="flex flex-col gap-1.5">
              {events.map((e, i) => {
                const outcome = outcomes[i];
                const right =
                  outcome?.kind === "ticket"
                    ? outcome.score.points === POINTS_PER_TICKET
                    : outcome?.kind === "moment" && outcome.choice.outcome === "best";
                return (
                  <li key={i} className="flex items-center gap-1.5">
                    <AnswerMark kind={right ? "right" : "wrong"} size={20} />
                    <span className="flex-1 text-ink">
                      {e.kind === "ticket" ? e.ticket.name : "A guest who needed you"}
                    </span>
                    <span className="tabular">
                      {outcome?.kind === "ticket"
                        ? `${String(outcome.score.points)} of ${String(POINTS_PER_TICKET)}`
                        : outcome?.choice.outcome === "unsafe"
                          ? "Unsafe"
                          : `${outcome?.choice.outcome === "best" ? "2" : "1"} of ${String(POINTS_PER_MOMENT)}`}
                    </span>
                  </li>
                );
              })}
            </ol>
          </Disclosure>
        </div>
        <StepFooter>
          <div className="flex flex-col gap-1">
            {score.passed && (
              <Button size="xl" fullWidth asChild>
                <Link to="/certificate" viewTransition>
                  Your certificate
                </Link>
              </Button>
            )}
            <Button
              size={score.passed ? "lg" : "xl"}
              variant={score.passed ? "ghost" : "primary"}
              fullWidth
              onClick={start}
            >
              Work another shift
            </Button>
          </div>
        </StepFooter>
      </StepScreen>
    );
  }

  if (!event) return null;
  const outcome = outcomes[index];
  const nextButton = (
    <Button size="xl" fullWidth disabled={phase.kind !== "feedback"} onClick={next}>
      {index + 1 < events.length ? "Next" : "End the shift"}
    </Button>
  );

  let step;
  if (event.kind === "ticket") {
    step =
      phase.kind === "feedback" && outcome?.kind === "ticket" ? (
        <>
          <TicketResult ticket={event.ticket} answer={outcome.answer} score={outcome.score} />
          <StepFooter>{nextButton}</StepFooter>
        </>
      ) : (
        <TicketBuilder
          ticket={event.ticket}
          onSubmit={(answer) =>
            record({ kind: "ticket", answer, score: scoreTicket(event.ticket, answer) })
          }
        />
      );
  } else {
    const { choices, situation } = event.moment;
    const choice = outcome?.kind === "moment" ? outcome.choice : undefined;
    step = (
      <div className="flex flex-col gap-3">
        <StepHeading id="moment" size="sm">
          {situation}
        </StepHeading>
        <p className="text-base font-medium text-ink-muted">What do you do?</p>
        <JudgedList
          labelledBy="moment"
          choices={judge(choices)}
          picked={choice && choices.indexOf(choice)}
          onPick={(i) => {
            const picked = choices[i];
            if (picked) record({ kind: "moment", choice: picked });
          }}
        />
        <StepFooter
          {...(choice
            ? {
                tone: outcomeFeedback[choice.outcome].tone,
                feedback: { title: outcomeFeedback[choice.outcome].title, text: choice.feedback },
              }
            : {})}
        >
          {nextButton}
        </StepFooter>
      </div>
    );
  }

  return (
    <StepScreen
      close={close}
      progress={{
        label: `Shift: ${String(index + 1)} of ${String(events.length)}`,
        value: index + (phase.kind === "feedback" ? 1 : 0),
        max: events.length,
      }}
      meta={
        phase.kind === "working" ? (
          <Clock startedAt={phase.startedAt} banked={banked} />
        ) : (
          formatDuration(banked)
        )
      }
      // A guest moment keeps its screen when it's answered; a ticket turns to its result.
      stepKey={event.kind === "ticket" ? `${String(index)}-${phase.kind}` : String(index)}
      direction="forward"
    >
      {step}
    </StepScreen>
  );
}
