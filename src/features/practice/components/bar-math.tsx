import { useState } from "react";
import { Link } from "react-router";

import {
  AnswerMark,
  Button,
  CountUp,
  Field,
  Input,
  ResultHeader,
  StepFooter,
  StepHeading,
  StepScreen,
} from "~/design-system";
import { errorFeedback, successFeedback, tapFeedback } from "~/lib/native";

import { useRecordRun, useRuns } from "../hooks/use-runs";
import {
  formatAnswer,
  isCorrect,
  makeProblemSet,
  parseAnswer,
  type MathProblem,
} from "../services/bar-math";
import { DrillIntro } from "./drill-intro";

const close = { to: "/practice", label: "Back to Practice" };

const unitHint: Record<MathProblem["unit"], string> = {
  $: "In dollars, like 1.42",
  "%": "As a percentage, like 17.5",
  oz: "In ounces, like 12",
  bottles: "A whole number of bottles",
};

/** Bar Math: five problems on different topics, each with a worked solution once answered. */
export function BarMath() {
  const record = useRecordRun();
  const stats = useRuns("bar-math");
  const [problems, setProblems] = useState(() => makeProblemSet(String(Date.now())));
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [started, setStarted] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const problem = problems[index];
  const answered = results.length > index;
  const correct = results.filter(Boolean).length;

  function submit(event: { preventDefault: () => void }) {
    event.preventDefault();
    if (!problem || answered) return;
    const value = parseAnswer(input);
    if (value === undefined) {
      setError("Enter a number.");
      return;
    }
    setError(null);
    const right = isCorrect(problem, value);
    if (right) successFeedback();
    else errorFeedback();
    const next = [...results, right];
    setResults(next);
    if (next.length === problems.length) {
      record({
        kind: "bar-math",
        score: next.filter(Boolean).length,
        total: problems.length,
        durationMs: Date.now() - startedAt,
      });
    }
  }

  function start() {
    tapFeedback();
    setProblems(makeProblemSet(String(Date.now())));
    setIndex(0);
    setInput("");
    setResults([]);
    setStartedAt(Date.now());
    setStarted(true);
  }

  if (!started) {
    const best = stats.status === "ready" ? stats.data.best : undefined;
    return (
      <StepScreen close={close} stepKey="intro">
        <DrillIntro
          title="Bar Math"
          best={best && `Your best is ${String(best.score)} of ${String(best.total)}.`}
        >
          Five problems: pour cost, pricing, batches and par. Each one shows how to work it out.
        </DrillIntro>
        <StepFooter>
          <Button size="xl" fullWidth onClick={start}>
            Start
          </Button>
        </StepFooter>
      </StepScreen>
    );
  }

  if (!problem) {
    return (
      <StepScreen close={close} stepKey="finished" direction="forward">
        <ResultHeader
          score={
            <>
              <CountUp value={correct} />
              <span className="text-display-sm text-ink-muted"> of {problems.length}</span>
            </>
          }
          title={correct === problems.length ? "Every one right" : "Set complete"}
        />
        <ul aria-label="Topics" className="flex flex-col divide-y divide-line pt-2">
          {problems.map((p, i) => (
            <li key={p.id} className="flex items-center gap-2 py-1.5 text-lg">
              <AnswerMark kind={results[i] ? "right" : "wrong"} size={22} />
              <span className="flex-1 text-ink">
                {p.topic}
                <span className="sr-only">{results[i] ? ": right" : ": missed"}</span>
              </span>
              <span className="text-base text-ink-muted tabular">{formatAnswer(p)}</span>
            </li>
          ))}
        </ul>
        <StepFooter>
          <div className="flex flex-col gap-1">
            <Button size="xl" fullWidth onClick={start}>
              New set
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

  const right = results[index] === true;
  return (
    <StepScreen
      close={close}
      progress={{
        label: `Problem ${String(index + 1)} of ${String(problems.length)}`,
        value: index + (answered ? 1 : 0),
        max: problems.length,
      }}
      stepKey={`${String(index)}-${problem.id}`}
      direction="forward"
    >
      <form id="problem-form" onSubmit={submit} className="flex flex-col gap-3" noValidate>
        <StepHeading id="problem" size="sm">
          {problem.prompt}
        </StepHeading>
        <Field label="Your answer" hint={unitHint[problem.unit]} error={error ?? undefined}>
          <Input
            value={input}
            inputMode="decimal"
            autoComplete="off"
            readOnly={answered}
            onChange={(event) => setInput(event.target.value)}
          />
        </Field>
      </form>
      {answered && (
        <section
          aria-labelledby="solution"
          className="flex animate-step-forward flex-col gap-1 pt-3"
        >
          <h2 id="solution" className="text-lg font-semibold text-ink">
            How to work it out
          </h2>
          <ol className="flex flex-col gap-1 text-lg text-ink-muted">
            {problem.solution.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </section>
      )}
      <StepFooter
        {...(answered
          ? {
              tone: right ? "success" : "danger",
              feedback: {
                title: right ? "Correct" : `The answer is ${formatAnswer(problem)}`,
                ...(right ? { text: formatAnswer(problem) } : {}),
              },
            }
          : {})}
      >
        {answered ? (
          <Button
            key="next"
            size="xl"
            fullWidth
            onClick={() => {
              setIndex(index + 1);
              setInput("");
            }}
          >
            {index + 1 < problems.length ? "Next problem" : "See your score"}
          </Button>
        ) : (
          <Button key="check" size="xl" fullWidth type="submit" form="problem-form">
            Check
          </Button>
        )}
      </StepFooter>
    </StepScreen>
  );
}
