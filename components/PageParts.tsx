import Link from "next/link";
import type { ReactNode } from "react";
import { buttonStyles } from "./ui";
import { site } from "@/content/site";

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
      <div className="mx-auto w-full max-w-[1376px] px-4 pb-16 pt-14 sm:px-6 lg:px-12 sm:pb-20 sm:pt-20">
        <div className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-muted">{eyebrow}</div>
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

/** Closing call to action used at the bottom of inner pages. */
export function CtaBand({ title = site.contactSection.heading, line = site.contactSection.line }: { title?: string; line?: string }) {
  return (
    <section className="border-t border-line bg-alt">
      <div className="mx-auto flex w-full max-w-[1376px] flex-col items-start justify-between gap-8 px-4 py-20 sm:px-6 lg:px-12 md:flex-row md:items-center">
        <div>
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-xl text-lg text-muted">{line}</p>
        </div>
        <Link href={site.cta.href} className={buttonStyles.primary}>
          {site.cta.label}
        </Link>
      </div>
    </section>
  );
}
