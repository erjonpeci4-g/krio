/**
 * The scripted "brain" of the AI receptionist demo, for a fictional plumbing company.
 * It works fully in the browser: keyword matching plus a small booking flow. A real build would
 * answer with an AI model that knows the business, with the same booking and hand-off steps.
 */

export const BIZ = {
  name: "Sample Plumbing & Heating",
  short: "Sample Plumbing",
  city: "Pittsburgh, PA",
  phone: "(412) 555-0142",
};

export type Lead = {
  problem?: string;
  urgent?: boolean;
  address?: string;
  time?: string;
  name?: string;
  phone?: string;
  outcome?: "booked" | "handoff" | "question";
};

type Stage = "problem" | "address" | "time" | "contact";
export type BrainState = { flow: null | "book" | "callback"; stage: Stage | null; lead: Lead };
export const initialState: BrainState = { flow: null, stage: null, lead: {} };

export type Reply = { messages: string[]; chips: string[]; state: BrainState };

export const DEFAULT_CHIPS = ["Book a visit", "Prices", "Opening hours", "Do you cover my area?", "Talk to a person"];
export const GREETING = [
  `Hi! I'm the virtual receptionist for ${BIZ.name}.`,
  "I can answer questions, book a plumber, or get someone from the team to call you. How can I help?",
];

const has = (t: string, re: RegExp) => re.test(t);

const PROBLEMS: [RegExp, string][] = [
  [/burst|flood|water everywhere/, "Burst pipe"],
  [/gas/, "Gas smell"],
  [/no heat|furnace|boiler|heating|radiator|cold house/, "Heating problem"],
  [/hot water|water heater|tank/, "Water heater"],
  [/clog|drain|blocked|backed up|slow/, "Clogged drain"],
  [/toilet/, "Toilet problem"],
  [/leak|drip|dripping/, "Leak"],
  [/faucet|tap|sink/, "Faucet or sink"],
  [/install|replace|new /, "Installation"],
];
const HUMAN = /human|real person|a person|manager|call me|call back|callback|speak (to|with)|talk to/;
const URGENT = /burst|flood|water everywhere|emergency|urgent|asap|right now|no heat|gas/;

function detectProblem(t: string) {
  for (const [re, label] of PROBLEMS) if (re.test(t)) return label;
  return null;
}

function slots(urgent?: boolean) {
  const d = new Date();
  const day = (n: number) => {
    const x = new Date(d);
    x.setDate(d.getDate() + n);
    if (x.getDay() === 0) x.setDate(x.getDate() + 1);
    return x.toLocaleDateString("en-US", { weekday: "long" });
  };
  const list = [`${day(1)} 8–10 AM`, `${day(1)} 1–3 PM`, `${day(2)} 10 AM–12 PM`];
  return urgent ? ["Today, within 2 hours", ...list.slice(0, 2)] : list;
}

/** Answers to common questions. Returns null when the text is not one of them. */
function faq(t: string, lead: Lead): string[] | null {
  if (has(t, /gas/) && has(t, /smell/))
    return [
      "Please leave the house now and call your gas company or 911 from outside. Don't switch lights on or off.",
      "Once you're safe, we can come and fix the cause. Want me to book that?",
    ];
  if (has(t, /hour|open|close|weekend|saturday|sunday|tonight/))
    return [
      "We're open Monday to Friday 7 AM–6 PM and Saturday 8 AM–2 PM.",
      "For emergencies like a burst pipe or no heat, we answer 24/7.",
    ];
  if (has(t, /price|cost|how much|charge|fee|expensive|cheap|quote/))
    return [
      "Our service call is $89, and it goes toward the repair if you go ahead.",
      "The plumber gives you a fixed price before starting any work, so there are no surprises.",
    ];
  const zip = t.match(/\b(\d{5})\b/);
  if (zip && (has(t, /area|cover|serve|zip|come/) || lead.address === undefined))
    return zip[1].startsWith("15")
      ? [`Yes, ${zip[1]} is in our service area.`]
      : [`${zip[1]} is outside our usual area, but I can ask the team if they can make it.`];
  if (has(t, /area|cover|serve|come to|located|where are you|neighbou?rhood|county/))
    return ["We cover Pittsburgh and most of Allegheny County. Tell me your ZIP code and I'll check."];
  if (has(t, /licen[sc]ed|insured|insurance|warrant|guarantee/))
    return ["Yes, we're licensed and insured, and our repairs come with a one-year labor warranty."];
  if (has(t, /pay|card|cash|check|financ/))
    return ["Card, cash or check. Financing is available on bigger jobs, like a new water heater or furnace."];
  if (has(t, /what (do|can) you|services|what you do|do you (do|fix|install)/))
    return [
      "Leaks and burst pipes, clogged drains, toilets and faucets, water heaters, furnaces and boilers, and new installs.",
      "And more: if it's pipes, water or heat, just ask.",
    ];
  return null;
}

const ASK: Record<Stage, string> = {
  problem: "What's going on? A short description is enough.",
  address: "What's the address or ZIP code for the visit?",
  time: "When works for you?",
  contact: "Last thing: your name and the best phone number to reach you?",
};

function ask(stage: Stage, lead: Lead): Pick<Reply, "messages" | "chips"> {
  return { messages: [ASK[stage]], chips: stage === "time" ? slots(lead.urgent) : [] };
}

