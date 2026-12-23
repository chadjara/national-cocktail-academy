# 0018. Text size, focus, quick taps and the clock

**Status:** Accepted · 2026-12-23. Adds to 0016.

## Context

The accessibility pass for 1.0.0 went past what axe can check, and found that:

- The app ignored the text size set on the iPhone. At twice the size, six screens scrolled sideways.
- A link takes its focus with it when its screen goes, so VoiceOver was left on nothing after every
  move to a new screen.
- While a screen change plays, the browser drops any tap. For almost half a second the app felt stuck.
- In light mode the clock and battery were black, even over a dark picture.
- Some controls were smaller than Apple's 44 points to touch.

## Decision

- **Text size:** `src/lib/text-size.ts` measures the font `-apple-system-body`, which is how WebKit
  offers the setting, and scales the root font size, from 90% to 200%. Every size is in rem. Spacing
  and titles grow half as fast, and the tab bar's labels stay put, as they do on iOS. From 130%,
  `<html data-large-text>` turns on the `large-text:` variant for layouts that need more room.
- **Focus:** `useRouteFocus` starts each new screen at its `h1`. Going back returns to the link that
  was tapped. Tabs keep their focus.
- **Quick taps:** `useQuickTaps` ends a screen change when a finger lands, then passes the tap on.
- **Clock:** a picture that runs to the top of the phone carries `data-picture-top`. `useStatusBar`
  turns the clock white while one is behind it.
- **Touch areas:** the `hit-area` utility grows a small control to 44 points without changing its look.
- **Increase Contrast** darkens secondary text and lines (`prefers-contrast` in `tokens.css`).
- **Vibration:** moving between tabs, steps and options now uses iOS's own selection tick. It had been
  the same tap as confirming something.

## Consequences

- A new screen needs an `h1`, and sizes in rem or tokens. `e2e/comfort.spec.ts` checks every route at
  200%.
- A new full-bleed picture must be dark at the top and carry `data-picture-top`.
- The simulator check changes the iPhone's text size while the app is open and saves a screenshot,
  because no desktop browser has that font.
- iOS can go past 200%. The app stops there, where a phone's width runs out.
