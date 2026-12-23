import { cn } from "../cn";

/** A slim progress line with no caption, for screens where the content does the talking. */
export function ProgressLine({
  label,
  value,
  max,
  tone = "accent",
  className,
}: {
  /** What it measures, for assistive tech. */
  label: string;
  value: number;
  max: number;
  tone?: "accent" | "brass" | "on-image";
  className?: string;
}) {
  const share = max === 0 ? 0 : Math.min(Math.max(value / max, 0), 1);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn(
        "h-0.5 overflow-hidden rounded-full",
        tone === "on-image" ? "bg-on-image/25" : "bg-line",
        className,
      )}
    >
      <div
        className={cn(
          "h-full origin-left rounded-full transition-transform duration-(--duration-glide) ease-(--ease-glide)",
          tone === "accent" && "bg-accent",
          tone === "brass" && "bg-brass",
          tone === "on-image" && "bg-on-image",
        )}
        style={{ transform: `scaleX(${String(share)})` }}
      />
    </div>
  );
}
