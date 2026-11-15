/**
 * All site copy lives here. Edit text in this file; components read from it.
 *
 * Anything in [SQUARE BRACKETS] is a placeholder that still needs a real value.
 * Leave the brackets in until you have the real fact. Never replace them with
 * invented content (no fake clients, numbers, reviews or people).
 */

export type ServiceItem = { title: string; text: string };
export type ServiceGroup = { title: string; icon: "code" | "sparkles"; items: ServiceItem[] };
export type Demo = {
  slug: string;
  title: string;
  text: string;
  /** Set to true once /demos/[slug] exists. Until then the card shows "Coming soon". */
  live: boolean;
};
export type Step = { title: string; text: string; note?: string };
export type Reason = { title: string; text: string; icon: "moon" | "phone" | "receipt" };
export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  /** Path under /public, e.g. "/team/erjon.jpg". Leave undefined to show initials. */
  photo?: string;
};
export type PricingPackage = { name: string; price: string; includes: string };
export type FaqItem = { question: string; answer: string };

/** True when a value is still an unfilled [PLACEHOLDER]. */
export const isPlaceholder = (value: string | undefined) => !value || /^\[.*\]$/.test(value.trim());

export const site = {
  name: "Krio",
  pronunciation: "KREE-oh",
  meaning: "From the Albanian word \"krijo\", which means \"create\".",
  tagline: "SOFTWARE & AI STUDIO",
  description: "We build custom software and AI systems for growing businesses.",
  locationLine: "Pristina to New Jersey",
  locations: "Pristina · New Jersey",
  founder: "Erjon Peci",
  legalEntity: "[LEGAL ENTITY NAME]",

  contact: {
    email: "[hello@DOMAIN]",
    phone: "[US PHONE NUMBER]",
    calendarUrl: "[CALENDAR BOOKING LINK]",
    linkedinUrl: "[LINKEDIN COMPANY PAGE URL]",
  },

  seo: {
    title: "Krio · Custom software and AI for your business",
    description:
      "Krio designs and builds websites, apps, and AI systems for growing US businesses. Fixed quotes, clear timelines, and a contact in New Jersey.",
  },

  nav: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Team", href: "#team" },
    { label: "Pricing", href: "#pricing" },
  ],

  cta: { label: "Book a call", href: "#contact" },

  hero: {
    label: "SOFTWARE & AI STUDIO · PRISTINA → NEW JERSEY",
    headline: "Custom software and AI, built for your business.",
    subline:
      "We design and build websites, apps, and AI systems that take work off your plate. Fixed quotes. Clear timelines. A team you can reach.",
    secondary: { label: "See what we build", href: "#services" },
  },

  services: {
    heading: "What we build",
    intro: "Two things, done properly.",
    groups: [
      {
        title: "Software development",
        icon: "code",
        items: [
          { title: "Websites", text: "Fast, clear sites that turn visitors into customers." },
          { title: "Web apps", text: "Custom tools your team or your customers log in to." },
          { title: "Mobile apps", text: "iPhone and Android apps." },
          { title: "Booking and scheduling", text: "Appointments, reminders, and calendars that run themselves." },
          { title: "Customer portals", text: "One place for your clients to see invoices, files, and status." },
          { title: "Internal tools", text: "Dashboards and admin systems that replace spreadsheets." },
          { title: "Integrations", text: "Your payments, calendar, accounting, and messaging tools working together." },
        ],
      },
      {
        title: "AI development",
        icon: "sparkles",
        items: [
          { title: "AI assistants", text: "Chat and voice agents that answer questions and book appointments, day and night." },
          { title: "Workflow automation", text: "Repeated manual tasks handled automatically." },
          { title: "AI inside your product", text: "Smart features added to software you already have." },
          { title: "Data dashboards", text: "Your numbers in one clear view." },
        ],
      },
    ] satisfies ServiceGroup[],
    closing: "Not sure which one you need? Tell us the problem. We'll tell you the simplest fix.",
  },

  work: {
    heading: "See it working.",
    line: "These are demo builds. They show what we can make for you. Click through and try them.",
    demos: [
      {
        slug: "clinic-booking",
        title: "Clinic booking system",
        text: "Patients pick a time, get reminders, and reschedule on their own.",
        live: false,
      },
      {
        slug: "ai-receptionist",
        title: "AI receptionist",
        text: "Answers common questions and books appointments by chat.",
        live: false,
      },
      {
        slug: "client-portal",
        title: "Client portal",
        text: "Customers log in to see project status, files, and invoices.",
        live: false,
      },
    ] satisfies Demo[],
  },

  process: {
    heading: "From first call to launch in four steps.",
    steps: [
      { title: "Call", text: "A 30-minute call. You tell us the problem and what a good result looks like." },
      { title: "Quote", text: "A fixed price and a timeline in writing. No hourly surprises." },
      {
        title: "Build",
        text: "We build it and show you progress as we go.",
        note: "[CONFIRM: typical website build time, e.g. 1 to 2 weeks]",
      },
      { title: "Launch and care", text: "We put it live, then keep it fast, safe, and up to date." },
    ] satisfies Step[],
  },

  why: {
    heading: "A senior team, on your clock.",
    reasons: [
      {
        title: "Work moves overnight.",
        text: "Our engineers are six hours ahead of the US East Coast. You send feedback in the afternoon and wake up to progress.",
        icon: "moon",
      },
      {
        title: "A person in New Jersey.",
        text: "Your contact is local, in your time zone, and picks up the phone.",
        icon: "phone",
      },
      { title: "Fixed quotes.", text: "You know the price before we start.", icon: "receipt" },
    ] satisfies Reason[],
  },

  team: {
    heading: "The people who build it.",
    members: [
      { name: "Erjon Peci", role: "Founder and AI Developer", bio: "[ONE-LINE BIO]" },
      { name: "[SALES LEAD NAME]", role: "Client Partner, New Jersey", bio: "[ONE-LINE BIO]" },
      { name: "[TEAM MEMBER NAME]", role: "[ROLE]", bio: "[ONE-LINE BIO]" },
      { name: "[TEAM MEMBER NAME]", role: "[ROLE]", bio: "[ONE-LINE BIO]" },
    ] satisfies TeamMember[],
  },

  pricing: {
    heading: "Clear starting prices.",
    line: "Every project gets a fixed quote after a short call. These ranges show where most projects land.",
    packages: [
      {
        name: "Website",
        price: "$3,000 to $6,000",
        includes: "Custom design, mobile-ready, contact forms, basic SEO setup",
      },
      {
        name: "Website + booking + AI assistant",
        price: "$8,000 to $15,000",
        includes: "Everything in Website, plus online booking and an AI assistant trained on your business",
      },
      {
        name: "Custom platform",
        price: "Quoted per project",
        includes: "Web apps, portals, mobile apps, integrations, AI systems",
      },
      {
        name: "Care plan",
        price: "$150 to $500 per month",
        includes: "Hosting, updates, fixes, and small changes",
      },
    ] satisfies PricingPackage[],
    note: "[CONFIRM: all prices with the owner before launch]",
  },

  faq: {
    heading: "Questions",
    items: [
      {
        question: "Where is your team?",
        answer: "Our engineers are in Pristina, Kosovo. Your point of contact is in New Jersey.",
      },
      { question: "How do payments work?", answer: "[CONFIRM: e.g. 50% to start, 50% at launch]" },
      { question: "Who owns the code?", answer: "You do, once the project is paid in full. [CONFIRM]" },
      {
        question: "Can you work with what we already have?",
        answer: "Yes. We can improve, connect to, or replace your current site or software.",
      },
      {
        question: "What happens after launch?",
        answer: "The care plan covers hosting, updates, and fixes. You can also take everything in-house.",
      },
      { question: "How fast can you start?", answer: "[CONFIRM: typical start time]" },
    ] satisfies FaqItem[],
  },

  contactSection: {
    heading: "Tell us what you need built.",
    line: "Book a 30-minute call. You'll get a clear answer on price and timing. No pressure.",
    budgets: ["Under $5,000", "$5,000 to $10,000", "$10,000 to $25,000", "$25,000+", "Not sure yet"],
    success: "Thanks. We got your message and will get back to you soon.",
    error: "Something went wrong and your message was not sent. Please try again, or email us directly.",
  },
};
