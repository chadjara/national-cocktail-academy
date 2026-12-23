import { useEffect } from "react";

import { setStatusBarOverPicture, syncStatusBar } from "~/lib/native";

/** Marks a picture that runs up behind the clock. */
const PICTURE = "[data-picture-top]";
/** The middle of the clock on every iPhone is below this, and any inset picture starts lower. */
const STRIP = 16;

/**
 * Keeps the clock and battery readable: white while a picture is behind them,
 * the theme's own color once it has scrolled away. `<html data-over-picture>`
 * tells the frame the same thing. Mount once.
 */
export function useStatusBar(): void {
  useEffect(() => {
    const root = document.documentElement;
    const under = new Set<Element>();
    const watched = new Set<Element>();

    const update = () => {
      const over = under.size > 0;
      root.toggleAttribute("data-over-picture", over);
      setStatusBarOverPicture(over);
    };

    let strip: IntersectionObserver | undefined;
    const watch = () => {
      for (const element of watched) {
        if (element.isConnected) continue;
        strip?.unobserve(element);
        watched.delete(element);
        if (under.delete(element)) update();
      }
      for (const element of document.querySelectorAll(PICTURE)) {
        if (watched.has(element)) continue;
        watched.add(element);
        strip?.observe(element);
      }
    };
    const start = () => {
      strip?.disconnect();
      watched.clear();
      under.clear();
      strip = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) under.add(entry.target);
            else under.delete(entry.target);
          }
          update();
        },
        { rootMargin: `0px 0px -${String(window.innerHeight - STRIP)}px 0px` },
      );
      watch();
      update();
    };

    start();
    const changes = new MutationObserver(watch);
    changes.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", start);
    // Light and dark can switch by themselves at sunset.
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    dark.addEventListener("change", syncStatusBar);
    return () => {
      strip?.disconnect();
      changes.disconnect();
      window.removeEventListener("resize", start);
      dark.removeEventListener("change", syncStatusBar);
    };
  }, []);
}
