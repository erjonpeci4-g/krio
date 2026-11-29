"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const LINE = 24; // px between line numbers

/**
 * Wraps content with a code-editor style gutter of line numbers down the left edge.
 * The count follows the content's height. Hidden on phones, where the space is needed.
 */
export function LineGutter({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState(60);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setLines(Math.ceil(el.offsetHeight / LINE));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative sm:pl-12">
      <div
        aria-hidden="true"
        className="border-line bg-page absolute inset-y-0 left-0 hidden w-12 overflow-hidden border-r pt-2 select-none sm:block"
      >
        {Array.from({ length: lines }, (_, i) => (
          <span
            key={i}
            className="text-muted/50 block pr-3 text-right font-mono text-[11px] tabular-nums"
            style={{ height: LINE, lineHeight: `${LINE}px` }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      {children}
    </div>
  );
}
