import Image from "next/image";
import { User } from "lucide-react";
import { Eyebrow, Section, SectionHeading, WithPlaceholders } from "../ui";
import { Reveal } from "../Reveal";
import { isPlaceholder, shown, site, type TeamMember } from "@/content/site";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function Avatar({ member }: { member: TeamMember }) {
  const cls = "h-14 w-14 shrink-0 rounded-full";
  if (member.photo) {
    return <Image src={member.photo} alt="" width={56} height={56} className={`${cls} object-cover`} />;
  }
  if (isPlaceholder(member.name)) {
    return (
      <span className={`${cls} inline-flex items-center justify-center bg-alt text-muted`} aria-hidden="true">
        <User size={22} strokeWidth={1.75} />
      </span>
    );
  }
  return (
    <span
      className={`${cls} inline-flex items-center justify-center bg-accent-soft font-display text-lg font-semibold text-accent-ink`}
      aria-hidden="true"
    >
      {initials(member.name)}
    </span>
  );
}

export function Team({ tone = "alt" }: { tone?: "page" | "alt" }) {
  const { team } = site;
  return (
    <Section id="team" tone={tone} labelledBy="team-heading">
      <Reveal>
        <Eyebrow>Team</Eyebrow>
        <SectionHeading id="team-heading">{team.heading}</SectionHeading>
      </Reveal>

      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.members.filter((m) => shown(m.name)).map((member, i) => (
          <Reveal as="li" key={`${member.name}-${i}`} delay={(i % 4) * 80} className="rounded-xl border border-line bg-white p-6">
            <Avatar member={member} />
            <h3 className="mt-5 text-lg font-semibold">
              <WithPlaceholders text={member.name} />
            </h3>
            <p className="mt-1 text-sm font-medium text-accent-ink">
              <WithPlaceholders text={member.role} />
            </p>
            {shown(member.bio) && (
            <p className="mt-3 text-sm text-muted">
              <WithPlaceholders text={member.bio} />
            </p>
            )}
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
