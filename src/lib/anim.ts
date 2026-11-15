import type { CSSProperties } from "react";

/** Animation delay for staged elements: style={d(300)} sets --d to 300ms. */
export const d = (ms: number, extra?: CSSProperties | Record<string, string>) =>
  ({ "--d": `${Math.max(0, ms)}ms`, ...extra }) as unknown as CSSProperties;

/** Runs in <head> before paint: marks that JavaScript is on, so scroll animations may hide content until it appears. */
export const motionBootScript = "document.documentElement.classList.add('js')";
