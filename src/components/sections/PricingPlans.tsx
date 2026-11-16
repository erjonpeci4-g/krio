"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, LifeBuoy, Package, Users } from "lucide-react";
import { buttonStyles } from "@/components/ui";
import { Stage } from "@/components/motion/Stage";
import { d } from "@/lib/anim";
import { site } from "@/content";

const ICONS = [Package, LifeBuoy, Users];

/** Hours-per-month presets for the Dedicated team option. Only a guide; nothing here is priced. */
const TEAM_HOURS = [20, 40, 80, 160];
const teamFit = (hours: number) =>
  hours <= 20
    ? "Small improvements and fixes, a few days a month."
    : hours <= 40
      ? "A steady stream of updates and new features."
      : hours <= 80
        ? "About one developer, half of their month on your product."
        : "About one full-time developer on your product.";

/** "Project" option: pick what you need, see what one quote would cover. */
function ProjectPicker() {
  const options = site.contactSection.needs.filter((n) => n !== "Not sure yet");
  const [picked, setPicked] = useState<string[]>(["Website"]);
  const toggle = (o: string) => setPicked((cur) => (cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o]));
  const onlyWebsite = picked.length === 1 && picked[0] === "Website";

  return (
    <div>
      <p className="text-sm font-semibold">What do you need?</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {options.map((o) => {
          const on = picked.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(o)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                on ? "border-ink bg-ink text-white" : "border-line-strong text-ink hover:border-ink bg-white"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
      <div className="bg-alt mt-5 rounded-lg p-4" aria-live="polite">
        <p className="text-muted text-xs font-medium tracking-[0.14em] uppercase">Your project</p>
        <p className="mt-1 font-semibold">{picked.length ? picked.join(" + ") : "Pick at least one"}</p>
        <p className="text-muted mt-1 text-sm">
          {picked.length === 0
            ? "Choose what you need above."
            : onlyWebsite
              ? "Starts from $3,000. One fixed price, quoted for you."
              : "One fixed quote that covers all of it."}
        </p>
      </div>
    </div>
  );
}

/** "Dedicated team" option: slide hours per month and see what that usually means. */
function TeamSizer() {
  const [i, setI] = useState(1);
  const hours = TEAM_HOURS[i];
  return (
    <div>
      <label htmlFor="team-hours" className="text-sm font-semibold">
        How much help each month?
      </label>
      <p className="font-display mt-2 text-3xl font-semibold tabular-nums">
        {hours} <span className="text-muted text-base font-medium">hours / month</span>
      </p>
      <input
        id="team-hours"
        type="range"
        min={0}
        max={TEAM_HOURS.length - 1}
        step={1}
        value={i}
        onChange={(e) => setI(Number(e.target.value))}
        aria-valuetext={`${hours} hours a month`}
        className="accent-accent mt-3 h-2 w-full cursor-pointer"
      />
      <div className="text-muted mt-1 flex justify-between text-[11px]">
        {TEAM_HOURS.map((h) => (
          <span key={h}>{h}h</span>
        ))}
      </div>
      <p className="bg-alt mt-5 rounded-lg p-4 text-sm" aria-live="polite">
        {teamFit(hours)} <span className="text-muted">Quoted monthly.</span>
      </p>
    </div>
  );
}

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
    <div className="border-line overflow-hidden rounded-2xl border bg-white">
      {/* Tabs: name and price, so all three are comparable at a glance */}
      <div role="tablist" aria-label="Ways to work with us" className="grid grid-cols-3" onKeyDown={onKey}>
        {pricing.packages.map((p, i) => {
          const Icon = ICONS[i] ?? Package;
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
              <Icon size={18} strokeWidth={1.75} className={on ? "text-accent-ink" : "text-muted"} aria-hidden="true" />
              <span className="font-display text-base font-semibold sm:text-xl">{p.name}</span>
              <span className="text-muted text-xs sm:text-sm">{p.price}</span>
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
        className="grid gap-5 p-5 sm:gap-8 sm:p-8 lg:grid-cols-[1fr_1fr]"
      >
        <div>
          <p className="m-rise text-lg">{plan.for}</p>
          <ul className="mt-5 hidden space-y-2.5 sm:block">
            {plan.details.map((item, i) => (
              <li key={item} className="m-rise flex items-center gap-2.5" style={d(60 + i * 60)}>
                <Check size={18} strokeWidth={2.25} className="text-accent-ink shrink-0" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <Link href={cta.href} className={`${buttonStyles.primary} m-rise mt-5 sm:mt-7`} style={d(320)}>
            Get a quote
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
        <div className="m-rise" style={d(150)}>
          {active === 0 && <ProjectPicker />}
          {active === 1 && (
            <div className="bg-alt rounded-lg p-5">
              <p className="text-muted text-xs font-medium tracking-[0.14em] uppercase">From</p>
              <p className="font-display text-3xl font-semibold">{plan.price.replace(/^From /, "")}</p>
              <p className="text-muted mt-2 text-sm">
                Added after launch to keep your site or app running. What is included is agreed in your plan.
              </p>
            </div>
          )}
          {active === 2 && <TeamSizer />}
        </div>
      </Stage>
    </div>
  );
}
