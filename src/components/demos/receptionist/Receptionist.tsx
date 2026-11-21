"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Bot,
  Building2,
  CalendarCheck,
  Check,
  Droplets,
  Flame,
  MessageSquare,
  Phone,
  PhoneCall,
  SendHorizontal,
  Sparkles,
  UserRound,
  Wrench,
} from "lucide-react";
import { BIZ, DEFAULT_CHIPS, GREETING, initialState, respond, type BrainState, type Lead } from "./brain";

type Msg = { from: "bot" | "me"; text: string };
type Convo = { id: string; who: string; at: string; channel: string; lead: Lead; msgs: Msg[] };

const SAMPLES: Convo[] = [
  {
    id: "s1",
    who: "Karen D.",
    at: "9:12 AM",
    channel: "Website chat",
    lead: {
      problem: "Water heater",
      address: "15217",
      time: "Thursday 1–3 PM",
      name: "Karen D.",
      phone: "(412) 555-0187",
      outcome: "booked",
    },
    msgs: [
      { from: "me", text: "Our water heater is making a banging noise. Can someone look at it this week?" },
      { from: "bot", text: "Sorry to hear that. I can get a plumber out to you. What's the address or ZIP code?" },
      { from: "me", text: "15217" },
      { from: "bot", text: "When works for you?" },
      { from: "me", text: "Thursday 1–3 PM" },
      { from: "bot", text: "You're booked, Karen! We'll text you to confirm." },
    ],
  },
  {
    id: "s2",
    who: "Mike R.",
    at: "8:40 AM",
    channel: "Website chat",
    lead: { problem: "Asked about gas line installs", name: "Mike R.", phone: "(412) 555-0119", outcome: "handoff" },
    msgs: [
      { from: "me", text: "Do you install gas lines for a stove?" },
      { from: "bot", text: "I'm not sure about that one, so I'll make sure the team sees it." },
      { from: "me", text: "Ok, call me please. Mike 412 555 0119" },
      { from: "bot", text: "Thanks, Mike. Someone will call you soon." },
    ],
  },
  {
    id: "s3",
    who: "Night chat",
    at: "2:14 AM",
    channel: "Website chat · after hours",
    lead: {
      problem: "Burst pipe",
      urgent: true,
      address: "Shadyside, 15232",
      time: "Emergency, within 2 hours",
      phone: "(412) 555-0164",
      outcome: "booked",
    },
    msgs: [
      { from: "me", text: "A pipe burst under the kitchen sink, water everywhere!!" },
      {
        from: "bot",
        text: "That sounds urgent. Our emergency team can usually be with you within 2 hours. First, turn off the main water valve if you can.",
      },
      { from: "me", text: "Done. Shadyside 15232" },
      { from: "bot", text: "Our emergency plumber is on the way. We've texted you their name and arrival time." },
    ],
  },
];

const OUTCOME = {
  booked: { label: "Booked", cls: "bg-emerald-50 text-emerald-700" },
  handoff: { label: "Call back", cls: "bg-amber-50 text-amber-800" },
  question: { label: "Question", cls: "bg-slate-100 text-slate-700" },
  open: { label: "In progress", cls: "bg-sky-50 text-sky-700" },
};

const delay = (text: string) => Math.min(1600, 450 + text.length * 14);

