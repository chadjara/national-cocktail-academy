import "~/lib/zod-setup";

import { AlertTriangle } from "lucide-react";
import { useCallback, useState, type ReactNode } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import { appConfig } from "~/config/app.config";
import {
  AppShell,
  Button,
  ErrorState,
  ICON_STROKE,
  Logo,
  PageHeader,
  Stage,
  ToastProvider,
} from "~/design-system";
import { AgeCheck } from "~/features/app-shell/age-check";
import { LaunchMoment, OpenAfterWelcome } from "~/features/app-shell/launch-moment";
import { FIRST_DRINKS, startPageBootScript } from "~/features/app-shell/start-page";
import { useAppLaunch, useNavDirection } from "~/features/app-shell/use-app-launch";
import { themeBootScript } from "~/features/theme/theme";
import { TermsCheck } from "~/features/app-shell/terms-check";
import { useAgeCheck } from "~/features/app-shell/use-age-check";
import { useQuickTaps } from "~/features/app-shell/use-quick-taps";
import { useRouteFocus } from "~/features/app-shell/use-route-focus";
import { useStatusBar } from "~/features/app-shell/use-status-bar";
import { useTermsCheck } from "~/features/app-shell/use-terms-check";
import { selectFeedback } from "~/lib/native";

import frauncesLatin from "@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2?url";
import interLatin from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";

import type { Route } from "./+types/root";
import "./app.css";
import { useChrome } from "./chrome";
import { primaryNav } from "./navigation";

export const links: Route.LinksFunction = () => [
  // Preload the two Latin font files so text renders once, in the right face,
  // with no swap-induced layout shift.
  { rel: "preload", href: interLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "preload", href: frauncesLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="description" content={appConfig.academy.tagline} />
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: startPageBootScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function RailFooter() {
  return (
    <span className="flex flex-col gap-0.5">
      {/* Each link gets a 24px-tall target so the stacked pair meets WCAG target size. */}
      <Link
        to="/settings"
        className="inline-flex min-h-3 items-center self-start underline decoration-1 underline-offset-[3px] hover:text-ink"
      >
        Settings
      </Link>
      <Link
        to="/privacy"
        className="inline-flex min-h-3 items-center self-start underline decoration-1 underline-offset-[3px] hover:text-ink"
      >
        Privacy policy
      </Link>
    </span>
  );
}

/** Screens that open before the student has answered anything. */
const READABLE_FIRST: readonly string[] = ["/privacy", "/terms"];

function Frame({ children }: { children: ReactNode }) {
  useAppLaunch();
  useNavDirection();
  useQuickTaps();
  const age = useAgeCheck();
  const terms = useTermsCheck();
  const [opening, setOpening] = useState(false);
  const opened = useCallback(() => {
    setOpening(false);
  }, []);
  // The policy and the terms can be read before answering, but they lead nowhere else.
  const reading = READABLE_FIRST.includes(useLocation().pathname);
  const step = !age.confirmed ? "age-check" : !terms.accepted ? "terms-check" : undefined;
  useRouteFocus(reading ? undefined : step);
  useStatusBar();
  const chrome = useChrome();

  if (step === "age-check" && !reading) {
    return (
      <AgeCheck
        onConfirm={() => {
          selectFeedback();
          setOpening(terms.accepted);
          age.confirm();
        }}
      />
    );
  }
  if (step === "terms-check" && !reading) {
    return (
      <TermsCheck
        onAccept={() => {
          selectFeedback();
          setOpening(true);
          terms.accept();
        }}
      />
    );
  }
  if (step !== undefined) {
    return (
      <AppShell academyName={appConfig.academy.name} nav={[]}>
        {children}
      </AppShell>
    );
  }
  return (
    <AppShell
      academyName={appConfig.academy.name}
      nav={primaryNav}
      chrome={chrome}
      railFooter={<RailFooter />}
      onNavSelect={selectFeedback}
    >
      {children}
      {opening && <OpenAfterWelcome onOpen={opened} />}
    </AppShell>
  );
}

/**
 * What index.html shows before React takes over: the age check, the terms, the picture
 * Today opens on, or the top of the Library, where the real page puts it. They
 * paint straight from the HTML instead of waiting for the JavaScript. All stay hidden, and
 * their pictures unloaded, unless that screen is opening (start-page.ts). In
 * the iOS app the launch screen covers this moment either way.
 */
export function HydrateFallback() {
  return (
    <div className="min-h-dvh bg-canvas lg:pl-[240px]">
      <div className="hidden in-data-[start=age]:block">
        <AgeCheck />
      </div>
      <div className="hidden in-data-[start=terms]:block">
        <TermsCheck />
      </div>
      <div className="hidden in-data-[start=today]:block">
        <div className="mx-auto w-full max-w-180 px-2 sm:px-4 sm:pt-3 lg:px-6 lg:pt-6">
          <Stage
            opening
            tone="charcoal"
            top={
              <p className="flex min-h-5.5 items-center gap-1 font-display-optical text-heading-sm text-on-image lg:invisible">
                <Logo tone="on-image" className="size-3.5" />
                {appConfig.academy.name}
              </p>
            }
          />
        </div>
      </div>
      <div className="hidden in-data-[start=library]:block">
        <div className="mx-auto w-full max-w-180 px-2 pt-[calc(env(safe-area-inset-top)+20px)] sm:px-4 lg:px-6 lg:pt-6">
          <PageHeader title="Library" />
          {/* The height of the search field, shortcuts and filters above the drinks. */}
          <div className="h-[295px] lg:h-[342px]" />
          <div className="grid grid-cols-2 gap-x-1.5 gap-y-3 sm:grid-cols-3 sm:gap-x-2">
            {FIRST_DRINKS.map((id) => (
              <div key={id} className="aspect-[4/5] overflow-hidden rounded-xl bg-sunken">
                <img
                  src={`/images/drinks/${id}-small.webp`}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <Frame>
        <Outlet />
      </Frame>
      {/* Outside the frame, so answering the first questions doesn't play it again. */}
      <LaunchMoment />
    </ToastProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const detail = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "Unknown error";

  return (
    <ToastProvider>
      <AppShell academyName={appConfig.academy.name} nav={primaryNav}>
        <ErrorState
          headingLevel="h1"
          className="mt-4"
          icon={<AlertTriangle aria-hidden size={24} strokeWidth={ICON_STROKE} />}
          title="Something broke on our side"
          description={
            <>
              <p>
                Your progress is stored on this device and hasn't been touched. Reload to try again.
              </p>
              {import.meta.env.DEV && (
                <pre className="mt-1 text-caption whitespace-pre-wrap">{detail}</pre>
              )}
            </>
          }
          action={<Button onClick={() => window.location.reload()}>Reload</Button>}
        />
      </AppShell>
    </ToastProvider>
  );
}
