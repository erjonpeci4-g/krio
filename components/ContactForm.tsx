"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, CircleAlert } from "lucide-react";
import { buttonStyles } from "./ui";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 block w-full rounded-lg border border-line-strong bg-white px-3.5 py-3 text-base text-ink placeholder:text-gray-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";
const label = "block text-sm font-medium text-ink";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState<string>(site.contactSection.error);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setErrorText(data?.error ?? site.contactSection.error);
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setErrorText(site.contactSection.error);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-xl border border-line bg-white p-6">
        <CircleCheck size={22} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
        <div>
          <p className="font-medium">Message sent</p>
          <p className="mt-1 text-muted">{site.contactSection.success}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative rounded-xl border border-line bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>Name</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required maxLength={120} className={field} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>Email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={200} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-company" className={label}>Company</label>
          <input id="cf-company" name="company" type="text" autoComplete="organization" maxLength={160} className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className={label}>What do you need?</label>
          <textarea id="cf-message" name="message" required rows={5} maxLength={5000} className={`${field} resize-y`} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-budget" className={label}>
            Budget range <span className="font-normal text-muted">(optional)</span>
          </label>
          <select id="cf-budget" name="budget" defaultValue="" className={field}>
            <option value="">Choose a range</option>
            {site.contactSection.budgets.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        {/* Honeypot: hidden from people, bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="cf-website">Website</label>
          <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-5 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
          <CircleAlert size={18} strokeWidth={1.75} className="mt-px shrink-0" aria-hidden="true" />
          {errorText}
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className={`${buttonStyles.primary} mt-6 w-full sm:w-auto disabled:opacity-60`}>
        {status === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
