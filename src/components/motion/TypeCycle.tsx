"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useMotionAllowed } from "@/hooks/use-motion";

/**
 * Types and deletes each word in turn, with a blinking caret. With `once`, it goes through the
 * list one time and stops back on the first word. Shows the first word, still, when motion is off.
 */
export function TypeCycle({
  words,
  hold = 2200,
  once = false,
  tail,
}: {
  words: string[];
  hold?: number;
  once?: boolean;
  /** Text after the typed word. Once typing is done, the caret moves to the end of it and keeps blinking. */
  tail?: ReactNode;
}) {
  const motion = useMotionAllowed();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);
  const [started, setStarted] = useState(false);
  // With `once`, it is done when it has gone round and fully typed the first word again.
  const done = once && started && index === 0 && !deleting && length === words[0].length;

  useEffect(() => {
    if (!motion || done) return;
    const word = words[index];
    let delay: number;
    let next: () => void;
    if (!deleting && length === word.length) {
      delay = index === 0 ? hold + 800 : hold;
      next = () => setDeleting(true);
    } else if (deleting && length === 0) {
      delay = 250;
      next = () => {
        setDeleting(false);
        setStarted(true);
        setIndex((i) => (i + 1) % words.length);
      };
    } else {
      delay = deleting ? 35 : 70;
      next = () => setLength((l) => l + (deleting ? -1 : 1));
    }
    const t = window.setTimeout(next, delay);
    return () => window.clearTimeout(t);
  }, [motion, words, index, length, deleting, hold, once, started, done]);

  return (
    <>
      {motion ? words[index].slice(0, length) : words[0]}
      {motion && !done && <span className="caret" aria-hidden="true" />}
      {tail && <> {tail}</>}
      {(done || !motion) && tail && <span className="caret" aria-hidden="true" />}
    </>
  );
}
