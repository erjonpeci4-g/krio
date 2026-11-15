import type { TeamMember } from "./types";

/**
 * The team, in the order they are listed. Photos live in /public/team (square, at least 480px).
 * The Team section keeps the first two (founders) first and the last one last; the rest are shuffled.
 */
export const teamMembers: TeamMember[] = [
  {
    name: "Erjon Peci",
    role: "Founder and AI Developer",
    bio: "I started Krio so businesses could get software they rely on, from people they can actually reach. I'm involved in our projects from the first call to launch.",
    location: "Pristina, Kosovo",
    skills: ["Websites", "Web apps", "AI assistants", "Automation"],
    photo: "/team/erjon.jpg",
  },
  {
    name: "Dion Jetullahu",
    role: "Co-founder and Sales Lead",
    bio: "I meet clients in person in Pennsylvania. I listen to what you need, give you a straight answer on price and timing, and stay your contact until the job is done.",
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
    bio: "I test everything we build before you see it, so problems are caught before they reach you.",
    location: "Pristina, Kosovo",
    skills: ["Testing", "Bug fixing", "Quality checks"],
    photo: "/team/etrit.jpg",
  },
];
