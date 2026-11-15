import type { ReactNode } from "react";

/** Shared outer wrapper for every page section: background tone, spacing and the page width. */
export function Section({
  id,
  tone = "page",
  children,
  labelledBy,
}: {
  id?: string;
  tone?: "page" | "alt";
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${tone === "alt" ? "bg-alt" : "bg-page"} border-line border-t py-8 sm:py-14`}
    >
      <div className="mx-auto w-full max-w-[1376px] px-4 sm:px-6 lg:px-12">{children}</div>
    </section>
  );
}

/** Small uppercase label above a section heading. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-muted mb-4 text-xs font-medium tracking-[0.18em] uppercase">{children}</p>;
}

/** The big heading of a section. */
export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="max-w-3xl text-[1.7rem] leading-[1.1] font-semibold sm:text-5xl">
      {children}
    </h2>
  );
}
