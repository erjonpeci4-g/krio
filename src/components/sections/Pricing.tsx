import { Section, SectionHeading, WithPlaceholders } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { site } from "@/content";
import { shown } from "@/lib/placeholders";

/** Three ways to work with Krio (project, care plan, dedicated team), then one honest note on prices. */
export function Pricing({ tone = "page" }: { tone?: "page" | "alt" }) {
  const { pricing } = site;

  return (
    <Section id="pricing" tone={tone} labelledBy="pricing-heading">
      <Reveal>
        <SectionHeading id="pricing-heading">{pricing.heading}</SectionHeading>
        <p className="text-muted mt-3 max-w-2xl text-lg">{pricing.line}</p>
      </Reveal>

      <div className="mt-6">
        <PricingPlans />
      </div>
      {shown(pricing.note) && (
        <p className="text-muted mt-4 text-sm">
          <WithPlaceholders text={pricing.note} />
        </p>
      )}
    </Section>
  );
}
