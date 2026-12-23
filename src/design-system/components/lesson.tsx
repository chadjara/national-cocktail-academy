import { CircleAlert, CircleCheck, Lightbulb, OctagonX } from "lucide-react";
import { useId, type ReactNode } from "react";

import { cn } from "../cn";
import { ICON_STROKE } from "./icon";

export type CalloutTone = "tip" | "warning" | "success" | "danger";

const calloutTones: Record<
  CalloutTone,
  { icon: typeof Lightbulb; box: string; icon_: string; label: string }
> = {
  tip: {
    icon: Lightbulb,
    box: "border-accent bg-accent-subtle",
    icon_: "text-accent-text",
    label: "Tip: ",
  },
  warning: {
    icon: CircleAlert,
    box: "border-warning bg-warning-subtle",
    icon_: "text-warning",
    label: "Warning: ",
  },
  success: {
    icon: CircleCheck,
    box: "border-success bg-success-subtle",
    icon_: "text-success",
    label: "",
  },
  danger: {
    icon: OctagonX,
    box: "border-danger bg-danger-subtle",
    icon_: "text-danger",
    label: "",
  },
};

/**
 * Text set apart from the lesson: a behind-the-bar tip, a safety warning, or
 * feedback on a choice (success for a good call, danger for an unsafe one).
 */
export function Callout({
  tone,
  title,
  children,
}: {
  tone: CalloutTone;
  title: string;
  children: ReactNode;
}) {
  const { icon: Icon, box, icon_, label } = calloutTones[tone];
  return (
    <aside className={cn("flex gap-1.5 rounded-base border-l-2 p-2", box)}>
      <Icon
        aria-hidden
        size={20}
        strokeWidth={ICON_STROKE}
        className={cn("mt-0.5 shrink-0", icon_)}
      />
      <div className="flex flex-col gap-0.5">
        <p className="text-heading-sm font-semibold text-ink">
          {label !== "" && <span className="sr-only">{label}</span>}
          {title}
        </p>
        <p className="text-base text-ink-muted">{children}</p>
      </div>
    </aside>
  );
}

/** Numbered how-to steps, with large numerals a student can follow at the bar. */
export function StepList({ title, items }: { title: string; items: readonly string[] }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="flex flex-col gap-1.5">
      <h3 id={id} className="text-heading-sm font-semibold text-ink">
        {title}
      </h3>
      <ol className="flex flex-col gap-1.5">
        {items.map((item, index) => (
          <li key={item} className="flex gap-1.5">
            <span
              aria-hidden
              className="inline-flex size-3 shrink-0 items-center justify-center rounded-full bg-sunken text-sm font-semibold text-ink-muted tabular"
            >
              {index + 1}
            </span>
            <span className="text-base text-ink">{item}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** The few things to remember from a lesson, as a ruled list. */
export function KeyPoints({ title, items }: { title: string; items: readonly string[] }) {
  const id = useId();
  return (
    <section
      aria-labelledby={id}
      className="flex flex-col gap-1 rounded-base border border-line bg-surface p-2"
    >
      <h3
        id={id}
        className="text-caption font-semibold tracking-(--text-caption--letter-spacing) text-ink-subtle uppercase"
      >
        {title}
      </h3>
      <ul className="flex flex-col divide-y divide-line">
        {items.map((item) => (
          <li key={item} className="py-1 text-base text-ink">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
