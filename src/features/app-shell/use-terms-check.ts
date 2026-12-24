import { useCallback, useState } from "react";

import { TERMS_ACCEPTANCE_KEY, isTermsAccepted, termsAcceptance } from "./terms-acceptance";

function readAccepted(): boolean {
  try {
    return isTermsAccepted(localStorage.getItem(TERMS_ACCEPTANCE_KEY));
  } catch {
    return false;
  }
}

/** Whether the current Terms of Use are accepted, and how to accept them. Mount once. */
export function useTermsCheck(): { accepted: boolean; accept: () => void } {
  const [accepted, setAccepted] = useState(readAccepted);
  const accept = useCallback(() => {
    try {
      localStorage.setItem(TERMS_ACCEPTANCE_KEY, termsAcceptance());
    } catch {
      // Without storage the app still opens, and asks again next time.
    }
    setAccepted(true);
  }, []);
  return { accepted, accept };
}
