import { Eyebrow, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { DayTimeline } from "@/components/motion/DayTimeline";
import { site } from "@/content";

/** Why Krio: one line, then a day timeline you can drag to see both teams' hours. */
export function Why({ tone = "page" }: { tone?: "page" | "alt" }) {
  const { why } = site;
  return (
    <Section id="why" tone={tone} labelledBy="why-heading">
      <Reveal>
        <Eyebrow>Why Krio</Eyebrow>
        <SectionHeading id="why-heading">{why.heading}</SectionHeading>
        <p className="text-muted mt-4 max-w-2xl text-lg">{why.line}</p>
      </Reveal>
      <div className="mt-8">
        <DayTimeline />
      </div>
    </Section>
  );
}
