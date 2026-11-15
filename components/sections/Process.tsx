"use client";

import { useEffect, useRef, useState } from "react";
import { Check, FileSignature, Globe, Phone } from "lucide-react";
import { Eyebrow, Section, SectionHeading, WithPlaceholders } from "../ui";
import { useInView, useMotionAllowed } from "@/lib/motion";
import { d } from "@/lib/anim";
import { shown, site } from "@/content/site";

const STEP_MS = 2200;

/** A sample project card that fills in as the steps play. Labeled as a sample; no real client. */
function ProjectMock({ stage }: { stage: number }) {
  const build = ["Design", "Pages", "Contact forms", "Testing"];
  return (
    <div className="rounded-xl border border-line bg-white p-5 shadow-[0_20px_50px_-30px_rgba(11,13,16,0.35)] sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="text-xs text-muted">Project</p>
          <p className="font-semibold">Sample Clinic · New website</p>
        </div>
        <span className="rounded-md border border-line-strong px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider">Sample</span>
      </div>

      <ol className="mt-4 space-y-3">
        {stage >= 0 && (
          <li key="call" className="stage play">
            <div className="m-rise flex gap-3 rounded-lg bg-alt p-3.5">
              <Phone size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-medium">30-minute call</p>
                <p className="mt-0.5 text-muted">Problem: the old site is slow on phones.</p>
                <p className="text-muted">Good result: more patients calling in.</p>
              </div>
            </div>
          </li>
        )}
        {stage >= 1 && (
          <li key="quote" className="stage play">
            <div className="m-rise flex items-center justify-between gap-3 rounded-lg bg-alt p-3.5">
              <div className="flex gap-3">
                <FileSignature size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-medium">Fixed quote, in writing</p>
                  <p className="mt-0.5 text-muted">Price and timeline agreed</p>
                </div>
              </div>
              <span className="m-pop font-display text-xl font-semibold" style={d(250)}>$4,500</span>
            </div>
          </li>
        )}
        {stage >= 2 && (
          <li key="build" className="stage play">
            <div className="m-rise rounded-lg bg-alt p-3.5 text-sm">
              <div className="flex items-center justify-between">
                <p className="font-medium">Build</p>
                <p className="text-muted">Progress shared as we go</p>
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {build.map((item, i) => (
                  <li key={item} className="m-rise flex items-center gap-2" style={d(200 + i * 280)}>
                    <span className="m-pop inline-flex h-4 w-4 items-center justify-center rounded-full bg-accent text-white" style={d(350 + i * 280)}>
                      <Check size={11} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        )}
        {stage >= 3 && (
          <li key="launch" className="stage play">
            <div className="m-rise flex items-center justify-between gap-3 rounded-lg border border-accent/30 bg-accent-soft p-3.5 text-sm">
              <div className="flex items-center gap-3">
                <Globe size={18} strokeWidth={1.75} className="shrink-0 text-accent-ink" aria-hidden="true" />
                <div>
                  <p className="font-medium">sample-clinic.example</p>
                  <p className="text-muted">Care plan active</p>
                </div>
              </div>
              <span className="m-pop inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-semibold" style={d(250)}>
                <span className="live-dot h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                Live
              </span>
            </div>
          </li>
        )}
      </ol>

      <div className="mt-5">
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-700 ease-out"
            style={{ width: `${((stage + 1) / 4) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted">Illustrative sample project</p>
      </div>
    </div>
  );
}

export function Process() {
  const { process } = site;
  const last = process.steps.length - 1;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, "0px 0px -25% 0px");
  const motion = useMotionAllowed();
  const [stage, setStage] = useState(last);
  const [auto, setAuto] = useState(true);

  // When it scrolls into view with motion on, replay from step 1 and advance on a timer.
  useEffect(() => {
    if (motion && inView && auto) setStage(0);
  }, [motion, inView, auto]);

  useEffect(() => {
    if (!motion || !inView || !auto || stage >= last) return;
    const t = window.setTimeout(() => setStage((s) => s + 1), STEP_MS);
    return () => window.clearTimeout(t);
  }, [motion, inView, auto, stage, last]);

  useEffect(() => {
    if (!motion) setStage(last);
  }, [motion, last]);

  const choose = (i: number) => {
    setAuto(false);
    setStage(i);
  };

  return (
    <Section id="process" tone="alt" labelledBy="process-heading">
      <div ref={ref} className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <Eyebrow>How it works</Eyebrow>
          <SectionHeading id="process-heading">{process.heading}</SectionHeading>

          <ol className="relative mt-10">
            <span aria-hidden="true" className="absolute bottom-6 left-[15px] top-6 w-px bg-line-strong" />
            <span
              aria-hidden="true"
              className="absolute left-[15px] top-6 w-px origin-top bg-accent transition-[height] duration-700 ease-out"
              style={{ height: `calc((100% - 3rem) * ${stage / last})` }}
            />
            {process.steps.map((step, i) => {
              const active = i === stage;
              const done = i < stage;
              return (
                <li key={step.title} className="relative">
                  <button
                    type="button"
                    onClick={() => choose(i)}
                    aria-current={active ? "step" : undefined}
                    className="group flex w-full gap-5 rounded-lg py-3 text-left"
                  >
                    <span
                      className={`relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-300 ${
                        active
                          ? "border-accent bg-accent text-white"
                          : done
                            ? "border-accent bg-white text-accent-ink"
                            : "border-line-strong bg-white text-muted"
                      }`}
                    >
                      {done ? <Check size={15} strokeWidth={2.5} aria-hidden="true" /> : i + 1}
                    </span>
                    <span>
                      <span className={`block text-lg font-semibold transition-colors ${active ? "text-ink" : "text-ink/70 group-hover:text-ink"}`}>
                        {step.title}
                      </span>
                      <span className={`mt-1 block text-muted transition-opacity duration-300 ${active ? "opacity-100" : "opacity-70"}`}>
                        {step.text}
                      </span>
                      {step.note && shown(step.note) && (
                        <span className="mt-2 block text-sm text-muted">
                          <WithPlaceholders text={step.note} />
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProjectMock stage={stage} />
        </div>
      </div>
    </Section>
  );
}
