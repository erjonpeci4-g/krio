"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  Circle,
  CircleDot,
  Download,
  FileText,
  Hammer,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Receipt,
  SendHorizontal,
  Upload,
  UserRound,
} from "lucide-react";

/* ---------- sample data (fictional business and clients) ---------- */

const BIZ = { name: "Sample Renovations", city: "Pittsburgh, PA" };
const PM = { name: "Alex Rivera", role: "Project manager", initials: "AR" };
const CLIENT = { name: "Jane Miller", email: "jane@example.com", project: "Kitchen remodel", address: "412 Walnut St" };

const PHASES = [
  "Design",
  "Permits",
  "Demolition",
  "Plumbing & electrical",
  "Cabinets & counters",
  "Finishing",
  "Walkthrough",
];

type Msg = { from: "client" | "pm"; text: string; at: string };
type FileItem = { name: string; kind: "pdf" | "image"; size: string; by: string; at: string };
type Invoice = { id: string; label: string; amount: number; status: "paid" | "due" | "upcoming"; when: string };
type Update = { text: string; at: string; by: string };

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const shortDate = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
const addDays = (d: Date, n: number) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};

const OTHER_CLIENTS = [
  { name: "The Chen family", project: "Bathroom remodel", progress: 30, note: "Waiting on tile delivery" },
  { name: "Robert Hayes", project: "Back deck", progress: 100, note: "Finished · final invoice paid" },
];

/* ---------- the app ---------- */

