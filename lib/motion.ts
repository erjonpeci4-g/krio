"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const EVENT = "krio-motion";
const KEY = "krio-motion";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    mq.removeEventListener("change", cb);
    window.removeEventListener(EVENT, cb);
  };
}

const allowed = () =>
  !window.matchMedia(QUERY).matches && document.documentElement.dataset.motion !== "paused";

/** False when the visitor prefers reduced motion or pressed "Pause motion". False on the server. */
export function useMotionAllowed() {
  return useSyncExternalStore(subscribe, allowed, () => false);
}

/** True when the visitor pressed "Pause motion" (ignores the OS setting). */
export function useMotionPaused() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.motion === "paused",
    () => false,
  );
}

export function setMotionPaused(paused: boolean) {
  document.documentElement.dataset.motion = paused ? "paused" : "on";
  try {
    localStorage.setItem(KEY, paused ? "paused" : "on");
  } catch {
    /* storage can be blocked; the toggle still works for this visit */
  }
  window.dispatchEvent(new Event(EVENT));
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
