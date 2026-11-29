"use client";

import { useEffect, useState } from "react";

/** Small "Pittsburgh, PA · 2:46 PM" line with the city's live time, for the hero frame's top bar. */
export function PlaceTime({ place, tz }: { place: string; tz: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, [tz]);

  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden="true" className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />
      {place}
      {time && <span className="text-muted/80 tabular-nums">· {time}</span>}
    </span>
  );
}
