"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Pause, Play } from "lucide-react";
import { setMotionPaused, useMotionPaused } from "@/lib/motion";

const R = 21;
const C = 2 * Math.PI * R;

/** Bottom-right controls: "Pause motion" toggle and a back-to-top button whose ring shows scroll progress. */
export function MotionControls() {
  const paused = useMotionPaused();
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setShowTop(window.scrollY > 600);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex items-center gap-2 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={() => setMotionPaused(!paused)}
        aria-pressed={paused}
        className="pointer-events-auto inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white/95 px-3.5 text-sm font-medium text-ink shadow-sm transition-colors hover:border-ink sm:px-4"
      >
        {paused ? <Play size={15} strokeWidth={2} aria-hidden="true" /> : <Pause size={15} strokeWidth={2} aria-hidden="true" />}
        <span className="sr-only sm:not-sr-only">{paused ? "Play motion" : "Pause motion"}</span>
      </button>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: paused ? "auto" : "smooth" })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
        className={`pointer-events-auto relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-[opacity,transform] duration-300 ${
          showTop ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="24" cy="24" r={R} fill="none" stroke="#E3E6EA" strokeWidth="3" />
          <circle
            cx="24"
            cy="24"
            r={R}
            fill="none"
            stroke="#2F6BFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
          />
        </svg>
        <ArrowUp size={18} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
}
