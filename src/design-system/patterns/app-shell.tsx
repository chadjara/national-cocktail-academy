import type { ReactNode } from "react";
import { Link, NavLink } from "react-router";

import { cn } from "../cn";
import { Logo } from "../components/logo";
import { NavIcon, type NavIconName } from "../components/nav-icon";

export type NavItem = {
  to: string;
  label: string;
  icon: NavIconName;
  /** Match only the exact path (for the index route). */
  end?: boolean;
};

/**
 * How much of the frame a screen shows:
 * - "standard": a page that opens with its own large title, plus the tabs.
 * - "bleed": the tabs only, so a picture can run to the top of the phone.
 * - "focus": neither, for a lesson that holds the whole screen.
 */
export type Chrome = "standard" | "bleed" | "focus";

function Wordmark({ name }: { name: string }) {
  return (
    <Link
      to="/"
      data-nav="tab"
      viewTransition
      className="flex items-center gap-1 font-display-optical text-heading-md leading-tight font-medium tracking-[-0.01em] text-ink"
    >
      <Logo className="size-5" />
      {name}
    </Link>
  );
}

/**
 * Application frame. Phones get a bottom tab bar (thumb reach, one hand on a
 * shaker); large screens get a left rail. The tab bar only appears once the
 * product has at least two destinations.
 */
export function AppShell({
  academyName,
  nav,
  chrome = "standard",
  railFooter,
  onNavSelect,
  children,
}: {
  academyName: string;
  nav: readonly NavItem[];
  chrome?: Chrome;
  /** Small print pinned to the bottom of the desktop rail (e.g. the privacy link). */
  railFooter?: ReactNode;
  /** Called when a tab is tapped, e.g. for haptics. */
  onNavSelect?: () => void;
  children: ReactNode;
}) {
  const focus = chrome === "focus";
  const showNav = nav.length > 1 && !focus;

  return (
    <div className={cn("min-h-dvh", !focus && "lg:grid lg:grid-cols-[240px_minmax(0,1fr)]")}>
      <a
        href="#main"
        className="sr-only z-50 rounded-base bg-raised px-2 py-1 text-sm font-medium text-ink focus:not-sr-only focus:fixed focus:top-1 focus:left-1"
      >
        Skip to content
      </a>

      {/* Keeps text from running under the clock as a page scrolls. A picture may. */}
      {!focus && (
        <div
          aria-hidden
          className="fixed inset-x-0 top-0 z-30 h-[env(safe-area-inset-top)] bg-canvas/88 backdrop-blur-xl transition-opacity duration-(--duration-base) in-data-over-picture:opacity-0 lg:hidden"
        />
      )}

      {!focus && (
        <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:gap-5 lg:px-3 lg:py-5">
          <Wordmark name={academyName} />
          {showNav && (
            <nav aria-label="Primary">
              <ul className="-mx-1 flex flex-col gap-0.5">
                {nav.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      data-nav="tab"
                      viewTransition
                      {...(item.end !== undefined ? { end: item.end } : {})}
                      {...(onNavSelect ? { onClick: onNavSelect } : {})}
                      className={({ isActive }) =>
                        cn(
                          "flex h-6 press-soft items-center gap-1.5 rounded-lg px-1.5 text-base font-medium",
                          isActive
                            ? "bg-sunken text-accent-text"
                            : "text-ink-muted hover:bg-sunken/60 hover:text-ink",
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <NavIcon name={item.icon} active={isActive} size={24} />
                          <span className={isActive ? "text-ink" : ""}>{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {railFooter !== undefined && (
            <div className="mt-auto text-caption text-ink-subtle">{railFooter}</div>
          )}
        </aside>
      )}

      <main
        id="main"
        tabIndex={-1}
        className={cn(
          "outline-none",
          !focus && "mx-auto w-full max-w-180 px-2 sm:px-4 lg:px-6 lg:pt-6 lg:pb-8",
          chrome === "standard" && "pt-[calc(env(safe-area-inset-top)+20px)]",
          chrome === "bleed" && "sm:pt-3",
          !focus && (showNav ? "pb-[calc(var(--spacing)*12+env(safe-area-inset-bottom))]" : "pb-6"),
        )}
      >
        {children}
      </main>

      {showNav && (
        <nav
          aria-label="Primary"
          className="fixed inset-x-0 bottom-0 z-30 bg-canvas/88 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl backdrop-saturate-150 vt-tab-bar lg:hidden"
        >
          <ul className="mx-auto flex max-w-80 items-stretch justify-around px-1">
            {nav.map((item) => (
              <li key={item.to} className="flex-1">
                <NavLink
                  to={item.to}
                  data-nav="tab"
                  viewTransition
                  {...(item.end !== undefined ? { end: item.end } : {})}
                  {...(onNavSelect ? { onClick: onNavSelect } : {})}
                  className={({ isActive }) =>
                    cn(
                      "flex h-8 press flex-col items-center justify-center gap-0.5 text-[12px] leading-[1.4] font-medium tracking-[0.06em]",
                      isActive ? "text-accent-text" : "text-ink-subtle hover:text-ink",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <NavIcon name={item.icon} active={isActive} />
                      {item.label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
