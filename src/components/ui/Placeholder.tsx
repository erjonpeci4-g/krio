import type { ReactNode } from "react";
import { showPlaceholders } from "@/lib/placeholders";

/** Highlights an unfilled [PLACEHOLDER] so the owner can find it on the page. */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[0.85em] text-amber-900">{children}</span>;
}

/**
 * Renders text, wrapping any [BRACKETED] parts in a Placeholder highlight while developing.
 * When placeholders are switched off, those parts are replaced by `fallback` (empty by default).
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
