import "~/lib/zod-setup";

import { AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import { appConfig } from "~/config/app.config";
import {
  AppShell,
  Button,
  ErrorState,
  ICON_STROKE,
  Logo,
  Stage,
  ToastProvider,
} from "~/design-system";
import { LaunchMoment } from "~/features/app-shell/launch-moment";
import { startPageBootScript } from "~/features/app-shell/start-page";
import { useAppLaunch, useNavDirection } from "~/features/app-shell/use-app-launch";
import { themeBootScript } from "~/features/theme/theme";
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

function Frame({ children }: { children: ReactNode }) {
  useAppLaunch();
  useNavDirection();
  const chrome = useChrome();
  return (
    <AppShell
      academyName={appConfig.academy.name}
      nav={primaryNav}
      chrome={chrome}
      railFooter={<RailFooter />}
      onNavSelect={selectFeedback}
    >
      {children}
      <LaunchMoment />
    </AppShell>
  );
}

/**
 * What index.html shows before React takes over. It is the same file for every
 * screen, so it is blank (just the page background) except when the app opens
 * on Today: then the dark frame of Today's picture, where the real page puts it, paints
 * straight from the HTML instead of waiting for the JavaScript. In the iOS app
 * the launch screen covers this moment either way.
 */
export function HydrateFallback() {
  return (
    <div className="min-h-dvh bg-canvas">
      <div className="hidden in-data-[start=today]:block">
        <div className="mx-auto w-full max-w-180 px-2 sm:px-4 sm:pt-3 lg:px-6 lg:pt-6">
          <Stage
            tone="charcoal"
            top={
              <p className="flex items-center gap-1 font-display-optical text-heading-sm text-on-image">
                <Logo tone="on-image" className="size-3.5" />
                {appConfig.academy.name}
              </p>
            }
          />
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
