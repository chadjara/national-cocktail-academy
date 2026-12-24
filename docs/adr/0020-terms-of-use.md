# 0020. Accepting the Terms of Use on first use

**Status:** Accepted · 2026-12-24. Adds to 0019.

## Context

The privacy policy covers information, not what the app teaches: serving alcohol, allergens, mistakes
in a recipe, what the certificate is worth. The owner asked for a quick acceptance the first time the app is used.

## Decision

- **A second first-use screen, "Before you start",** right after the age check: four short lines, links
  to the full Terms and the privacy policy, and one button.
- **A button that says what it does.** "I agree to the Terms of Use", with the same said above it, so
  there's no doubt what a tap accepts. That's also why it isn't folded into "Yes, I'm 21 or older".
- **The terms live in the app** (`/terms`, `src/features/legal/terms-of-use.ts`). They open before
  accepting, lead nowhere else until then, and are linked in Settings.
- **The version is kept, with the date,** in `localStorage` (`terms-acceptance.ts`), so `index.html`
  can read it before first paint. A new `terms.version` in `app.config.ts` asks everyone again.
- **Not in backups, and not erased by "Erase all progress",** for the reasons in 0019.
- **Apple's standard license agreement still applies.** These Terms add to it and aren't a custom EULA
  in App Store Connect.

## Consequences

- Students who already have the app see this screen once after updating. Their progress is untouched.
- The acceptance is on the student's device, so the owner holds no record of who accepted.
- The privacy policy lists the acceptance among the things the app keeps.
- A lawyer is to read the Terms before the App Store release.
