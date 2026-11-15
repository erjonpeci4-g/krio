"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useInView, useMotionAllowed } from "@/hooks/use-motion";

/**
 * Wraps an animated scene. Children with m-rise / m-pop / m-draw ... classes wait until the
 * scene scrolls into view, then play once. With motion off they show their final state.
 */
export function Stage({
  children,
  className = "",
  as: Tag = "div",
  ...rest
}: { children: ReactNode; className?: string; as?: ElementType } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const motion = useMotionAllowed();
  const play = inView || !motion;
  return (
    <Tag ref={ref} className={`stage ${play ? "play" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
