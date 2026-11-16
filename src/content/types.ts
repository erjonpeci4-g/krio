/** Shapes of the site copy. */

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
export type Location = {
  city: string;
  role: string;
  text: string;
  timezone: string;
  /** IANA time zone for the live clock */ tz: string;
};
export type Demo = {
  slug: string;
  title: string;
  text: string;
  /** Set to true once /demos/[slug] exists. Until then the card shows "Coming soon". */
  live: boolean;
};
export type Step = { title: string; text: string; note?: string };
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
/** One way of working with Krio, shown as a card in the Pricing section. */
export type PricingPackage = {
  name: string;
  /** What it is for, in one line. */
  for: string;
  /** "From $X" shows a "From" label above the amount; anything else is shown as written. */
  price: string;
  /** How it works, in one line. */
  how: string;
  /** Short list shown when this option is selected. */
  details: string[];
};
