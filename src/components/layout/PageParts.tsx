import Link from "next/link";
import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui";
import { site } from "@/content";

/** Top of an inner page: eyebrow, H1, lead line. */
export function PageIntro({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: ReactNode;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1376px] px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-12 lg:px-12">
        <div className="text-muted mb-5 text-xs font-medium tracking-[0.18em] uppercase">{eyebrow}</div>
        <h1 className="max-w-4xl text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-6xl">{title}</h1>
        {lead && <p className="text-muted mt-6 max-w-2xl text-lg leading-relaxed">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

/** Closing call to action used at the bottom of inner pages. */
export function CtaBand({
  title = site.contactSection.heading,
  line = site.contactSection.line,
}: {
  title?: string;
  line?: string;
}) {
  return (
    <section className="border-line bg-alt border-t">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col items-start justify-between gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-12">
        <div>
          <h2 className="max-w-2xl text-3xl leading-tight font-semibold sm:text-4xl">{title}</h2>
          <p className="text-muted mt-3 max-w-xl text-lg">{line}</p>
        </div>
        <Link href={site.cta.href} className={buttonStyles.primary}>
          {site.cta.label}
        </Link>
      </div>
    </section>
  );
}