export function Receptionist() {
  const [view, setView] = useState<"customer" | "business">("customer");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [chips, setChips] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [brain, setBrain] = useState<BrainState>(initialState);
  const timers = useRef<number[]>([]);
  const scroller = useRef<HTMLDivElement>(null);

  const [picked, setPicked] = useState<string | null>(null);
  const [called, setCalled] = useState<string[]>([]);

  /** Shows the receptionist's messages one by one, with a typing indicator in between. */
  const say = (lines: string[], nextChips: string[]) => {
    let at = 0;
    timers.current.push(window.setTimeout(() => setChips([]), 0));
    lines.forEach((line, i) => {
      timers.current.push(window.setTimeout(() => setTyping(true), at));
      at += delay(line);
      timers.current.push(
        window.setTimeout(() => {
          setMsgs((m) => [...m, { from: "bot", text: line }]);
          setTyping(i < lines.length - 1);
          if (i === lines.length - 1) setChips(nextChips);
        }, at),
      );
      at += 150;
    });
  };

  // Greet once.
  useEffect(() => {
    const list = timers.current;
    say(GREETING, DEFAULT_CHIPS);
    return () => list.forEach(clearTimeout);
  }, []);

  // Keep the latest message in view.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || typing) return;
    setMsgs((m) => [...m, { from: "me", text: clean }]);
    setInput("");
    const reply = respond(clean, brain);
    setBrain(reply.state);
    timers.current.push(window.setTimeout(() => say(reply.messages, reply.chips), 250));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const talked = msgs.some((m) => m.from === "me");
  const live: Convo | null = talked
    ? {
        id: "live",
        who: brain.lead.name ?? "Your chat",
        at: "Just now",
        channel: "Website chat",
        lead: brain.lead,
        msgs,
      }
    : null;
  const convos = live ? [live, ...SAMPLES] : SAMPLES;
  const selected = convos.find((c) => c.id === picked) ?? convos[0];

  const outcomeOf = (c: Convo) => OUTCOME[c.lead.outcome ?? (c.id === "live" ? "open" : "question")];

  return (
    <div className="text-ink">
      {/* App header */}
      <div className="border-line flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-orange-600 text-white">
            <Wrench size={17} strokeWidth={2.25} aria-hidden="true" />
          </span>
          <div>
            <p className="leading-tight font-semibold">{BIZ.name}</p>
            <p className="text-muted text-xs">
              {BIZ.city} · {BIZ.phone}
            </p>
          </div>
        </div>
        <div className="bg-alt flex rounded-lg p-1 text-sm font-medium" role="group" aria-label="Switch view">
          {(
            [
              ["customer", "Customer", UserRound],
              ["business", "Business inbox", Building2],
            ] as const
          ).map(([v, label, Icon]) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => {
                setView(v);
                if (v === "business") setPicked(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors ${
                view === v ? "bg-white shadow-sm" : "text-muted hover:text-ink"
              }`}
            >
              <Icon size={15} strokeWidth={2} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {view === "customer" ? (
        <div className="grid lg:grid-cols-[1fr_26rem]">
          {/* The business's own website, behind the chat */}
          <div className="hidden bg-gradient-to-br from-orange-50 to-white p-10 lg:block">
            <p className="text-sm font-semibold text-orange-700">Plumbing & heating · {BIZ.city}</p>
            <h2 className="mt-3 max-w-md text-4xl leading-tight font-semibold">Leaks, drains, heat. Fixed today.</h2>
            <p className="text-muted mt-3 max-w-md">
              Licensed plumbers, upfront prices, and a 24/7 emergency line for the night the pipe bursts.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white">
              <Phone size={15} strokeWidth={2} aria-hidden="true" /> {BIZ.phone}
            </span>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
              {[
                [Droplets, "Leaks & drains"],
                [Flame, "Heating"],
                [Wrench, "Installs"],
              ].map(([Icon, label]) => {
                const I = Icon as typeof Wrench;
                return (
                  <div key={label as string} className="border-line rounded-xl border bg-white p-4">
                    <I size={20} strokeWidth={1.75} className="text-orange-600" aria-hidden="true" />
                    <p className="mt-2 text-sm font-semibold">{label as string}</p>
                  </div>
                );
              })}
            </div>
            <p className="text-muted mt-10 inline-flex items-center gap-2 text-sm">
              <ArrowLeft size={15} strokeWidth={2} className="rotate-180" aria-hidden="true" />
              Try the chat. Ask anything, or book a plumber.
            </p>
          </div>

          {/* Chat widget */}
          <div className="border-line flex h-[36rem] flex-col lg:border-l">
            <div className="border-line flex items-center gap-3 border-b px-4 py-3">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-700">
                <Bot size={18} strokeWidth={2} aria-hidden="true" />
                <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
              </span>
              <div>
                <p className="text-sm leading-tight font-semibold">{BIZ.short} assistant</p>
                <p className="text-muted text-xs">Replies instantly, day and night</p>
              </div>
            </div>

            <div
              ref={scroller}
              className="flex-1 space-y-2.5 overflow-y-auto bg-slate-50/60 px-4 py-4"
              aria-live="polite"
            >
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                  <p
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[14px] leading-snug ${
                      m.from === "me" ? "rounded-br-sm bg-orange-600 text-white" : "rounded-bl-sm bg-white shadow-sm"
                    }`}
                  >
                    {m.text}
                  </p>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start" aria-label="Typing">
                  <span className="text-muted inline-flex gap-1 rounded-2xl rounded-bl-sm bg-white px-3.5 py-3 shadow-sm">
                    <span className="typing-dot" />
                    <span className="typing-dot" style={{ animationDelay: "150ms" }} />
                    <span className="typing-dot" style={{ animationDelay: "300ms" }} />
                  </span>
                </div>
              )}
              {!typing && chips.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {chips.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => send(c)}
                      className="rounded-full border border-orange-200 bg-white px-3 py-1.5 text-[13px] font-medium text-orange-800 transition-colors hover:border-orange-500"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="border-line flex items-center gap-2 border-t p-3">
              <label htmlFor="chat-input" className="sr-only">
                Message
              </label>
              <input
                id="chat-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                autoComplete="off"
                maxLength={200}
                className="border-line-strong min-w-0 flex-1 rounded-full border px-4 py-2.5 text-[15px] outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-600 text-white transition-colors hover:bg-orange-700 disabled:opacity-40"
              >
                <SendHorizontal size={17} strokeWidth={2} aria-hidden="true" />
              </button>
            </form>
            {talked && (
              <button
                type="button"
                onClick={() => {
                  setView("business");
                  setPicked("live");
                }}
                className="border-line inline-flex items-center justify-center gap-1.5 border-t py-2.5 text-sm font-semibold text-orange-700 hover:underline"
              >
                See what the business sees
                <ArrowLeft size={15} strokeWidth={2} className="rotate-180" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-4 sm:p-6">
          <h2 className="text-2xl font-semibold">Inbox</h2>
          <p className="text-muted text-sm">Every chat, summed up. You only step in when it needs a person.</p>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:max-w-lg">
            <Stat label="Chats today" value={convos.length} />
            <Stat label="Jobs booked" value={convos.filter((c) => c.lead.outcome === "booked").length} />
            <Stat label="Call backs" value={convos.filter((c) => c.lead.outcome === "handoff").length} />
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-[18rem_1fr]">
            <ul className="border-line divide-line divide-y overflow-hidden rounded-xl border">
              {convos.map((c) => {
                const o = outcomeOf(c);
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => setPicked(c.id)}
                      aria-current={selected.id === c.id}
                      className={`w-full px-4 py-3 text-left transition-colors ${selected.id === c.id ? "bg-orange-50" : "hover:bg-alt"}`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-semibold">
                          {c.who}
                          {c.id === "live" && <span className="font-normal text-orange-700"> · you</span>}
                        </span>
                        <span className="text-muted shrink-0 text-xs">{c.at}</span>
                      </span>
                      <span className="mt-1 flex items-center justify-between gap-2">
                        <span className="text-muted truncate text-xs">{c.lead.problem ?? c.msgs.at(-1)?.text}</span>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${o.cls}`}>
                          {o.label}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="border-line rounded-xl border">
              <div className="border-line flex flex-wrap items-start justify-between gap-3 border-b p-4 sm:p-5">
                <div>
                  <p className="text-lg font-semibold">{selected.who}</p>
                  <p className="text-muted text-xs">
                    {selected.channel} · {selected.at}
                  </p>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${outcomeOf(selected).cls}`}>
                  {outcomeOf(selected).label}
                </span>
              </div>

              {/* AI summary */}
              <div className="p-4 sm:p-5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-orange-700 uppercase">
                  <Sparkles size={13} strokeWidth={2} aria-hidden="true" /> Summary
                </p>
                <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                  <Field label="Problem" value={selected.lead.problem} urgent={selected.lead.urgent} />
                  <Field label="Address" value={selected.lead.address} />
                  <Field label="Time" value={selected.lead.time} />
                  <Field label="Phone" value={selected.lead.phone} />
                </dl>
                <div className="mt-4 flex flex-wrap gap-2">
                  {selected.lead.outcome === "booked" && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800">
                      <CalendarCheck size={15} strokeWidth={2} aria-hidden="true" /> On the schedule
                    </span>
                  )}
                  <button
                    type="button"
                    disabled={!selected.lead.phone}
                    onClick={() => setCalled((c) => (c.includes(selected.id) ? c : [...c, selected.id]))}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors disabled:opacity-40 ${
                      called.includes(selected.id)
                        ? "bg-emerald-600 text-white"
                        : "border-line-strong hover:border-ink border bg-white"
                    }`}
                  >
                    {called.includes(selected.id) ? (
                      <>
                        <Check size={15} strokeWidth={2.5} aria-hidden="true" /> Called back
                      </>
                    ) : (
                      <>
                        <PhoneCall size={15} strokeWidth={2} aria-hidden="true" /> Mark as called back
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Transcript */}
              <div className="border-line border-t p-4 sm:p-5">
                <p className="text-muted inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase">
                  <MessageSquare size={13} strokeWidth={2} aria-hidden="true" /> Conversation
                </p>
                <div className="mt-3 max-h-72 space-y-2 overflow-y-auto">
                  {selected.msgs.map((m, i) => (
                    <p key={i} className="text-sm">
                      <span className={`font-semibold ${m.from === "bot" ? "text-orange-700" : ""}`}>
                        {m.from === "bot" ? "Assistant" : "Customer"}:
                      </span>{" "}
                      {m.text}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setView("customer")}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:underline"
          >
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            Back to the chat
          </button>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, urgent }: { label: string; value?: string; urgent?: boolean }) {
  return (
    <div className="flex justify-between gap-3 sm:block">
      <dt className="text-muted text-xs">{label}</dt>
      <dd className={value ? "font-medium" : "text-muted/60"}>
        {value ?? "Not given yet"}
        {urgent && (
          <span className="ml-2 rounded bg-red-50 px-1.5 py-0.5 text-[11px] font-semibold text-red-700">Urgent</span>
        )}
      </dd>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-alt rounded-lg px-3 py-2.5">
      <p className="font-display text-2xl font-semibold tabular-nums">{value}</p>
      <p className="text-muted text-xs">{label}</p>
    </div>
  );
}
