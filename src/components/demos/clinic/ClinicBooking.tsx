"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
  Plus,
  Stethoscope,
  UserRound,
  Users,
  X,
} from "lucide-react";
import {
  ANY,
  CLINIC,
  PROVIDERS,
  SERVICES,
  TIMES,
  bookableDays,
  dayKey,
  fmtDay,
  fmtTime,
  sampleAppointment,
  type Provider,
  type Service,
} from "./data";

type Remind = "sms" | "email" | "both";
type Booking = {
  service: Service;
  provider: Provider;
  day: Date;
  time: number;
  name: string;
  phone: string;
  email: string;
  notes: string;
  remind: Remind;
};

const STEPS = ["Service", "Provider", "Time", "Your details"];

/* ---------- small pieces ---------- */

function ClinicMark() {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white">
      <Plus size={18} strokeWidth={3} aria-hidden="true" />
    </span>
  );
}

function Choice({
  on,
  onClick,
  children,
  className = "",
}: {
  on: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-xl border p-4 text-left transition-colors ${
        on ? "border-teal-600 bg-teal-50 ring-1 ring-teal-600" : "border-line-strong bg-white hover:border-teal-600"
      } ${className}`}
    >
      {children}
    </button>
  );
}

function Avatar({ p, size = 40 }: { p: Provider | null; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-teal-100 font-semibold text-teal-800"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {p ? p.initials : <Users size={size * 0.45} strokeWidth={2} />}
    </span>
  );
}

function downloadIcs(b: Booking) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const at = (d: Date, mins: number) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(Math.floor(mins / 60))}${pad(mins % 60)}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Krio//Clinic booking demo//EN",
    "BEGIN:VEVENT",
    `UID:${stamp}-demo@krio`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${at(b.day, b.time)}`,
    `DTEND:${at(b.day, b.time + b.service.mins)}`,
    `SUMMARY:${b.service.name} with ${b.provider.name} (demo)`,
    `LOCATION:${CLINIC.name}, ${CLINIC.city}`,
    "DESCRIPTION:Sample booking from the Krio clinic booking demo. Not a real appointment.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "appointment-demo.ics";
  a.click();
  URL.revokeObjectURL(url);
}

/* ---------- the app ---------- */

export function ClinicBooking() {
  // Dates depend on the visitor's clock, so they are set once the page is in the browser.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the visitor's date is only known in the browser
    setNow(new Date());
  }, []);
  const days = useMemo(() => (now ? bookableDays(now) : []), [now]);

  const [view, setView] = useState<"patient" | "clinic">("patient");
  const [step, setStep] = useState(0);
  const [service, setService] = useState<Service | null>(null);
  const [providerId, setProviderId] = useState<string | null>(null);
  const [dayIdx, setDayIdx] = useState(0);
  const [time, setTime] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "", remind: "sms" as Remind });
  const [touched, setTouched] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [cancelled, setCancelled] = useState(false);
  const [rescheduling, setRescheduling] = useState(false);

  // Clinic view
  const [staffDay, setStaffDay] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [arrived, setArrived] = useState<string[]>([]);

  // On a new step, bring the top of the app back into view if it has scrolled away (mostly on phones).
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, view]);

  const isMine = (day: Date, provider: string, t: number) =>
    !!booking && dayKey(booking.day) === dayKey(day) && booking.provider.id === provider && booking.time === t;

  /** Is this provider busy at this time (sample appointments plus the visitor's own booking)? */
  const busy = (day: Date, provider: string, t: number) => {
    if (now && dayKey(day) === dayKey(now) && t <= now.getHours() * 60 + now.getMinutes()) return true;
    if (isMine(day, provider, t)) return !rescheduling;
    return !!sampleAppointment(dayKey(day), provider, t);
  };
  const freeProvider = (day: Date, t: number) =>
    providerId === ANY
      ? PROVIDERS.find((p) => !busy(day, p.id, t))
      : PROVIDERS.find((p) => p.id === providerId && !busy(day, p.id, t));

  const day = days[dayIdx];
  const provider = providerId && providerId !== ANY ? PROVIDERS.find((p) => p.id === providerId)! : null;
  const nameOk = form.name.trim().length >= 2;
  const phoneOk = form.phone.replace(/\D/g, "").length >= 7;

  const confirm = () => {
    setTouched(true);
    if (!nameOk || !phoneOk || !day || time === null || !service) return;
    const p = freeProvider(day, time);
    if (!p) return;
    setBooking({ service, provider: p, day, time, ...form });
    setCancelled(false);
    setRescheduling(false);
    setStep(4);
  };

  const confirmReschedule = () => {
    if (!booking || !day || time === null) return;
    const p = freeProvider(day, time);
    if (!p) return;
    setBooking({ ...booking, provider: p, day, time });
    setRescheduling(false);
    setStep(4);
  };

  const startOver = () => {
    setStep(0);
    setService(null);
    setProviderId(null);
    setTime(null);
    setDayIdx(0);
    setTouched(false);
    setRescheduling(false);
    setCancelled(false);
    setBooking(null);
    setForm({ name: "", phone: "", email: "", notes: "", remind: "sms" });
  };

  const openClinicView = () => {
    setView("clinic");
    if (booking)
      setStaffDay(
        Math.max(
          0,
          days.findIndex((d) => dayKey(d) === dayKey(booking.day)),
        ),
      );
    setPicked(booking && !cancelled ? "mine" : null);
  };

  if (!now) return <div className="h-[36rem]" aria-busy="true" />;

  return (
    <div ref={top} className="text-ink scroll-mt-20">
      {/* App header */}
      <div className="border-line flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <ClinicMark />
          <div>
            <p className="leading-tight font-semibold">{CLINIC.name}</p>
            <p className="text-muted text-xs">
              {CLINIC.city} · {CLINIC.phone}
            </p>
          </div>
        </div>
        <div className="bg-alt flex rounded-lg p-1 text-sm font-medium" role="group" aria-label="Switch view">
          {(
            [
              ["patient", "Patient", UserRound],
              ["clinic", "Clinic staff", Stethoscope],
            ] as const
          ).map(([v, label, Icon]) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => (v === "clinic" ? openClinicView() : setView("patient"))}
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

      {view === "patient" ? (
        <div className={`grid min-h-[34rem] ${step < 4 ? "lg:grid-cols-[1fr_20rem]" : ""}`}>
          <div className="p-4 sm:p-8">
            {step < 4 && (
              <>
                {/* Progress */}
                <ol className="flex items-center gap-2 text-xs font-medium sm:text-sm">
                  {STEPS.map((s, i) => (
                    <li key={s} className="flex items-center gap-2">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                          i < step
                            ? "bg-teal-600 text-white"
                            : i === step
                              ? "border-2 border-teal-600 text-teal-700"
                              : "bg-alt text-muted"
                        }`}
                      >
                        {i < step ? <Check size={13} strokeWidth={3} aria-hidden="true" /> : i + 1}
                      </span>
                      <span className={`hidden sm:inline ${i === step ? "text-ink" : "text-muted"}`}>{s}</span>
                      {i < STEPS.length - 1 && <span className="bg-line-strong h-px w-4 sm:w-6" aria-hidden="true" />}
                    </li>
                  ))}
                </ol>
                {rescheduling && (
                  <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
                    Pick a new time. Your current one stays booked until you confirm.
                  </p>
                )}
              </>
            )}

            {step === 0 && (
              <div className="mt-6">
                <h2 className="text-2xl font-semibold">What do you need?</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {SERVICES.map((s) => (
                    <Choice
                      key={s.id}
                      on={service?.id === s.id}
                      onClick={() => {
                        setService(s);
                        setStep(1);
                      }}
                    >
                      <p className="font-semibold">{s.name}</p>
                      <p className="text-muted mt-1 text-sm">{s.note}</p>
                      <p className="text-muted mt-2 inline-flex items-center gap-1 text-xs">
                        <Clock size={13} strokeWidth={2} aria-hidden="true" /> {s.mins} min
                      </p>
                    </Choice>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="mt-6">
                <h2 className="text-2xl font-semibold">Who would you like to see?</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Choice
                    on={providerId === ANY}
                    onClick={() => {
                      setProviderId(ANY);
                      setTime(null);
                      setStep(2);
                    }}
                    className="flex items-center gap-3"
                  >
                    <Avatar p={null} />
                    <span>
                      <span className="block font-semibold">First available</span>
                      <span className="text-muted text-sm">The most open times</span>
                    </span>
                  </Choice>
                  {PROVIDERS.map((p) => (
                    <Choice
                      key={p.id}
                      on={providerId === p.id}
                      onClick={() => {
                        setProviderId(p.id);
                        setTime(null);
                        setStep(2);
                      }}
                      className="flex items-center gap-3"
                    >
                      <Avatar p={p} />
                      <span>
                        <span className="block font-semibold">{p.name}</span>
                        <span className="text-muted text-sm">{p.role}</span>
                      </span>
                    </Choice>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && day && (
              <div className="mt-6">
                <h2 className="text-2xl font-semibold">Pick a time</h2>
                <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
                  {days.map((d, i) => {
                    const open = TIMES.filter((t) => freeProvider(d, t)).length;
                    return (
                      <button
                        key={dayKey(d)}
                        type="button"
                        aria-pressed={i === dayIdx}
                        onClick={() => {
                          setDayIdx(i);
                          setTime(null);
                        }}
                        className={`flex w-[4.5rem] shrink-0 flex-col items-center rounded-xl border px-2 py-2.5 transition-colors ${
                          i === dayIdx
                            ? "border-teal-600 bg-teal-600 text-white"
                            : "border-line-strong bg-white hover:border-teal-600"
                        }`}
                      >
                        <span className="text-xs">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                        <span className="text-lg font-semibold">{d.getDate()}</span>
                        <span className={`text-[11px] ${i === dayIdx ? "text-white/80" : "text-muted"}`}>
                          {open ? `${open} open` : "Full"}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-muted mt-5 text-sm">{fmtDay(day, true)}</p>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-6">
                  {TIMES.map((t) => {
                    const free = !!freeProvider(day, t);
                    const current = rescheduling && booking && isMine(day, booking.provider.id, t);
                    return (
                      <button
                        key={t}
                        type="button"
                        disabled={!free}
                        aria-pressed={time === t}
                        onClick={() => setTime(t)}
                        className={`rounded-lg border px-2 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed ${
                          time === t
                            ? "border-teal-600 bg-teal-600 text-white"
                            : free
                              ? "border-line-strong bg-white hover:border-teal-600"
                              : "border-line text-muted/50 bg-alt line-through"
                        }`}
                      >
                        {fmtTime(t)}
                        {current && <span className="block text-[10px] font-normal">current</span>}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => (rescheduling ? setStep(4) : setStep(1))}
                    className="text-muted hover:text-ink inline-flex items-center gap-1.5 text-sm font-medium"
                  >
                    <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={time === null}
                    onClick={() => (rescheduling ? confirmReschedule() : setStep(3))}
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-40"
                  >
                    {rescheduling ? "Confirm new time" : "Continue"}
                    <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form
                className="mt-6 max-w-xl"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  confirm();
                }}
              >
                <h2 className="text-2xl font-semibold">Your details</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" error={touched && !nameOk ? "Enter your name." : ""}>
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      autoComplete="off"
                      placeholder="Jane Smith"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Mobile phone" error={touched && !phoneOk ? "Enter a phone number." : ""}>
                    <input
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      inputMode="tel"
                      autoComplete="off"
                      placeholder="(412) 555-0123"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Email (optional)" className="sm:col-span-2">
                    <input
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      inputMode="email"
                      autoComplete="off"
                      placeholder="jane@example.com"
                      className={inputCls}
                    />
                  </Field>
                  <Field
                    label={service?.id === "other" ? "What do you need?" : "Anything we should know? (optional)"}
                    className="sm:col-span-2"
                  >
                    <textarea
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      rows={2}
                      className={inputCls}
                    />
                  </Field>
                </div>
                <fieldset className="mt-5">
                  <legend className="text-sm font-semibold">Send me a reminder by</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(
                      [
                        ["sms", "Text message"],
                        ["email", "Email"],
                        ["both", "Both"],
                      ] as const
                    ).map(([v, label]) => (
                      <button
                        key={v}
                        type="button"
                        aria-pressed={form.remind === v}
                        onClick={() => setForm({ ...form, remind: v })}
                        className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${
                          form.remind === v ? "border-teal-600 bg-teal-50 text-teal-800" : "border-line-strong bg-white"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <p className="text-muted mt-5 text-xs">Demo only. Nothing you type here leaves this page.</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-muted hover:text-ink inline-flex items-center gap-1.5 text-sm font-medium"
                  >
                    <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                    Back
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
                  >
                    Book appointment
                    <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}

            {step === 4 && booking && !cancelled && (
              <Confirmation
                booking={booking}
                onCalendar={() => downloadIcs(booking)}
                onReschedule={() => {
                  setRescheduling(true);
                  setDayIdx(
                    Math.max(
                      0,
                      days.findIndex((d) => dayKey(d) === dayKey(booking.day)),
                    ),
                  );
                  setProviderId(booking.provider.id);
                  setTime(null);
                  setStep(2);
                }}
                onCancel={() => setCancelled(true)}
                onClinic={openClinicView}
              />
            )}

            {step === 4 && cancelled && (
              <div className="mx-auto mt-10 max-w-md text-center">
                <span className="bg-alt mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full">
                  <X size={22} strokeWidth={2} aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-2xl font-semibold">Appointment cancelled</h2>
                <p className="text-muted mt-2">
                  The time is free again for other patients. The clinic sees the change straight away.
                </p>
                <button
                  type="button"
                  onClick={startOver}
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
                >
                  Book a new appointment
                </button>
              </div>
            )}
          </div>

          {/* Summary on wide screens */}
          {step < 4 && (
            <aside className="border-line bg-alt/50 hidden border-l p-6 lg:block">
              <p className="text-muted text-xs font-medium tracking-[0.14em] uppercase">Your appointment</p>
              <dl className="mt-4 space-y-4 text-sm">
                <Row icon={<Stethoscope size={16} strokeWidth={2} />} label="Service" value={service?.name} />
                <Row
                  icon={<UserRound size={16} strokeWidth={2} />}
                  label="With"
                  value={providerId === ANY ? "First available" : provider?.name}
                />
                <Row
                  icon={<Clock size={16} strokeWidth={2} />}
                  label="When"
                  value={time !== null && day ? `${fmtDay(day)} · ${fmtTime(time)}` : undefined}
                />
              </dl>
              {step > 0 && step < 3 && !rescheduling && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="text-muted hover:text-ink mt-6 inline-flex items-center gap-1.5 text-sm font-medium"
                >
                  <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                  Change {STEPS[step - 1].toLowerCase()}
                </button>
              )}
            </aside>
          )}
        </div>
      ) : (
        <StaffView
          days={days}
          dayIdx={staffDay}
          onDay={(i) => {
            setStaffDay(i);
            setPicked(null);
          }}
          booking={cancelled ? null : booking}
          picked={picked}
          onPick={setPicked}
          arrived={arrived}
          onArrive={(id) => setArrived((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]))}
          onBook={() => {
            setView("patient");
            if (!booking || cancelled) startOver();
          }}
        />
      )}
    </div>
  );
}

const inputCls =
  "border-line-strong w-full rounded-lg border bg-white px-3 py-2.5 text-[15px] outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600";

function Field({
  label,
  error,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-semibold">{label}</span>
      <span className="mt-1.5 block">{children}</span>
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

function Row({ icon, label, value }: { icon: ReactNode; label: string; value?: string }) {
  return (
    <div className="flex gap-3">
      <span className="text-muted mt-0.5" aria-hidden="true">
        {icon}
      </span>
      <div>
        <dt className="text-muted text-xs">{label}</dt>
        <dd className={value ? "font-medium" : "text-muted/60"}>{value ?? "Not chosen yet"}</dd>
      </div>
    </div>
  );
}

/* ---------- confirmation ---------- */

function Confirmation({
  booking: b,
  onCalendar,
  onReschedule,
  onCancel,
  onClinic,
}: {
  booking: Booking;
  onCalendar: () => void;
  onReschedule: () => void;
  onCancel: () => void;
  onClinic: () => void;
}) {
  const first = b.name.trim().split(/\s+/)[0];
  const when = `${fmtDay(b.day)} at ${fmtTime(b.time)}`;
  const sms = b.remind !== "email";
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_17rem]">
      <div>
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700">
          <CheckCircle2 size={26} strokeWidth={2} aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">You&rsquo;re booked, {first}.</h2>
        <p className="text-muted mt-2">A confirmation is on its way. We&rsquo;ll remind you the day before.</p>

        <div className="border-line mt-6 rounded-xl border p-5">
          <div className="flex items-center gap-3">
            <Avatar p={b.provider} size={44} />
            <div>
              <p className="font-semibold">{b.service.name}</p>
              <p className="text-muted text-sm">
                with {b.provider.name} · {b.service.mins} min
              </p>
            </div>
          </div>
          <p className="mt-4 text-lg font-semibold">{fmtDay(b.day, true)}</p>
          <p className="text-lg">{fmtTime(b.time)}</p>
          <p className="text-muted mt-1 text-sm">
            {CLINIC.name}, {CLINIC.city}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <ActionBtn onClick={onCalendar}>
            <CalendarPlus size={16} strokeWidth={2} aria-hidden="true" /> Add to calendar
          </ActionBtn>
          <ActionBtn onClick={onReschedule}>
            <Clock size={16} strokeWidth={2} aria-hidden="true" /> Change time
          </ActionBtn>
          <ActionBtn onClick={onCancel}>
            <X size={16} strokeWidth={2} aria-hidden="true" /> Cancel
          </ActionBtn>
        </div>

        <button
          type="button"
          onClick={onClinic}
          className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline"
        >
          See it from the clinic&rsquo;s side
          <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      {/* Reminder preview */}
      <div>
        <p className="text-muted inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase">
          <Bell size={13} strokeWidth={2} aria-hidden="true" /> The reminder you&rsquo;ll get
        </p>
        <div className="mt-3 rounded-[1.75rem] border-[6px] border-slate-800 bg-slate-50 p-3 shadow-sm">
          <p className="text-muted text-center text-[11px]">{sms ? "Text message" : "Email"} · day before, 9:00 AM</p>
          <div className="mt-3 flex items-start gap-2">
            <span className="mt-1 shrink-0 text-teal-700" aria-hidden="true">
              {sms ? <MessageSquare size={16} strokeWidth={2} /> : <Mail size={16} strokeWidth={2} />}
            </span>
            <p className="rounded-2xl rounded-tl-sm bg-white p-3 text-[13px] leading-snug shadow-sm">
              <span className="font-semibold">{CLINIC.name}:</span> Hi {first}, a reminder of your{" "}
              {b.service.name.toLowerCase()} with {b.provider.name} tomorrow, {when}. Reply C to confirm or R to
              reschedule.
            </p>
          </div>
          {b.remind === "both" && <p className="text-muted mt-2 text-center text-[11px]">An email is sent too.</p>}
        </div>
      </div>
    </div>
  );
}

function ActionBtn({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="border-line-strong inline-flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-teal-600"
    >
      {children}
    </button>
  );
}

/* ---------- clinic staff view ---------- */

function StaffView({
  days,
  dayIdx,
  onDay,
  booking,
  picked,
  onPick,
  arrived,
  onArrive,
  onBook,
}: {
  days: Date[];
  dayIdx: number;
  onDay: (i: number) => void;
  booking: Booking | null;
  picked: string | null;
  onPick: (id: string | null) => void;
  arrived: string[];
  onArrive: (id: string) => void;
  onBook: () => void;
}) {
  const day = days[dayIdx];
  const key = dayKey(day);

  type Appt = {
    id: string;
    patient: string;
    service: string;
    provider: Provider;
    time: number;
    reminder: boolean;
    online: boolean;
  };
  const appts: Appt[] = [];
  for (const p of PROVIDERS) {
    for (const t of TIMES) {
      if (booking && dayKey(booking.day) === key && booking.provider.id === p.id && booking.time === t) {
        appts.push({
          id: "mine",
          patient: booking.name.trim() || "You",
          service: booking.service.name,
          provider: p,
          time: t,
          reminder: true,
          online: true,
        });
        continue;
      }
      const s = sampleAppointment(key, p.id, t);
      if (s) appts.push({ id: `${key}-${p.id}-${t}`, ...s, provider: p, time: t, online: false });
    }
  }
  const at = (p: string, t: number) => appts.find((a) => a.provider.id === p && a.time === t);
  const sel = appts.find((a) => a.id === picked) ?? null;
  const open = PROVIDERS.length * TIMES.length - appts.length;

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Schedule</h2>
          <p className="text-muted text-sm">What your front desk sees. Online bookings show up here straight away.</p>
        </div>
        <button
          type="button"
          onClick={onBook}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline"
        >
          <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
          Back to booking
        </button>
      </div>

      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {days.map((d, i) => (
          <button
            key={dayKey(d)}
            type="button"
            aria-pressed={i === dayIdx}
            onClick={() => onDay(i)}
            className={`shrink-0 rounded-lg border px-3 py-1.5 text-sm font-medium ${
              i === dayIdx ? "border-ink bg-ink text-white" : "border-line-strong hover:border-ink bg-white"
            }`}
          >
            {fmtDay(d)}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 sm:max-w-lg">
        <Stat label="Appointments" value={appts.length} />
        <Stat label="Open times" value={open} />
        <Stat label="Booked online" value={appts.filter((a) => a.online).length} />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_18rem]">
        <div className="border-line overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[34rem] border-collapse text-sm">
            <thead>
              <tr className="bg-alt">
                <th className="text-muted w-20 px-3 py-2 text-left text-xs font-medium">Time</th>
                {PROVIDERS.map((p) => (
                  <th key={p.id} className="px-2 py-2 text-left">
                    <span className="flex items-center gap-2">
                      <Avatar p={p} size={26} />
                      <span className="text-xs font-semibold">{p.name}</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TIMES.map((t) => (
                <tr key={t} className="border-line border-t">
                  <td className="text-muted px-3 py-1.5 text-xs whitespace-nowrap">{fmtTime(t)}</td>
                  {PROVIDERS.map((p) => {
                    const a = at(p.id, t);
                    return (
                      <td key={p.id} className="px-1.5 py-1">
                        {a ? (
                          <button
                            type="button"
                            onClick={() => onPick(a.id === picked ? null : a.id)}
                            className={`w-full rounded-md px-2 py-1 text-left text-xs transition-colors ${
                              a.online
                                ? "bg-teal-600 text-white ring-2 ring-teal-300"
                                : arrived.includes(a.id)
                                  ? "bg-emerald-50 text-emerald-900"
                                  : "bg-slate-100 hover:bg-slate-200"
                            } ${picked === a.id ? "outline-ink outline-2" : ""}`}
                          >
                            <span className="block truncate font-semibold">
                              {a.patient}
                              {a.online && <span className="font-normal"> · new</span>}
                            </span>
                            <span className={`block truncate ${a.online ? "text-white/85" : "text-muted"}`}>
                              {a.service}
                            </span>
                          </button>
                        ) : (
                          <span className="text-muted/50 block px-2 py-1 text-xs">Open</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-line h-fit rounded-xl border p-5 xl:sticky xl:top-24">
          {sel ? (
            <>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-lg font-semibold">{sel.patient}</p>
                  <p className="text-muted text-sm">{sel.service}</p>
                </div>
                {sel.online && (
                  <span className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
                    Booked online
                  </span>
                )}
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">When</dt>
                  <dd className="font-medium">
                    {fmtDay(day)} · {fmtTime(sel.time)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">With</dt>
                  <dd className="font-medium">{sel.provider.name}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">Reminder</dt>
                  <dd className={`font-medium ${sel.reminder ? "text-emerald-700" : "text-amber-700"}`}>
                    {sel.reminder ? (sel.online ? "Scheduled" : "Confirmed by patient") : "No reply yet"}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => onArrive(sel.id)}
                className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  arrived.includes(sel.id)
                    ? "bg-emerald-600 text-white"
                    : "border-line-strong hover:border-ink border bg-white"
                }`}
              >
                <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                {arrived.includes(sel.id) ? "Checked in" : "Check in patient"}
              </button>
            </>
          ) : (
            <p className="text-muted text-sm">Click an appointment to see the details and check the patient in.</p>
          )}
        </div>
      </div>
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
