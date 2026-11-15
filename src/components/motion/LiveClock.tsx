"use client";

import { useEffect, useState } from "react";

function read(tz: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const hour24 = Number(
    new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", hourCycle: "h23" }).format(new Date()),
  );
  return { time: `${get("hour")}:${get("minute")}`, period: get("dayPeriod"), hour24 };
}

/** Local time in a city, ticking every minute. Each changed digit rolls in. */
export function LiveClock({ tz }: { tz: string }) {
  const [now, setNow] = useState<ReturnType<typeof read> | null>(null);

  useEffect(() => {
    const tick = () => setNow(read(tz));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [tz]);

  const working = now ? now.hour24 >= 9 && now.hour24 < 18 : null;

  return (
    <div>
      <p className="font-display text-3xl font-semibold tracking-tight tabular-nums sm:text-6xl" aria-live="off">
        {now ? (
          <>
            {now.time.split("").map((ch, i) => (
              <span key={`${i}-${ch}`} className="digit">
                {ch}
              </span>
            ))}
            <span className="text-muted ml-1.5 text-sm font-medium sm:ml-2 sm:text-xl">{now.period}</span>
          </>
        ) : (
          <span className="text-line-strong">--:--</span>
        )}
      </p>
      <p className="text-muted mt-2 flex items-center gap-2 text-xs sm:mt-3 sm:text-sm">
        <span
          className={`inline-block h-2 w-2 rounded-full ${working ? "live-dot bg-emerald-500" : "bg-line-strong"}`}
          aria-hidden="true"
        />
        {working === null ? "Local time" : working ? "Working hours now" : "Outside working hours"}
      </p>
    </div>
  );
}
