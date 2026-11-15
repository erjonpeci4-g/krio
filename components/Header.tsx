"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { buttonStyles } from "./ui";
import { site, type NavItem, type NavLink } from "@/content/site";

const hasChildren = (item: NavItem): item is { label: string; children: NavLink[] } => "children" in item;

function Dropdown({ label, items }: { label: string; items: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const id = `menu-${label.toLowerCase()}`;
  return (
    <li ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 py-5 transition-colors hover:text-ink"
      >
        {label}
        <ChevronDown size={15} strokeWidth={1.75} aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div id={id} className="absolute left-1/2 top-full z-10 -translate-x-1/2">
          <ul className="w-80 rounded-xl border border-line bg-white p-2 shadow-[0_12px_32px_-12px_rgba(11,13,16,0.18)]">
            {items.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-alt"
                >
                  <span className="block text-[15px] font-medium text-ink">{link.label}</span>
                  {link.description && <span className="mt-0.5 block text-sm text-muted">{link.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const goTopOnArrival = useRef(false);

  useEffect(() => {
    setOpen(false);
    // Arrived on home via the logo: always start at the very top.
    if (pathname === "/" && goTopOnArrival.current) {
      goTopOnArrival.current = false;
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1376px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-12">
        <Link
          href="/"
          aria-label="Krio home"
          className="shrink-0"
          onClick={(e) => {
            // The logo always means "top of the home page", never a #section.
            if (pathname === "/") {
              e.preventDefault();
              history.replaceState(null, "", "/");
              window.scrollTo({ top: 0, behavior: "smooth" });
              setOpen(false);
            } else {
              goTopOnArrival.current = true;
            }
          }}
        >
          <Logo size={26} />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[15px] font-semibold text-ink/80">
            {site.nav.map((item) =>
              hasChildren(item) ? (
                <Dropdown key={item.label} label={item.label} items={item.children} />
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href={site.cta.href} className={buttonStyles.primarySmall}>
            {site.cta.label}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-alt md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white md:hidden"
        >
          <div className="mx-auto max-w-[1376px] px-4 py-2">
            {site.nav.map((item) =>
              hasChildren(item) ? (
                <div key={item.label} className="border-b border-line py-3">
                  <p className="pb-1 text-xs font-medium uppercase tracking-[0.18em] text-muted">{item.label}</p>
                  <ul>
                    {item.children.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="block py-2 text-base text-ink" onClick={() => setOpen(false)}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block border-b border-line py-3.5 text-base text-ink"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
