import { appConfig } from "~/config/app.config";

/**
 * Whether the student has accepted the Terms of Use, and which version. Kept
 * like the age confirmation (age-confirmation.ts): in localStorage, read before
 * first paint, and never in a backup, so whoever holds the next phone accepts
 * for themselves. It's the version and the date, e.g. "2026-12-24 2026-12-30".
 */
export const TERMS_ACCEPTANCE_KEY = "academy.terms-accepted";

export const termsVersion = appConfig.terms.version;

/** A newer version asks everyone again. Versions are dates, so they compare as text. */
export function isTermsAccepted(stored: string | null, version = termsVersion): boolean {
  const accepted =
    stored === null ? undefined : /^(\d{4}-\d{2}-\d{2}) \d{4}-\d{2}-\d{2}$/.exec(stored)?.[1];
  return accepted !== undefined && accepted >= version;
}

export function termsAcceptance(now: Date = new Date()): string {
  return `${termsVersion} ${now.toISOString().slice(0, 10)}`;
}
