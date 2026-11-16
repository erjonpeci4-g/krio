import type { ReactNode } from "react";

/**
 * The four "How it works" scenes: small looping illustrations, one idea each.
 * Animations live in globals.css (.sc-*). With motion off, each scene shows its finished picture.
 */

const C = {
  ink: "var(--color-ink)",
  accent: "var(--color-accent)",
  accentInk: "var(--color-accent-ink)",
  soft: "var(--color-accent-soft)",
  line: "var(--color-line)",
  lineStrong: "var(--color-line-strong)",
  skin: "#f1c9a5",
  green: "#10b981",
};

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 250" role="img" aria-label={label} className="scene h-auto w-full">
      {children}
    </svg>
  );
}

/** Head and shoulders, facing the middle. */
function Person({ x, shirt, hair, flip }: { x: number; shirt: string; hair: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 0)${flip ? " scale(-1 1)" : ""}`}>
      <path d="M-46 250 q0-70 46-70 q46 0 46 70 z" fill={shirt} />
      <rect x="-9" y="158" width="18" height="26" rx="6" fill={C.skin} />
      <circle cx="0" cy="136" r="30" fill={C.skin} />
      <path d="M-30 132 q0-34 32-34 q30 0 29 30 q-14-14-40-10 q-14 2-21 14 z" fill={hair} />
      <circle cx="13" cy="138" r="2.6" fill={C.ink} />
      <path d="M11 154 q6 4 12 0" stroke={C.ink} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Bubble({
  x,
  y,
  w,
  tail,
  fill,
  lines,
  cls,
}: {
  x: number;
  y: number;
  w: number;
  tail: "left" | "right";
  fill: string;
  lines: string;
  cls: string;
}) {
  const tip = tail === "left" ? `M${x + 16} ${y + 36} l-4 14 l18 -14 z` : `M${x + w - 16} ${y + 36} l4 14 l-18 -14 z`;
  return (
    <g className={cls}>
      <rect
        x={x}
        y={y}
        width={w}
        height="40"
        rx="14"
        fill={fill}
        stroke={C.line}
        strokeWidth={fill === "white" ? 2 : 0}
      />
      <path d={tip} fill={fill} />
      <rect x={x + 14} y={y + 11} width={w - 40} height="6" rx="3" fill={lines} />
      <rect x={x + 14} y={y + 23} width={w - 64} height="6" rx="3" fill={lines} opacity="0.7" />
    </g>
  );
}

/** 1. Talk: two people having a conversation. */
export function TalkScene() {
  return (
    <Frame label="You and our team talking about your project">
      <Person x={90} shirt="#94a3b8" hair="#3b2a20" />
      <Person x={310} shirt={C.accent} hair="#1f2937" flip />
      <Bubble x={36} y={10} w={150} tail="left" fill="white" lines={C.lineStrong} cls="sc-pop-0" />
      <Bubble x={214} y={38} w={150} tail="right" fill={C.accent} lines="rgba(255,255,255,.75)" cls="sc-pop-2" />
      <Bubble x={36} y={66} w={120} tail="left" fill="white" lines={C.lineStrong} cls="sc-pop-4" />
    </Frame>
  );
}

/** 2. Quote: a written quote fills in, with a price and a timeline, then it gets a check. */
export function QuoteScene() {
  return (
    <Frame label="A written quote with the price and timeline">
      <g className="sc-pop-0">
        <rect x="115" y="14" width="170" height="222" rx="10" fill="white" stroke={C.line} strokeWidth="2" />
        <text x="135" y="46" fontSize="16" fontWeight="700" fill={C.ink}>
          Quote
        </text>
      </g>
      {[66, 84, 102].map((y, i) => (
        <rect
          key={y}
          className={`sc-grow-${i + 1}`}
          x="135"
          y={y}
          width={i === 1 ? 100 : 130}
          height="7"
          rx="3.5"
          fill={C.line}
        />
      ))}
      <g className="sc-pop-3">
        <line x1="135" y1="126" x2="265" y2="126" stroke={C.line} strokeWidth="1.5" />
        <text x="135" y="152" fontSize="13" fill={C.ink} opacity="0.6">
          Price
        </text>
        <text x="206" y="153" fontSize="18" fontWeight="700" fill={C.ink}>
          $
        </text>
        <rect x="220" y="140" width="45" height="14" rx="4" fill={C.ink} opacity="0.15" />
      </g>
      <g className="sc-pop-4">
        <text x="135" y="182" fontSize="13" fill={C.ink} opacity="0.6">
          Timeline
        </text>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={206 + i * 15} y="172" width="11" height="11" rx="2.5" fill={i < 3 ? C.accent : C.line} />
        ))}
      </g>
      <g className="sc-pop-5">
        <circle cx="270" cy="216" r="22" fill={C.green} />
        <path
          d="M259 216 l8 8 l14 -15"
          stroke="white"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </Frame>
  );
}

/** 3. Build: an engineer at a desk, code appearing on the screen. */
export function BuildScene() {
  const code = [
    { x: 0, w: 52, c: "#60a5fa" },
    { x: 10, w: 70, c: "#34d399" },
    { x: 10, w: 44, c: "#fbbf24" },
    { x: 20, w: 60, c: "#f472b6" },
    { x: 10, w: 36, c: "#60a5fa" },
    { x: 0, w: 24, c: "#34d399" },
  ];
  return (
    <Frame label="An engineer building your project">
      {/* Monitor */}
      <rect x="226" y="44" width="150" height="104" rx="8" fill={C.ink} />
      <rect x="234" y="52" width="134" height="88" rx="4" fill="#111827" />
      {code.map((l, i) => (
        <rect
          key={i}
          className={`sc-grow-${i}`}
          x={246 + l.x}
          y={62 + i * 12}
          width={l.w}
          height="6"
          rx="3"
          fill={l.c}
        />
      ))}
      <rect className="sc-blink" x="274" y="121" width="3" height="9" fill="white" />
      <rect x="296" y="148" width="10" height="32" fill={C.lineStrong} />
      <rect x="276" y="178" width="50" height="5" rx="2.5" fill={C.lineStrong} />

      {/* Desk, keyboard, mug */}
      <rect x="150" y="183" width="240" height="7" rx="3" fill="#cbd5e1" />
      <rect x="166" y="190" width="7" height="55" fill="#cbd5e1" />
      <rect x="370" y="190" width="7" height="55" fill="#cbd5e1" />
      <rect x="196" y="177" width="60" height="6" rx="2" fill="#64748b" />
      <rect x="340" y="164" width="18" height="19" rx="3" fill="white" stroke={C.lineStrong} strokeWidth="2" />
      <path
        className="sc-steam"
        d="M349 158 q-4 -6 0 -12"
        stroke={C.lineStrong}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Chair */}
      <rect x="62" y="102" width="12" height="96" rx="6" fill="#475569" />
      <rect x="62" y="190" width="80" height="10" rx="5" fill="#475569" />
      <rect x="98" y="200" width="6" height="34" fill="#475569" />
      <rect x="76" y="232" width="50" height="6" rx="3" fill="#475569" />

      {/* Engineer, side view */}
      <path
        d="M110 190 h62 v52"
        stroke="#334155"
        strokeWidth="18"
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M82 194 q-4 -70 24 -78 q24 -6 32 10 l10 68 z" fill={C.accent} />
      <rect x="110" y="98" width="14" height="20" rx="5" fill={C.skin} />
      <circle cx="120" cy="86" r="22" fill={C.skin} />
      <path d="M98 86 q-2 -28 26 -26 q20 2 18 18 q-10 -6 -24 -4 q-10 2 -12 14 z" fill="#1f2937" />
      <circle cx="134" cy="88" r="2.2" fill={C.ink} />
      <g className="sc-type">
        <path
          d="M118 132 q16 34 36 38 l42 6"
          stroke={C.accentInk}
          strokeWidth="13"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="200" cy="175" r="6" fill={C.skin} />
      </g>
    </Frame>
  );
}

/** 4. Launch and care: it goes live, then we keep looking after it. */
export function LaunchScene() {
  return (
    <Frame label="Your project goes live and we keep looking after it">
      {/* Browser */}
      <rect x="40" y="30" width="250" height="180" rx="10" fill="white" stroke={C.line} strokeWidth="2" />
      <path d="M41 40 q0 -9 9 -9 h230 q9 0 9 9 v14 h-248 z" fill="#f1f5f9" />
      {[56, 68, 80].map((x) => (
        <circle key={x} cx={x} cy="42" r="3.5" fill={C.lineStrong} />
      ))}
      <rect x="96" y="37" width="120" height="10" rx="5" fill="white" />
      <rect className="sc-grow-0" x="60" y="74" width="140" height="12" rx="6" fill={C.ink} />
      <rect className="sc-grow-1" x="60" y="94" width="100" height="7" rx="3.5" fill={C.lineStrong} />
      <rect className="sc-pop-1" x="60" y="114" width="70" height="22" rx="7" fill={C.accent} />
      <rect className="sc-pop-1" x="60" y="150" width="210" height="44" rx="8" fill={C.soft} />

      {/* Live badge */}
      <g className="sc-pop-2">
        <rect x="214" y="70" width="60" height="22" rx="11" fill="#d1fae5" />
        <circle className="sc-ring" cx="229" cy="81" r="4" fill={C.green} />
        <circle cx="229" cy="81" r="4" fill={C.green} />
        <text x="239" y="85.5" fontSize="12" fontWeight="700" fill="#047857">
          Live
        </text>
      </g>

      {/* Rocket */}
      <g className="sc-rocket">
        <g transform="translate(345 120)">
          <path className="sc-flame" d="M-8 34 q8 26 16 0 z" fill="#f59e0b" />
          <path d="M-14 6 l-10 24 h10 z M14 6 l10 24 h-10 z" fill={C.accentInk} />
          <path d="M0 -36 q16 16 14 44 v26 h-28 v-26 q-2 -28 14 -44 z" fill="white" stroke={C.ink} strokeWidth="2.5" />
          <circle cx="0" cy="2" r="6" fill={C.accent} />
        </g>
      </g>

      {/* Care: a shield with a check */}
      <g className="sc-pop-4">
        <path d="M335 150 l34 12 v24 q0 26 -34 40 q-34 -14 -34 -40 v-24 z" fill={C.accent} />
        <path
          d="M322 190 l9 9 l17 -19"
          stroke="white"
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </Frame>
  );
}