function parseContact(t: string) {
  const digits = t.replace(/\D/g, "");
  const phoneMatch = t.match(/[\d()+\-.\s]{7,}/);
  const name = t
    .replace(phoneMatch?.[0] ?? "", " ")
    .replace(/my name is|i'?m|this is|name|phone|number|is|,|:/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter((w) => /^[a-z][a-z'-]*$/i.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
  return { phone: digits.length >= 7 ? (phoneMatch?.[0].trim() ?? digits) : undefined, name: name || undefined };
}

/** Works out the receptionist's reply to one customer message. */
export function respond(input: string, state: BrainState): Reply {
  const t = ` ${input.toLowerCase().trim()} `;
  const lead = { ...state.lead };

  // In the middle of booking or a call-back: take the answer to the current question.
  if (state.flow && state.stage) {
    if (state.stage !== "contact" && has(t, HUMAN)) {
      return {
        messages: ["Of course. I'll get someone from the team to call you back.", ASK.contact],
        chips: [],
        state: { flow: "callback", stage: "contact", lead },
      };
    }
    const answer = faq(t, lead);
    // Questions mid-booking get answered, then the same question is asked again. Times and contact details are never questions.
    if (answer && (state.stage === "problem" || (state.stage === "address" && !/\d/.test(t)))) {
      const next = ask(state.stage, lead);
      return { messages: [...answer, next.messages[0]], chips: next.chips, state };
    }
    if (state.stage === "problem") {
      lead.problem = detectProblem(t) ?? input.trim().slice(0, 60);
      lead.urgent = URGENT.test(t);
      return { ...ask("address", lead), state: { ...state, stage: "address", lead } };
    }
    if (state.stage === "address") {
      if (input.trim().length < 3) return { ...ask("address", lead), state };
      lead.address = input.trim().slice(0, 80);
      return { ...ask("time", lead), state: { ...state, stage: "time", lead } };
    }
    if (state.stage === "time") {
      lead.time = input.trim().slice(0, 40);
      return { ...ask("contact", lead), state: { ...state, stage: "contact", lead } };
    }
    if (state.stage === "contact") {
      const c = parseContact(input);
      if (c.name) lead.name = c.name;
      if (c.phone) lead.phone = c.phone;
      if (!lead.phone)
        return {
          messages: [`Thanks${lead.name ? `, ${lead.name.split(" ")[0]}` : ""}. What's the best phone number?`],
          chips: [],
          state: { ...state, lead },
        };
      const first = lead.name ? `, ${lead.name.split(" ")[0]}` : "";
      if (state.flow === "callback") {
        lead.outcome = "handoff";
        return {
          messages: [
            `Thanks${first}. I've passed this to the team with a summary, and someone will call you on ${lead.phone} soon.`,
            "Anything else I can help with in the meantime?",
          ],
          chips: DEFAULT_CHIPS.slice(1, 4),
          state: { flow: null, stage: null, lead },
        };
      }
      lead.outcome = "booked";
      return {
        messages: [
          `You're booked${first}! ${lead.problem ? `${lead.problem}` : "A visit"} at ${lead.address}, ${lead.time}.`,
          `We'll text ${lead.phone} to confirm, and again when the plumber is on the way. The $89 service call goes toward the repair.`,
        ],
        chips: ["Prices", "Opening hours", "Talk to a person"],
        state: { flow: null, stage: null, lead },
      };
    }
  }

  // Not in a flow.
  if (has(t, HUMAN)) {
    return {
      messages: ["Of course. I'll get someone from the team to call you back.", ASK.contact],
      chips: [],
      state: { flow: "callback", stage: "contact", lead: { ...lead, problem: lead.problem ?? "Wants a call back" } },
    };
  }
  const problem = detectProblem(t);
  const wantsBooking = has(t, /book|appointment|schedule|visit|come|send someone|plumber|available|fix/);
  const answer = faq(t, lead);
  if (answer && !(has(t, /gas/) && has(t, /smell/)) && !wantsBooking) {
    return {
      messages: answer,
      chips: ["Book a visit", ...DEFAULT_CHIPS.filter((c) => c !== "Book a visit").slice(0, 3)],
      state,
    };
  }
  if (answer) return { messages: answer, chips: ["Book a visit", "Talk to a person"], state };

  if (problem || wantsBooking) {
    if (problem) {
      lead.problem = problem;
      lead.urgent = URGENT.test(t);
    }
    const intro = lead.urgent
      ? "That sounds urgent. Our emergency team can usually be with you within 2 hours."
      : problem
        ? "Sorry to hear that. I can get a plumber out to you."
        : "Happy to book a visit.";
    const stage: Stage = lead.problem ? "address" : "problem";
    const next = ask(stage, lead);
    return { messages: [intro, ...next.messages], chips: next.chips, state: { flow: "book", stage, lead } };
  }
  if (has(t, /\b(hi|hello|hey|good (morning|afternoon|evening))\b/))
    return { messages: ["Hi! How can I help today?"], chips: DEFAULT_CHIPS, state };
  if (has(t, /thank|thx|great|perfect|awesome/))
    return { messages: ["You're welcome! Anything else I can help with?"], chips: DEFAULT_CHIPS.slice(0, 3), state };

  lead.outcome = lead.outcome ?? "question";
  return {
    messages: [
      "I'm not sure about that one, so I'll make sure the team sees it.",
      "I can also book a visit or get someone to call you back.",
    ],
    chips: ["Book a visit", "Talk to a person"],
    state: { ...state, lead },
  };
}
