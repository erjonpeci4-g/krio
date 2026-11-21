import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { buttonStyles } from "@/components/ui";
import { CtaBand } from "@/components/layout/PageParts";
import { site } from "@/content";

/** Page around a live demo: a short intro, the demo app in a browser frame, then a call to action. */
export function DemoFrame({
  title,
  lead,
  address,
  note = "Sample business and sample data. Nothing you type is sent or saved.",
  ctaLine = "Tell us how you work today. We'll tell you how we'd build it and what it costs.",
  children,
}: {
  title: string;
  lead: string;
  /** Fake address shown in the browser bar, e.g. "book.sample-clinic.example". */
  address: string;
  /** Short line under the intro saying what is real and what is not. */
  note?: string;
  ctaLine?: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto w-full max-w-[1376px] px-4 pt-8 pb-6 sm:px-6 sm:pt-12 sm:pb-8 lg:px-12">
          <Link
            href="/#work"
            className="text-muted hover:text-ink inline-flex items-center gap-1.5 text-sm font-medium"
          >
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            All demos
          </Link>
          <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-muted text-xs font-medium tracking-[0.18em] uppercase">Demo build</p>
              <h1 className="mt-3 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">{title}</h1>
              <p className="text-muted mt-4 max-w-2xl text-lg">{lead}</p>
            </div>
            <Link href={site.cta.href} className={`${buttonStyles.primary} shrink-0 self-start md:self-auto`}>
              Get a quote for one like this
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
          <p className="bg-alt text-muted mt-6 inline-flex items-start gap-2 rounded-lg px-3 py-2 text-sm">
            <Info size={16} strokeWidth={2} className="mt-0.5 shrink-0" aria-hidden="true" />
            {note}
          </p>
        </div>
      </section>

      <section className="bg-alt border-line border-t py-6 sm:py-10">
        <div className="mx-auto w-full max-w-[1376px] px-2 sm:px-6 lg:px-12">
          <div className="border-line overflow-hidden rounded-2xl border bg-white shadow-sm">
            <div className="border-line flex items-center gap-3 border-b bg-[#f1f5f9] px-4 py-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="bg-line-strong h-2.5 w-2.5 rounded-full" />
                <span className="bg-line-strong h-2.5 w-2.5 rounded-full" />
                <span className="bg-line-strong h-2.5 w-2.5 rounded-full" />
              </span>
              <span className="text-muted min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-xs">
                {address}
              </span>
            </div>
            {children}
          </div>
        </div>
      </section>

      <CtaBand title="Want one for your business?" line={ctaLine} />
    </>
  );
}
