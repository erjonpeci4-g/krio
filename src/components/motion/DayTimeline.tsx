"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

/**
 * Interactive 24-hour view of the two offices, measured in Pennsylvania time.
 * Drag the slider through the day; each row shows its local time and whether that team is working.
 * Kosovo is six hours ahead, so its working block sits earlier on the Pennsylvania clock.
 */

const OFFSET = 6; // Kosovo is UTC+1, Pennsylvania UTC-5 (both shift together for daylight saving)
const WORK = { start: 9, end: 18 }; // local working hours in both places

type Row = {
  key: string;
  place: string;
  team: string;
  flag: string;
  shift: number; // hours to add to Pennsylvania time to get local time
  working: string;
  off: string;
};

const ROWS: Row[] = [
  {
    key: "pa",
    place: "Pennsylvania",
    team: "Sales team",
    flag: "/flags/us.svg",
    shift: 0,
    working: "Available to talk",
    off: "Off for the day",
  },
  {
    key: "ks",
    place: "Kosovo",
    team: "Your build team",
    flag: "/flags/xk.svg",
    shift: OFFSET,
    working: "Building your project",
    off: "Off for the day",
  },
];

const wrap = (h: number) => ((h % 24) + 24) % 24;
const isWorking = (local: number) => local >= WORK.start && local < WORK.end;

function formatHour(h: number) {
  const hours = Math.floor(wrap(h));
  const minutes = Math.round((wrap(h) - hours) * 60);
  const suffix = hours < 12 ? "AM" : "PM";
  const twelve = hours % 12 === 0 ? 12 : hours % 12;
  return `${twelve}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

/** One line that explains what the chosen moment means for the client. */
function story(pa: number) {
  const ks = wrap(pa + OFFSET);
  const paOn = isWorking(pa);
  const ksOn = isWorking(ks);
  if (ksOn && pa < 7) return "While you sleep, your build team is working.";
  if (ksOn && !paOn) return "Your build team is already halfway through its day.";
  if (ksOn && paOn) return "Both teams are working. A good time for a call.";
  if (paOn) return "Your sales team is in. Feedback you send now is picked up first thing tomorrow.";
  return "Both teams are off. Work starts again early tomorrow morning, your time.";
}

/** Pennsylvania time now, as hours with a half-hour step. */
function nowInPennsylvania() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 15);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return Math.round((h + m / 60) * 2) / 2;
}

export function DayTimeline() {
  const [pa, setPa] = useState(15); // first render (server and browser) shows 3 PM
  const [live, setLive] = useState(15);

  // Jump to the real time once the page is in the browser.
  useEffect(() => {
    const now = nowInPennsylvania();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the real time is only known in the browser
    setLive(now);
    setPa(now);
  }, []);

  const moved = pa !== live;

  return (
    <div className="border-line rounded-2xl border bg-white p-5 sm:p-7">
      <ul className="space-y-5">
        {ROWS.map((row) => {
          const local = wrap(pa + row.shift);
          const on = isWorking(local);
          // Where this team's working hours fall on the Pennsylvania clock.
          const start = wrap(WORK.start - row.shift);
          return (
            <li key={row.key} className="grid gap-3 sm:grid-cols-[17rem_1fr] sm:items-center sm:gap-6">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={row.flag}
                  alt=""
                  width={28}
                  height={21}
                  className="h-[21px] w-7 rounded-[3px] ring-1 ring-black/10"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold">
                    {row.place} <span className="text-muted font-normal">· {row.team}</span>
                  </p>
                  <p className="flex flex-wrap items-center gap-x-2 text-sm">
                    <span className="font-display text-lg font-semibold whitespace-nowrap tabular-nums">
                      {formatHour(local)}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs ${on ? "text-emerald-700" : "text-muted"}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${on ? "live-dot bg-emerald-500" : "bg-line-strong"}`}
                      />
                      {on ? row.working : row.off}
                    </span>
                  </p>
                </div>
              </div>

              {/* 24-hour track on the Pennsylvania clock, with this team's working block */}
              <div className="bg-alt relative h-9 overflow-hidden rounded-lg" aria-hidden="true">
                {[start, start + 24].map((s) => (
                  <span
                    key={s}
                    className={`absolute inset-y-1 rounded-md transition-colors ${on ? "bg-accent" : "bg-accent/35"}`}
                    style={{ left: `${(s / 24) * 100}%`, width: `${((WORK.end - WORK.start) / 24) * 100}%` }}
                  />
                ))}
                <span
                  className="bg-ink absolute inset-y-0 w-0.5 -translate-x-1/2"
                  style={{ left: `${(pa / 24) * 100}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      {/* The control: drag through the day (also works with arrow keys and touch) */}
      <div className="mt-6 sm:ml-[18.5rem]">
        <label htmlFor="day-slider" className="sr-only">
          Time of day in Pennsylvania
        </label>
        <input
          id="day-slider"
          type="range"
          min={0}
          max={23.5}
          step={0.5}
          value={pa}
          onChange={(e) => setPa(Number(e.target.value))}
          aria-valuetext={`${formatHour(pa)} in Pennsylvania`}
          className="accent-accent h-2 w-full cursor-pointer"
        />
        <div className="text-muted mt-1 flex justify-between text-[11px]">
          <span>12 AM</span>
          <span>6 AM</span>
          <span>12 PM</span>
          <span>6 PM</span>
          <span>12 AM</span>
        </div>
      </div>

      <div className="border-line mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <p className="font-medium" aria-live="polite">
          {story(pa)}
        </p>
        {moved && (
          <button
            type="button"
            onClick={() => setPa(live)}
            className="text-accent-ink inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          >
            <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
            Back to now
          </button>
        )}
      </div>
      <p className="text-muted mt-1 text-xs">Drag the slider to move through a day, in Pennsylvania time.</p>
    </div>
  );
}
