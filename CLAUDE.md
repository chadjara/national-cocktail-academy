# CLAUDE.md: National Cocktail Academy

Project memory for Claude Code sessions. Read it first. The detailed docs are linked below, so
this file summarizes them instead of repeating them.

**Keep this file current.** Update it in the same PR as any significant change: a feature, a
decision, a bug found or fixed, a release, or a new owner instruction. Never drop an instruction
or a known issue without the owner's say-so.

## Standing instructions from the owner

- **Don't remove or change existing functionality without the owner's approval.** Propose it first.
- **Privacy:** never put the owner's email or other personal details in the product, in commits, or in requests to outside services. That includes contact details in a User-Agent; use a generic client name or ask.
- **The privacy policy guarantees nothing.** "Make no guarantees to privacy because I don't want someone to sue if there is a leak." It says what the app does today, says no security is promised, and limits liability "to the fullest extent the law allows". It covers "CJaraTech, National Cocktail Academy, site owners, operators, or creators", and uses "we attempt to prevent" (the owner chose it over "do our best", which can read as a promise), always next to what isn't guaranteed. It must still be true. The same goes for privacy wording elsewhere in the app: no "only on this device".
- **Secrets:** never ask for or accept them in chat. They live in GitHub Actions secrets (see the README's iOS section).
- **Commits and PRs:** no model identifiers in commits, PR titles or bodies, code or docs. End commits and PR bodies with the attribution lines the session provides.
- **PRs:** open one only when asked, or as part of a plan the owner approved. The usual milestone flow (PR, then merge, then TestFlight) has been approved each time through a plan.
- **Content must be accurate and checked against several sources.** Never teach one person's opinion as common practice. Example: build order was rewritten to start with ice and the spirit, as most bars do, noting that bars vary (PR 13).
- **Lessons must match the Library spec.** If a spec looks wrong, flag it for the owner's head-bartender review; don't change it. Never change an IBA spec silently: US practice goes in the drink's `note` ("Behind the bar"). Amounts in ml, multiples of 2.5.
- **Questions:** every wrong answer must be a mistake a real new bartender makes. No joke options, no trivia, no question with two defensible answers, no repeats within a course, and don't let the correct answer be the obviously longest. Each teaching lesson has 2–4 questions or scenarios; at least a third per course are `situation()` (diagnose-and-fix or what-do-you-do). `curriculum.test.ts` enforces the counts, the voice and the drink-lesson structure.
- **Pictures must match the spec exactly:** glass, color, garnish. Every drink uses the 3D render made from its recipe, in one style ("Yes, use this style for all 105 drinks"). The owner's own photo of a drink replaces its render. Never use AI-looking or branded images.
- **Look and feel:** clean, professional, not crowded, one task per screen. A refined version of the cream, oxblood and brass look. Taps smooth and premium; rich animation only at key moments.
- **The logo looks professional and sophisticated,** "not like some cheap artwork". The owner turned down three flat, simple shakers.
- **Quizzes are fair:** only ask what's settled. Where bars vary, teach it but don't quiz it. IBA and US amounts can differ and both be right.
- **Ounces in ¼ steps.** No ⅛ oz amounts.
- **No paid services** or anything that adds cost.

## Product

- **What it is:** a free, offline bartending academy for iPhone and iPad.
  - Name: **National Cocktail Academy**. Home-screen name: **NCA**.
  - Bundle id: `com.cjaratech.nationalcocktailacademy`.
  - Settings live in `src/config/app.config.ts`, validated by Zod.
- **No accounts, tracking or server.** All progress stays on the device in IndexedDB. Backups are files the student saves themselves.
- **Privacy policy:** hosted at cjaratech.com (`privacyPolicyUrl`) and mirrored word for word in `src/features/legal/privacy-policy.ts`. Change both together.
- **Disclaimer:** "an independent training app, not an accredited school or a government body". It is shown wherever the name could be mistaken for an official school.
- **Exams:** each course's exam unlocks after all its lessons. Essentials always asks about ID, cutting off and allergens; drink exams always mix recipe, method and "what went wrong?". 10 questions, 80% to pass, retakes right away (`retakeCooldownHours: 0`).
- **Program:** Essentials (12 lessons), then Core Cocktails (forty drinks, six courses): 66 lessons and 7 exams. Go Deeper is optional and never required (ADR 0017).
- **Age check:** "Are you 21 or older?", once, before anything opens (the owner chose 21). Yes or No, not a birthday or ID. Only a "Yes" and its date are kept, never in a backup (ADR 0019).
- **Terms of Use:** accepted once, right after the age check, with a button that says "I agree to the Terms of Use" (ADR 0020). Text in `src/features/legal/terms-of-use.ts`, shown at `/terms`. A change in meaning needs a new `terms.version` in `app.config.ts`, which asks everyone again. Like the privacy policy, they guarantee nothing.
- **Certificate of Completion:** requires the 7 program exams plus the Service Sim, which only orders the forty core drinks. The Sim shows the clock, but you pass on accuracy. It's made on the device as a PDF, and it's a completion certificate, not a verifiable credential (ADR 0006).
- **Units:** oz by default, or ml (30 ml = 1 oz).

Full spec and user stories: [docs/product-spec.md](docs/product-spec.md). Roadmap:
[docs/roadmap.md](docs/roadmap.md).

## Stack and architecture

- **App shell and build:**
  - Capacitor 8 iOS app (SPM: `ios/App/CapApp-SPM`), Vite 7, React 19.
  - React Router 7 in SPA mode (`ssr: false`, one `index.html`), Node ≥ 22, pnpm.
- **TypeScript:** strict, plus `exactOptionalPropertyTypes` and `noUncheckedIndexedAccess`. The `~/` alias maps to `src/`. `.mjs` scripts are type-checked too (`checkJs`).
- **Tailwind v4:** the tokens are in `src/design-system/tokens/tokens.css`, which resets `--color-*: initial`. So `text-white` doesn't exist; use `text-on-image`. Tone colors are `--tone-*`.
- **Data:**
  - **Zod 4:** in jitless mode (`src/lib/zod-setup.ts`) because of the CSP.
  - **Dexie, schema v8:** tables meta, favorites, barItems, lessonProgress, lessonPlaces, reviewCards, reviewLogs, practiceRuns, examAttempts, capstoneAttempts and certificate. Record schemas are in `src/lib/db/records.ts`, backup and restore in `src/lib/db/backup.ts`.
  - **Spaced repetition:** ts-fsrs, wrapped in `src/features/practice/services/scheduler.ts`.
- **Certificate:** pdf-lib, loaded lazily. Saving and sharing files goes through `src/lib/files.ts` (Capacitor Filesystem and Share).
- **CSP:** hash-based, added after the build by `scripts/postbuild.mjs` and `scripts/lib/csp.mjs`. Inline scripts are allowed only by their hash. `img-src 'self' data: blob:` means nothing is fetched from elsewhere.
- **Code layout:**
  - `src/app` (routes, root)
  - `src/features/<feature>/{components,hooks,services,repositories}`
  - `src/design-system` (components, patterns, tokens)
  - `src/content` (specs, curriculum, photos)
  - Full route map: [docs/architecture.md](docs/architecture.md). Data model: [docs/data-model.md](docs/data-model.md).

### Decisions (ADRs, in [docs/adr](docs/adr/README.md))

| ADR  | Decision                                                                                                          |
| ---- | ----------------------------------------------------------------------------------------------------------------- |
| 0001 | Local-first, no backend                                                                                           |
| 0002 | Vite and React Router 7, not Next.js                                                                              |
| 0003 | IndexedDB through Dexie, with versioned migrations                                                                |
| 0004 | Specs and curriculum as typed files, validated at build time                                                      |
| 0005 | FSRS for spaced repetition                                                                                        |
| 0006 | Completion certificates, not verifiable credentials                                                               |
| 0007 | Strict CSP from build-time hashes                                                                                 |
| 0008 | Pin proven major versions and upgrade deliberately                                                                |
| 0009 | Native iOS through Capacitor, built and signed in CI                                                              |
| 0010 | App-only distribution: no web or PWA build, and GitHub Pages retired                                              |
| 0011 | Courses are written by hand; drills are generated from the Library                                                |
| 0012 | Course exams and Responsible Service scenarios                                                                    |
| 0013 | Backup files and the certificate made on the device                                                               |
| 0014 | Imagery: scene photos, licenses, credits, everything bundled (its drink photos and line art are replaced by 0015) |
| 0015 | Every drink rendered in 3D from its own recipe                                                                    |
| 0016 | Screen changes, motion at key moments, one logo source                                                            |
| 0017 | Focused program, optional depth, one standard per technique, and how old progress carries over                    |
| 0018 | Text size, focus, quick taps, the clock over pictures, and touch areas                                            |
| 0019 | Asking for age before the app opens                                                                               |
| 0020 | Accepting the Terms of Use on first use                                                                           |

## What's built (by milestone)

- **M1–M2 (Library and My Bar):**
  - 105 specs: the IBA official list plus modern classics, in `src/content/cocktails`.
  - Search, filters, oz/ml, favorites.
  - My Bar: tick your bottles, see what you can make, and which bottle to buy next.
- **iOS:** Capacitor shell, CI simulator check (`ios.yml`), TestFlight upload (`testflight.yml`), privacy page.
- **M3 (Learn):** courses in `src/content/curriculum/courses`: `essentials.ts`, `core/`, `deeper/`, and one file per full course on the craft. 131 lessons (see 0.9.0).
- **M4 (Practice):**
  - Daily Review (FSRS cards per drink facet)
  - Speed Round (build tickets against the clock)
  - Pour Trainer and Bar Math
- **M5:**
  - Spirits & Products course.
  - Responsible Service scenarios.
  - Course exams: `src/features/learn/services/exam.ts`.
- **M6:**
  - Service Sim capstone: 8 tickets plus 4 guest moments, 80% to pass, any unsafe call fails (`src/features/practice/services/service-sim.ts`).
  - Certificate (`src/features/certificate`).
  - Your data: backup, restore, erase.
- **0.7.0, the visual refresh:**
  - 33 verified CC BY drink photos and 10 scene photos (`public/images`, entries in `src/content/photos.ts`).
  - Illustrations drawn from each spec for every drink (`drink-art.ts`, `drink-illustration.tsx`).
  - Family tone colors; hero headers on Today, Learn and Practice; course covers (`course-art.ts`); Library thumbnails; a `/credits` page.
- **First picture without waiting:** `index.html` paints Today's picture, or the Library's first drinks, before React loads (`src/features/app-shell/start-page.ts`, `HydrateFallback` in `src/app/root.tsx`). Today's last picture is remembered in `localStorage`. The preview server compresses text files.
- **0.7.1:**
  - App Store screenshots (`store/app-store`, `pnpm store:screenshots`).
  - The Highballs cover now uses the Cuba Libre highball photo instead of the Moscow Mule mug.
  - The "Today" label on the Today hero was removed.

- **Curriculum overhaul** (PR 19, shipped in 0.8.0):
  - Every question audited: 228 authored questions (was 98), 141 of them situations, plus 10 branching scenarios. Questions use `ask()` (knowledge) or `situation()` from `curriculum/helpers.ts`.
  - Drink lessons require `why`, `mistakes`, `finish` and `questions` (`CoreDrink` in `courses/drink-course.ts`); `specRecall: true` adds the generated whole-spec question (drill facet `"spec"` in `src/features/learn/services/drill.ts`) for the ten most-poured drinks.
  - New lessons: Prep (Bar Tools); Tasting and fixing balance, Zero-proof drinks (Technique); Ordering lingo, Opening and closing the station, Beer and wine service (Service).
  - New scenarios: the-borrowed-id, buying-for-a-friend, a-double-to-finish.
  - Screenshot captions read their counts from the content (`contentCounts()` in `scripts/store/seed.ts`).

- **0.8.0, the new look** (PR 20):
  - Every screen rebuilt: Today leads with the next lesson, Learn is one path, Practice leads with Daily Review, the Library opens on search with Saved (`/saved`) and My Bar on top, exams and drills show one task per screen.
  - Leaving a lesson keeps the student's place (`lessonPlaces`).
  - All 105 drinks rendered (`scripts/images/render-drinks.py`, `src/content/pictures.ts`, `drink-art.ts` with its `LOOKS` map). The 33 older drink photos are retired.
  - New shaker logo from `src/design-system/logo.json`. A slender polished-gold cobbler shaker on oxblood; oxblood metal on light pages.
  - Motion: launch, opening a drink, right and wrong answers, lesson finished, exam passed, certificate.
- **0.9.0, the focused program** (ADR 0017):
  - Essentials, six Core Cocktails courses (Sours, Stirred Classics, Highballs & Long Drinks, Mint, Herbs & Tropical, Sparkling, After Dinner), and optional Go Deeper (the six full courses, Tiki, More Classics). `listProgramCourses()` is what the certificate needs.
  - New: 12 Essentials lessons, Lemon Drop, Long Island, and More Classics' introduction.
  - One standard per technique in `src/content/standards.ts`, each with three or more sources; lessons show it with `standard("shake")`.
  - Progress carries over: `curriculum/moves.ts` (released; only add to it) and `lib/db/carry-over.ts`.
  - An independent accuracy review fixed 9 errors and 8 unfair questions, some from before 0.9.0.
- **1.0.0, final polish** (ADR 0018):
  - The app follows the iPhone's text size (90% to 200%). Use rem or tokens, and `large-text:` where a layout needs room.
  - Focus lands on each new screen's `h1`; going back returns to the link. Every screen needs an `h1`.
  - Taps during a screen change count (`use-quick-taps.ts`). Before, they were dropped for almost half a second.
  - The clock turns white over pictures (`data-picture-top`). It had been black on dark pictures in light mode since 0.8.0.
  - 44-point touch areas (`hit-area`), Increase Contrast, and the iOS selection tick.
  - New App Store screenshots, with pictures running up behind the clock as on a real iPhone.
- **1.0.1, the privacy policy** (dated 23 December 2026): rewritten to guarantee nothing. Settings and the certificate screen no longer say "only on this device". Also fixed: a tap landing before a screen change had started playing raised an error (since 1.0.0; the tap still worked).
- **1.1.0, the age check** (ADR 0019): `src/features/app-shell/age-check.tsx`. The privacy policy is dated 24 December 2026, with a new table row and a longer "Age and children".
- **1.2.0, the Terms of Use** (ADR 0020): "Before you start" follows the age check (`terms-check.tsx`, sharing `welcome-screen.tsx`). The privacy policy is rewritten, still dated 24 December 2026: it says what "Erase all progress" leaves behind, what reaches the owner through TestFlight and the contact page (which can take a photo, voice note and location), and no longer says "we will".
- **Next:** the owner's phone feedback on animation and vibration (none given before 1.0.0), then M7.

**Current version:** 1.2.0 (not on TestFlight yet; 1.1.0 is build 21).

## Commands

```bash
pnpm dev                 # dev server
pnpm build               # production build plus the CSP step
pnpm preview             # serve the build like the app loads it (port 4173)
pnpm typecheck && pnpm lint && pnpm format:check
pnpm test                # Vitest (518 tests)
pnpm e2e                 # Playwright, phone and desktop, axe in both themes (302 tests, 2 skipped); add --trace off
pnpm images:process <photo> drink|scene <id> [--focus=]   # add or replace a photo
node scripts/generate-icons.mjs   # app icons, launch screen, website icons, from logo.json
pnpm store:screenshots   # regenerate App Store screenshots (--skip-build to reuse the build)
pnpm ios:sync            # build and copy into the iOS project (macOS for Xcode)
```

## Release process

1. Branch, make logical commits, open a PR (GitHub MCP).
2. Poll the check runs over REST, because `gh pr checks` (GraphQL) is blocked here:
   `gh api repos/chadjara/national-cocktail-academy/commits/<sha>/check-runs`.
   - **Check names:** "Typecheck, lint, test, build, E2E, Lighthouse" and "Simulator build and launch".
   - **Lighthouse:** at least 0.9 for performance on `/` and `/library` (`lighthouserc.json`).
3. Merge with the merge method. Fast-forward local `main`; a stale `main` once shipped the wrong version.
4. Run `gh workflow run testflight.yml --repo chadjara/national-cocktail-academy --ref main`.
   - In the log, confirm "Archiving NCA x.y.z (build N)", ARCHIVE SUCCEEDED, Upload succeeded and EXPORT SUCCEEDED.
   - The version comes from `package.json`; the build number is the run number.
   - The archive is unsigned (`CODE_SIGNING_ALLOWED=NO`) and signed in the cloud at export.
5. Bump `package.json` for every build the owner should see as new.

## Testing gotchas

- **E2E:** wait for saved state before any reload (the "Completed" badge, or a saved best shown after in-app navigation). Dexie may not have committed yet.
- **On `/`, `index.html` already shows the frame of Today before the app loads.** Wait for the app shell (the `main` role), not just a heading.
- **Tailwind drops `@theme` keyframes** that only a Reduce Motion override names. Put those outside `@theme`.
- **The age check and the terms** are already answered for every test (`storageState` in `playwright.config.ts`), for Lighthouse (`scripts/lighthouse-setup.cjs`) and for the screenshots. `e2e/age-check.spec.ts` and `e2e/terms.spec.ts` start without.
- **Before an axe check,** wait for entrances to finish (`expectAccessible` in `e2e/accessibility.spec.ts`).
- **Toasts:** match their text exactly (`{ exact: true }`), because the live region repeats it.
- **Prettier reflows code,** so string-replacement edits made by script can miss. Use the Edit tool or grep afterwards.
- **Lighthouse:** an image LCP is modeled as waiting on every script loaded before it. A text LCP at first paint is not. Keep the largest image on the first screen in the HTML.
- **Lint patterns already in use:**
  - `defined()` instead of non-null assertions
  - module-level helpers for `Date.now`
  - a `STATES` array instead of enum assignment

## Photos and imagery

- **Licenses:** only CC0, public domain or CC BY. Every photo has an entry in `src/content/photos.ts`, and `/credits` lists them all. CC BY photos must stay credited.
- **Process:** `pnpm images:process` crops drinks to 4:3 (1200px plus a 480px small version, in `public/images/drink-photos`) and scenes to 3:2 (1200px plus 600px), and strips metadata. `photos.test.ts` checks that files and entries match.
- **The owner's own photos:** use the license "Owner's photo".
- **Searching:** the Openverse API works (200 requests a day, 20 a minute, anonymous). Pexels is blocked. Wikimedia returns 429 without a contact User-Agent, which must not be sent. Unsplash needs a key.

## Brand palette

- **Oxblood:** `#74202E`, the accent color and launch screen.
- **Brass:** `#7D6026`.
- **Cream:** `#F5F1E9`, the light background.
- **Near-black:** `#12110F`, the dark background.
- **Family tones:**
  - crimson `#7A1626`
  - amber `#844515`
  - copper `#86401F`
  - emerald `#1F5A3A`
  - teal `#0F5257`
  - slate `#2F4A5E`
  - charcoal `#2E2A26`
  - citrus `#74560F`
  - champagne `#6B572B`
  - mocha `#4A2C1F`

## Known issues and limits

- **Curriculum flags for head-bartender review** (from the overhaul PR): the Caipirinha spec's "muddle gently" step vs the lessons' firmer press; the shaker direction (small tin toward you); prep shelf lives, house pours and cash/tab procedures left to house rules; the a-double-to-finish grading.
- **More for the head bartender** (from the 0.9.0 review; recipes were left alone):
  - Long Island: ours has 30 ml lemon and 20 ml syrup; the IBA page has 25 and 30.
  - Lemon Drop: ours uses citron vodka; the IBA page says plain vodka.
  - Gin Basil Smash: now an IBA drink (cocktail glass, no garnish, no muddling); ours is on the rocks with a sprig.
  - Mai Tai, Vieux Carré and Pisco Sour garnish, bitters or glass differ from the IBA pages without a note.
  - Buck's Fizz: many sources give it more Champagne than a Mimosa; our note calls it the same drink.
  - Recipe steps say "strain" where the standard says to double strain drinks served up.
  - Build order for shaken drinks: sources split between spirit first and cheapest ingredient first. The standard says so.
- **Students who finished a course before the overhaul** see its new lessons as unfinished. Passed exams and certificates are unaffected.

- **State age laws:** Texas (in force since June 2026, still in court) and California (from 1 January 2027) may require using the age group Apple shares. Its Declared Age Range API stops at 18 and over. Not built; the owner is to ask a lawyer.
- **Erase all progress** leaves the copies of backup and certificate files that `src/lib/files.ts` writes to the app's cache. The privacy policy says so. Deleting them after sharing would be better.
- **Renders:** changing a recipe's glass, color, ice or garnish means rendering that drink again (README, Pictures).
- **Screenshots:** the exam question and the Service Sim drink are random, so they change each time the screenshots are regenerated.
- **Website icons** for cjaratech.com are in `store/website-icons`; the owner uploads them.

## Open items

- **M7:**
  - content review by a head bartender
  - App Store listing copy (subtitle, keywords, description)
  - a VoiceOver walk-through on a real iPhone (the 1.0.0 pass was done in a browser and the simulator)
- **App Store Connect:**
  - App Privacy: "Data Not Collected"
  - Age rating: 18+ (Apple replaced 17+ on iOS 26 and later)
  - Upload the screenshots (`store/app-store/README.md`)
- **For the owner:**
  - Publish the privacy policy from 1.2.0 (dated 24 December 2026) on cjaratech.com. The page there is the 23 December one, which matched 1.0.1 word for word. The site is managed through ChatGPT, so give the owner a prompt to paste there with the full text.
  - Have a lawyer read that policy and the Terms of Use before the App Store release.
  - Unpublish the old GitHub Pages site. It still shows an old version of the policy.
  - Upload the website icons (`store/website-icons/README.md`).
