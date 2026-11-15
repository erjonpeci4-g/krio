import Link from "next/link";
import { Check } from "lucide-react";
import { Eyebrow, Section, SectionHeading, WithPlaceholders, buttonStyles } from "../ui";
import { Reveal } from "../Reveal";
import { shown, site } from "@/content/site";

/** Starting prices, shown as "From" amounts, with a row of reassurances under them. */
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

      <ul className="mt-8 -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 md:grid-cols-2 lg:grid-cols-4">
        {pricing.packages.map((pkg, i) => (
          <li key={pkg.name} className="flex w-[72%] shrink-0 snap-start flex-col rounded-xl border border-line bg-white p-5 sm:p-6 md:w-auto">
            <h3 className="font-semibold leading-snug">{pkg.name}</h3>
            {pkg.price.startsWith("From ") ? (
              <p className="mt-3">
                <span className="block text-xs font-medium uppercase tracking-[0.14em] text-muted">From</span>
                <span className="font-display text-2xl font-semibold tracking-tight">{pkg.price.slice(5)}</span>
              </p>
            ) : (
              <p className="mt-3">
                <span className="block text-xs font-medium uppercase tracking-[0.14em] text-muted">Price</span>
                <span className="font-display text-xl font-semibold tracking-tight">{pkg.price}</span>
              </p>
            )}
            <p className="mt-3 text-sm leading-relaxed text-muted">{pkg.includes}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
        {pricing.reassurance.map((item) => (
          <li key={item} className="flex items-center gap-2 font-medium">
            <Check size={18} strokeWidth={2.25} className="text-accent-ink" aria-hidden="true" />
            {item}
          </li>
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
