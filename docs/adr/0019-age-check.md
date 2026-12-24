# 0019. Asking for age before the app opens

**Status:** Accepted · 2026-12-24. Ends the deferral in 0011.

## Context

The academy teaches bartending with alcohol, and its privacy policy says it's for adults of legal
drinking age. Nothing in the app asked. The owner chose 21 or older, knowing that some states let
people serve or bartend at 18.

## Decision

- **One question, once.** "Are you 21 or older?", in front of every screen, before anything else
  opens. The minimum comes from `ageGate` in `app.config.ts`. Raising it asks everyone again.
- **Yes or no, not a birthday or ID.** A birthday can be made up as easily as a "Yes", and it's more
  private information to hold. The check shows the question was asked. It doesn't prove an age, and
  the privacy policy says so.
- **"Yes" is kept** in `localStorage` as the age and the date (`age-confirmation.ts`). `index.html`
  reads it before first paint, so a new student never sees another screen first.
- **"No" isn't kept.** The app stays closed, with a way back for a mistaken tap.
- **Not in backups.** A backup restored on another phone doesn't answer for whoever holds it. "Erase
  all progress" leaves the answer alone, as it does units and theme.
- **The privacy policy can be read first.** `/privacy` opens without an answer, and leads nowhere else.

## Consequences

- Students who already have the app see the question once after updating. Their progress is untouched.
- Browser tests start as a student who has answered (`playwright.config.ts`), except
  `e2e/age-check.spec.ts`. Lighthouse (`scripts/lighthouse-setup.cjs`) and the App Store screenshots
  answer it too, so they show the real screens.
- Texas, and other states soon, have laws about age information that Apple shares with apps. Apple's
  Declared Age Range API groups everyone 18 and over, so it can't replace this question. Whether the
  app also needs it is a question for the owner's lawyer before the App Store release.
