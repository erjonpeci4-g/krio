/**
 * General site copy: navigation, hero and the home page sections. Services and team are in their own files.
 *
 * Anything in [SQUARE BRACKETS] is a placeholder that still needs a real value.
 * Leave the brackets in until you have the real fact. Never replace them with
 * invented content (no fake clients, numbers, reviews or people).
 */

import { servicePages } from "./services";
import { teamMembers } from "./team";
import type { NavItem, PricingPackage, Step } from "./types";

export const site = {
  name: "Krio",
  tagline: "Software & AI studio",
  description: "We build custom software and AI systems for growing businesses.",
  locations: "Pittsburgh, Pennsylvania",
  legalEntity: "Krio",

  contact: {
    email: "hello@krio.studio",
    salesEmail: "sales@krio.studio",
    phone: "[US PHONE NUMBER]",
    calendarUrl: "https://calendly.com/krio-studio/30min",
    linkedinUrl: "https://www.linkedin.com/company/hellokrio",
  },

  seo: {
    title: "Krio · Custom software and AI for your business",
    description:
      "Krio is a Pennsylvania-based software and AI studio building websites, apps, and AI systems for growing US businesses, with its engineering team in Kosovo.",
  },

  nav: [
    {
      label: "Services",
      children: [
        ...servicePages.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
        { label: "All services", href: "/#services" },
      ],
    },
    { label: "Process", href: "/#process" },
    { label: "Pricing", href: "/#pricing" },
    {
      label: "Company",
      children: [
        { label: "About", href: "/about" },
        { label: "Team", href: "/#team" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ] satisfies NavItem[] as NavItem[],

  cta: { label: "Get a quote", href: "/contact" },

  hero: {
    label: "Software & AI studio",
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
    /** Short promises under the hero buttons. Only things every project really gets. */
    promises: ["Free quote", "Fixed price, in writing", "Reply within 1 business day"],
    secondary: { label: "See what we build", href: "#services" },
  },

  /** Shown wherever a list of features or options appears, so nobody feels left out of it. */
  andMore: {
    tag: "And more",
    title: "Something else?",
    text: "We build around what you need. Tell us and we'll tell you how.",
  },

  services: {
    heading: "What we build",
    closing: "Not sure which one you need? Tell us the problem. We'll tell you the simplest fix.",
  },

  process: {
    heading: "From first message to launch in four steps.",
    steps: [
      {
        title: "Talk",
        text: "By message, email or a short call. You tell us the problem and what a good result looks like.",
      },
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
    line: "Six hours apart. While you sleep, we build.",
  },

  team: {
    heading: "The people who build it.",
    members: teamMembers,
  },

  pricing: {
    heading: "Pricing that fits your project.",
    line: "A written quote before any work starts.",
    packages: [
      {
        name: "Project",
        for: "Built and launched for you.",
        price: "Quoted per project",
        how: "Fixed price for the agreed scope.",
        details: ["Free quote", "Fixed price, in writing", "Launch and handover"],
      },
      {
        name: "Care plan",
        for: "Kept running after launch.",
        price: "From $150/month",
        how: "Hosting, updates, and small fixes.",
        details: ["Hosting and updates", "Small fixes", "Help when something breaks"],
      },
      {
        name: "Dedicated team",
        for: "Your own developers, every month.",
        price: "Quoted monthly",
        how: "A set number of hours each month.",
        details: ["Hours set each month", "One contact in Pittsburgh", "Scale up or down"],
      },
    ] satisfies PricingPackage[],
    note: "Prices are starting points. Your written quote is what counts.",
  },

  about: {
    seoDescription: "Krio is a software and AI studio in Pittsburgh, Pennsylvania.",
    heading: "We build software that works for your business.",
    lead: "Websites, apps, AI assistants and automation for growing businesses. Based in Pittsburgh, PA.",
    name: 'Krio (KREE-oh) comes from the Albanian word "krijo": to create.',
  },

  contactPage: {
    seoDescription:
      "Tell Krio what you need built and get a clear answer on price and timing, by message or a quick call.",
    firstContact: {
      label: "Your first contact",
      name: "Erjon Peci",
      role: "AI Developer",
      reply: "We reply within one business day.",
    },
  },

  contactSection: {
    heading: "Tell us what you need built.",
    line: "Send us a message or book a quick call. You'll get a clear answer on price and timing. No pressure.",
    budgets: ["Under $5,000", "$5,000 to $10,000", "$10,000 to $25,000", "$25,000+", "Not sure yet"],
    /** Chips in the contact form. Picking them writes the message preview. */
    needs: [
      "Website",
      "Online booking",
      "AI assistant",
      "App or portal",
      "Automation",
      "Something else",
      "Not sure yet",
    ],
    timings: ["As soon as possible", "In the next 1 to 3 months", "Just exploring"],
    success: "Thanks. We got your message and will get back to you soon.",
    error: "Something went wrong and your message was not sent. Please try again, or email us directly.",
  },
};
