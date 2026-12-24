import { useEffect, useState, type ReactNode } from "react";

import { Logo } from "~/design-system";
import { isNativeApp } from "~/lib/platform";

/** The launch color over everything, opening onto the screen underneath. Taps go straight through it. */
function Curtain({
  onOpen,
  delay,
  children,
}: {
  onOpen: () => void;
  delay?: string;
  children?: ReactNode;
}) {
  useEffect(() => {
    // The animation ends it; this makes sure nothing can ever leave it up.
    const timer = setTimeout(onOpen, 2000);
    return () => {
      clearTimeout(timer);
    };
  }, [onOpen]);
  return (
    <div
      aria-hidden
      data-launch
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onOpen();
      }}
      style={delay === undefined ? undefined : { animationDelay: delay }}
      className="pointer-events-none fixed inset-0 z-50 flex animate-launch-open items-center justify-center bg-launch"
    >
      {children}
    </div>
  );
}

/**
 * Picks up where the iOS launch screen leaves off: the same shaker, the same
 * size and place. It gives one quick shake and opens onto Today, which has
 * been loading underneath. Once per launch.
 */
export function LaunchMoment() {
  const [playing, setPlaying] = useState(isNativeApp);
  const [open] = useState(() => () => {
    setPlaying(false);
  });
  if (!playing) return null;
  return (
    <Curtain onOpen={open}>
      {/* The launch image is a square that covers the screen, with the shaker 18% of its width. */}
      <Logo tone="on-image" glint className="size-[18vmax] animate-launch-shake" />
    </Curtain>
  );
}

/** Opens the app the same way once the student has answered the age check and accepted the terms. */
export function OpenAfterWelcome({ onOpen }: { onOpen: () => void }) {
  return <Curtain onOpen={onOpen} delay="0ms" />;
}
