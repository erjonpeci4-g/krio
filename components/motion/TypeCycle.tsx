"use client";

import { useEffect, useState } from "react";
import { useMotionAllowed } from "@/lib/motion";

/** Types and deletes each word in turn, with a blinking caret. Shows the first word, still, when motion is off. */
export function TypeCycle({ words, hold = 2200 }: { words: string[]; hold?: number }) {
  const motion = useMotionAllowed();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!motion) {
      setIndex(0);
      setLength(words[0].length);
      setDeleting(false);
      return;
    }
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
        setIndex((i) => (i + 1) % words.length);
      };
    } else {
      delay = deleting ? 35 : 70;
      next = () => setLength((l) => l + (deleting ? -1 : 1));
    }
    const t = window.setTimeout(next, delay);
    return () => window.clearTimeout(t);
  }, [motion, words, index, length, deleting, hold]);

  return (
    <>
      {words[index].slice(0, length)}
      <span className="caret" aria-hidden="true" />
    </>
  );
}
