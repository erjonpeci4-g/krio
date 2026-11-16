import Link from "next/link";
import { Check } from "lucide-react";
import { Eyebrow, Section, SectionHeading, WithPlaceholders, buttonStyles } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { site } from "@/content";
import { shown } from "@/lib/placeholders";

/** Three ways to work with Krio (project, care plan, dedicated team), then what a project covers and the reassurances. */
export function Pricing({ tone = "page" }: { tone?: "page" | "alt" }) {
  const { pricing, cta } = site;

  return (
    <Section id="pricing" tone={tone} labelledBy="pricing-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <Eyebrow>Pricing</Eyebrow>
          <SectionHeading id="pricing-heading">{pricing.heading}</SectionHeading>
          <p className="text-muted mt-5 max-w-2xl text-lg">{pricing.line}</p>
        </Reveal>
        <Link href={cta.href} className={`${buttonStyles.primary} hidden sm:inline-flex`}>
          {cta.label}
        </Link>
      </div>

      <div className="mt-8">
        <PricingPlans />
      </div>
      <p className="mt-6 hidden font-medium sm:block">{pricing.scope}</p>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
        {pricing.reassurance.map((item) => (
          <li key={item} className="flex items-center gap-2 font-medium">
            <Check size={18} strokeWidth={2.25} className="text-accent-ink" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      {shown(pricing.note) && (
        <p className="text-muted mt-4 text-sm">
          <WithPlaceholders text={pricing.note} />
        </p>
      )}
    </Section>
  );
}
