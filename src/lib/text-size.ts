import { isNativeApp } from "./platform";

/** What iOS calls "body" at the default setting, in points. */
const DEFAULT_BODY = 17;
const SMALLEST = 0.9;
/** Twice the size is what WCAG 1.4.4 asks for. iOS can ask for more than a phone's width can hold. */
const LARGEST = 2;
/** From here on, layouts make room: buttons wrap and step footers scroll with the page. */
const LARGE = 1.3;

/** How much to scale the app's text for the size iOS gives its own body text. */
export function textScale(bodyPoints: number): number {
  return Math.min(LARGEST, Math.max(SMALLEST, bodyPoints / DEFAULT_BODY));
}

/** Every size in the app is in rem, so this scales all of its text. */
export function applyTextScale(scale: number): void {
  const root = document.documentElement;
  root.style.fontSize = scale === 1 ? "" : `${String(Math.round(scale * 1000) / 10)}%`;
  root.toggleAttribute("data-large-text", scale >= LARGE);
}

/**
 * Follows the text size set on the iPhone (Settings, or Control Center), now
 * and whenever it changes. WebKit only offers that size as the font
 * `-apple-system-body`, so a hidden line of text set in it is measured.
 * Returns a function that stops.
 */
export function followSystemTextSize(): () => void {
  if (!isNativeApp() || !CSS.supports("font", "-apple-system-body")) return () => undefined;
  const probe = document.createElement("span");
  probe.setAttribute("aria-hidden", "true");
  probe.textContent = "M";
  probe.style.cssText =
    "font:-apple-system-body;position:fixed;top:0;left:0;visibility:hidden;pointer-events:none";
  document.body.append(probe);

  let current = 0;
  const measure = () => {
    const scale = textScale(parseFloat(getComputedStyle(probe).fontSize));
    if (!Number.isFinite(scale) || scale === current) return;
    current = scale;
    applyTextScale(scale);
    // The simulator check in CI reads this line.
    console.info(`[nca] text size ${String(Math.round(scale * 100))}%`);
  };
  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(probe);
  return () => {
    observer.disconnect();
    probe.remove();
  };
}
