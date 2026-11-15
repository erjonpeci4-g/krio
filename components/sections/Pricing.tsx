import Link from "next/link";
import { Eyebrow, Section, SectionHeading, WithPlaceholders, buttonStyles } from "../ui";
import { Reveal } from "../Reveal";
import { site } from "@/content/site";

export function Pricing({ tone = "page" }: { tone?: "page" | "alt" }) {
  const { pricing, cta } = site;
  return (
    <Section id="pricing" tone={tone} labelledBy="pricing-heading">
      <Reveal>
        <Eyebrow>Pricing</Eyebrow>
        <SectionHeading id="pricing-heading">{pricing.heading}</SectionHeading>
        <p className="mt-5 max-w-2xl text-lg text-muted">{pricing.line}</p>
      </Reveal>

      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pricing.packages.map((pkg, i) => (
          <Reveal
            as="li"
            key={pkg.name}
            delay={i * 80}
            className="flex flex-col rounded-xl border border-line bg-white p-6"
          >
            <h3 className="text-lg font-semibold leading-snug">{pkg.name}</h3>
            <p className="mt-4 font-display text-2xl font-semibold tracking-tight">{pkg.price}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{pkg.includes}</p>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-6">
        <p className="text-sm text-muted">
          <WithPlaceholders text={pricing.note} />
        </p>
        <Link href={cta.href} className={buttonStyles.primary}>
          {cta.label}
        </Link>
      </Reveal>
    </Section>
  );
}
