import { Hand } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

import {
  Button,
  CountUp,
  ICON_STROKE,
  MethodSteps,
  ResultHeader,
  StepFooter,
  StepHeading,
  StepScreen,
  cn,
} from "~/design-system";
import { useUnits } from "~/features/library/hooks/use-units";
import { seededRandom } from "~/lib/rng";
import { selectFeedback, tapFeedback } from "~/lib/native";

import { useRecordRun, useRuns } from "../hooks/use-runs";
import {
  calibrate,
  countsFor,
  describeError,
  formatPour,
  heldToOz,
  POUR_TARGETS_OZ,
  pourTargets,
  readingOptions,
  scorePour,
} from "../services/pour";
import { DrillIntro } from "./drill-intro";

const CALIBRATION_HOLDS = 3;

/** A large press-and-hold control that reports how long it was held, by touch, mouse or keyboard. */
function HoldButton({ label, onHold }: { label: string; onHold: (ms: number) => void }) {
  const startedAt = useRef<number | null>(null);
  const [holding, setHolding] = useState(false);

  function begin() {
    if (startedAt.current !== null) return;
    startedAt.current = performance.now();
    setHolding(true);
  }
  function end() {
    if (startedAt.current === null) return;
    const ms = performance.now() - startedAt.current;
    startedAt.current = null;
    setHolding(false);
    tapFeedback();
    onHold(ms);
  }
  const isHoldKey = (event: KeyboardEvent) => event.key === " " || event.key === "Enter";

  return (
    <button
      type="button"
      aria-pressed={holding}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        begin();
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onKeyDown={(event) => {
        if (!isHoldKey(event)) return;
        event.preventDefault();
        if (!event.repeat) begin();
      }}
      onKeyUp={(event) => {
        if (isHoldKey(event)) end();
      }}
      onContextMenu={(event) => event.preventDefault()}
      className={cn(
        "mx-auto flex size-28 touch-none flex-col items-center justify-center gap-1 rounded-full border-2 border-accent text-lg font-semibold select-none",
        "transition-[background-color,color,scale] duration-(--duration-base) ease-(--ease-out)",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        holding ? "scale-[0.96] bg-accent text-on-accent" : "bg-accent-subtle text-accent-text",
      )}
    >
      <Hand aria-hidden size={28} strokeWidth={ICON_STROKE} />
      {holding ? "Pouring…" : label}
    </button>
  );
}

const close = { to: "/practice", label: "Back to Practice" };

const newTargets = () => pourTargets(seededRandom(String(Date.now())));

function TimingDrill() {
  const { units } = useUnits();
  const record = useRecordRun();
  const [holds, setHolds] = useState<number[]>([]);
  const [targets, setTargets] = useState(newTargets);
  const [pours, setPours] = useState<number[]>([]);
  const msPerOz = holds.length >= CALIBRATION_HOLDS ? calibrate(holds) : 0;
  const index = pours.length;
  const target = targets[index];
  const lastPoured = pours.at(-1);
  const lastTarget = targets[index - 1];
  const score = pours.reduce((sum, poured, i) => sum + scorePour(targets[i] ?? 0, poured), 0);

  if (msPerOz === 0) {
    return (
      <StepScreen
        close={close}
        progress={{
          label: `${String(holds.length)} of ${String(CALIBRATION_HOLDS)} counts set`,
          value: holds.length,
          max: CALIBRATION_HOLDS,
        }}
        stepKey="calibrate"
        direction="forward"
      >
        <div className="flex flex-1 flex-col gap-5">
          <div className="flex flex-col gap-1">
            <StepHeading>Set your count</StepHeading>
            <p className="text-lg text-ink-muted">
              Hold while you count a steady four, the count for 1 oz. Let go on four. Do it three
              times.
            </p>
          </div>
          <HoldButton
            label="Hold for a 4-count"
            onHold={(ms) => setHolds((list) => [...list, ms])}
          />
          <p aria-live="polite" className="text-center text-lg text-ink">
            {holds.length} of {CALIBRATION_HOLDS}
          </p>
        </div>
      </StepScreen>
    );
  }

  if (target === undefined) {
    return (
      <StepScreen close={close} stepKey="finished" direction="forward">
        <ResultHeader
          score={
            <>
              <CountUp value={score} />
              <span className="text-display-sm text-ink-muted"> of {targets.length * 2}</span>
            </>
          }
          title="Round complete"
        />
        <ul aria-label="Your pours" className="flex flex-col divide-y divide-line pt-2">
          {pours.map((poured, i) => (
            <li key={i} className="flex justify-between gap-2 py-1.5 text-lg">
              <span className="text-ink">{formatPour(targets[i] ?? 0, units)}</span>
              <span className="text-ink-muted">
                {describeError(targets[i] ?? 0, poured, units)}
              </span>
            </li>
          ))}
        </ul>
        <StepFooter>
          <div className="flex flex-col gap-1">
            <Button
              size="xl"
              fullWidth
              onClick={() => {
                setPours([]);
                setTargets(newTargets());
              }}
            >
              Pour another round
            </Button>
            <Button size="lg" variant="ghost" fullWidth onClick={() => setHolds([])}>
              Reset my count
            </Button>
          </div>
        </StepFooter>
      </StepScreen>
    );
  }

  return (
    <StepScreen
      close={close}
      progress={{
        label: `Pour ${String(index + 1)} of ${String(targets.length)}`,
        value: index,
        max: targets.length,
      }}
      stepKey="pour"
      direction="forward"
    >
      <div className="flex flex-1 flex-col gap-5">
        <div className="flex flex-col gap-0.5">
          <StepHeading size="xl">Pour {formatPour(target, units)}</StepHeading>
          <p className="text-lg text-ink-muted">That's a {countsFor(target)}-count.</p>
        </div>
        <HoldButton
          label="Hold to pour"
          onHold={(ms) => {
            const next = [...pours, heldToOz(ms, msPerOz)];
            setPours(next);
            if (next.length === targets.length) {
              const total = next.reduce(
                (sum, poured, i) => sum + scorePour(targets[i] ?? 0, poured),
                0,
              );
              record({
                kind: "pour-timing",
                score: total,
                total: targets.length * 2,
                durationMs: 0,
              });
            }
          }}
        />
        <p aria-live="polite" className="min-h-3 text-center text-lg text-ink">
          {lastPoured !== undefined && lastTarget !== undefined && (
            <>Last pour: {describeError(lastTarget, lastPoured, units).toLowerCase()}</>
          )}
        </p>
      </div>
    </StepScreen>
  );
}

