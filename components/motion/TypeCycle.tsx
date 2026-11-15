"use client";

import { useEffect, useState } from "react";
import { useMotionAllowed } from "@/lib/motion";

/**
 * Types and deletes each word in turn, with a blinking caret. With `once`, it goes through the
 * list one time and stops back on the first word. Shows the first word, still, when motion is off.
 */
export function TypeCycle({ words, hold = 2200, once = false }: { words: string[]; hold?: number; once?: boolean }) {
  const motion = useMotionAllowed();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!motion) {
      setIndex(0);
      setLength(words[0].length);
      setDeleting(false);
      return;
    }
    if (done) return;
    const word = words[index];
    let delay: number;
    let next: () => void;
    if (!deleting && length === word.length) {
      if (once && index === 0 && started) {
        setDone(true);
        return;
      }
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
      {words[index].slice(0, length)}
      {!done && <span className="caret" aria-hidden="true" />}
    </>
  );
}
