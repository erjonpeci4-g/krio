import Link from "next/link";
import { Check } from "lucide-react";
import { Eyebrow, Section, SectionHeading, WithPlaceholders, buttonStyles } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/content";
import { shown } from "@/lib/placeholders";

/** Starting prices, shown as "From" amounts, with a row of reassurances under them. */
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
        <Link href={cta.href} className={buttonStyles.primary}>
          {cta.label}
        </Link>
      </div>

      <ul className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
        {pricing.packages.map((pkg) => (
          <li
            key={pkg.name}
            className="border-line flex w-[72%] shrink-0 snap-start flex-col rounded-xl border bg-white p-5 sm:p-6 md:w-auto"
          >
            <h3 className="leading-snug font-semibold">{pkg.name}</h3>
            {pkg.price.startsWith("From ") ? (
              <p className="mt-3">
                <span className="text-muted block text-xs font-medium tracking-[0.14em] uppercase">From</span>
                <span className="font-display text-2xl font-semibold tracking-tight">{pkg.price.slice(5)}</span>
              </p>
            ) : (
              <p className="mt-3">
                <span className="text-muted block text-xs font-medium tracking-[0.14em] uppercase">Price</span>
                <span className="font-display text-xl font-semibold tracking-tight">{pkg.price}</span>
              </p>
            )}
            <p className="text-muted mt-3 text-sm leading-relaxed">{pkg.includes}</p>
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
        <p className="text-muted mt-4 text-sm">
          <WithPlaceholders text={pricing.note} />
        </p>
      )}
    </Section>
  );
}
