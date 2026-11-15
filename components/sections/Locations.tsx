import { Clock, MapPin } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "../ui";
import { Reveal } from "../Reveal";
import { site } from "@/content/site";

export function Locations({ tone = "page" }: { tone?: "page" | "alt" }) {
  const { locationsSection } = site;
  return (
    <Section id="locations" tone={tone} labelledBy="locations-heading">
      <Reveal>
        <Eyebrow>Where we are</Eyebrow>
        <SectionHeading id="locations-heading">{locationsSection.heading}</SectionHeading>
      </Reveal>
      <ul className="mt-14 grid gap-6 md:grid-cols-2">
        {locationsSection.places.map((place, i) => (
          <Reveal as="li" key={place.city} delay={i * 80} className="rounded-xl border border-line bg-white p-6 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-ink">{place.role}</p>
            <h3 className="mt-4 flex items-center gap-2 text-2xl font-semibold">
              <MapPin size={20} strokeWidth={1.75} className="text-muted" aria-hidden="true" />
              {place.city}
            </h3>
            <p className="mt-3 text-muted">{place.text}</p>
            <p className="mt-6 flex items-center gap-2 border-t border-line pt-5 text-sm text-muted">
              <Clock size={16} strokeWidth={1.75} aria-hidden="true" />
              {place.timezone}
            </p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
