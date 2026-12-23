import { useId } from "react";

import { cn } from "../cn";
import logo from "../logo.json";

const [cx, cy] = logo.center;

/**
 * The academy's shaker. The shapes live in logo.json, the one source for the
 * app icon, the launch screen, the certificate and the website files too.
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
      className={cn("shrink-0 overflow-visible", className)}
    >
      <g transform={`rotate(${String(logo.tilt)} ${String(cx)} ${String(cy)})`}>
        {logo.parts.map((part) => (
          <path
            key={part.d}
            d={part.d}
            className={
              tone === "on-image"
                ? part.color === "brass"
                  ? "fill-[#c79a4b]"
                  : "fill-[#f5f1e9]"
                : part.color === "brass"
                  ? "fill-logo-brass"
                  : "fill-logo-body"
            }
          />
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
                width="110"
                height={logo.viewBox}
                className="translate-x-[-260px] animate-launch-glint fill-[#ffe9c2]/75"
              />
            </g>
          </>
        )}
      </g>
    </svg>
  );
}
