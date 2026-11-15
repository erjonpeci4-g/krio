"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Stage } from "../motion/Stage";
import { AppMock, ChatMock, FlowMock, WebsiteMock } from "../mocks/Mocks";
import { servicePages, type ServiceSlug } from "@/content/site";
import { d } from "@/lib/anim";

const mocks: Record<ServiceSlug, () => React.ReactElement> = {
  websites: () => <WebsiteMock />,
  apps: () => <AppMock />,
  "ai-assistants": () => <ChatMock />,
  automation: () => <FlowMock />,
};

const tabLabel: Record<ServiceSlug, string> = {
  websites: "Websites",
  apps: "Apps",
  "ai-assistants": "AI assistants",
  automation: "Automation",
};

/** One tab per service. Switching tabs replays that service's small animated scene. */
export function ServiceTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const service = servicePages[active];

  const onKey = (e: KeyboardEvent) => {
    const n = servicePages.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="rounded-2xl border border-line bg-white p-5 sm:p-8">
      <div role="tablist" aria-label="Services" className="-mx-1 flex gap-1 overflow-x-auto pb-1 sm:gap-6" onKeyDown={onKey}>
        {servicePages.map((s, i) => (
          <button
            key={s.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${s.slug}`}
            aria-selected={i === active}
            aria-controls={`panel-${s.slug}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`relative shrink-0 whitespace-nowrap px-1 pb-3 font-display text-xl font-semibold transition-colors sm:text-2xl ${
              i === active ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            {tabLabel[s.slug]}
            <span
              aria-hidden="true"
              className={`absolute inset-x-1 bottom-0 h-0.5 origin-left rounded bg-accent transition-transform duration-300 ${
                i === active ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </button>
        ))}
      </div>

      {/* key remounts the panel so the scene plays again on every tab switch. */}
      <Stage
        key={service.slug}
        role="tabpanel"
        id={`panel-${service.slug}`}
        aria-labelledby={`tab-${service.slug}`}
        className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center"
      >
        <div>
          <h3 className="m-rise text-2xl font-semibold leading-tight sm:text-3xl">{service.short}</h3>
          <p className="m-rise mt-4 text-muted" style={d(80)}>
            {service.intro}
          </p>
          <ul className="mt-6 space-y-2.5">
            {service.whatYouGet.slice(0, 4).map((item, i) => (
              <li key={item.title} className="m-rise flex gap-2.5" style={d(160 + i * 70)}>
                <Check size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
                <span>
                  <span className="font-medium">{item.title}.</span> <span className="text-muted">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="m-rise mt-7 flex flex-wrap items-center gap-x-6 gap-y-3" style={d(450)}>
            <Link
              href={`/services/${service.slug}`}
              className="group inline-flex items-center gap-1.5 font-medium text-accent-ink"
            >
              Explore {service.title.toLowerCase()}
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <span className="text-sm text-muted">{service.price}</span>
          </div>
        </div>
        <div className="rounded-xl bg-alt p-4 sm:p-8" aria-hidden="true">
          {mocks[service.slug]()}
        </div>
      </Stage>
    </div>
  );
}
