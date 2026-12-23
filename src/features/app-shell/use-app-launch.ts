import { useEffect } from "react";

import { finishLaunch } from "~/lib/native";
import { followSystemTextSize } from "~/lib/text-size";

/** Sets the text size, then ends the iOS launch screen once the first screen has rendered. Mount once. */
export function useAppLaunch(): void {
  useEffect(() => {
    const stop = followSystemTextSize();
    finishLaunch();
    return stop;
  }, []);
}

/**
 * Tells the stylesheet which way a screen change moves, from the link that was
 * tapped (`data-nav`: "tab", "back", "open" or "close"; anything else goes forward) or from the
 * browser's back gesture. Mount once.
 */
export function useNavDirection(): void {
  useEffect(() => {
    const root = document.documentElement;
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link) root.dataset.nav = link.dataset.nav ?? "forward";
    };
    const onPop = () => {
      // A back button that goes back in history has already said how it moves.
      if (root.dataset.nav !== "close") root.dataset.nav = "back";
    };
    // iOS only shows :active on touch once the page listens for touches.
    const onTouch = () => undefined;
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop, true);
    document.addEventListener("touchstart", onTouch, { passive: true });
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop, true);
      document.removeEventListener("touchstart", onTouch);
    };
  }, []);
}
