import { useEffect, useState } from "react";

import { Logo } from "~/design-system";
import { isNativeApp } from "~/lib/platform";

/**
 * Picks up where the iOS launch screen leaves off: the same shaker, the same
 * size and place. It gives one quick shake and opens onto Today, which has
 * been loading underneath. Once per launch, and taps go straight through it.
 */
export function LaunchMoment() {
  const [playing, setPlaying] = useState(isNativeApp);
  useEffect(() => {
    // The animation ends it; this makes sure nothing can ever leave it up.
    const timer = setTimeout(() => {
      setPlaying(false);
    }, 2000);
    return () => {
      clearTimeout(timer);
    };
  }, []);
  if (!playing) return null;
  return (
    <div
      aria-hidden
      data-launch
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setPlaying(false);
      }}
      className="pointer-events-none fixed inset-0 z-50 flex animate-launch-open items-center justify-center bg-launch"
    >
      {/* The launch image is a square that covers the screen, with the shaker 18% of its width. */}
      <Logo tone="on-image" glint className="size-[18vmax] animate-launch-shake" />
    </div>
  );
}
