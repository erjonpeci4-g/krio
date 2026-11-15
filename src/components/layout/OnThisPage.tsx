"use client";

import { useEffect, useState } from "react";

/** Sticky "On this page" bar under the header. Highlights the section currently on screen. */
export function OnThisPage({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-130px 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="border-line bg-alt/95 sticky top-16 z-30 border-y backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1376px] items-center gap-6 overflow-x-auto px-4 sm:px-6 lg:px-12">
        <span className="text-muted hidden shrink-0 text-sm md:block">On this page</span>
        <ul className="ml-auto flex shrink-0 gap-1">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                className={`block rounded-md px-3 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                  active === item.id ? "text-accent-ink" : "text-ink/75 hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
