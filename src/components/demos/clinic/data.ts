/** Sample data for the clinic booking demo. Fictional clinic, fictional people. */

export const CLINIC = {
  name: "Sample Family Clinic",
  city: "Pittsburgh, PA",
  phone: "(412) 555-0100",
};

export type Service = { id: string; name: string; mins: number; note: string };
export const SERVICES: Service[] = [
  { id: "checkup", name: "Check-up", mins: 30, note: "A routine visit with a doctor." },
  { id: "sick", name: "Sick visit", mins: 30, note: "Cold, flu, pain or something new." },
  { id: "physical", name: "Annual physical", mins: 30, note: "Your yearly exam and lab orders." },
  { id: "vaccine", name: "Vaccination", mins: 30, note: "Flu shot, boosters and travel vaccines." },
  { id: "other", name: "Something else", mins: 30, note: "Tell us what you need on the last step." },
];

export type Provider = { id: string; name: string; role: string; initials: string };
export const PROVIDERS: Provider[] = [
  { id: "lee", name: "Dr. Sarah Lee", role: "Family medicine", initials: "SL" },
  { id: "patel", name: "Dr. Amir Patel", role: "Internal medicine", initials: "AP" },
  { id: "brooks", name: "Nina Brooks, NP", role: "Nurse practitioner", initials: "NB" },
];
export const ANY = "any";

/** Bookable times, in minutes from midnight: 8:00 AM to 4:30 PM, every 30 minutes. */
export const TIMES = Array.from({ length: 18 }, (_, i) => 8 * 60 + i * 30);

const PATIENTS = [
  "Maria G.",
  "James T.",
  "Linda K.",
  "Robert M.",
  "Aisha N.",
  "Tom W.",
  "Grace L.",
  "Daniel R.",
  "Emily S.",
  "Chris P.",
  "Sofia B.",
  "Kevin H.",
];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

/** An existing (sample) appointment in a slot, or null when the slot is open. Same answer every time. */
export function sampleAppointment(day: string, provider: string, time: number) {
  const h = hash(`${day}|${provider}|${time}`);
  if (h % 5 >= 2) return null; // about 40% of slots are already taken
  return {
    patient: PATIENTS[(h >>> 3) % PATIENTS.length],
    service: SERVICES[(h >>> 7) % (SERVICES.length - 1)].name,
    reminder: (h >>> 11) % 4 !== 0,
  };
}

/** The next bookable weekdays, starting today (or tomorrow once the day is nearly over). */
export function bookableDays(now: Date, count = 10) {
  const days: Date[] = [];
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (now.getHours() * 60 + now.getMinutes() > TIMES[TIMES.length - 1] - 30) d.setDate(d.getDate() + 1);
  while (days.length < count) {
    if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return days;
}

export const fmtTime = (mins: number) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
export const fmtDay = (d: Date, long = false) =>
  d.toLocaleDateString(
    "en-US",
    long ? { weekday: "long", month: "long", day: "numeric" } : { weekday: "short", month: "short", day: "numeric" },
  );