function WaterLog() {
  const { units } = useUnits();
  const record = useRecordRun();
  const stats = useRuns("pour-log");
  const [target, setTarget] = useState<number>();
  const [logged, setLogged] = useState<number>();

  if (target === undefined) {
    return (
      <StepScreen close={close} stepKey="target" direction="forward">
        <div className="flex flex-col gap-4">
          <StepHeading>Pour water, then check it</StepHeading>
          <MethodSteps
            steps={[
              "Fit a speed pourer to an empty bottle and fill it with water.",
              "Pick an amount and pour it into a jigger by count, without watching the jigger.",
              "Read the jigger and log what you poured.",
            ]}
          />
          <div className="flex flex-col gap-1.5">
            <h2 id="target-heading" className="text-lg font-semibold text-ink">
              How much will you pour?
            </h2>
            <div role="group" aria-labelledby="target-heading" className="grid grid-cols-2 gap-1">
              {POUR_TARGETS_OZ.map((oz) => (
                <Button
                  key={oz}
                  size="xl"
                  variant="secondary"
                  onClick={() => {
                    selectFeedback();
                    setTarget(oz);
                    setLogged(undefined);
                  }}
                >
                  {formatPour(oz, units)} · {countsFor(oz)}-count
                </Button>
              ))}
            </div>
          </div>
          {stats.status === "ready" &&
            stats.data.count > 0 &&
            stats.data.recentAccuracy !== undefined && (
              <p className="text-base text-ink-muted">
                {stats.data.count} pours logged. Recent accuracy:{" "}
                {Math.round(stats.data.recentAccuracy * 100)}%.
              </p>
            )}
        </div>
      </StepScreen>
    );
  }

  const onTarget = logged !== undefined && scorePour(target, logged) === 2;
  return (
    <StepScreen close={close} stepKey="reading" direction="forward">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-0.5">
          <StepHeading id="reading-heading">What did the jigger read?</StepHeading>
          <p className="text-lg text-ink-muted">You were pouring {formatPour(target, units)}.</p>
        </div>
        <div role="group" aria-labelledby="reading-heading" className="grid grid-cols-2 gap-1">
          {readingOptions(target).map((oz) => (
            <Button
              key={oz}
              size="xl"
              variant={logged === oz ? "primary" : "secondary"}
              disabled={logged !== undefined && logged !== oz}
              onClick={() => {
                if (logged !== undefined) return;
                setLogged(oz);
                tapFeedback();
                record({ kind: "pour-log", score: scorePour(target, oz), total: 2, durationMs: 0 });
              }}
            >
              {formatPour(oz, units)}
            </Button>
          ))}
        </div>
      </div>
      <StepFooter
        {...(logged !== undefined
          ? {
              tone: onTarget ? "success" : "warning",
              feedback: {
                title: describeError(target, logged, units),
                text: onTarget
                  ? "That's a pour you can trust."
                  : logged > target
                    ? "Count a little faster, or tip the bottle back sooner."
                    : "Count a little slower, or hold the pour a beat longer.",
              },
            }
          : {})}
      >
        <Button
          size="xl"
          fullWidth
          variant={logged === undefined ? "secondary" : "primary"}
          onClick={() => setTarget(undefined)}
        >
          {logged === undefined ? "Pick another amount" : "Pour again"}
        </Button>
      </StepFooter>
    </StepScreen>
  );
}

/** Pour Trainer: a timing drill for the count, and a log for real pours made with water. */
export function PourTrainer() {
  const [mode, setMode] = useState<"timing" | "water">();
  const stats = useRuns("pour-timing");
  if (mode === "timing") return <TimingDrill />;
  if (mode === "water") return <WaterLog />;

  const best = stats.status === "ready" ? stats.data.best : undefined;
  return (
    <StepScreen close={close} stepKey="intro">
      <DrillIntro
        title="Pour Trainer"
        best={best && `Your best round is ${String(best.score)} of ${String(best.total)}.`}
      >
        Free pouring means pouring by count. With a standard speed pourer, most bars teach a steady
        four-count as 1 oz.
      </DrillIntro>
      <p className="text-base text-ink-muted">
        Pourers vary, so check your count against a jigger every shift. Many bars require jiggers
        for every pour. Always practice with water, never alcohol.
      </p>
      <StepFooter>
        <div className="flex flex-col gap-1">
          <Button size="xl" fullWidth onClick={() => setMode("timing")}>
            Practice the count
          </Button>
          <Button size="xl" variant="secondary" fullWidth onClick={() => setMode("water")}>
            Pour with water
          </Button>
        </div>
      </StepFooter>
    </StepScreen>
  );
}
