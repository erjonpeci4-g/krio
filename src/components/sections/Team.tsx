"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { Eyebrow, Section, SectionHeading, WithPlaceholders } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { Stage } from "@/components/motion/Stage";
import { d } from "@/lib/anim";
import { site, type TeamMember } from "@/content";
import { isPlaceholder, shown } from "@/lib/placeholders";

function initials(name: string) {
  if (isPlaceholder(name)) return "";
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** Photo when there is one, otherwise initials on the accent tint. */
function Face({ member, size, className = "" }: { member: TeamMember; size: number; className?: string }) {
  if (member.photo) {
    return (
      <Image
        src={member.photo}
        alt=""
        width={size}
        height={size}
        className={`h-full w-full object-cover ${className}`}
        sizes={`${size}px`}
        quality={100}
        unoptimized
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`bg-accent-soft font-display text-accent-ink flex h-full w-full items-center justify-center font-semibold ${className}`}
      style={{ fontSize: size * 0.32 }}
    >
      {initials(member.name) || "?"}
    </span>
  );
}

/** The full profile, shown in a pop-up when a person is clicked. */
function Profile({ person }: { person: TeamMember }) {
  return (
    <Stage className="grid overflow-hidden sm:grid-cols-[minmax(0,16rem)_1fr]">
      <div className="m-fade aspect-[4/3] sm:aspect-auto sm:min-h-80">
        <Face member={person} size={480} />
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <p className="m-rise text-accent-ink text-sm font-medium">
          <WithPlaceholders text={person.role} />
        </p>
        <h3 className="m-rise mt-2 text-3xl font-semibold tracking-tight sm:text-4xl" style={d(60)}>
          <WithPlaceholders text={person.name} />
        </h3>
        {shown(person.location) && (
          <p className="m-rise text-muted mt-3 flex items-center gap-1.5 text-sm" style={d(120)}>
            <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
            <WithPlaceholders text={person.location!} />
          </p>
        )}
        {shown(person.bio) && (
          <p className="m-rise text-muted mt-5 text-lg" style={d(180)}>
            <WithPlaceholders text={person.bio} />
          </p>
        )}
        {person.skills && person.skills.some((s) => shown(s)) && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-6">
            {person.skills
              .filter((s) => shown(s))
              .map((skill, i) => (
                <li
                  key={skill}
                  className="m-pop border-line-strong rounded-lg border px-3 py-1 text-sm"
                  style={d(240 + i * 60)}
                >
                  <WithPlaceholders text={skill} />
                </li>
              ))}
          </ul>
        )}
      </div>
    </Stage>
  );
}

/**
 * Team: one row of faces that scrolls sideways. Clicking a person opens their profile above the row.
 * The first two listed come first, Leana last; everyone else is shuffled on each visit.
 * Only real people are shown on the live site.
 */
export function Team({ tone = "alt" }: { tone?: "page" | "alt" }) {
  const { team } = site;
  const members = team.members.filter((m) => shown(m.name));
  const [open, setOpen] = useState<TeamMember | null>(null);
  const [ordered, setOrdered] = useState(members);

  // Shuffle after load so the server and the browser render the same first frame.
  useEffect(() => {
    const [first, second, ...others] = team.members.filter((m) => shown(m.name));
    // Pinned to the end of the row.
    const last = others.filter((m) => m.name === "Leana Kerveshi");
    const rest = others.filter((m) => m.name !== "Leana Kerveshi");
    for (let i = rest.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random order must be applied after hydration
    setOrdered([first, second, ...rest, ...last].filter(Boolean));
  }, [team.members]);

  if (members.length === 0) return null;

  return (
    <Section id="team" tone={tone} labelledBy="team-heading">
      <Reveal>
        <Eyebrow>Team</Eyebrow>
        <SectionHeading id="team-heading">{team.heading}</SectionHeading>
      </Reveal>

      {/* The chosen person's profile opens here, above the faces, as part of the page. */}
      {open && (
        <div
          id="team-profile"
          className="border-line mt-10 overflow-hidden rounded-2xl border bg-white"
          aria-live="polite"
        >
          <Profile key={open.name} person={open} />
        </div>
      )}

      <ul
        aria-label="Team members"
        className={`${open ? "mt-6" : "mt-10"} -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-12 lg:scroll-px-12 lg:px-12`}
      >
        {ordered.map((m) => {
          const selected = m === open;
          return (
            <li key={m.name} className="w-44 shrink-0 snap-start sm:w-56">
              <button
                type="button"
                onClick={() => setOpen(selected ? null : m)}
                aria-expanded={selected}
                aria-controls="team-profile"
                className={`group w-full rounded-2xl border bg-white p-3 text-center transition-colors ${
                  selected ? "border-accent ring-accent ring-1" : "border-line hover:border-ink"
                }`}
              >
                <span className="block aspect-square overflow-hidden rounded-xl">
                  <Face member={m} size={480} className="transition-transform duration-500 group-hover:scale-[1.03]" />
                </span>
                <span className="mt-3 block font-semibold">
                  <WithPlaceholders text={m.name} />
                </span>
                <span className="text-muted mt-0.5 block text-sm">
                  <WithPlaceholders text={m.role} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
