import { X } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";

import { cn } from "../cn";
import { ICON_STROKE } from "../components/icon";
import { ProgressLine } from "../components/progress-line";

const FooterSlot = createContext<HTMLElement | null>(null);

/**
 * One step of something done in order: a way out and a slim progress line at
 * the top, one idea in the middle, one action at the bottom. The middle moves
 * between steps; the top and bottom hold still. Whatever is in the middle
 * supplies its own action with `StepFooter`.
 */
export function StepScreen({
  close,
  progress,
  meta,
  stepKey,
  direction,
  picture,
  children,
}: {
  /** The way out: a link, or a handler when leaving needs a question first. */
  close: { label: string } & ({ to: string } | { onClose: () => void });
  progress?: { label: string; value: number; max: number };
  /** Right of the progress line, e.g. a running clock. */
  meta?: ReactNode;
  /** Changes with each step, so the new one moves in. */
  stepKey: string;
  /** Undefined for the first step, which arrives with the screen itself. */
  direction?: "forward" | "back" | undefined;
  /** Runs edge to edge behind the top bar, above the step's text. */
  picture?: ReactNode;
  children: ReactNode;
}) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const body = useRef<HTMLDivElement>(null);
  const moved = direction !== undefined;
  const overPicture = picture !== undefined;

  // Each step starts at its top, with focus on its heading, so VoiceOver starts there too.
  useEffect(() => {
    if (!moved) return;
    window.scrollTo(0, 0);
    body.current?.querySelector<HTMLElement>("[data-step-heading]")?.focus({ preventScroll: true });
  }, [stepKey, moved]);

  const closeClasses = cn(
    "-ml-0.5 inline-flex size-5.5 shrink-0 press items-center justify-center rounded-full",
    overPicture ? "text-on-image" : "text-ink-muted",
  );
  const closeIcon = <X aria-hidden size={24} strokeWidth={ICON_STROKE} />;

  return (
    <FooterSlot value={slot}>
      <div className="flex min-h-dvh flex-col">
        <div className="sticky top-0 z-20">
          <div
            className={cn(
              "absolute inset-x-0 top-0 pt-[env(safe-area-inset-top)]",
              !overPicture && "bg-canvas",
            )}
          >
            <div className="mx-auto flex h-7 max-w-80 items-center gap-2 px-2">
              {"to" in close ? (
                <Link
                  to={close.to}
                  data-nav="back"
                  viewTransition
                  aria-label={close.label}
                  className={closeClasses}
                >
                  {closeIcon}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={close.onClose}
                  aria-label={close.label}
                  className={closeClasses}
                >
                  {closeIcon}
                </button>
              )}
              {progress ? (
                <ProgressLine
                  {...progress}
                  tone={overPicture ? "on-image" : "accent"}
                  className="flex-1"
                />
              ) : (
                <span className="flex-1" />
              )}
              <span className="flex min-w-3 justify-end text-base font-medium text-ink-muted tabular">
                {meta}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col overflow-x-clip">
          <div
            key={stepKey}
            ref={body}
            className={cn(
              "flex flex-1 flex-col",
              direction === "forward" && "animate-step-forward",
              direction === "back" && "animate-step-back",
            )}
          >
            {picture}
            <div
              className={cn(
                "mx-auto flex w-full max-w-80 flex-1 flex-col px-2.5 pb-4",
                overPicture
                  ? "pt-3 sm:pt-5"
                  : "pt-[calc(env(safe-area-inset-top)+var(--spacing)*10)] sm:justify-center sm:pb-10",
              )}
            >
              {children}
            </div>
          </div>
        </div>

        {/* With very large text an answer's explanation can fill the screen, so it scrolls instead. */}
        <div ref={setSlot} className="sticky bottom-0 z-20 large-text:static" />
      </div>
    </FooterSlot>
  );
}

export type StepTone = "plain" | "success" | "warning" | "danger";

const footerTones: Record<StepTone, { surface: string; title: string }> = {
  plain: { surface: "bg-canvas", title: "text-ink" },
  success: { surface: "bg-success-subtle", title: "text-success" },
  warning: { surface: "bg-warning-subtle", title: "text-warning" },
  danger: { surface: "bg-danger-subtle", title: "text-danger" },
};

/**
 * The bottom of a StepScreen: what just happened, if anything, and what to do
 * next. Render it anywhere inside the step; it lands in the screen's footer.
 */
export function StepFooter({
  tone = "plain",
  feedback,
  children,
}: {
  tone?: StepTone;
  /** Announced as it appears. Change `key` to announce the same message again. */
  feedback?: { key?: string | number; title: string; text?: string } | undefined;
  children: ReactNode;
}) {
  const slot = useContext(FooterSlot);
  if (slot === null) return null;
  const { surface, title } = footerTones[tone];
  return createPortal(
    <div className={cn(surface, "transition-colors duration-(--duration-slow)")}>
      <div className="mx-auto flex max-w-80 flex-col gap-2 px-2.5 pt-1.5 pb-[calc(env(safe-area-inset-bottom)+16px)]">
        <div role="status" aria-live="polite" className="empty:hidden">
          {feedback && (
            <div
              key={feedback.key ?? feedback.title}
              className="flex animate-panel-up flex-col gap-0.5 pt-1"
            >
              <p className={cn("text-lg font-semibold", title)}>{feedback.title}</p>
              {feedback.text !== undefined && <p className="text-base text-ink">{feedback.text}</p>}
            </div>
          )}
        </div>
        {children}
      </div>
    </div>,
    slot,
  );
}

/** A step's heading. Takes focus when the step arrives. */
export function StepHeading({
  id,
  size = "md",
  ref,
  className,
  children,
}: {
  id?: string;
  size?: "xl" | "md" | "sm";
  ref?: Ref<HTMLHeadingElement>;
  className?: string;
  children: ReactNode;
}) {
  return (
    <h1
      id={id}
      ref={ref}
      data-step-heading
      tabIndex={-1}
      className={cn(
        "font-display-optical font-normal tracking-[-0.02em] text-ink outline-none",
        size === "xl" && "text-display-lg",
        size === "md" && "text-display-sm sm:text-display-md",
        size === "sm" && "text-heading-lg sm:text-display-sm",
        className,
      )}
    >
      {children}
    </h1>
  );
}
