"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { Eyebrow, Section, SectionHeading, WithPlaceholders } from "../ui";
import { Reveal } from "../Reveal";
import { Stage } from "../motion/Stage";
import { d } from "@/lib/anim";
import { isPlaceholder, shown, site, type TeamMember } from "@/content/site";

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
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`flex h-full w-full items-center justify-center bg-accent-soft font-display font-semibold text-accent-ink ${className}`}
      style={{ fontSize: size * 0.32 }}
    >
      {initials(member.name) || "?"}
    </span>
  );
}

/**
 * Team section in the style of a profile explorer: one large card for the selected person,
 * and a row of faces to pick from. Only real people are shown on the live site.
 */
export function Team({ tone = "alt" }: { tone?: "page" | "alt" }) {
  const { team } = site;
  const members = team.members.filter((m) => shown(m.name));
  const [active, setActive] = useState(0);
  const person = members[Math.min(active, members.length - 1)];
  if (!person) return null;

  return (
    <Section id="team" tone={tone} labelledBy="team-heading">
      <Reveal>
        <Eyebrow>Team</Eyebrow>
        <SectionHeading id="team-heading">{team.heading}</SectionHeading>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          {team.line} {members.length > 1 && team.pickHint}
        </p>
      </Reveal>

      <div className={`mt-10 grid gap-6 ${members.length > 1 ? "lg:grid-cols-[1.6fr_1fr]" : "lg:max-w-4xl"}`}>
        {/* Selected person. key replays the entrance when the selection changes. */}
        <Stage
          key={`${person.name}-${active}`}
          className="grid overflow-hidden rounded-2xl border border-line bg-white sm:grid-cols-[minmax(0,15rem)_1fr]"
          aria-live="polite"
        >
          <div className="m-fade aspect-[4/3] sm:aspect-auto sm:min-h-72">
            <Face member={person} size={480} />
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <p className="m-rise text-sm font-medium text-accent-ink">
              <WithPlaceholders text={person.role} />
            </p>
            <h3 className="m-rise mt-2 text-3xl font-semibold tracking-tight sm:text-4xl" style={d(60)}>
              <WithPlaceholders text={person.name} />
            </h3>
            {shown(person.location) && (
              <p className="m-rise mt-3 flex items-center gap-1.5 text-sm text-muted" style={d(120)}>
                <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
                <WithPlaceholders text={person.location!} />
              </p>
            )}
            {shown(person.bio) && (
              <p className="m-rise mt-5 text-lg text-muted" style={d(180)}>
                <WithPlaceholders text={person.bio} />
              </p>
            )}
            {person.skills && person.skills.some((s) => shown(s)) && (
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {person.skills.filter((s) => shown(s)).map((skill, i) => (
                  <li key={skill} className="m-pop rounded-lg border border-line-strong px-3 py-1 text-sm" style={d(240 + i * 60)}>
                    <WithPlaceholders text={skill} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Stage>

        {/* Picker, once there is more than one person. */}
        {members.length > 1 && (
        <Reveal delay={80} className="rounded-2xl border border-line bg-white p-6">
          <p className="font-semibold">Choose a person</p>
          <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-3">
            {members.map((m, i) => {
              const selected = m === person;
              return (
                <li key={`${m.name}-${i}`}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={selected}
                    className="group w-full text-left"
                  >
                    <span
                      className={`block aspect-square overflow-hidden rounded-xl ring-offset-2 transition ${
                        selected ? "ring-2 ring-accent" : "opacity-70 group-hover:opacity-100"
                      }`}
                    >
                      <Face member={m} size={120} />
                    </span>
                    <span className={`mt-2 block truncate text-sm ${selected ? "font-semibold text-ink" : "text-muted"}`}>
                      <WithPlaceholders text={isPlaceholder(m.name) ? m.name : m.name.split(" ")[0]} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-sm text-muted">Photos and profiles are of the real team only.</p>
        </Reveal>
        )}
      </div>
    </Section>
  );
}
