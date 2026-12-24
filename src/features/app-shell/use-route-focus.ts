import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

function focusHeading(main: HTMLElement): boolean {
  const heading = main.querySelector<HTMLElement>("h1");
  if (!heading) return false;
  if (!heading.hasAttribute("tabindex")) heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  return true;
}

/**
 * Puts VoiceOver and the keyboard where the student now is. A link takes its
 * focus with it when its screen goes, which leaves VoiceOver silent at the top
 * of nothing. So a new screen starts at its heading, and going back returns to
 * the link that was tapped. The tab bar stays put, so tabs keep their focus.
 * Mount once.
 *
 * @param cover The name of a screen standing in front of the route, if there is one.
 */
export function useRouteFocus(cover?: string): void {
  const { pathname } = useLocation();
  const place = cover ?? pathname;
  const previous = useRef(place);

  useEffect(() => {
    const from = previous.current;
    previous.current = place;
    if (from === place) return;
    const active = document.activeElement;
    if (active !== null && active !== document.body) return;

    const main = document.getElementById("main");
    const nav = document.documentElement.dataset.nav;
    const cameFrom =
      nav === "back" || nav === "close"
        ? main?.querySelector<HTMLElement>(`a[href="${CSS.escape(from)}"]`)
        : null;
    if (cameFrom) {
      cameFrom.focus({ preventScroll: true });
      return;
    }
    if (!main || focusHeading(main)) return;

    // Still reading the student's progress. Take the heading as soon as it's there.
    const observer = new MutationObserver(() => {
      if (document.activeElement !== document.body || focusHeading(main)) observer.disconnect();
    });
    observer.observe(main, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
    };
  }, [place]);
}
