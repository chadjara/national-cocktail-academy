import { appConfig } from "~/config/app.config";

/**
 * Whether the student has said they're old enough. It lives in localStorage
 * because index.html reads it before first paint (start-page.ts), and so that a
 * backup restored on another phone doesn't answer for whoever holds it. It's
 * the age they confirmed and the date, e.g. "21 2026-12-24". A "No" isn't kept.
 */
export const AGE_CONFIRMATION_KEY = "academy.age-confirmed";

/** The age to confirm, or undefined when the app is set up not to ask. */
export const minimumAge =
  appConfig.ageGate.mode === "confirm-age" ? appConfig.ageGate.minimumAge : undefined;

/** Raising the minimum age asks everyone again. */
export function isAgeConfirmed(stored: string | null, minimum = minimumAge): boolean {
  if (minimum === undefined) return true;
  const age = stored === null ? undefined : /^(\d{2}) \d{4}-\d{2}-\d{2}$/.exec(stored)?.[1];
  return age !== undefined && Number(age) >= minimum;
}

export function ageConfirmation(now: Date = new Date()): string {
  return `${String(minimumAge ?? 0).padStart(2, "0")} ${now.toISOString().slice(0, 10)}`;
}
