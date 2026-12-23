import { useState, type ReactNode } from "react";

import type { Scenario } from "~/content/scenarios";
import { Button, JudgedList, StepFooter, StepHeading } from "~/design-system";
import { errorFeedback, selectFeedback } from "~/lib/native";

import { judge, outcomeFeedback } from "../services/outcomes";

/**
 * Plays one branching scenario, a moment at a time, inside a StepScreen. Each
 * pick is explained before moving on. It counts as passed only when it's
 * finished without an unsafe choice; otherwise the student plays it again.
 */
export function ScenarioPlayer({
  scenario,
  solved,
  previous,
  onPassed,
  onContinue,
}: {
  scenario: Scenario;
  /** Already passed, now or on an earlier visit. */
  solved: boolean;
  /** The lesson's step-back button. */
  previous: ReactNode;
  onPassed: () => void;
  onContinue: () => void;
}) {
  const [nodeId, setNodeId] = useState(scenario.start);
  const [picked, setPicked] = useState<number>();
  const [unsafe, setUnsafe] = useState(false);
  const [ended, setEnded] = useState<"passed" | "replay" | undefined>(
    solved ? "passed" : undefined,
  );
  const node = scenario.nodes.find((n) => n.id === nodeId);
  const choice = picked === undefined ? undefined : node?.choices[picked];

  function pick(index: number) {
    if (node?.choices[index]?.outcome === "unsafe") {
      setUnsafe(true);
      errorFeedback();
    } else selectFeedback();
    setPicked(index);
  }

  function next() {
    if (!choice) return;
    if (choice.next) {
      setNodeId(choice.next);
      setPicked(undefined);
      return;
    }
    setEnded(unsafe ? "replay" : "passed");
    if (!unsafe) onPassed();
  }

  function replay() {
    setNodeId(scenario.start);
    setPicked(undefined);
    setUnsafe(false);
    setEnded(undefined);
  }

  if (ended || !node) {
    const passed = ended === "passed";
    return (
      <div className="flex flex-1 flex-col justify-center gap-1.5">
        <StepHeading size="xl">{passed ? "Handled safely" : "Try it again"}</StepHeading>
        <p className="text-heading-md leading-[1.5] text-ink-muted">
          {passed
            ? "Every step you'd take behind a real bar."
            : "One of your choices was unsafe. Play it again and look for the safe response each time."}
        </p>
        <StepFooter>
          <div className="flex gap-1">
            {previous}
            <Button size="xl" className="flex-1" onClick={passed ? onContinue : replay}>
              {passed ? "Continue" : "Play it again"}
            </Button>
          </div>
        </StepFooter>
      </div>
    );
  }

  const questionId = `scenario-${node.id}`;
  return (
    <div key={node.id} className="flex animate-step-forward flex-col gap-3">
      <div className="flex flex-col gap-1">
        {nodeId === scenario.start && (
          <p className="text-base text-ink-muted">{scenario.setting}</p>
        )}
        <StepHeading id={questionId} size="sm">
          {node.guest}
        </StepHeading>
      </div>
      <p className="text-base font-medium text-ink-muted">What do you do?</p>
      <JudgedList
        labelledBy={questionId}
        choices={judge(node.choices)}
        picked={picked}
        onPick={pick}
      />
      <StepFooter
        {...(choice
          ? {
              tone: outcomeFeedback[choice.outcome].tone,
              feedback: { title: outcomeFeedback[choice.outcome].title, text: choice.feedback },
            }
          : {})}
      >
        <div className="flex gap-1">
          {previous}
          <Button size="xl" className="flex-1" disabled={!choice} onClick={next}>
            Continue
          </Button>
        </div>
      </StepFooter>
    </div>
  );
}
