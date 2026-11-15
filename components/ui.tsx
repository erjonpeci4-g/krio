import type { ReactNode } from "react";
import { showPlaceholders } from "@/content/site";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors whitespace-nowrap";

export const buttonStyles = {
  primary: `${base} bg-accent px-5 py-3 text-[15px] text-white hover:bg-accent-ink`,
  primarySmall: `${base} bg-accent px-4 py-2 text-sm text-white hover:bg-accent-ink`,
  secondary: `${base} border border-line-strong bg-white px-5 py-3 text-[15px] text-ink hover:border-ink`,
};

/** Shared outer wrapper for every landing page section. */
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
      className={`${tone === "alt" ? "bg-alt" : "bg-page"} border-t border-line py-8 sm:py-14`}
    >
      <div className="mx-auto w-full max-w-[1376px] px-4 sm:px-6 lg:px-12">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-muted">{children}</p>
  );
}

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="max-w-3xl text-[1.7rem] font-semibold leading-[1.1] sm:text-5xl">
      {children}
    </h2>
  );
}

/** Highlights an unfilled [PLACEHOLDER] so the owner can find it on the page. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[0.85em] text-amber-900">{children}</span>
  );
}

/**
 * Renders text, wrapping any [BRACKETED] parts in a Placeholder highlight while developing.
 * On the live site those parts are replaced by `fallback` (empty by default).
 */
export function WithPlaceholders({ text, fallback = "" }: { text: string; fallback?: string }) {
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? (
          showPlaceholders ? (
            <Placeholder key={i}>{part}</Placeholder>
          ) : (
            fallback
          )
        ) : (
          part
        ),
      )}
    </>
  );
}
