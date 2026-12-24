import type { ReactNode } from "react";
import { Link } from "react-router";

import { Logo } from "~/design-system";

/**
 * What stands in front of the app on first use: the age check, then the terms.
 * It carries on from the launch screen, in the same color with the same shaker.
 */
export function WelcomeScreen({
  compact = false,
  children,
}: {
  /** Gives the words more room: a smaller shaker, and none on a short phone. */
  compact?: boolean;
  children: ReactNode;
}) {
  return (
    <main
      id="main"
      tabIndex={-1}
      data-picture-top
      className="fixed inset-0 z-40 overflow-y-auto bg-launch text-on-image outline-none"
    >
      <div className="mx-auto flex min-h-full w-full max-w-60 flex-col px-2.5 pt-[calc(env(safe-area-inset-top)+var(--spacing)*4)] pb-[calc(env(safe-area-inset-bottom)+var(--spacing)*3)] sm:justify-center sm:gap-5">
        {compact ? (
          <div className="flex flex-1 items-center justify-center py-1.5 sm:flex-none [@media(max-height:740px)]:invisible [@media(max-height:740px)]:py-0">
            <Logo tone="on-image" className="size-10 [@media(max-height:740px)]:hidden" />
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center py-3 sm:flex-none">
            <Logo tone="on-image" className="size-16 large-text:size-10" />
          </div>
        )}
        {children}
      </div>
    </main>
  );
}

/** A document that can be read before answering. */
export function WelcomeLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      viewTransition
      className="inline-flex min-h-5.5 press items-center self-center px-1 text-base text-on-image/85 underline decoration-1 underline-offset-[3px]"
    >
      {children}
    </Link>
  );
}
