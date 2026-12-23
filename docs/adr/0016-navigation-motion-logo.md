# 0016. Screen changes, key moments and one logo source

**Status:** Accepted · 2026-12-23

## Context

The owner asked for taps that feel "smooth and premium", for more animation at key moments, and for
a new logo.

## Decision

### Screens move the way iOS does

- Screen changes use the browser's View Transitions through React Router. A link's `data-nav` says
  how it moves: forward (the default), `back`, `tab`, or `open` and `close` for a drink, whose
  picture glides between the list and the recipe.
- Lessons, exams and drills are "focus" screens, without the tab bar. A route sets this with
  `handle: { chrome }`.

### Motion is saved for moments that matter

- The moments are: opening the app, opening a drink, a right or wrong answer, finishing a lesson,
  passing an exam or the Service Sim, and earning the certificate.
- Nothing loops, blocks a tap or makes the student wait.
- It's all CSS. No animation library.
- With Reduce Motion on, each moment becomes a short fade. Those overrides are in `tokens.css`.
  Keyframes that only an override uses must sit outside `@theme`, because Tailwind drops them
  otherwise. That once left the launch cover up for good; a two-second timer and an E2E test now
  guard against it.

### The launch moment

The iOS launch screen shows the still shaker. `LaunchMoment` draws the same shaker at the same size
and place, shakes it and opens onto Today, which has been loading underneath. It runs only in the
app, so it can't affect Lighthouse.

### One logo source

`src/design-system/logo.json` holds the shapes and both metals: gold, and oxblood for light pages.
The shaker is built from strips that follow its curve, so it reads as polished metal without
gradients, and the PDF can draw it too. The `Logo` component, the certificate PDF and
`scripts/generate-icons.mjs` (iOS icons, launch screen, website icons) all read it.

## Consequences

- Changing the logo is one file and one command.
- Someone on an older iOS without View Transitions gets instant screen changes, and nothing breaks.
