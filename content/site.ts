/**
 * All site copy lives here. Edit text in this file; components read from it.
 *
 * Anything in [SQUARE BRACKETS] is a placeholder that still needs a real value.
 * Leave the brackets in until you have the real fact. Never replace them with
 * invented content (no fake clients, numbers, reviews or people).
 */

export type ServiceSlug = "websites" | "apps" | "ai-assistants" | "automation";
export type ServicePage = {
  slug: ServiceSlug;
  title: string;
  /** Short line used in menus and cards. */
  short: string;
  intro: string;
  whatYouGet: { title: string; text: string }[];
  goodFor: string;
  tools: string[];
  timeline: string;
  price: string;
  priceNote?: string;
  /** "Today" problems and what changes with Krio, shown side by side on the service page. */
  compare: { today: string; krio: string }[];
};
export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };
export type Location = { city: string; role: string; text: string; timezone: string; /** IANA time zone for the live clock */ tz: string };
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
  /** Where they work, e.g. "Kosovo" or "Pennsylvania". */
  location?: string;
  /** A few skills or tools, shown as chips. */
  skills?: string[];
};
export type PricingPackage = { name: string; price: string; includes: string };

/** True when a value is still an unfilled [PLACEHOLDER]. */
export const isPlaceholder = (value: string | undefined) => !value || /^\[.*\]$/.test(value.trim());

/**
 * Placeholders show (highlighted) while developing, and are hidden on the live site so clients
 * never see "[CONFIRM: ...]". Set NEXT_PUBLIC_SHOW_PLACEHOLDERS=1 to show them in a deployment.
 */
export const showPlaceholders =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "1";

/** True when the text contains any [PLACEHOLDER]. */
export const hasPlaceholder = (value: string | undefined) => !!value && /\[[^\]]+\]/.test(value);

/** Whether to render this text at all: real text always, placeholder text only while developing. */
export const shown = (value: string | undefined) => !!value && (showPlaceholders || !hasPlaceholder(value));

