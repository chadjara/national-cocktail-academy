import type { ReactNode } from "react";

import { StepHeading } from "~/design-system";

/** The first screen of a drill: its name, what it asks, and the best so far. */
export function DrillIntro({
  title,
  best,
  children,
}: {
  title: string;
  best?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-1.5">
      <StepHeading size="xl">{title}</StepHeading>
      <p className="text-heading-md leading-[1.5] text-ink-muted">{children}</p>
      {best !== undefined && <p className="text-lg text-ink">{best}</p>}
    </div>
  );
}
