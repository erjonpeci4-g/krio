import Link from "next/link";
import { Eyebrow, Section, SectionHeading, WithPlaceholders, buttonStyles } from "../ui";
import { Reveal } from "../Reveal";
import { shown, site } from "@/content/site";

/** Starting prices. */
export function Pricing({ tone = "page" }: { tone?: "page" | "alt" }) {
  const { pricing, cta } = site;

  return (
    <Section id="pricing" tone={tone} labelledBy="pricing-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <Eyebrow>Pricing</Eyebrow>
          <SectionHeading id="pricing-heading">{pricing.heading}</SectionHeading>
          <p className="mt-5 max-w-2xl text-lg text-muted">{pricing.line}</p>
        </Reveal>
        <Link href={cta.href} className={buttonStyles.primary}>
          {cta.label}
        </Link>
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pricing.packages.map((pkg, i) => (
          <Reveal as="li" key={pkg.name} delay={i * 80} className="flex flex-col rounded-xl border border-line bg-white p-6">
            <h3 className="font-semibold leading-snug">{pkg.name}</h3>
            <p className="mt-3 font-display text-2xl font-semibold tracking-tight">{pkg.price}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{pkg.includes}</p>
          </Reveal>
        ))}
      </ul>
      {shown(pricing.note) && (
        <p className="mt-4 text-sm text-muted">
          <WithPlaceholders text={pricing.note} />
        </p>
      )}

    </Section>
  );
}