export function ClientPortal() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the visitor's date is only known in the browser
    setNow(new Date());
  }, []);

  const [view, setView] = useState<"client" | "business">("client");
  const [signedIn, setSignedIn] = useState(false);
  const [tab, setTab] = useState<"overview" | "messages" | "files" | "invoices">("overview");

  // Shared project state: what the business changes, the client sees, and the other way round.
  const [phase, setPhase] = useState(3); // index of the phase in progress
  const [approval, setApproval] = useState<"pending" | "approved" | "declined">("pending");
  const [updates, setUpdates] = useState<Update[]>([]);
  const [unreadUpdate, setUnreadUpdate] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [clientUnread, setClientUnread] = useState(0); // messages from the client the business hasn't seen
  const [toast, setToast] = useState("");
  const timers = useRef<number[]>([]);

  // Fill in the sample project once the date is known.
  useEffect(() => {
    if (!now) return;
    const t = (n: number) => shortDate(addDays(now, n));
    /* eslint-disable react-hooks/set-state-in-effect -- sample data depends on the visitor's date */
    setUpdates([
      {
        text: "Rough plumbing is in and passed inspection. The electrician starts Tuesday on the new outlets and under-cabinet lights.",
        at: t(-1),
        by: PM.name,
      },
      {
        text: "Demolition is done. The old cabinets and flooring are out, and the walls are open.",
        at: t(-8),
        by: PM.name,
      },
    ]);
    setMsgs([
      { from: "client", text: "Can we move the outlet by the window a little to the left?", at: t(-2) },
      { from: "pm", text: "Yes, no problem. I've marked it on the plan for the electrician.", at: t(-2) },
    ]);
    setFiles([
      { name: "Signed contract.pdf", kind: "pdf", size: "312 KB", by: PM.name, at: t(-40) },
      { name: "Kitchen floor plan v3.pdf", kind: "pdf", size: "1.8 MB", by: PM.name, at: t(-30) },
      { name: "Building permit.pdf", kind: "pdf", size: "220 KB", by: PM.name, at: t(-21) },
      { name: "Plumbing inspection.jpg", kind: "image", size: "2.4 MB", by: PM.name, at: t(-1) },
    ]);
    setInvoices([
      { id: "INV-1041", label: "Deposit", amount: 6000, status: "paid", when: t(-42) },
      { id: "INV-1057", label: "Progress payment 1", amount: 9000, status: "paid", when: t(-14) },
      { id: "INV-1063", label: "Progress payment 2", amount: 7500, status: "due", when: t(7) },
      { id: "INV-1070", label: "Final payment", amount: 4500, status: "upcoming", when: "On completion" },
    ]);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [now]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  const flash = (text: string) => {
    setToast(text);
    timers.current.push(window.setTimeout(() => setToast(""), 2600));
  };

  const today = now ? shortDate(now) : "";
  const progress = Math.round(((phase + 0.5) / PHASES.length) * 100);
  const finish = now ? addDays(now, 7 * (PHASES.length - phase)) : null;

  const sendClientMessage = (text: string) => {
    setMsgs((m) => [...m, { from: "client", text, at: today }]);
    setClientUnread((n) => n + 1);
    timers.current.push(
      window.setTimeout(() => {
        setMsgs((m) => [
          ...m,
          { from: "pm", text: "Thanks, Jane. Got it. I'll check with the crew and get back to you today.", at: today },
        ]);
      }, 1800),
    );
  };

  const approve = (ok: boolean) => {
    setApproval(ok ? "approved" : "declined");
    if (ok)
      setInvoices((list) =>
        list.some((i) => i.id === "CO-1")
          ? list
          : [
              ...list,
              {
                id: "CO-1",
                label: "Change order: quartz countertop",
                amount: 1200,
                status: "upcoming",
                when: "With final payment",
              },
            ],
      );
    flash(ok ? "Approved. The team has been told." : "Declined. Alex will be in touch.");
  };

  if (!now) return <div className="h-[36rem]" aria-busy="true" />;

  return (
    <div className="text-ink relative">
      {/* App header */}
      <div className="border-line flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white">
            <Hammer size={17} strokeWidth={2.25} aria-hidden="true" />
          </span>
          <div>
            <p className="leading-tight font-semibold">{BIZ.name}</p>
            <p className="text-muted text-xs">Client portal · {BIZ.city}</p>
          </div>
        </div>
        <div className="bg-alt flex rounded-lg p-1 text-sm font-medium" role="group" aria-label="Switch view">
          {(
            [
              ["client", "Client", UserRound],
              ["business", "Business", Building2],
            ] as const
          ).map(([v, label, Icon]) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => {
                setView(v);
                if (v === "business") setClientUnread(0);
              }}
              className={`relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors ${
                view === v ? "bg-white shadow-sm" : "text-muted hover:text-ink"
              }`}
            >
              <Icon size={15} strokeWidth={2} aria-hidden="true" />
              {label}
              {v === "business" && clientUnread > 0 && view !== "business" && (
                <span
                  className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-500"
                  aria-label="New activity"
                />
              )}
              {v === "client" && unreadUpdate && view !== "client" && (
                <span
                  className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-500"
                  aria-label="New update"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {view === "client" ? (
        !signedIn ? (
          <SignIn onSignIn={() => setSignedIn(true)} />
        ) : (
          <div className="grid min-h-[34rem] md:grid-cols-[13rem_1fr]">
            {/* Portal navigation */}
            <nav
              className="border-line flex gap-1 overflow-x-auto border-b p-2 md:flex-col md:border-r md:border-b-0 md:p-3"
              aria-label="Portal"
            >
              {(
                [
                  ["overview", "Overview", LayoutDashboard, unreadUpdate ? 1 : 0],
                  ["messages", "Messages", MessageSquare, 0],
                  ["files", "Files", FileText, 0],
                  ["invoices", "Invoices", Receipt, invoices.filter((i) => i.status === "due").length],
                ] as const
              ).map(([id, label, Icon, badge]) => (
                <button
                  key={id}
                  type="button"
                  aria-current={tab === id ? "page" : undefined}
                  onClick={() => {
                    setTab(id);
                    if (id === "overview") setUnreadUpdate(false);
                  }}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    tab === id ? "bg-violet-50 text-violet-800" : "text-muted hover:bg-alt hover:text-ink"
                  }`}
                >
                  <Icon size={16} strokeWidth={2} aria-hidden="true" />
                  {label}
                  {badge > 0 && (
                    <span className="ml-auto rounded-full bg-violet-600 px-1.5 text-[11px] font-semibold text-white">
                      {badge}
                    </span>
                  )}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setSignedIn(false);
                  setTab("overview");
                }}
                className="text-muted hover:text-ink inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium md:mt-auto"
              >
                <LogOut size={16} strokeWidth={2} aria-hidden="true" />
                Sign out
              </button>
            </nav>

            <div className="p-4 sm:p-7">
              {tab === "overview" && (
                <div>
                  <p className="text-muted text-sm">Welcome back, {CLIENT.name.split(" ")[0]}</p>
                  <h2 className="text-2xl font-semibold">
                    {CLIENT.project} · {CLIENT.address}
                  </h2>

                  <div className="mt-5 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                    {/* Progress */}
                    <div className="border-line rounded-xl border p-5">
                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <p className="font-display text-4xl font-semibold tabular-nums">{progress}%</p>
                          <p className="text-muted text-sm">
                            Now: <span className="text-ink font-medium">{PHASES[phase]}</span>
                          </p>
                        </div>
                        <p className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          On track · done by {finish ? shortDate(finish) : ""}
                        </p>
                      </div>
                      <div className="bg-alt mt-4 h-2 overflow-hidden rounded-full">
                        <div
                          className="h-full rounded-full bg-violet-600 transition-[width] duration-700"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <ol className="mt-5 space-y-2.5">
                        {PHASES.map((p, i) => (
                          <li key={p} className="flex items-center gap-2.5 text-sm">
                            {i < phase ? (
                              <CheckCircle2 size={18} strokeWidth={2} className="text-violet-600" aria-hidden="true" />
                            ) : i === phase ? (
                              <CircleDot size={18} strokeWidth={2} className="text-violet-600" aria-hidden="true" />
                            ) : (
                              <Circle size={18} strokeWidth={2} className="text-line-strong" aria-hidden="true" />
                            )}
                            <span className={i === phase ? "font-semibold" : i < phase ? "" : "text-muted"}>{p}</span>
                            {i === phase && <span className="text-muted text-xs">· in progress</span>}
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="space-y-4">
                      {/* Approval */}
                      <div
                        className={`rounded-xl border p-5 ${approval === "pending" ? "border-amber-300 bg-amber-50/60" : "border-line"}`}
                      >
                        <p className="text-xs font-semibold tracking-[0.14em] text-amber-800 uppercase">
                          {approval === "pending" ? "Needs your OK" : "Change order"}
                        </p>
                        <p className="mt-2 font-semibold">Upgrade to a quartz countertop</p>
                        <p className="text-muted text-sm">Instead of laminate. Adds {usd(1200)} and no extra time.</p>
                        {approval === "pending" ? (
                          <div className="mt-4 flex gap-2">
                            <button
                              type="button"
                              onClick={() => approve(true)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
                            >
                              <Check size={15} strokeWidth={2.5} aria-hidden="true" /> Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => approve(false)}
                              className="border-line-strong hover:border-ink rounded-lg border bg-white px-4 py-2 text-sm font-medium"
                            >
                              Decline
                            </button>
                          </div>
                        ) : (
                          <p
                            className={`mt-3 text-sm font-semibold ${approval === "approved" ? "text-emerald-700" : "text-muted"}`}
                          >
                            {approval === "approved" ? `Approved by you on ${today}` : `Declined on ${today}`}
                          </p>
                        )}
                      </div>

                      {/* Next visit */}
                      <div className="border-line rounded-xl border p-5">
                        <p className="text-muted text-xs font-semibold tracking-[0.14em] uppercase">Next on site</p>
                        <p className="mt-2 font-semibold">Electrician · {shortDate(addDays(now, 3))}, 9:00 AM</p>
                        <p className="text-muted text-sm">New outlets and under-cabinet lights.</p>
                      </div>
                    </div>
                  </div>

                  {/* Updates */}
                  <h3 className="mt-7 font-semibold">Updates from the team</h3>
                  <ul className="mt-3 space-y-3">
                    {updates.map((u, i) => (
                      <li key={`${u.at}-${i}`} className="border-line flex gap-3 rounded-xl border p-4">
                        <Initials text={PM.initials} />
                        <div>
                          <p className="text-sm">
                            <span className="font-semibold">{u.by}</span> <span className="text-muted">· {u.at}</span>
                          </p>
                          <p className="mt-1 text-[15px]">{u.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {tab === "messages" && <Messages msgs={msgs} onSend={sendClientMessage} />}

              {tab === "files" && (
                <Files
                  files={files}
                  onUpload={(name) => {
                    setFiles((f) => [
                      {
                        name,
                        kind: /\.(jpe?g|png|heic|webp)$/i.test(name) ? "image" : "pdf",
                        size: "—",
                        by: CLIENT.name,
                        at: today,
                      },
                      ...f,
                    ]);
                    flash("Uploaded. Alex can see it now.");
                  }}
                  onDownload={() => flash("Sample file. There's nothing to download in the demo.")}
                />
              )}

              {tab === "invoices" && (
                <Invoices
                  invoices={invoices}
                  onPay={(id) => {
                    setInvoices((list) => list.map((i) => (i.id === id ? { ...i, status: "paid", when: today } : i)));
                    flash("Marked as paid. In the demo no payment is taken.");
                  }}
                />
              )}
            </div>
          </div>
        )
      ) : (
        <Business
          phase={phase}
          progress={progress}
          approval={approval}
          invoices={invoices}
          msgs={msgs}
          onAdvance={() => setPhase((p) => Math.min(PHASES.length - 1, p + 1))}
          onPost={(text) => {
            setUpdates((u) => [{ text, at: today, by: PM.name }, ...u]);
            setUnreadUpdate(true);
            flash("Posted. Jane gets an email and sees it in her portal.");
          }}
          onOpenClient={() => {
            setView("client");
            setSignedIn(true);
            setTab("overview");
            setUnreadUpdate(false);
          }}
        />
      )}

      {toast && (
        <p
          role="status"
          className="bg-ink fixed bottom-4 left-1/2 z-50 w-max max-w-[90vw] -translate-x-1/2 rounded-lg px-4 py-2.5 text-center text-sm text-white shadow-lg"
        >
          {toast}
        </p>
      )}
    </div>
  );
}

/* ---------- client pieces ---------- */

function SignIn({ onSignIn }: { onSignIn: () => void }) {
  return (
    <div className="flex min-h-[34rem] items-center justify-center bg-gradient-to-br from-violet-50 to-white p-4">
      <form
        className="border-line w-full max-w-sm rounded-2xl border bg-white p-6 shadow-sm sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          onSignIn();
        }}
      >
        <h2 className="text-2xl font-semibold">Sign in to your project</h2>
        <p className="text-muted mt-1 text-sm">See progress, files, messages and invoices in one place.</p>
        <label className="mt-6 block">
          <span className="text-sm font-semibold">Email</span>
          <input
            readOnly
            value={CLIENT.email}
            className="border-line-strong bg-alt mt-1.5 w-full rounded-lg border px-3 py-2.5 text-[15px]"
          />
        </label>
        <button
          type="submit"
          className="mt-5 w-full rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
        >
          Sign in as a sample client
        </button>
        <p className="text-muted mt-3 text-center text-xs">
          Demo: no password needed. Real portals use a secure sign-in link.
        </p>
      </form>
    </div>
  );
}

function Initials({ text }: { text: string }) {
  return (
    <span
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-800"
      aria-hidden="true"
    >
      {text}
    </span>
  );
}

function Messages({ msgs, onSend }: { msgs: Msg[]; onSend: (t: string) => void }) {
  const [text, setText] = useState("");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);
  return (
    <div className="flex h-[30rem] flex-col">
      <div className="flex items-center gap-3">
        <Initials text={PM.initials} />
        <div>
          <p className="font-semibold">{PM.name}</p>
          <p className="text-muted text-xs">{PM.role} · usually replies within a few hours</p>
        </div>
      </div>
      <div
        ref={box}
        className="border-line mt-4 flex-1 space-y-2.5 overflow-y-auto rounded-xl border bg-slate-50/60 p-4"
      >
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.from === "client" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] ${m.from === "client" ? "text-right" : ""}`}>
              <p
                className={`inline-block rounded-2xl px-3.5 py-2 text-left text-[14px] leading-snug ${
                  m.from === "client" ? "rounded-br-sm bg-violet-600 text-white" : "rounded-bl-sm bg-white shadow-sm"
                }`}
              >
                {m.text}
              </p>
              <p className="text-muted mt-0.5 text-[11px]">{m.at}</p>
            </div>
          </div>
        ))}
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          onSend(text.trim());
          setText("");
        }}
      >
        <label htmlFor="portal-msg" className="sr-only">
          Message
        </label>
        <input
          id="portal-msg"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={300}
          autoComplete="off"
          placeholder={`Message ${PM.name.split(" ")[0]}…`}
          className="border-line-strong min-w-0 flex-1 rounded-lg border px-3 py-2.5 text-[15px] outline-none focus:border-violet-500"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          aria-label="Send"
          className="inline-flex w-11 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-40"
        >
          <SendHorizontal size={17} strokeWidth={2} aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

function Files({
  files,
  onUpload,
  onDownload,
}: {
  files: FileItem[];
  onUpload: (name: string) => void;
  onDownload: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold">Files</h2>
        <button
          type="button"
          onClick={() => input.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
        >
          <Upload size={15} strokeWidth={2} aria-hidden="true" /> Upload
        </button>
        {/* Only the file's name is used; the file itself is never read or sent. */}
        <input
          ref={input}
          type="file"
          className="sr-only"
          tabIndex={-1}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onUpload(f.name);
            e.target.value = "";
          }}
        />
      </div>
      <ul className="border-line divide-line mt-4 divide-y rounded-xl border">
        {files.map((f, i) => (
          <li key={`${f.name}-${i}`} className="flex items-center gap-3 px-4 py-3">
            <span className="bg-alt inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-violet-700">
              {f.kind === "image" ? (
                <ImageIcon size={17} strokeWidth={2} aria-hidden="true" />
              ) : (
                <FileText size={17} strokeWidth={2} aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{f.name}</p>
              <p className="text-muted text-xs">
                {f.by} · {f.at} {f.size !== "—" && `· ${f.size}`}
              </p>
            </div>
            <button
              type="button"
              onClick={onDownload}
              aria-label={`Download ${f.name}`}
              className="text-muted hover:text-ink rounded-lg p-2"
            >
              <Download size={17} strokeWidth={2} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Invoices({ invoices, onPay }: { invoices: Invoice[]; onPay: (id: string) => void }) {
  const total = invoices.reduce((s, i) => s + i.amount, 0);
  const paid = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0);
  const badge = {
    paid: "bg-emerald-50 text-emerald-700",
    due: "bg-amber-50 text-amber-800",
    upcoming: "bg-slate-100 text-slate-600",
  };
  return (
    <div>
      <h2 className="text-2xl font-semibold">Invoices</h2>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:max-w-md">
        <div className="bg-alt rounded-lg px-3 py-2.5">
          <p className="font-display text-xl font-semibold tabular-nums">{usd(paid)}</p>
          <p className="text-muted text-xs">Paid so far</p>
        </div>
        <div className="bg-alt rounded-lg px-3 py-2.5">
          <p className="font-display text-xl font-semibold tabular-nums">{usd(total - paid)}</p>
          <p className="text-muted text-xs">Left to pay</p>
        </div>
      </div>
      <ul className="border-line divide-line mt-4 divide-y rounded-xl border">
        {invoices.map((inv) => (
          <li key={inv.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{inv.label}</p>
              <p className="text-muted text-xs">
                {inv.id} ·{" "}
                {inv.status === "paid" ? `Paid ${inv.when}` : inv.status === "due" ? `Due ${inv.when}` : inv.when}
              </p>
            </div>
            <p className="font-semibold tabular-nums">{usd(inv.amount)}</p>
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize ${badge[inv.status]}`}>
              {inv.status}
            </span>
            {inv.status === "due" && (
              <button
                type="button"
                onClick={() => onPay(inv.id)}
                className="rounded-lg bg-violet-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-violet-700"
              >
                Pay now
              </button>
            )}
          </li>
        ))}
      </ul>
      <p className="text-muted mt-3 text-xs">
        Demo: &ldquo;Pay now&rdquo; only marks the invoice as paid. No payment is taken.
      </p>
    </div>
  );
}

/* ---------- business side ---------- */

function Business({
  phase,
  progress,
  approval,
  invoices,
  msgs,
  onAdvance,
  onPost,
  onOpenClient,
}: {
  phase: number;
  progress: number;
  approval: "pending" | "approved" | "declined";
  invoices: Invoice[];
  msgs: Msg[];
  onAdvance: () => void;
  onPost: (t: string) => void;
  onOpenClient: () => void;
}) {
  const [text, setText] = useState("");
  const lastFromClient = [...msgs].reverse().find((m) => m.from === "client");
  const due = invoices.filter((i) => i.status === "due");
  const rows = [
    { name: CLIENT.name, project: CLIENT.project, progress, note: PHASES[phase], live: true },
    ...OTHER_CLIENTS.map((c) => ({ ...c, live: false })),
  ];

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-2xl font-semibold">Projects</h2>
      <p className="text-muted text-sm">Post an update here and the client sees it in their portal straight away.</p>

      <ul className="mt-4 grid gap-2 sm:grid-cols-3">
        {rows.map((r) => (
          <li
            key={r.name}
            className={`rounded-xl border p-4 ${r.live ? "border-violet-300 bg-violet-50/60 ring-1 ring-violet-300" : "border-line"}`}
          >
            <p className="text-sm font-semibold">{r.name}</p>
            <p className="text-muted text-xs">{r.project}</p>
            <div className="bg-alt mt-3 h-1.5 overflow-hidden rounded-full">
              <div
                className="h-full rounded-full bg-violet-600 transition-[width] duration-700"
                style={{ width: `${r.progress}%` }}
              />
            </div>
            <p className="text-muted mt-1.5 text-xs">
              {r.progress}% · {r.note}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="border-line rounded-xl border p-5">
          <p className="font-semibold">
            {CLIENT.name} · {CLIENT.project}
          </p>
          <label htmlFor="post-update" className="mt-4 block text-sm font-semibold">
            Post an update
          </label>
          <textarea
            id="post-update"
            rows={3}
            value={text}
            maxLength={300}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. Cabinets arrive Thursday. The crew starts installing Friday morning."
            className="border-line-strong mt-1.5 w-full rounded-lg border px-3 py-2.5 text-[15px] outline-none focus:border-violet-500"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!text.trim()}
              onClick={() => {
                onPost(text.trim());
                setText("");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-40"
            >
              <SendHorizontal size={15} strokeWidth={2} aria-hidden="true" /> Post to client
            </button>
            <button
              type="button"
              disabled={phase >= PHASES.length - 1}
              onClick={onAdvance}
              className="border-line-strong hover:border-ink inline-flex items-center gap-1.5 rounded-lg border bg-white px-4 py-2 text-sm font-medium disabled:opacity-40"
            >
              <Check size={15} strokeWidth={2.5} aria-hidden="true" /> Mark &ldquo;{PHASES[phase]}&rdquo; done
            </button>
          </div>
          <button
            type="button"
            onClick={onOpenClient}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:underline"
          >
            See what Jane sees
            <ArrowLeft size={15} strokeWidth={2} className="rotate-180" aria-hidden="true" />
          </button>
        </div>

        <dl className="border-line divide-line divide-y rounded-xl border text-sm">
          <Item label="Change order (quartz)">
            <span
              className={
                approval === "approved" ? "text-emerald-700" : approval === "declined" ? "text-muted" : "text-amber-700"
              }
            >
              {approval === "approved"
                ? "Approved by client"
                : approval === "declined"
                  ? "Declined"
                  : "Waiting for client"}
            </span>
          </Item>
          <Item label="Invoices due">
            {due.length ? (
              `${due.length} · ${due.map((d) => usd(d.amount)).join(", ")}`
            ) : (
              <span className="text-emerald-700">All paid</span>
            )}
          </Item>
          <Item label="Last message from client">
            <span className="block max-w-[14rem] truncate text-right">
              {lastFromClient ? `“${lastFromClient.text}”` : "None"}
            </span>
          </Item>
        </dl>
      </div>
    </div>
  );
}

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}
