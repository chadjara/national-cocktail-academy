import type { ReactNode } from "react";

import { cn } from "../cn";

export type NavIconName = "today" | "learn" | "practice" | "library";

const HOUSE = "M3.5 10.6 12 3.6l8.5 7V19a1.6 1.6 0 0 1-1.6 1.6H5.1A1.6 1.6 0 0 1 3.5 19z";
const CAP = "M12 4.4 1.9 9.3 12 14.2l10.1-4.9z";
const CAP_BASE = "M6.2 11.6v4.5c0 1.5 2.6 2.9 5.8 2.9s5.8-1.4 5.8-2.9v-4.5L12 14.4z";
const SHAKER = "M7.4 8.6h9.2l-1.3 11a1.4 1.4 0 0 1-1.4 1.2h-3.8a1.4 1.4 0 0 1-1.4-1.2z";
const SHAKER_TOP = "M9.2 5.9h5.6l1.8 2.7H7.4z";
const MARTINI = "M3.6 4.4h16.8L12 13z";

/** Each icon has an outline and a solid drawing of the same shape. */
const shapes: Record<NavIconName, { outline: ReactNode; solid: ReactNode }> = {
  today: {
    outline: (
      <>
        <path d={HOUSE} />
        <path d="M9.4 20.4v-6h5.2v6" />
      </>
    ),
    solid: (
      <path
        fillRule="evenodd"
        d={`${HOUSE} M9.6 20.6v-5.4a.8.8 0 0 1 .8-.8h3.2a.8.8 0 0 1 .8.8v5.4z`}
      />
    ),
  },
  learn: {
    outline: (
      <>
        <path d={CAP} />
        <path d="M6.2 11.6v4.5c0 1.5 2.6 2.9 5.8 2.9s5.8-1.4 5.8-2.9v-4.5" />
        <path d="M22.1 9.3v5.6" />
      </>
    ),
    solid: (
      <>
        <path d={CAP} />
        <path d={CAP_BASE} transform="translate(0 1.3)" />
        <path d="M22.1 9.3v5.6" />
      </>
    ),
  },
  practice: {
    outline: (
      <>
        <path d={SHAKER} />
        <path d={SHAKER_TOP} />
        <path d="M10.6 5.9V3.4h2.8v2.5" />
      </>
    ),
    solid: (
      <>
        <path d={SHAKER} transform="translate(0 .9)" />
        <path d={SHAKER_TOP} transform="translate(0 -.5)" />
        <path d="M10.6 5.2V3.2h2.8v2z" />
      </>
    ),
  },
  library: {
    outline: (
      <>
        <path d={MARTINI} />
        <path d="M12 13v7.4M7.8 20.4h8.4" />
        <path d="M6.7 7.6h10.6" />
      </>
    ),
    solid: (
      <>
        <path d={MARTINI} />
        <path d="M12 13v7.4M7.8 20.4h8.4" />
      </>
    ),
  },
};

/** A tab icon that fills in when its tab is selected. */
export function NavIcon({
  name,
  active,
  size = 26,
}: {
  name: NavIconName;
  active: boolean;
  size?: number;
}) {
  const { outline, solid } = shapes[name];
  const layer = "transition-[opacity,transform] duration-(--duration-slow) origin-center";
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g fill="none" className={cn(layer, active ? "opacity-0" : "opacity-100")}>
        {outline}
      </g>
      <g
        fill="currentColor"
        strokeWidth={1.2}
        className={cn(
          layer,
          "ease-(--ease-spring)",
          active ? "scale-100 opacity-100" : "scale-80 opacity-0",
        )}
      >
        {solid}
      </g>
    </svg>
  );
}
