"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow, Section, SectionHeading } from "@/components/ui";
import { BuildScene, LaunchScene, QuoteScene, TalkScene } from "@/components/visuals/ProcessScenes";
import { useInView, useMotionAllowed } from "@/hooks/use-motion";
import { site } from "@/content";

/** Each scene loops in 4.2s; autoplay moves on after one loop. */
const STEP_MS = 4200;
const SCENES = [TalkScene, QuoteScene, BuildScene, LaunchScene];

/** "How it works": four steps, each shown as one simple animation with its line of text below. */
export function Process() {
  const { process } = site;
  const steps = process.steps;
  const last = steps.length - 1;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, "0px 0px -20% 0px");
  const motion = useMotionAllowed();

  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const playing = auto && inView && motion;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setStep((s) => (s === last ? 0 : s + 1)), STEP_MS);
    return () => window.clearTimeout(t);
  }, [playing, step, last]);

  const pick = (i: number) => {
    setAuto(false);
    setStep(i);
  };

  const Scene = SCENES[step];

  return (
    <Section id="process" tone="alt" labelledBy="process-heading">
      <Eyebrow>How it works</Eyebrow>
      <SectionHeading id="process-heading">{process.heading}</SectionHeading>

      <div ref={ref} className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-12">
        {/* Steps: a row of tabs on phones, a list on wide screens */}
        <ol className="grid grid-cols-4 gap-2 lg:block lg:space-y-2">
          {steps.map((s, i) => {
            const active = i === step;
            return (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-current={active ? "step" : undefined}
                  className={`flex w-full flex-col items-center gap-1.5 rounded-xl p-2 text-center transition-colors lg:flex-row lg:gap-4 lg:p-4 lg:text-left ${
                    active ? "lg:bg-white lg:shadow-sm" : "hover:lg:bg-white/60"
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                      active ? "bg-accent text-white" : "text-muted border-line-strong border-2 bg-white"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={`text-xs font-semibold lg:text-xl ${active ? "text-ink" : "text-ink/60"}`}>
                    {s.title}
                  </span>
                  {/* Time left on this step while it plays by itself */}
                  {active && playing && (
                    <span
                      aria-hidden="true"
                      className="bg-line ml-auto hidden h-1 w-12 overflow-hidden rounded lg:block"
                    >
                      <span
                        key={step}
                        className="bg-accent block h-full origin-left"
                        style={{ animation: `grow-x ${STEP_MS}ms linear both` }}
                      />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        {/* The scene, then its line of text */}
        <div className="border-line overflow-hidden rounded-2xl border bg-white">
          <div className="bg-alt/50 px-4 pt-5 sm:px-10 sm:pt-8">
            <div key={step} className="page-enter mx-auto max-w-md">
              <Scene />
            </div>
          </div>
          <div className="border-line border-t px-5 py-4 sm:px-8 sm:py-5" aria-live="polite">
            <p className="font-display text-lg font-semibold">
              {step + 1}. {steps[step].title}
            </p>
            <p className="text-muted mt-1">{steps[step].text}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
