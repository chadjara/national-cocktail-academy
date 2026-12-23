import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

import { cn } from "../cn";

const COUNT_MS = 900;

function stillPreferred(): boolean {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Counts up to a number once. Screen readers get the final number straight away. */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [shown, setShown] = useState(() => (stillPreferred() ? value : 0));
  useEffect(() => {
    if (stillPreferred()) return;
    let frame = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / COUNT_MS);
      setShown(Math.round(value * (1 - (1 - t) ** 4)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return (
    <>
      <span aria-hidden className="tabular">
        {shown}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </>
  );
}

/** A brass medal that lands, then catches the light once. */
export function Medal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex size-10 animate-land items-center justify-center overflow-hidden rounded-full bg-brass text-canvas",
        "after:absolute after:inset-y-0 after:left-0 after:w-1/2 after:animate-glint after:bg-linear-to-r after:from-transparent after:via-on-image/55 after:to-transparent",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** The top of a result: a mark, the score, and one sentence. */
export function ResultHeader({
  mark,
  score,
  title,
  children,
}: {
  mark?: ReactNode;
  score: ReactNode;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="flex flex-col items-center gap-2 pb-2 text-center">
      {mark}
      <div className="flex flex-col items-center gap-0.5">
        <h1
          data-step-heading
          tabIndex={-1}
          className="flex flex-col items-center gap-1 font-display-optical font-normal tracking-[-0.02em] text-ink outline-none"
        >
          <span className="text-display-xl">{score}</span>
          <span className="text-heading-lg">{title}</span>
        </h1>
        {children !== undefined && <p className="max-w-56 text-lg text-ink-muted">{children}</p>}
      </div>
    </header>
  );
}

const PIECES = Array.from({ length: 34 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  delay: ((i * 53) % 60) * 10,
  drift: ((i * 29) % 21) - 10,
  spin: 240 + ((i * 71) % 480),
  tall: i % 3 === 0,
  color: ["var(--brass)", "var(--accent)", "var(--brass)", "var(--line-strong)"][i % 4],
}));

/** Brass confetti, once, over everything and in the way of nothing. */
export function Confetti() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden"
    >
      {PIECES.map((piece, i) => (
        <span
          key={i}
          className={cn(
            "absolute -top-3 w-1 animate-confetti rounded-[2px]",
            piece.tall ? "h-2" : "h-1",
          )}
          style={
            {
              left: `${String(piece.left)}%`,
              backgroundColor: piece.color,
              animationDelay: `${String(piece.delay)}ms`,
              "--drift": `${String(piece.drift)}vw`,
              "--spin": `${String(piece.spin)}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
