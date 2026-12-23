import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import { cn } from "../cn";
import { ICON_STROKE } from "./icon";

/** A plain list of places to go, one line each, ruled between. */
export function RowList({
  labelledBy,
  label,
  ordered = false,
  className,
  children,
}: {
  labelledBy?: string;
  label?: string;
  ordered?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      aria-labelledby={labelledBy}
      aria-label={label}
      className={cn("flex flex-col divide-y divide-line", className)}
    >
      {children}
    </Tag>
  );
}

/** One row: an optional picture or icon, a title, one line of detail, and a value at the end. */
export function Row({
  to,
  leading,
  title,
  detail,
  value,
  status,
  chevron = true,
}: {
  to: string;
  leading?: ReactNode;
  title: string;
  detail?: ReactNode;
  value?: ReactNode;
  /** Read after the title, e.g. "(complete)". */
  status?: string | undefined;
  chevron?: boolean;
}) {
  return (
    <li>
      <Link
        to={to}
        viewTransition
        className="flex min-h-9 press-soft items-center gap-2 rounded-lg py-1.5"
      >
        {leading}
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-lg leading-snug font-medium text-ink">{title}</span>
          {status !== undefined && <span className="sr-only"> {status}</span>}
          {detail !== undefined && <span className="text-base text-ink-muted">{detail}</span>}
        </span>
        {value !== undefined && (
          <span className="shrink-0 text-base text-ink-muted tabular">{value}</span>
        )}
        {chevron && (
          <ChevronRight
            aria-hidden
            size={20}
            strokeWidth={ICON_STROKE}
            className="shrink-0 text-ink-subtle"
          />
        )}
      </Link>
    </li>
  );
}
