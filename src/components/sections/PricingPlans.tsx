"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { buttonStyles } from "@/components/ui";
import { Stage } from "@/components/motion/Stage";
import { d } from "@/lib/anim";
import { site } from "@/content";

/** Three ways to work with Krio as tabs; the selected one opens with its details and a small interactive piece. */
export function PricingPlans() {
  const { pricing, cta } = site;
  const [active, setActive] = useState(0);
  const plan = pricing.packages[active];
  const n = pricing.packages.length;

  const onKey = (e: KeyboardEvent) => {
    const next = e.key === "ArrowRight" ? (active + 1) % n : e.key === "ArrowLeft" ? (active - 1 + n) % n : active;
    if (next !== active) {
      e.preventDefault();
      setActive(next);
      document.getElementById(`plan-tab-${next}`)?.focus();
    }
  };

  return (
    <div className="border-line bg-page overflow-hidden rounded-2xl border">
      {/* Tabs: name and price, so all three are comparable at a glance */}
      <div role="tablist" aria-label="Ways to work with us" className="grid grid-cols-3" onKeyDown={onKey}>
        {pricing.packages.map((p, i) => {
          const on = i === active;
          return (
            <button
              key={p.name}
              id={`plan-tab-${i}`}
              role="tab"
              aria-selected={on}
              aria-controls="plan-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`border-line flex flex-col items-start gap-1 border-b px-3 py-4 text-left transition-colors sm:px-6 sm:py-5 ${
                i > 0 ? "border-l" : ""
              } ${on ? "bg-accent-soft border-b-accent border-b-2" : "hover:bg-alt"}`}
            >
              <span className="font-display text-base font-semibold sm:text-xl">{p.name}</span>
              <span className="text-muted font-mono text-xs sm:text-sm">{p.price}</span>
            </button>
          );
        })}
      </div>

      {/* key replays the entrance when the tab changes */}
      <Stage
        key={plan.name}
        id="plan-panel"
        role="tabpanel"
        aria-labelledby={`plan-tab-${active}`}
        className="flex flex-col gap-5 p-5 sm:p-8 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <p className="m-rise text-lg font-semibold">{plan.for}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {plan.details.map((item, i) => (
              <li key={item} className="m-rise flex items-center gap-2" style={d(60 + i * 60)}>
                <Check size={17} strokeWidth={2.25} className="text-accent-ink shrink-0" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <Link
          href={cta.href}
          className={`${buttonStyles.primary} m-rise shrink-0 self-start md:self-auto`}
          style={d(240)}
        >
          Get a quote
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
      </Stage>
    </div>
  );
}
