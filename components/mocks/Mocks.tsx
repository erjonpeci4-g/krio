import { CalendarCheck, Check, CreditCard, FileText, MessageSquare, Bell, CalendarDays, Bot } from "lucide-react";
import { d } from "@/lib/anim";

/**
 * Small animated scenes that show what each service looks like.
 * They animate when placed inside a <Stage>. All data is visibly sample data.
 */

const frame = "rounded-xl border border-line bg-white shadow-[0_20px_50px_-30px_rgba(11,13,16,0.35)]";
const bar = "rounded bg-line";

export function WebsiteMock() {
  return (
    <div className={`${frame} overflow-hidden`}>
      <div className="flex items-center gap-2 border-b border-line bg-alt px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="m-fade ml-2 flex-1 rounded-md bg-white px-3 py-1 text-xs text-muted">yourbusiness.com</span>
      </div>
      <div className="p-5">
        <div className="m-rise flex items-center justify-between" style={d(150)}>
          <span className="h-3 w-16 rounded bg-ink" />
          <span className="flex gap-3">
            <span className={`h-2 w-10 ${bar}`} />
            <span className={`h-2 w-10 ${bar}`} />
            <span className="h-2 w-12 rounded bg-accent" />
          </span>
        </div>
        <div className="mt-7 grid grid-cols-[1.3fr_1fr] gap-5">
          <div>
            <span className="m-grow-x block h-4 w-[90%] rounded bg-ink" style={d(400)} />
            <span className="m-grow-x mt-2 block h-4 w-[70%] rounded bg-ink" style={d(550)} />
            <span className={`m-grow-x mt-4 block h-2 w-[95%] ${bar}`} style={d(750)} />
            <span className={`m-grow-x mt-1.5 block h-2 w-[80%] ${bar}`} style={d(850)} />
            <span className="m-pop mt-5 inline-flex rounded-md bg-accent px-3 py-1.5 text-[11px] font-semibold text-white" style={d(1100)}>
              Book now
            </span>
          </div>
          <div className="m-pop rounded-lg bg-accent-soft" style={d(700)} />
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="m-rise rounded-lg border border-line p-3" style={d(1300 + i * 150)}>
              <span className="block h-2 w-8 rounded bg-accent" />
              <span className={`mt-2 block h-2 w-full ${bar}`} />
              <span className={`mt-1 block h-2 w-2/3 ${bar}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AppMock() {
  const bars = [40, 62, 48, 75, 58, 88, 70];
  return (
    <div className={`${frame} grid grid-cols-[88px_1fr] overflow-hidden`}>
      <div className="border-r border-line bg-alt p-3">
        <span className="block h-3 w-12 rounded bg-ink" />
        {["Overview", "Clients", "Invoices", "Files"].map((item, i) => (
          <span
            key={item}
            className={`m-rise mt-3 block rounded px-2 py-1 text-[10px] ${i === 0 ? "bg-white font-semibold text-ink" : "text-muted"}`}
            style={d(150 + i * 100)}
          >
            {item}
          </span>
        ))}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Overview</p>
          <span className="rounded border border-line px-1.5 py-0.5 text-[10px] text-muted">Sample data</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            ["Open jobs", "12"],
            ["Invoices due", "3"],
            ["This week", "$8,240"],
          ].map(([label, value], i) => (
            <div key={label} className="m-pop rounded-lg border border-line p-2.5" style={d(400 + i * 150)}>
              <p className="text-[10px] text-muted">{label}</p>
              <p className="font-display text-base font-semibold">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex h-28 items-end gap-2 rounded-lg border border-line p-3">
          {bars.map((h, i) => (
            <span
              key={i}
              className={`m-grow-y block flex-1 rounded-t ${i === bars.length - 2 ? "bg-accent" : "bg-accent/25"}`}
              style={d(800 + i * 90, { height: `${h}%` })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ChatMock({ compact = false }: { compact?: boolean }) {
  const lines: { who: "user" | "bot"; text: string; at: number }[] = [
    { who: "user", text: "Do you have anything Thursday afternoon?", at: 300 },
    { who: "bot", text: "Yes. 2:30 or 4:00 PM. Which works for you?", at: 1700 },
    { who: "user", text: "4:00 please.", at: 2700 },
    { who: "bot", text: "Booked. You'll get a reminder the day before.", at: 4100 },
  ];
  return (
    <div className={`${frame} overflow-hidden`}>
      <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white">
          <Bot size={15} strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold">Assistant</p>
          <p className="flex items-center gap-1 text-[11px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" /> Online, day and night
          </p>
        </div>
      </div>
      <div className={`space-y-2.5 p-4 text-[13px] ${compact ? "min-h-[200px]" : "min-h-[280px]"}`}>
        {lines.map((line, i) =>
          line.who === "user" ? (
            <p key={i} className="m-rise ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2 text-white" style={d(line.at)}>
              {line.text}
            </p>
          ) : (
            <div key={i} className="relative">
              {/* Typing dots show briefly before each reply. */}
              <span
                className="m-flash absolute left-0 top-0 inline-flex gap-1 rounded-2xl rounded-bl-md bg-alt px-3 py-2.5 text-muted"
                style={d(line.at - 800, { ["--len" as string]: "800ms" })}
                aria-hidden="true"
              >
                <span className="typing-dot" />
                <span className="typing-dot" style={{ animationDelay: "150ms" }} />
                <span className="typing-dot" style={{ animationDelay: "300ms" }} />
              </span>
              <p className="m-rise w-fit max-w-[80%] rounded-2xl rounded-bl-md bg-alt px-3.5 py-2" style={d(line.at)}>
                {line.text}
              </p>
            </div>
          ),
        )}
        <p className="m-pop flex w-fit items-center gap-2 rounded-lg border border-accent/30 bg-accent-soft px-3 py-2 text-xs font-medium text-accent-ink" style={d(4600)}>
          <CalendarCheck size={14} strokeWidth={2} aria-hidden="true" />
          Thu · 4:00 PM · added to your calendar
        </p>
      </div>
    </div>
  );
}

export function FlowMock() {
  const steps = [
    { icon: CalendarDays, title: "New booking", text: "From your website" },
    { icon: Bell, title: "Reminder scheduled", text: "Text message, day before" },
    { icon: CreditCard, title: "Payment linked", text: "Deposit request sent" },
    { icon: FileText, title: "Invoice drafted", text: "In your accounting tool" },
  ];
  return (
    <div className={`${frame} p-5`}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Runs on its own</p>
        <span className="rounded border border-line px-1.5 py-0.5 text-[10px] text-muted">Example flow</span>
      </div>
      <ol className="mt-4">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title}>
            {i > 0 && <span className="m-grow-y ml-[19px] block h-6 w-px bg-accent" style={d(i * 600 - 150)} aria-hidden="true" />}
            <div className="m-rise flex items-center gap-3 rounded-lg border border-line p-3" style={d(i * 600)}>
              <span className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-ink">
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="flex-1 text-sm">
                <p className="font-medium">{title}</p>
                <p className="text-xs text-muted">{text}</p>
              </div>
              <span className="m-pop inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white" style={d(i * 600 + 350)}>
                <Check size={12} strokeWidth={3} aria-hidden="true" />
              </span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Booking calendar preview for the clinic booking demo card. */
export function BookingMock() {
  const slots = ["9:00", "10:30", "1:00", "2:30", "4:00", "5:30"];
  return (
    <div className={`${frame} p-4`}>
      <div className="flex items-center justify-between text-xs">
        <p className="font-semibold">Pick a time</p>
        <p className="text-muted">Thu, sample</p>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {slots.map((s, i) => (
          <span
            key={s}
            className={`m-pop rounded-md border py-1.5 text-center text-xs ${i === 4 ? "border-accent bg-accent font-semibold text-white" : "border-line text-ink"}`}
            style={d(i === 4 ? 1200 : 150 + i * 80)}
          >
            {s}
          </span>
        ))}
      </div>
      <p className="m-rise mt-3 flex items-center gap-1.5 text-xs text-accent-ink" style={d(1500)}>
        <CalendarCheck size={13} strokeWidth={2} aria-hidden="true" /> Reminder set for Wednesday
      </p>
    </div>
  );
}

/** Project status preview for the client portal demo card. */
export function PortalMock() {
  const rows: [string, number][] = [
    ["Design", 100],
    ["Build", 70],
    ["Launch", 15],
  ];
  return (
    <div className={`${frame} p-4`}>
      <div className="flex items-center justify-between text-xs">
        <p className="font-semibold">Project status</p>
        <span className="inline-flex items-center gap-1 text-muted">
          <MessageSquare size={12} strokeWidth={2} aria-hidden="true" /> 2 files
        </span>
      </div>
      <ul className="mt-3 space-y-2.5">
        {rows.map(([label, pct], i) => (
          <li key={label} className="text-xs">
            <div className="flex justify-between">
              <span>{label}</span>
              <span className="text-muted">{pct}%</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line">
              <span className="m-grow-x block h-full rounded-full bg-accent" style={d(200 + i * 200, { width: `${pct}%` })} />
            </div>
          </li>
        ))}
      </ul>
      <p className="m-rise mt-3 text-xs text-muted" style={d(900)}>
        Invoice #0042 · <span className="font-medium text-ink">Paid</span>
      </p>
    </div>
  );
}
