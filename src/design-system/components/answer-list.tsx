import { Check, X } from "lucide-react";

import { cn } from "../cn";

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
                "flex min-h-8 w-full press-soft items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-lg leading-snug",
                right && "border-success bg-success-subtle font-medium text-ink",
                missed && "border-transparent bg-sunken text-ink-subtle",
                !right && !missed && "border-line bg-raised text-ink",
                !inactive &&
                  "hover:border-line-strong active:border-accent active:bg-accent-subtle",
                solved && !right && !missed && "border-transparent bg-transparent text-ink-subtle",
              )}
            >
              <span className="flex-1">{option}</span>
              {right && (
                <span className="animate-fade-in text-success">
                  <Check aria-hidden size={24} strokeWidth={2.25} />
                  <span className="sr-only">(correct)</span>
                </span>
              )}
              {missed && (
                <span className="animate-fade-in text-danger">
                  <X aria-hidden size={22} strokeWidth={2} />
                  <span className="sr-only">(incorrect)</span>
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
