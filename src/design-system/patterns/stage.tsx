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
  tone,
  illustration,
  top,
  children,
  className,
}: {
  image?: string | undefined;
  tone: Tone;
  /** Shown on the tone when there's no photo. */
  illustration?: ReactNode;
  /** Laid over the top edge: the name of the app, a button. */
  top?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative isolate -mx-2 flex min-h-[58svh] flex-col justify-between overflow-hidden sm:mx-0 sm:min-h-[60svh] sm:rounded-xl",
        className,
      )}
      style={{ backgroundColor: toneVar(tone) }}
    >
      {image !== undefined ? (
        <img
          src={image}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 size-full animate-settle object-cover"
        />
      ) : (
        illustration !== undefined && (
          <div
            aria-hidden
            className="absolute inset-x-0 top-[12%] -z-20 flex h-[46%] justify-center text-on-image"
          >
            {illustration}
          </div>
        )
      )}
      {/* Two soft shades: one keeps the status bar readable, one carries the message. */}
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
      <div className="flex flex-col gap-3 px-2.5 pt-10 pb-3 sm:max-w-70 sm:p-4">{children}</div>
    </div>
  );
}
