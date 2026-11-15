"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => {
    mq.removeEventListener("change", cb);
  };
}

const allowed = () => !window.matchMedia(QUERY).matches;

/** False when the visitor prefers reduced motion. False on the server, so the first render is the still version. */
export function useMotionAllowed() {
  return useSyncExternalStore(subscribe, allowed, () => false);
}

/** Becomes true once the element has scrolled into view, and stays true. */
export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = "0px 0px -15% 0px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, inView]);
  return inView;
}
