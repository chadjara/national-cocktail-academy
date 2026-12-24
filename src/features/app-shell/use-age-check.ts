import { useCallback, useState } from "react";

import { AGE_CONFIRMATION_KEY, ageConfirmation, isAgeConfirmed } from "./age-confirmation";

function readConfirmed(): boolean {
  try {
    return isAgeConfirmed(localStorage.getItem(AGE_CONFIRMATION_KEY));
  } catch {
    return isAgeConfirmed(null);
  }
}

/** Whether the app may open, and how to say it may. Mount once. */
export function useAgeCheck(): { confirmed: boolean; confirm: () => void } {
  const [confirmed, setConfirmed] = useState(readConfirmed);
  const confirm = useCallback(() => {
    try {
      localStorage.setItem(AGE_CONFIRMATION_KEY, ageConfirmation());
    } catch {
      // Without storage the app still opens, and asks again next time.
    }
    setConfirmed(true);
  }, []);
  return { confirmed, confirm };
}
