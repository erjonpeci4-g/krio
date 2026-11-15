"use client";

import { useEffect, useRef } from "react";
import { useMotionAllowed } from "@/lib/motion";

const ARC = "M70 262 C 130 40, 350 40, 410 262";

/**
 * Brand visual: the logo ring under an arc from New Jersey to Pristina.
 * The arc draws itself once, then a dot keeps travelling along it (work moving between the two).
 */
export function HeroVisual() {
  const ref = useRef<SVGSVGElement>(null);
  const motion = useMotionAllowed();

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (motion) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [motion]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 480 480"
      aria-hidden="true"
      className="stage play h-auto w-full max-w-[300px] sm:max-w-[380px] md:max-w-[480px]"
    >
      <defs>
        <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#E3E6EA" strokeWidth="1" />
        </pattern>
        <radialGradient id="hero-fade" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#fff" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="480" height="480" fill="url(#hero-grid)" />
      <rect width="480" height="480" fill="url(#hero-fade)" />

      <circle cx="240" cy="300" r="150" fill="none" stroke="#E3E6EA" strokeWidth="1" className="m-fade" />
      <circle cx="240" cy="300" r="88" fill="none" stroke="#2F6BFF" strokeWidth="42" className="m-pop" style={{ transformOrigin: "240px 300px" }} />

      {/* Arc: New Jersey (left) to Pristina (right). */}
      <path d={ARC} fill="none" stroke="#CFD4DA" strokeWidth="1.5" strokeDasharray="3 7" />
      <path d={ARC} fill="none" stroke="#0B0D10" strokeWidth="1.5" pathLength={1} className="m-draw" style={{ ["--d" as string]: "400ms" }} />

      <circle r="6" fill="#2F6BFF">
        <animateMotion dur="5s" begin="1.8s" repeatCount="indefinite" path={ARC} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1" />
      </circle>

      <g className="m-rise" style={{ ["--d" as string]: "300ms" }}>
        <circle cx="70" cy="262" r="5" fill="#0B0D10" />
        <text x="70" y="292" textAnchor="middle" fontSize="14" fontWeight="600" fill="#0B0D10">New Jersey</text>
        <text x="70" y="310" textAnchor="middle" fontSize="12" fill="#4B5563">Your contact</text>
      </g>
      <g className="m-rise" style={{ ["--d" as string]: "1500ms" }}>
        <circle cx="410" cy="262" r="5" fill="#0B0D10" />
        <text x="410" y="292" textAnchor="middle" fontSize="14" fontWeight="600" fill="#0B0D10">Pristina</text>
        <text x="410" y="310" textAnchor="middle" fontSize="12" fill="#4B5563">Engineering</text>
      </g>
    </svg>
  );
}
