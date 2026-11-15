import { Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceAccordion } from "@/components/sections/ServiceAccordion";
import { site } from "@/content";

export function Services() {
  const { services } = site;
  const [first, ...rest] = services.closing.split(". ");
  return (
    <Section id="services" tone="alt" labelledBy="services-heading">
      <Reveal>
        <SectionHeading id="services-heading">{services.heading}</SectionHeading>
      </Reveal>
      <div className="mt-8">
        <ServiceAccordion />
      </div>
      <p className="mt-8 text-lg">
        {first}. <span className="text-muted">{rest.join(". ")}</span>
      </p>
    </Section>
  );
}
