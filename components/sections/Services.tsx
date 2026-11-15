import { Eyebrow, Section, SectionHeading } from "../ui";
import { Reveal } from "../Reveal";
import { ServiceTabs } from "./ServiceTabs";
import { site } from "@/content/site";

export function Services() {
  const { services } = site;
  const [first, ...rest] = services.closing.split(". ");
  return (
    <Section id="services" tone="alt" labelledBy="services-heading">
      <Reveal>
        <Eyebrow>{services.heading}</Eyebrow>
        <SectionHeading id="services-heading">{services.intro}</SectionHeading>
      </Reveal>
      <Reveal className="mt-10">
        <ServiceTabs />
      </Reveal>
      <p className="mt-8 text-lg">
        {first}. <span className="text-muted">{rest.join(". ")}</span>
      </p>
    </Section>
  );
}
