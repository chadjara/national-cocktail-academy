import { RadioGroup } from "radix-ui";

import { cn } from "../cn";
import { AnswerMark } from "./answer-mark";

const row =
  "flex min-h-8 w-full press-soft items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-lg leading-snug";
const idle = "border-line bg-raised text-ink";
const pickable = "hover:border-line-strong active:border-accent active:bg-accent-subtle";

/**
 * The answers to one question, sized for a thumb. A wrong pick fades out of
 * contention and stays focusable, so VoiceOver users keep their place.
 */
export function AnswerList({
  labelledBy,
  options,
  answer,
  wrong,
  solved,
  onPick,
}: {
  labelledBy: string;
  options: readonly string[];
  answer: number;
  wrong: ReadonlySet<number>;
  solved: boolean;
  onPick: (index: number) => void;
}) {
  return (
    <ul aria-labelledby={labelledBy} className="flex flex-col gap-1.5">
      {options.map((option, index) => {
        const right = solved && index === answer;
        const missed = wrong.has(index);
        const inactive = solved || missed;
        return (
          <li key={option}>
            <button
              type="button"
              aria-disabled={inactive || undefined}
              onClick={() => {
                if (!inactive) onPick(index);
              }}
              className={cn(
                row,
                right && "border-success bg-success-subtle font-medium text-ink",
                missed && "animate-nudge border-transparent bg-sunken text-ink-subtle",
                !right && !missed && idle,
                !inactive && pickable,
                solved && !right && !missed && "border-transparent bg-transparent text-ink-subtle",
              )}
            >
              <span className="flex-1">{option}</span>
              {right && (
                <>
                  <AnswerMark kind="right" />
                  <span className="sr-only">(correct)</span>
                </>
              )}
              {missed && (
                <>
                  <AnswerMark kind="wrong" size={22} />
                  <span className="sr-only">(incorrect)</span>
                </>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** One answer from several, held but not marked: an exam, where results come at the end. */
export function PickOne({
  labelledBy,
  options,
  value,
  onChange,
}: {
  labelledBy: string;
  options: readonly string[];
  value: number | undefined;
  onChange: (index: number) => void;
}) {
  return (
    <RadioGroup.Root
      aria-labelledby={labelledBy}
      value={value === undefined ? "" : String(value)}
      onValueChange={(next) => onChange(Number(next))}
      className="flex flex-col gap-1.5"
    >
      {options.map((option, index) => (
        <RadioGroup.Item
          key={option}
          value={String(index)}
          className={cn(
            row,
            idle,
            pickable,
            "group data-[state=checked]:border-accent data-[state=checked]:bg-accent-subtle data-[state=checked]:font-medium",
          )}
        >
          <span className="flex-1">{option}</span>
          <span
            aria-hidden
            className="size-2.5 shrink-0 rounded-full border-[1.5px] border-line-strong transition-[border-width,border-color] duration-(--duration-slow) ease-(--ease-spring) group-data-[state=checked]:border-6 group-data-[state=checked]:border-accent"
          />
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}

export type JudgedChoice = { text: string; tone: "success" | "warning" | "danger" };

const judged: Record<JudgedChoice["tone"], string> = {
  success: "border-success bg-success-subtle",
  warning: "border-warning bg-warning-subtle",
  danger: "border-danger bg-danger-subtle animate-nudge",
};

/** Responses to a situation. The one picked takes the color of how good a call it was. */
export function JudgedList({
  labelledBy,
  choices,
  picked,
  onPick,
}: {
  labelledBy: string;
  choices: readonly JudgedChoice[];
  picked: number | undefined;
  onPick: (index: number) => void;
}) {
  const done = picked !== undefined;
  return (
    <ul aria-labelledby={labelledBy} className="flex flex-col gap-1.5">
      {choices.map((choice, index) => {
        const chosen = picked === index;
        return (
          <li key={choice.text}>
            <button
              type="button"
              aria-pressed={chosen}
              aria-disabled={done || undefined}
              onClick={() => {
                if (!done) onPick(index);
              }}
              className={cn(
                row,
                chosen && `${judged[choice.tone]} font-medium text-ink`,
                !done && `${idle} ${pickable}`,
                done && !chosen && "border-transparent bg-transparent text-ink-subtle",
              )}
            >
              <span className="flex-1">{choice.text}</span>
              {chosen && <AnswerMark kind={choice.tone === "danger" ? "wrong" : "right"} />}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
