"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { CircleAlert, CircleCheck, Send } from "lucide-react";
import { buttonStyles } from "@/components/ui";
import { site } from "@/content";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-1.5 block w-full rounded-lg border border-line-strong bg-page px-3 py-2.5 text-base text-ink placeholder:text-gray-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";
const label = "block text-sm font-medium text-ink";

function Chips({
  legend,
  options,
  selected,
  onToggle,
  hint,
  missing = false,
}: {
  legend: string;
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
  hint?: string;
  missing?: boolean;
}) {
  return (
    <fieldset aria-required="true" aria-invalid={missing || undefined}>
      <legend className={label}>
        {legend}
        <Req /> {hint && <span className="text-muted font-normal">({hint})</span>}
        {missing && <span className="ml-2 text-sm font-normal text-red-700">Please pick one</span>}
      </legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {options.map((option) => {
          const on = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(option)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                on ? "border-ink bg-ink text-white" : "border-line-strong text-ink hover:border-ink bg-page"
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

/** Red star for a required field. */
function Req() {
  return (
    <span className="ml-0.5 text-red-600" aria-hidden="true">
      *
    </span>
  );
}

/** A preview line that briefly highlights whenever its value changes. */
function Line({ k, label: l, children }: { k: string; label: string; children: ReactNode }) {
  return (
    <div className="border-line grid grid-cols-[4.5rem_1fr] gap-3 border-b py-2.5 text-sm">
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
  const [tried, setTried] = useState(false);
  // null = the message writes itself from the choices; a string = the visitor edited it by hand.
  const [customBody, setCustomBody] = useState<string | null>(null);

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

  const message = customBody ?? body;
  const chipsMissing = { needs: needs.length === 0, timing: !timing, budget: !budget };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTried(true);
    if (chipsMissing.needs || chipsMissing.timing || chipsMissing.budget) {
      setErrorText("Please choose what you need, when, and a budget.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    const website = (new FormData(e.currentTarget).get("website") as string) ?? "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, budget, message: `Subject: ${subject}\n\n${message}`, website }),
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
      <div role="status" className="border-line bg-page flex items-start gap-3 rounded-xl border p-6">
        <CircleCheck size={22} strokeWidth={1.75} className="text-accent-ink mt-0.5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-medium">Message sent</p>
          <p className="text-muted mt-1">{contactSection.success}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative grid gap-6 lg:grid-cols-[1.15fr_1fr]">
      <div className="border-line bg-page space-y-5 rounded-xl border p-5 sm:p-6">
        <Chips
          legend="What do you need?"
          hint="pick any"
          options={contactSection.needs}
          selected={needs}
          onToggle={toggleNeed}
          missing={tried && chipsMissing.needs}
        />
        <Chips
          legend="When?"
          options={contactSection.timings}
          selected={timing ? [timing] : []}
          onToggle={pickOne(setTiming, timing)}
          missing={tried && chipsMissing.timing}
        />
        <Chips
          legend="Budget"
          missing={tried && chipsMissing.budget}
          options={contactSection.budgets}
          selected={budget ? [budget] : []}
          onToggle={pickOne(setBudget, budget)}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-name" className={label}>
              Name
              <Req />
            </label>
            <input
              id="cf-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={120}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="cf-email" className={label}>
              Email
              <Req />
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={200}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cf-company" className={label}>
              Company
              <Req />
            </label>
            <input
              id="cf-company"
              name="company"
              type="text"
              autoComplete="organization"
              required
              maxLength={160}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className={field}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cf-details" className={label}>
              Anything else? <span className="text-muted font-normal">(optional)</span>
            </label>
            <textarea
              id="cf-details"
              name="details"
              rows={2}
              maxLength={4000}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className={`${field} resize-y`}
            />
          </div>
        </div>

        {/* On phones the message preview is hidden, so the error and Send button live here. */}
        <div className="lg:hidden">
          {status === "error" && (
            <p role="alert" className="mb-4 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
              <CircleAlert size={18} strokeWidth={1.75} className="mt-px shrink-0" aria-hidden="true" />
              {errorText}
            </p>
          )}
          <button
            type="submit"
            disabled={status === "sending"}
            className={`${buttonStyles.primary} w-full disabled:opacity-60`}
          >
            <Send size={16} strokeWidth={2} aria-hidden="true" />
            {status === "sending" ? "Sending…" : "Send"}
          </button>
        </div>

        {/* Honeypot: hidden from people, bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="cf-website">Website</label>
          <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
        <div className="border-line bg-page rounded-xl border shadow-[0_20px_50px_-30px_rgba(11,13,16,0.35)]">
          <div className="border-line flex items-center justify-between border-b px-5 py-3">
            <p className="text-sm font-semibold">Your message</p>
            <p className="text-muted text-xs">Writes itself, or edit it</p>
          </div>
          <div className="px-5">
            <Line k="to" label="To">
              Krio <span className="text-muted">&lt;{site.contact.salesEmail}&gt;</span>
            </Line>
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
          <div className="px-3 pt-2">
            <label htmlFor="cf-message" className="sr-only">
              Your message
            </label>
            <textarea
              id="cf-message"
              value={message}
              onChange={(e) => setCustomBody(e.target.value)}
              rows={8}
              maxLength={5000}
              className="hover:border-line focus:border-accent focus:ring-accent/25 block min-h-[9rem] w-full resize-y rounded-lg border border-transparent px-2 py-2 text-sm leading-relaxed focus:ring-2 focus:outline-none"
            />
            <p className="text-muted mt-2 flex items-center justify-between gap-3 px-2 pb-3 text-xs">
              <span>{customBody === null ? "You can edit this message." : "Edited by you."}</span>
              {customBody !== null && (
                <button
                  type="button"
                  onClick={() => setCustomBody(null)}
                  className="text-accent-ink font-medium hover:underline"
                >
                  Write it from my choices again
                </button>
              )}
            </p>
          </div>
          <div className="border-line border-t p-4">
            {status === "error" && (
              <p role="alert" className="mb-4 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
                <CircleAlert size={18} strokeWidth={1.75} className="mt-px shrink-0" aria-hidden="true" />
                {errorText}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className={`${buttonStyles.primary} w-full disabled:opacity-60`}
            >
              <Send size={16} strokeWidth={2} aria-hidden="true" />
              {status === "sending" ? "Sending…" : "Send"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
