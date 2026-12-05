import type { CSSProperties } from "react";

/**
 * Builds the inline style that staggers a reveal animation.
 * Uses a CSS custom property consumed by the `[data-reveal]` styles.
 */
export function revealDelay(index: number, step = 90, groupSize = 3): CSSProperties {
  const delay = (index % groupSize) * step;
  return { "--reveal-delay": `${delay}ms` } as CSSProperties;
}