/** One page per service at /services/[slug]. Order here is the order in menus. */
export const servicePages: ServicePage[] = [
  {
    slug: "websites",
    title: "Websites",
    short: "Fast, clear sites that turn visitors into customers.",
    intro:
      "Most visitors decide in a few seconds whether to call you. We build sites that load fast, read clearly on a phone, and make the next step obvious.",
    whatYouGet: [
      { title: "Custom design", text: "Made for your business, not a template with your logo on it." },
      { title: "Mobile-ready", text: "Most of your visitors are on a phone. The site is built for that first." },
      { title: "Forms that reach you", text: "Contact and quote requests land straight in your inbox." },
      { title: "Online booking", text: "Optional. Customers pick a time without calling." },
      { title: "Basic SEO setup", text: "Page titles, descriptions, sitemap, and a link to your Google Business profile." },
      { title: "Hosting handled", text: "We put it live and keep it fast, safe, and up to date on a care plan." },
    ],
    goodFor:
      "Clinics, law firms, contractors, salons, gyms, and any business whose website is missing, slow, or out of date.",
    tools: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    timeline: "2 weeks to 1 month, depending on complexity",
    price: "$3,000 to $6,000",
    compare: [
      { today: "Visitors leave before they call.", krio: "A fast site that makes the next step obvious." },
      { today: "The site breaks on a phone.", krio: "Built for phones first." },
      { today: "Quote requests get lost in a shared inbox.", krio: "Every request lands where you will see it." },
    ],
  },
  {
    slug: "apps",
    title: "Web and mobile apps",
    short: "Portals, internal tools, and apps your team or customers log in to.",
    intro:
      "When spreadsheets, email threads, and off-the-shelf tools stop fitting how you work, we build the tool that does.",
    whatYouGet: [
      { title: "Customer portals", text: "One place for your clients to see invoices, files, and status." },
      { title: "Internal tools", text: "Dashboards and admin systems that replace spreadsheets." },
      { title: "Mobile apps", text: "iPhone and Android apps." },
      { title: "Booking and scheduling", text: "Appointments, reminders, and calendars that run themselves." },
      { title: "Logins and permissions", text: "Each person sees only what they should." },
      { title: "Data dashboards", text: "Your numbers in one clear view." },
    ],
    goodFor:
      "Businesses that run on spreadsheets, type the same data into several tools, or want to give clients a place to log in.",
    tools: ["Next.js", "React", "React Native", "PostgreSQL"],
    timeline: "[CONFIRM: typical app build time]",
    price: "Quoted per project",
    priceNote: "You get a fixed price after a short call.",
    compare: [
      { today: "The business runs on spreadsheets.", krio: "One tool, built around how you work." },
      { today: "The same data is typed into three places.", krio: "Enter it once. Everything else updates." },
      { today: "Clients email to ask for status.", krio: "Clients log in and see it themselves." },
    ],
  },
  {
    slug: "ai-assistants",
    title: "AI assistants",
    short: "Chat and voice agents that answer questions and book appointments.",
    intro:
      "An AI assistant trained on your business answers the questions your front desk hears every day, and books the appointment when the customer is ready. Day and night.",
    whatYouGet: [
      { title: "Chat on your website", text: "Answers questions about your services, prices, hours, and policies." },
      { title: "Voice for phone calls", text: "Picks up when your team can't." },
      { title: "Books appointments", text: "Connected to your calendar, so bookings land where you already look." },
      { title: "Hands off to a person", text: "When a question needs a human, it passes the conversation to your team." },
      { title: "Trained on your business", text: "Your services, your rules, your tone. Not generic answers." },
      { title: "Tested before launch", text: "We check it against real questions from your business before it goes live." },
    ],
    goodFor:
      "Businesses that miss calls after hours, or whose staff spend hours a day answering the same questions.",
    tools: ["Claude and GPT models", "Your booking calendar", "Twilio for phone"],
    timeline: "[CONFIRM: typical AI assistant build time]",
    price: "$8,000 to $15,000",
    priceNote: "As part of a website with booking and an AI assistant. Added to an existing site, it is quoted per project.",
    compare: [
      { today: "Calls after 5 PM go to voicemail.", krio: "Questions get answered day and night." },
      { today: "Staff answer the same questions all day.", krio: "The assistant handles the routine ones." },
      { today: "Bookings depend on someone picking up.", krio: "Customers book while they are interested." },
    ],
  },
  {
    slug: "automation",
    title: "Automation and integrations",
    short: "Repeated manual tasks handled automatically, and your tools working together.",
    intro:
      "If someone on your team copies data from one tool to another, sends the same reminder every day, or builds the same report every week, that work can usually run on its own.",
    whatYouGet: [
      { title: "Your tools connected", text: "Payments, calendar, accounting, and messaging working together." },
      { title: "Reminders and follow-ups", text: "Sent on time, every time, without anyone remembering to." },
      { title: "Reports on a schedule", text: "Built and sent automatically." },
      { title: "AI inside your software", text: "Smart features added to software you already have, like summaries, sorting, and draft replies." },
      { title: "Data dashboards", text: "Numbers from all your tools in one clear view." },
    ],
    goodFor: "Any team that loses hours each week to copy-paste, reminders, and manual reports.",
    tools: ["n8n", "Zapier", "Custom code", "The APIs of tools you already use"],
    timeline: "[CONFIRM: typical automation build time]",
    price: "Quoted per project",
    priceNote: "You get a fixed price after a short call.",
    compare: [
      { today: "Someone copies data between tools every day.", krio: "Your tools pass it along on their own." },
      { today: "Reminders go out when someone remembers.", krio: "They go out on time, every time." },
      { today: "Reports take an afternoon to build.", krio: "They arrive in your inbox, already done." },
    ],
  },
];

