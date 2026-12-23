import { useMatches } from "react-router";

import type { Chrome } from "~/design-system";

/** Exported by a route as `handle` to choose how much of the app frame it shows. */
export type RouteHandle = { chrome: Chrome };

export function useChrome(): Chrome {
  for (const match of useMatches()) {
    const handle = match.handle as Partial<RouteHandle> | undefined;
    if (handle?.chrome) return handle.chrome;
  }
  return "standard";
}
