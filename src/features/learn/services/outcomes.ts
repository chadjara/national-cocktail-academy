import type { ScenarioOutcome } from "~/content/scenarios";
import type { JudgedChoice } from "~/design-system";

/** How a response to a guest is shown once it's picked. */
export const outcomeFeedback: Record<
  ScenarioOutcome,
  { tone: JudgedChoice["tone"]; title: string }
> = {
  best: { tone: "success", title: "Good call" },
  acceptable: { tone: "warning", title: "Okay, but there's a better way" },
  unsafe: { tone: "danger", title: "Unsafe" },
};

/** Choices from the content, ready for a JudgedList. */
export function judge(
  choices: readonly { text: string; outcome: ScenarioOutcome }[],
): JudgedChoice[] {
  return choices.map(({ text, outcome }) => ({ text, tone: outcomeFeedback[outcome].tone }));
}
