import { useEffect, useRef, useState } from "react";

import { appConfig } from "~/config/app.config";
import { Button } from "~/design-system";

import { minimumAge } from "./age-confirmation";
import { WelcomeLink, WelcomeScreen } from "./welcome-screen";

/**
 * Asked once, before anything else opens. It carries on from the launch screen:
 * the same color, the same shaker. index.html holds it too (HydrateFallback in
 * root.tsx), so a new student never sees another screen first.
 */
export function AgeCheck({ onConfirm }: { onConfirm?: () => void }) {
  const [refused, setRefused] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const answered = useRef(false);
  const age = String(minimumAge);

  // The words change in place, so VoiceOver starts again at the new heading.
  useEffect(() => {
    if (answered.current) heading.current?.focus({ preventScroll: true });
  }, [refused]);
  const answer = (no: boolean) => {
    answered.current = true;
    setRefused(no);
  };

  return (
    <WelcomeScreen>
      <div className="flex flex-col gap-4 text-center">
        <div className="flex flex-col gap-1.5">
          <h1
            ref={heading}
            tabIndex={-1}
            className="font-display-optical text-display-md font-normal tracking-[-0.02em] outline-none"
          >
            {refused ? `Come back when you're ${age}` : `Are you ${age} or older?`}
          </h1>
          <p className="text-lg text-on-image/85">
            {refused
              ? `${appConfig.academy.name} is for adults ${age} and older, so we can't open it for you yet.`
              : `${appConfig.academy.name} is bartending training for adults of legal drinking age.`}
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          {/* Keyed, so no button fades into another as the answers change. */}
          {refused ? (
            <Button
              key="back"
              variant="on-image-outline"
              size="xl"
              fullWidth
              onClick={() => {
                answer(false);
              }}
            >
              Go back
            </Button>
          ) : (
            <>
              <Button key="yes" variant="on-image" size="xl" fullWidth onClick={onConfirm}>
                {`Yes, I'm ${age} or older`}
              </Button>
              <Button
                variant="on-image-outline"
                size="xl"
                fullWidth
                onClick={() => {
                  answer(true);
                }}
              >
                No
              </Button>
            </>
          )}
        </div>
        <WelcomeLink to="/privacy">Privacy policy</WelcomeLink>
      </div>
    </WelcomeScreen>
  );
}
