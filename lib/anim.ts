import type { CSSProperties } from "react";

/** Animation delay for staged elements: style={d(300)} sets --d to 300ms. */
export const d = (ms: number, extra?: CSSProperties | Record<string, string>) =>
  ({ "--d": `${Math.max(0, ms)}ms`, ...extra }) as unknown as CSSProperties;

/** Runs in <head> before paint: marks JS as on and applies a saved "Pause motion" choice. */
export const motionBootScript =
  "document.documentElement.classList.add('js');try{if(localStorage.getItem('krio-motion')==='paused')document.documentElement.dataset.motion='paused'}catch(e){}";
