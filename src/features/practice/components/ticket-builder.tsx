import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

import { getIngredient } from "~/content";
import {
  AnswerMark,
  Button,
  ChipGroup,
  ICON_STROKE,
  IconButton,
  StepFooter,
  StepHeading,
  cn,
} from "~/design-system";
import { selectFeedback } from "~/lib/native";

import {
  CHOICE_FIELDS,
  formatDuration,
  POINTS_PER_TICKET,
  type ChoiceField,
  type Ticket,
  type TicketAnswer,
  type TicketScore,
} from "../services/speed-round";

export const fieldLabels: Record<ChoiceField, string> = {
  glass: "Glass",
  ice: "Ice",
  method: "Method",
  garnish: "Garnish",
};

const fieldQuestions: Record<ChoiceField, string> = {
  glass: "Which glass?",
  ice: "Which ice?",
  method: "Which method?",
  garnish: "Which garnish?",
};

export function Clock({ startedAt, banked }: { startedAt: number; banked: number }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return <>{formatDuration(banked + now - startedAt)}</>;
}

/** One ticket, marked: what was right, and the fix for anything that wasn't. */
export function TicketResult({
  ticket,
  answer,
  score,
}: {
  ticket: Ticket;
  answer: TicketAnswer;
  score: TicketScore;
}) {
  const names = (ids: readonly string[]) => ids.map((id) => getIngredient(id).name).join(", ");
  const rows = [
    {
      label: "Ingredients",
      right: score.ingredientsRight,
      detail: score.ingredientsRight
        ? names(ticket.ingredients.correct)
        : [
            score.missing.length > 0 ? `Missing: ${names(score.missing)}` : "",
            score.extra.length > 0 ? `Not in it: ${names(score.extra)}` : "",
          ]
            .filter(Boolean)
            .join(". "),
    },
    ...CHOICE_FIELDS.map((field) => ({
      label: fieldLabels[field],
      right: score.fields[field],
      detail: score.fields[field]
        ? ticket.choices[field].answer
        : `${ticket.choices[field].answer}, not ${answer[field]}`,
    })),
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <StepHeading>{ticket.name}</StepHeading>
        <p className="text-lg text-ink-muted">
          {score.points === POINTS_PER_TICKET
            ? "Perfect build"
            : `${String(score.points)} of ${String(POINTS_PER_TICKET)} points`}
        </p>
      </div>
      <ul aria-label={`${ticket.name} results`} className="flex flex-col divide-y divide-line">
        {rows.map((row) => (
          <li key={row.label} className="flex items-start gap-2 py-1.5">
            <span className="pt-0.5">
              <AnswerMark kind={row.right ? "right" : "wrong"} size={22} />
            </span>
            <span className="flex flex-col">
              <span className="text-base text-ink-muted">
                {row.label}
                <span className="sr-only">{row.right ? ": right" : ": wrong"}</span>
              </span>
              <span className="text-lg leading-snug text-ink">{row.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Draft = { ingredients: string[] } & Partial<Record<ChoiceField, string>>;

/**
 * Builds one ticket from memory: ingredients first, then glass, ice, method
 * and garnish. A tap on an answer moves straight on, the way a bartender works
 * down a build. Key it by ticket so each ticket starts fresh.
 */
export function TicketBuilder({
  ticket,
  onSubmit,
}: {
  ticket: Ticket;
  onSubmit: (answer: TicketAnswer) => void;
}) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">();
  const [draft, setDraft] = useState<Draft>({ ingredients: [] });
  const field = CHOICE_FIELDS[step - 1];

  function go(to: number) {
    selectFeedback();
    setDirection(to > step ? "forward" : "back");
    setStep(to);
  }

  function choose(choice: ChoiceField, value: string) {
    const next = { ...draft, [choice]: value };
    setDraft(next);
    if (step < CHOICE_FIELDS.length) {
      go(step + 1);
      return;
    }
    onSubmit({
      ingredients: next.ingredients,
      glass: next.glass ?? "",
      ice: next.ice ?? "",
      method: next.method ?? "",
      garnish: next.garnish ?? "",
    });
  }

  return (
    <div className="flex flex-1 flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <StepHeading>{ticket.name}</StepHeading>
        <p id="ticket-question" aria-live="polite" className="text-lg text-ink-muted">
          {field ? fieldQuestions[field] : "Tap everything that goes in it."}
        </p>
      </div>
      <div
        key={step}
        className={cn(
          direction === "forward" && "animate-step-forward",
          direction === "back" && "animate-step-back",
        )}
      >
        {field ? (
          <ul aria-labelledby="ticket-question" className="flex flex-col gap-1.5">
            {ticket.choices[field].options.map((option) => (
              <li key={option}>
                <button
                  type="button"
                  onClick={() => choose(field, option)}
                  className="flex min-h-8 w-full press-soft items-center rounded-lg border border-line bg-raised px-2.5 py-1.5 text-left text-lg leading-snug text-ink hover:border-line-strong active:border-accent active:bg-accent-subtle"
                >
                  {option}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ChipGroup
            label="Ingredients"
            layout="wrap"
            size="lg"
            value={draft.ingredients}
            onValueChange={(ingredients) => {
              selectFeedback();
              setDraft({ ...draft, ingredients });
            }}
            options={ticket.ingredients.options.map((option) => ({
              value: option.id,
              label: option.name,
            }))}
          />
        )}
      </div>
      <StepFooter>
        {field ? (
          <IconButton
            label="Previous step"
            onClick={() => go(step - 1)}
            icon={<ArrowLeft aria-hidden size={22} strokeWidth={ICON_STROKE} />}
            className="size-7 rounded-lg"
          />
        ) : (
          <Button
            size="xl"
            fullWidth
            disabled={draft.ingredients.length === 0}
            onClick={() => go(1)}
          >
            That's all of them
          </Button>
        )}
      </StepFooter>
    </div>
  );
}
