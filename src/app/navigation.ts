import type { NavItem } from "~/design-system";

/** The four tabs. My Bar lives in the Library; Pour Trainer and Bar Math in Practice. */
export const primaryNav: readonly NavItem[] = [
  { to: "/", label: "Today", icon: "today", end: true },
  { to: "/learn", label: "Learn", icon: "learn" },
  { to: "/practice", label: "Practice", icon: "practice" },
  { to: "/library", label: "Library", icon: "library" },
];
