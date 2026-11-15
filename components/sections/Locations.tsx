import { Clock, MapPin } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "../ui";
import { Reveal } from "../Reveal";
import { LiveClock } from "../motion/LiveClock";
import { site } from "@/content/site";

export function Locations({ tone = "page" }: { tone?: "page" | "alt" }) {
  const { locationsSection } = site;
  return (
    <Section id="locations" tone={tone} labelledBy="locations-heading">
      <Reveal>
        <Eyebrow>Where we are</Eyebrow>
        <SectionHeading id="locations-heading">{locationsSection.heading}</SectionHeading>
        <p className="mt-5 max-w-2xl text-lg text-muted">{locationsSection.line}</p>
      </Reveal>

      <div className="relative mt-14">
        <ul className="grid gap-6 md:grid-cols-2">
          {locationsSection.places.map((place, i) => (
            <Reveal as="li" key={place.city} delay={i * 80} className="rounded-xl border border-line bg-white p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <h3 className="flex items-center gap-2 text-xl font-semibold">
                  <MapPin size={18} strokeWidth={1.75} className="text-muted" aria-hidden="true" />
                  {place.city}
                </h3>
                <span className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent-ink">{place.role}</span>
              </div>
              <div className="mt-8">
                <LiveClock tz={place.tz} />
              </div>
              <p className="mt-6 border-t border-line pt-5 text-muted">{place.text}</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                <Clock size={15} strokeWidth={1.75} aria-hidden="true" />
                {place.timezone}
              </p>
            </Reveal>
          ))}
        </ul>
        {/* The link between the two cities, on wide screens. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 hidden h-px w-6 -translate-x-1/2 bg-accent md:block"
        />
      </div>
    </Section>
  );
}
