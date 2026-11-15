"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Stage } from "@/components/motion/Stage";
import { ServiceMock } from "@/components/visuals/ServiceMock";
import { servicePages } from "@/content";
import { d } from "@/lib/anim";

/** The four services as drop-downs. One opens at a time; its small animated scene plays when it opens. */
export function ServiceAccordion() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ul className="divide-line border-line divide-y overflow-hidden rounded-2xl border bg-white">
      {servicePages.map((service) => {
        const isOpen = open === service.slug;
        return (
          <li key={service.slug}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : service.slug)}
              aria-expanded={isOpen}
              aria-controls={`service-${service.slug}`}
              className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-8 sm:py-6"
            >
              <span className="min-w-0">
                <span className="font-display block text-xl font-semibold sm:text-2xl">{service.title}</span>
                <span className="text-muted mt-1 hidden sm:block">{service.short}</span>
              </span>
              <span
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                  isOpen
                    ? "border-accent bg-accent rotate-180 text-white"
                    : "border-line-strong text-ink group-hover:border-ink"
                }`}
                aria-hidden="true"
              >
                <ChevronDown size={18} strokeWidth={2} />
              </span>
            </button>

            {isOpen && (
              <Stage
                id={`service-${service.slug}`}
                className="grid gap-8 px-5 pb-8 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center"
              >
                <div>
                  <p className="m-rise text-muted">{service.intro}</p>
                  <ul className="mt-5 space-y-2.5">
                    {service.whatYouGet.slice(0, 4).map((item, i) => (
                      <li key={item.title} className="m-rise flex gap-2.5" style={d(80 + i * 70)}>
                        <Check
                          size={18}
                          strokeWidth={2}
                          className="text-accent-ink mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          <span className="font-medium">{item.title}.</span>{" "}
                          <span className="text-muted">{item.text}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="m-rise mt-6 flex flex-wrap items-center gap-x-6 gap-y-3" style={d(380)}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group/l text-accent-ink inline-flex items-center gap-1.5 font-medium"
                    >
                      Explore {service.title.toLowerCase()}
                      <ArrowRight
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="transition-transform group-hover/l:translate-x-0.5"
                      />
                    </Link>
                    <span className="text-muted text-sm">{service.price}</span>
                  </div>
                </div>
                <div className="bg-alt rounded-xl p-4 sm:p-6" aria-hidden="true">
                  <ServiceMock slug={service.slug} />
                </div>
              </Stage>
            )}
          </li>
        );
      })}
    </ul>
  );
}
