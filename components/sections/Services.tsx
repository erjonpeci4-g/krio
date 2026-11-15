import { Section, SectionHeading } from "../ui";
import { Reveal } from "../Reveal";
import { ServiceTabs } from "./ServiceTabs";
import { site } from "@/content/site";

export function Services() {
  const { services } = site;
  const [first, ...rest] = services.closing.split(". ");
  return (
    <Section id="services" tone="alt" labelledBy="services-heading">
      <Reveal>
        <SectionHeading id="services-heading">{services.heading}</SectionHeading>
      </Reveal>
      <div className="mt-8">
        <ServiceTabs />
      </div>
      <p className="mt-8 text-lg">
        {first}. <span className="text-muted">{rest.join(". ")}</span>
      </p>
    </Section>
  );
}
