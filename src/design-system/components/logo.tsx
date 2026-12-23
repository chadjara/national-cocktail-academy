import { useId } from "react";

import { cn } from "../cn";
import logo from "../logo.json";

const fills: Readonly<Record<string, string>> = {
  deep: "fill-logo-deep",
  mid: "fill-logo-mid",
  light: "fill-logo-light",
  shine: "fill-logo-shine",
};

/**
 * The academy's shaker, in polished metal: oxblood on a light page, gold
 * everywhere else. The shapes live in logo.json, the one source for the app
 * icon, the launch screen, the certificate and the website files too.
 */
export function Logo({
  tone = "page",
  glint = false,
  className,
}: {
  /** "page" on the app's background; "on-image" on a picture or the brand color. */
  tone?: "page" | "on-image";
  /** A band of light crosses the shaker once, as the app opens. */
  glint?: boolean;
  className?: string;
}) {
  const clip = useId();
  return (
    <svg
      viewBox={`0 0 ${String(logo.viewBox)} ${String(logo.viewBox)}`}
      aria-hidden
      className={cn("shrink-0 overflow-visible", tone === "on-image" && "logo-gold", className)}
    >
      {logo.parts.map((part) => (
        <path key={part.d} d={part.d} className={fills[part.tone]} />
      ))}
      {glint && (
        <>
          <clipPath id={clip}>
            {logo.parts.map((part) => (
              <path key={part.d} d={part.d} />
            ))}
          </clipPath>
          <g clipPath={`url(#${clip})`}>
            <rect
              width="90"
              height={logo.viewBox}
              className="translate-x-[-260px] animate-launch-glint fill-[#fffaf0]/85"
            />
          </g>
        </>
      )}
    </svg>
  );
}
