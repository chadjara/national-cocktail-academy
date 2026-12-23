import { cn } from "../cn";

/** Right or wrong, drawn with one stroke of the pen as it appears. */
export function AnswerMark({
  kind,
  size = 26,
  className,
}: {
  kind: "right" | "wrong";
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "shrink-0 [&>path]:animate-draw [&>path]:[stroke-dasharray:1]",
        kind === "right" ? "text-success" : "text-danger",
        className,
      )}
    >
      {kind === "right" ? (
        <path pathLength={1} d="M4.5 12.8l5 5L19.5 7" />
      ) : (
        <>
          <path pathLength={1} d="M6.5 6.5l11 11" />
          <path pathLength={1} d="M17.5 6.5l-11 11" />
        </>
      )}
    </svg>
  );
}
