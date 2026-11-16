"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, ChevronDown, Plus } from "lucide-react";
import { Stage } from "@/components/motion/Stage";
import { servicePages, site } from "@/content";
import { d } from "@/lib/anim";

/** The four services as drop-downs. Opening one shows what's included, a link to Pricing and a link to its page. */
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
              <Stage id={`service-${service.slug}`} className="px-5 pb-6 sm:px-8">
                {/* What's included, as short tags. Details live on the service page. */}
                <ul className="flex flex-wrap gap-2">
                  {service.whatYouGet.slice(0, 4).map((item, i) => (
                    <li
                      key={item.title}
                      className="m-pop border-line inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm"
                      style={d(i * 60)}
                    >
                      <Check size={14} strokeWidth={2.25} className="text-accent-ink" aria-hidden="true" />
                      {item.title}
                    </li>
                  ))}
                  <li
                    className="m-pop text-accent-ink border-accent/40 bg-accent-soft inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium"
                    style={d(service.whatYouGet.slice(0, 4).length * 60)}
                  >
                    <Plus size={14} strokeWidth={2.25} aria-hidden="true" />
                    {site.andMore.tag}
                  </li>
                </ul>
                <div
                  className="m-rise border-line mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                  style={d(260)}
                >
                  <a
                    href="#pricing"
                    className="text-muted hover:text-ink inline-flex items-center gap-1 text-sm font-medium"
                  >
                    See pricing
                    <ArrowDown size={14} strokeWidth={2} aria-hidden="true" />
                  </a>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group/l text-accent-ink inline-flex items-center gap-1.5 font-medium"
                  >
                    See how it works
                    <ArrowRight
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="transition-transform group-hover/l:translate-x-0.5"
                    />
                  </Link>
                </div>
              </Stage>
            )}
          </li>
        );
      })}
    </ul>
  );
}
