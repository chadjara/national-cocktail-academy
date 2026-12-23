import type { ReactNode } from "react";

import { cn } from "../cn";
import { toneVar, type Tone } from "../components/tone";

/**
 * A screen's lead picture with one message and one action over it. On phones
 * it runs from edge to edge and up behind the status bar; on wider screens it
 * is a rounded panel.
 */
export function Stage({
  image,
  opening = false,
  tone,
  height = "tall",
  top,
  children,
  className,
}: {
  image?: string | undefined;
  /**
   * The app is opening on this screen: its picture is already on the page from
   * index.html (--start-picture), so it stays put instead of settling in.
   */
  opening?: boolean;
  tone: Tone;
  /** "short" leaves room for what follows, e.g. a course's lessons. */
  height?: "tall" | "short";
  /** Laid over the top edge: the name of the app, a button. */
  top?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-picture-top
      className={cn(
        "relative isolate -mx-2 flex flex-col justify-between overflow-hidden sm:mx-0 sm:rounded-xl",
        height === "tall" ? "min-h-[58svh] sm:min-h-[60svh]" : "min-h-[48svh]",
        className,
      )}
      style={{ backgroundColor: toneVar(tone) }}
    >
      {opening && (
        <div
          aria-hidden
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: "var(--start-picture)" }}
        />
      )}
      {image !== undefined && (
        <img
          src={image}
          alt=""
          fetchPriority="high"
          decoding="async"
          className={cn(
            "absolute inset-0 -z-20 size-full object-cover",
            !opening && "animate-settle",
          )}
        />
      )}
      {/* Two soft shades: one keeps the status bar readable, one carries the message. Large text
          climbs past the second, so it gets its own. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgb(14 11 9 / 0.5) 0%, rgb(14 11 9 / 0) 22%), linear-gradient(to top, rgb(14 11 9 / 0.94) 0%, rgb(14 11 9 / 0.78) 26%, rgb(14 11 9 / 0.3) 52%, rgb(14 11 9 / 0) 72%)",
        }}
      />
      <div className="flex items-center justify-between gap-2 px-2.5 pt-[calc(env(safe-area-inset-top)+10px)] sm:px-4 sm:pt-3">
        {top}
      </div>
      <div className="flex flex-col gap-3 px-2.5 pt-10 pb-3 sm:max-w-70 sm:p-4 large-text:bg-[rgb(14_11_9/0.72)] large-text:pt-3">
        {children}
      </div>
    </div>
  );
}
