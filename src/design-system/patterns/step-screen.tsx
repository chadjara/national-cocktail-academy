import { X } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import { ICON_STROKE } from "../components/icon";
import { ProgressLine } from "../components/progress-line";
import { cn } from "../cn";

/**
 * One step of something done in order: a way out and a slim progress line at
 * the top, one idea in the middle, one action at the bottom. The middle moves
 * between steps; the top and bottom hold still.
 */
export function StepScreen({
  closeTo,
  closeLabel,
  progressLabel,
  value,
  max,
  stepKey,
  direction,
  picture,
  footer,
  children,
}: {
  closeTo: string;
  closeLabel: string;
  progressLabel: string;
  value: number;
  max: number;
  /** Changes with each step, so the new one moves in. */
  stepKey: string;
  /** Undefined for the first step, which arrives with the screen itself. */
  direction: "forward" | "back" | undefined;
  /** Runs edge to edge behind the top bar, above the step's text. */
  picture?: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const overPicture = picture !== undefined;
  return (
    <div className="flex min-h-dvh flex-col">
      <div className="sticky top-0 z-20">
        <div
          className={cn(
            "absolute inset-x-0 top-0 pt-[env(safe-area-inset-top)]",
            !overPicture && "bg-canvas",
          )}
        >
          <div className="mx-auto flex h-7 max-w-80 items-center gap-2 px-2">
            <Link
              to={closeTo}
              data-nav="back"
              viewTransition
              aria-label={closeLabel}
              className={cn(
                "-ml-0.5 inline-flex size-5.5 shrink-0 press items-center justify-center rounded-full",
                overPicture ? "text-on-image" : "text-ink-muted",
              )}
            >
              <X aria-hidden size={24} strokeWidth={ICON_STROKE} />
            </Link>
            <ProgressLine
              label={progressLabel}
              value={value}
              max={max}
              tone={overPicture ? "on-image" : "accent"}
              className="flex-1"
            />
            <span className="w-3" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col overflow-x-clip">
        <div
          key={stepKey}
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
                : "pt-[calc(env(safe-area-inset-top)+80px)] sm:justify-center sm:pb-10",
            )}
          >
            {children}
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 z-20">{footer}</div>
    </div>
  );
}
