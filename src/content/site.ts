/**
 * General site copy: navigation, hero and the home page sections. Services and team are in their own files.
 *
 * Anything in [SQUARE BRACKETS] is a placeholder that still needs a real value.
 * Leave the brackets in until you have the real fact. Never replace them with
 * invented content (no fake clients, numbers, reviews or people).
 */

import { servicePages } from "./services";
import { teamMembers } from "./team";
import type { Demo, Location, NavItem, PricingPackage, Reason, Step } from "./types";

export const site = {
  name: "Krio",
  tagline: "SOFTWARE & AI STUDIO",
  description: "We build custom software and AI systems for growing businesses.",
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
      "Krio designs and builds websites, apps, and AI systems for growing US businesses. Clear quotes, realistic timelines, and a sales team in Pennsylvania.",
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
        { label: "Contact", href: "/contact", description: "Tell us what you need built." },
      ],
    },
  ] satisfies NavItem[] as NavItem[],

  cta: { label: "Book a call", href: "/contact" },

  hero: {
    label: "SOFTWARE & AI STUDIO · KOSOVO → PENNSYLVANIA",
    headline: "Custom software and AI, built for your business.",
    /** The first line of the headline types through these. The first one is the resting state. */
    typed: [
      "Custom software and AI",
      "Websites",
      "Booking systems",
      "AI assistants",
      "Customer portals",
      "Automations",
    ],
    typedTail: "built for your business.",
    /** Labels on the hero globe. */
    globe: {
      from: { place: "Pennsylvania", label: "Sales team" },
      to: { place: "Kosovo", label: "Your build team" },
    },
    sublineShort: "Websites, apps and AI that take work off your plate.",
    subline:
      "We design and build websites, apps, and AI systems that take work off your plate. Clear quotes. Realistic timelines. A team you can reach.",
    secondary: { label: "See what we build", href: "#services" },
  },

  services: {
    heading: "What we build",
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
      { title: "Quote", text: "A written quote with the price and timeline for the agreed scope." },
      {
        title: "Build",
        text: "We build it and show you progress as we go.",
        note: "Most websites take around 2 weeks to a month. Your quote has the real timeline.",
      },
      { title: "Launch and care", text: "We put it live and, if you choose a care plan, keep looking after it." },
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
        title: "A sales team in Pennsylvania.",
        text: "Your contact is local, in your time zone, and easy to reach by phone.",
        icon: "phone",
      },
    ] satisfies Reason[],
  },

  team: {
    heading: "The people who build it.",
    members: teamMembers,
  },

  pricing: {
    heading: "Pricing that fits your project.",
    line: "Start with a free call. You get a written quote for the agreed scope before any work begins.",
    reassurance: ["Free first call", "Fixed price for the agreed scope", "You approve the quote before we start"],
    packages: [
      {
        name: "Starter website",
        price: "From $3,000",
        includes: "Custom design, mobile-ready, contact forms.",
      },
      {
        name: "Website that books clients",
        price: "From $8,000",
        includes: "Starter website plus online booking and an AI assistant.",
      },
      {
        name: "Custom software",
        price: "Quoted for your project",
        includes: "Apps, portals, and integrations.",
      },
      {
        name: "Care & support",
        price: "From $150/month",
        includes: "Hosting, updates, and small fixes.",
      },
    ] satisfies PricingPackage[],
    note: "Prices are starting points and can change. Your written quote is what counts.",
  },

  locationsSection: {
    heading: "Two places, one team.",
    line: "Six hours apart. Feedback you send in the afternoon is waiting for our engineers when they start their day.",
    places: [
      {
        city: "Kosovo",
        role: "Your build team",
        text: "Where we design and build. Because of the time difference, feedback you send in the afternoon can be worked on while you sleep.",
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
      text: 'Krio (said KREE-oh) comes from the Albanian word "krijo", which means "create". That is the job: we make things that work for your business.',
    },
    principles: {
      title: "How we work",
      items: [
        {
          title: "Simplest fix first",
          text: "Tell us the problem. We recommend the smallest thing that solves it, not the biggest thing we could sell.",
        },
        { title: "Price before work", text: "A written quote before we start, so you know the cost up front." },
        { title: "Plain words", text: "No jargon. If we can't explain a choice simply, we shouldn't make it." },
        {
          title: "Built to last",
          text: "After launch we can look after it on a care plan, or hand everything over to you.",
        },
      ],
    },
  },

  contactPage: {
    seoDescription: "Tell Krio what you need built. Book a 30-minute call and get a clear answer on price and timing.",
    firstContact: {
      label: "Your first contact",
      name: "Leana Kerveshi",
      role: "Marketing Lead",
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
