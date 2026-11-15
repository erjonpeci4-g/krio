import { Clock, MapPin } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { LiveClock } from "@/components/motion/LiveClock";
import { site } from "@/content";

export function Locations({ tone = "page" }: { tone?: "page" | "alt" }) {
  const { locationsSection } = site;
  return (
    <Section id="locations" tone={tone} labelledBy="locations-heading">
      <Reveal>
        <Eyebrow>Where we are</Eyebrow>
        <SectionHeading id="locations-heading">{locationsSection.heading}</SectionHeading>
        <p className="text-muted mt-5 max-w-2xl text-lg">{locationsSection.line}</p>
      </Reveal>

      <div className="relative mt-8">
        <ul className="grid gap-6 md:grid-cols-2">
          {locationsSection.places.map((place, i) => (
            <Reveal
              as="li"
              key={place.city}
              delay={i * 80}
              className="border-line rounded-xl border bg-white p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="flex items-center gap-2 text-xl font-semibold">
                  <MapPin size={18} strokeWidth={1.75} className="text-muted" aria-hidden="true" />
                  {place.city}
                </h3>
                <span className="bg-accent-soft text-accent-ink rounded-md px-2 py-0.5 text-xs font-medium">
                  {place.role}
                </span>
              </div>
              <div className="mt-8">
                <LiveClock tz={place.tz} />
              </div>
              <p className="border-line text-muted mt-6 border-t pt-5">{place.text}</p>
              <p className="text-muted mt-3 flex items-center gap-2 text-sm">
                <Clock size={15} strokeWidth={1.75} aria-hidden="true" />
                {place.timezone}
              </p>
            </Reveal>
          ))}
        </ul>
        {/* The link between the two cities, on wide screens. */}
        <div
          aria-hidden="true"
          className="bg-accent pointer-events-none absolute top-1/2 left-1/2 hidden h-px w-6 -translate-x-1/2 md:block"
        />
      </div>
    </Section>
  );
}
