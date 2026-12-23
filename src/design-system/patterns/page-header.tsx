import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../cn";
import { BackLink } from "../components/back-link";
import { ICON_STROKE } from "../components/icon";
import { Display } from "../components/typography";

/** A page's large title, with the way back above it on pages below a tab. */
export function PageHeader({
  title,
  lede,
  back,
  actions,
  className,
}: {
  title: string;
  lede?: ReactNode;
  back?: { to: string; label: string };
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-1 pb-4", className)}>
      {back && (
        <BackLink
          to={back.to}
          aria-label={back.label}
          className="-ml-1 inline-flex size-5.5 press items-center justify-center rounded-full text-ink"
        >
          <ArrowLeft aria-hidden size={24} strokeWidth={ICON_STROKE} />
        </BackLink>
      )}
      <div className="flex items-end justify-between gap-2">
        <Display size="xl">{title}</Display>
        {actions !== undefined && <div className="flex shrink-0 gap-1 pb-0.5">{actions}</div>}
      </div>
      {lede !== undefined && <p className="max-w-80 text-lg text-ink-muted">{lede}</p>}
    </header>
  );
}