export const site = {
  name: "Krio",
  pronunciation: "KREE-oh",
  meaning: "From the Albanian word \"krijo\", which means \"create\".",
  tagline: "SOFTWARE & AI STUDIO",
  description: "We build custom software and AI systems for growing businesses.",
  locationLine: "Kosovo to Pennsylvania",
  locations: "Kosovo · Pennsylvania",
  founder: "Erjon Peci",
  legalEntity: "Krio",

  contact: {
    email: "[sales@DOMAIN]",
    phone: "[US PHONE NUMBER]",
    calendarUrl: "[CALENDAR BOOKING LINK]",
    linkedinUrl: "https://www.linkedin.com/company/hellokrio",
  },

  seo: {
    title: "Krio · Custom software and AI for your business",
    description:
      "Krio designs and builds websites, apps, and AI systems for growing US businesses. Fixed quotes, clear timelines, and a sales team in Pennsylvania.",
  },

  nav: [
    {
      label: "Services",
      children: [
        ...servicePages.map((s) => ({ label: s.title, href: `/services/${s.slug}`, description: s.short })),
        { label: "All services", href: "/#services" },
      ],
    },
    { label: "Work", href: "/#work" },
    { label: "Process", href: "/#process" },
    { label: "Pricing", href: "/#pricing" },
    {
      label: "Company",
      children: [
        { label: "About", href: "/about", description: "Who we are and how we are set up." },
        { label: "Team", href: "/#team", description: "The people who build it." },
        { label: "Careers", href: "/careers", description: "Work with us in Kosovo." },
        { label: "Contact", href: "/contact", description: "Tell us what you need built." },
      ],
    },
  ] satisfies NavItem[] as NavItem[],

  cta: { label: "Book a call", href: "/contact" },

  hero: {
    label: "SOFTWARE & AI STUDIO · KOSOVO → PENNSYLVANIA",
    headline: "Custom software and AI, built for your business.",
    /** The first line of the headline types through these. The first one is the resting state. */
    typed: ["Custom software and AI", "Websites", "Booking systems", "AI assistants", "Customer portals", "Automations"],
    typedTail: "built for your business.",
    /** Labels on the hero globe. */
    globe: {
      from: { place: "Pennsylvania", label: "Sales team" },
      to: { place: "Kosovo", label: "Your build team" },
    },
    subline:
      "We design and build websites, apps, and AI systems that take work off your plate. Fixed quotes. Clear timelines. A team you can reach.",
    secondary: { label: "See what we build", href: "#services" },
  },

  services: {
    heading: "What we build",
    intro: "Two things, done properly.",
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
        note: "Most websites take 2 weeks to a month, depending on complexity.",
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
        title: "A person in Pennsylvania.",
        text: "Your contact is local, in your time zone, and picks up the phone.",
        icon: "phone",
      },
      { title: "Fixed quotes.", text: "You know the price before we start.", icon: "receipt" },
    ] satisfies Reason[],
  },

  team: {
    heading: "The people who build it.",
    members: [
      {
        name: "Erjon Peci",
        role: "Founder and AI Developer",
        bio: "I started Krio so businesses could get software they rely on, from people they can actually reach. I'm part of every project, from the first call to launch.",
        location: "Pristina, Kosovo",
        skills: ["Websites", "Web apps", "AI assistants", "Automation"],
        photo: "/team/erjon.jpg",
      },
      {
        name: "Dion Jetullahu",
        role: "Co-founder and Sales Lead",
        bio: "I'm usually your first call at Krio. I listen to what you need, give you a straight answer on price and timing, and stay your contact until the job is done.",
        location: "Pittsburgh, Pennsylvania",
        skills: ["Planning your project", "Fixed quotes", "Your main contact"],
        photo: "/team/sales-lead.webp",
      },
      {
        name: "Florent Sahiti",
        role: "AI Engineer",
        bio: "I build the AI assistants and automations behind our projects, and I test them on real questions from your business before they go live.",
        location: "Pristina, Kosovo",
        skills: ["AI assistants", "Automation", "Data dashboards"],
        photo: "/team/florent.jpg",
      },
      {
        name: "Blenard Tahiraj",
        role: "AI Engineer",
        bio: "I turn the repetitive parts of your day into automations that just run, and I make sure your team finds them easy to use.",
        location: "Pristina, Kosovo",
        skills: ["Automation", "AI assistants", "Integrations"],
        photo: "/team/blenard.jpg",
      },
      {
        name: "Leana Kerveshi",
        role: "Marketing Lead",
        bio: "I help the people you want to reach actually find you, with words and visuals that sound like your business.",
        location: "Pristina, Kosovo",
        skills: ["Marketing", "Social media", "Website copy"],
        photo: "/team/leana.jpg",
      },
      {
        name: "Etrit Hasani",
        role: "QA Engineer",
        bio: "I test everything we build before you see it, so what reaches you works the first time.",
        location: "Pristina, Kosovo",
        skills: ["Testing", "Bug fixing", "Quality checks"],
        photo: "/team/etrit.jpg",
      },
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

  locationsSection: {
    heading: "Two places, one team.",
    line: "Six hours apart. Feedback you send in the afternoon is waiting for our engineers when they start their day.",
    places: [
      {
        city: "Kosovo",
        role: "Your build team",
        text: "Where we design and build. Our developers work while you sleep, so feedback you send in the afternoon turns into progress by morning.",
        timezone: "Central European Time, six hours ahead of New York",
        tz: "Europe/Belgrade",
      },
      {
        city: "Pennsylvania, USA",
        role: "Sales team",
        text: "Your point of contact for calls, quotes, and questions. Local, in your time zone, and easy to reach.",
        timezone: "Eastern Time",
        tz: "America/New_York",
      },
    ] satisfies Location[],
  },

  about: {
    seoDescription: "Krio is a software and AI studio with engineers in Kosovo and a sales team in Pennsylvania.",
    heading: "A software and AI studio, from Kosovo to Pennsylvania.",
    lead: "We build custom software and AI systems for growing businesses. Websites, apps, AI assistants, and automation, built properly and priced up front.",
    nameStory: {
      title: "The name",
      text: "Krio (said KREE-oh) comes from the Albanian word \"krijo\", which means \"create\". That is the job: we make things that work for your business.",
    },
    principles: {
      title: "How we work",
      items: [
        { title: "Simplest fix first", text: "Tell us the problem. We recommend the smallest thing that solves it, not the biggest thing we could sell." },
        { title: "Price before work", text: "A fixed quote in writing before we start. You know what you pay." },
        { title: "Plain words", text: "No jargon. If we can't explain a choice simply, we shouldn't make it." },
        { title: "Built to last", text: "After launch we keep it fast, safe, and up to date, or hand everything over to you." },
      ],
    },
  },

  careers: {
    seoDescription: "Work with Krio. We build software and AI for US businesses from Kosovo.",
    heading: "Work with us.",
    lead: "Our engineering team is in Kosovo. We build websites, apps, and AI systems for US businesses.",
    openRolesTitle: "Open roles",
    openRoles: "[CONFIRM: open roles, or \"No open roles right now\"]",
    noOpenRoles: "No open roles are listed right now.",
    applyTitle: "Want to work with us anyway?",
    apply: "Send your CV and a link to your work to",
  },

  contactPage: {
    seoDescription: "Tell Krio what you need built. Book a 30-minute call and get a clear answer on price and timing.",
    firstContact: {
      label: "Your first contact",
      name: "Dion Jetullahu",
      role: "Co-founder and Sales Lead, Pittsburgh",
      reply: "We reply within one business day.",
    },
  },

  contactSection: {
    heading: "Tell us what you need built.",
    line: "Book a 30-minute call. You'll get a clear answer on price and timing. No pressure.",
    budgets: ["Under $5,000", "$5,000 to $10,000", "$10,000 to $25,000", "$25,000+", "Not sure yet"],
    /** Chips in the contact form. Picking them writes the message preview. */
    needs: ["Website", "Online booking", "AI assistant", "App or portal", "Automation", "Not sure yet"],
    timings: ["As soon as possible", "In the next 1 to 3 months", "Just exploring"],
    success: "Thanks. We got your message and will get back to you soon.",
    error: "Something went wrong and your message was not sent. Please try again, or email us directly.",
  },
};
