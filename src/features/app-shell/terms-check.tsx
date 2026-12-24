import { Button } from "~/design-system";
import { termsSummary } from "~/features/legal/terms-of-use";

import { WelcomeLink, WelcomeScreen } from "./welcome-screen";

/**
 * Asked once, after the age check, and again when the terms change. What the
 * button does is said above it and on it, so tapping it is a clear yes.
 * index.html holds this screen too (HydrateFallback in root.tsx).
 */
export function TermsCheck({ onAccept }: { onAccept?: () => void }) {
  return (
    <WelcomeScreen compact>
      <div className="flex flex-col gap-3">
        <h1
          tabIndex={-1}
          className="text-center font-display-optical text-display-md font-normal tracking-[-0.02em] outline-none"
        >
          Before you start
        </h1>
        <ul className="flex list-disc flex-col gap-1 pl-2.5 text-base text-on-image/85">
          {termsSummary.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className="flex flex-wrap justify-center gap-x-2">
          <WelcomeLink to="/terms">Read the Terms of Use</WelcomeLink>
          <WelcomeLink to="/privacy">Privacy policy</WelcomeLink>
        </div>
        <div className="flex flex-col gap-1.5 text-center">
          <p className="text-base text-on-image">
            By tapping “I agree to the Terms of Use”, you accept the full Terms.
          </p>
          <Button variant="on-image" size="xl" fullWidth onClick={onAccept}>
            I agree to the Terms of Use
          </Button>
        </div>
      </div>
    </WelcomeScreen>
  );
}
