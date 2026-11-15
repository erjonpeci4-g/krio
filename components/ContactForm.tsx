"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { CircleAlert, CircleCheck, Send } from "lucide-react";
import { buttonStyles } from "./ui";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 block w-full rounded-lg border border-line-strong bg-white px-3.5 py-3 text-base text-ink placeholder:text-gray-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";
const label = "block text-sm font-medium text-ink";

function Chips({
  legend,
  options,
  selected,
  onToggle,
  hint,
}: {
  legend: string;
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
  hint?: string;
}) {
  return (
    <fieldset>
      <legend className={label}>
        {legend} {hint && <span className="font-normal text-muted">({hint})</span>}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const on = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(option)}
              className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                on ? "border-ink bg-ink text-white" : "border-line-strong bg-white text-ink hover:border-ink"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** A preview line that briefly highlights whenever its value changes. */
function Line({ k, label: l, children }: { k: string; label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[4.5rem_1fr] gap-3 border-b border-line py-2.5 text-sm">
      <span className="text-muted">{l}</span>
      <span key={k} className="flash-change -mx-1 rounded px-1">
        {children}
      </span>
    </div>
  );
}

const joinList = (items: string[]) =>
  items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/**
 * Contact form that writes the message for you: pick what you need, when, and a budget,
 * and the preview on the right fills in. Sends through /api/contact.
 */
export function ContactForm() {
  const { contactSection } = site;
  const [needs, setNeeds] = useState<string[]>([]);
  const [timing, setTiming] = useState<string>("");
  const [budget, setBudget] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState<string>(contactSection.error);

  const toggleNeed = (n: string) => setNeeds((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]));
  const pickOne = (setter: (v: string) => void, current: string) => (v: string) => setter(current === v ? "" : v);

  const subject = useMemo(() => {
    const what = needs.length ? needs.join(" + ") : "A new project";
    return timing ? `${what} · ${timing.toLowerCase()}` : what;
  }, [needs, timing]);

  const body = useMemo(() => {
    const lines = ["Hi Krio,", ""];
    lines.push(needs.length ? `We'd like help with: ${joinList(needs)}.` : "We have a project in mind.");
    if (timing) lines.push(`Timing: ${timing.toLowerCase()}.`);
    if (budget) lines.push(`Budget: ${budget.toLowerCase()}.`);
    if (details.trim()) lines.push("", details.trim());
    lines.push("", name.trim() ? `${name.trim()}${company.trim() ? `, ${company.trim()}` : ""}` : "");
    return lines.join("\n").trimEnd();
  }, [needs, timing, budget, details, name, company]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const website = (new FormData(e.currentTarget).get("website") as string) ?? "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, budget, message: `Subject: ${subject}\n\n${body}`, website }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setErrorText(data?.error ?? contactSection.error);
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setErrorText(contactSection.error);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-xl border border-line bg-white p-6">
        <CircleCheck size={22} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
        <div>
          <p className="font-medium">Message sent</p>
          <p className="mt-1 text-muted">{contactSection.success}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
      <div className="space-y-7 rounded-xl border border-line bg-white p-6 sm:p-8">
        <Chips legend="What do you need?" hint="pick any" options={contactSection.needs} selected={needs} onToggle={toggleNeed} />
        <Chips legend="When?" options={contactSection.timings} selected={timing ? [timing] : []} onToggle={pickOne(setTiming, timing)} />
        <Chips
          legend="Budget"
          hint="optional"
          options={contactSection.budgets}
          selected={budget ? [budget] : []}
          onToggle={pickOne(setBudget, budget)}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-name" className={label}>Name</label>
            <input id="cf-name" name="name" type="text" autoComplete="name" required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} className={field} />
          </div>
          <div>
            <label htmlFor="cf-email" className={label}>Email</label>
            <input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cf-company" className={label}>
              Company <span className="font-normal text-muted">(optional)</span>
            </label>
            <input id="cf-company" name="company" type="text" autoComplete="organization" maxLength={160} value={company} onChange={(e) => setCompany(e.target.value)} className={field} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cf-details" className={label}>
              Anything else? <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea id="cf-details" name="details" rows={3} maxLength={4000} value={details} onChange={(e) => setDetails(e.target.value)} className={`${field} resize-y`} />
          </div>
        </div>

        {/* Honeypot: hidden from people, bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="cf-website">Website</label>
          <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-xl border border-line bg-white shadow-[0_20px_50px_-30px_rgba(11,13,16,0.35)]">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <p className="text-sm font-semibold">Your message</p>
            <p className="text-xs text-muted">Writes itself as you choose</p>
          </div>
          <div className="px-5">
            <Line k="to" label="To">Krio</Line>
            <Line k={`${name}|${email}`} label="From">
              {name || email ? (
                <>
                  {name || "Your name"} <span className="text-muted">&lt;{email || "your email"}&gt;</span>
                </>
              ) : (
                <span className="text-muted">Your name and email</span>
              )}
            </Line>
            <Line k={subject} label="Subject">
              <span className="font-medium">{subject}</span>
            </Line>
          </div>
          <p key={`${needs.join()}|${timing}|${budget}`} className="flash-change m-3 min-h-[11rem] whitespace-pre-line rounded-lg px-2 py-2 text-sm leading-relaxed">
            {body}
          </p>
          <div className="border-t border-line p-5">
            {status === "error" && (
              <p role="alert" className="mb-4 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
                <CircleAlert size={18} strokeWidth={1.75} className="mt-px shrink-0" aria-hidden="true" />
                {errorText}
              </p>
            )}
            <button type="submit" disabled={status === "sending"} className={`${buttonStyles.primary} w-full disabled:opacity-60`}>
              <Send size={16} strokeWidth={2} aria-hidden="true" />
              {status === "sending" ? "Sending…" : "Send"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
