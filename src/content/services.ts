import type { ServicePage } from "./types";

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
      {
        title: "Basic SEO setup",
        text: "Page titles, descriptions, sitemap, and a link to your Google Business profile.",
      },
      { title: "Hosting handled", text: "We put it live. With a care plan, we also look after hosting and updates." },
    ],
    goodFor:
      "Clinics, law firms, contractors, salons, gyms, and any business whose website is missing, slow, or out of date.",
    tools: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    timeline: "Usually 2 weeks to a month, depending on scope",
    price: "From $3,000",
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
    price: "Quoted for your project",
    priceNote: "You get a written quote after a short call.",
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
      { title: "Voice for phone calls", text: "Optional. Answers when your team can't." },
      { title: "Books appointments", text: "Connected to your calendar, so bookings land where you already look." },
      {
        title: "Hands off to a person",
        text: "When a question needs a human, it passes the conversation to your team.",
      },
      { title: "Set up for your business", text: "Your services, your rules, your tone. Not generic answers." },
      {
        title: "Tested before launch",
        text: "We check it against real questions from your business before it goes live.",
      },
    ],
    goodFor: "Businesses that miss calls after hours, or whose staff spend hours a day answering the same questions.",
    tools: ["Claude and GPT models", "Your booking calendar", "Twilio for phone"],
    timeline: "[CONFIRM: typical AI assistant build time]",
    price: "From $8,000",
    priceNote:
      "As part of a website with booking. Added to an existing site, it is quoted for your project. AI usage costs depend on volume and are listed in your quote.",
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
      { title: "Reminders and follow-ups", text: "Sent automatically, without anyone having to remember." },
      { title: "Reports on a schedule", text: "Built and sent automatically." },
      {
        title: "AI inside your software",
        text: "Smart features added to software you already have, like summaries, sorting, and draft replies.",
      },
      { title: "Data dashboards", text: "Numbers from all your tools in one clear view." },
    ],
    goodFor: "Any team that loses hours each week to copy-paste, reminders, and manual reports.",
    tools: ["n8n", "Zapier", "Custom code", "The APIs of tools you already use"],
    timeline: "[CONFIRM: typical automation build time]",
    price: "Quoted for your project",
    priceNote: "You get a written quote after a short call.",
    compare: [
      { today: "Someone copies data between tools every day.", krio: "Your tools pass it along on their own." },
      { today: "Reminders go out when someone remembers.", krio: "They go out on schedule, automatically." },
      { today: "Reports take an afternoon to build.", krio: "They arrive in your inbox, already done." },
    ],
  },
];
