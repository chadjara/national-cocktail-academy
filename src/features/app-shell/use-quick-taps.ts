import { useEffect } from "react";

/** Further than this and the finger was scrolling. */
const SLOP = 10;
const TAPPABLE = "a, button, label, input, select, textarea, summary";

/**
 * Lets a student tap as fast as they like. While a screen change plays, the
 * browser shows pictures of the two screens and drops any tap on them, so for
 * nearly half a second the app would feel stuck. This ends the animation the
 * moment a finger lands, then passes the tap to whatever is under it. Mount once.
 */
export function useQuickTaps(): void {
  useEffect(() => {
    // Older iPhones don't have screen transitions, so there's nothing to do.
    if (!("startViewTransition" in document)) return;
    const start = document.startViewTransition.bind(document);
    let playing: ViewTransition | undefined;
    let landed: { x: number; y: number; transition: ViewTransition } | undefined;
    let waiting = false;

    document.startViewTransition = (...args) => {
      const transition = start(...args);
      playing = transition;
      const done = () => {
        if (playing === transition) playing = undefined;
      };
      transition.finished.then(done, done);
      return transition;
    };

    const onDown = (event: PointerEvent) => {
      landed = undefined;
      if (!playing || !event.isPrimary || event.button !== 0) return;
      landed = { x: event.clientX, y: event.clientY, transition: playing };
      // Skipping before it has started playing rejects `ready`, which is expected.
      playing.ready.catch(() => undefined);
      playing.skipTransition();
    };
    const onUp = (event: PointerEvent) => {
      const tap = landed;
      landed = undefined;
      if (!tap || Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > SLOP) return;
      waiting = true;
      const pass = () => {
        // A moment for the browser's own click, in case it found its way.
        setTimeout(() => {
          if (!waiting) return;
          waiting = false;
          const target = document.elementFromPoint(tap.x, tap.y)?.closest(TAPPABLE);
          if (target instanceof HTMLElement) target.click();
        }, 30);
      };
      tap.transition.finished.then(pass, pass);
    };
    const onClick = (event: MouseEvent) => {
      if (event.target !== document.documentElement) waiting = false;
    };
    const onCancel = () => {
      landed = undefined;
    };

    window.addEventListener("pointerdown", onDown, true);
    window.addEventListener("pointerup", onUp, true);
    window.addEventListener("pointercancel", onCancel, true);
    window.addEventListener("click", onClick, true);
    return () => {
      document.startViewTransition = start;
      window.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("pointerup", onUp, true);
      window.removeEventListener("pointercancel", onCancel, true);
      window.removeEventListener("click", onClick, true);
    };
  }, []);
}
