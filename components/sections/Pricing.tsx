import Link from "next/link";
import { Plus } from "lucide-react";
import { Eyebrow, Section, SectionHeading, WithPlaceholders, buttonStyles } from "../ui";
import { Reveal } from "../Reveal";
import { shown, site } from "@/content/site";

/** Prices, the terms that come with them, and the few questions left over. One section. */
export function Pricing({ tone = "page" }: { tone?: "page" | "alt" }) {
  const { pricing, terms, faq, cta } = site;
  const visibleTerms = terms.items.filter((t) => shown(t.text));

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

      <div className={`mt-12 grid gap-10 ${visibleTerms.length ? "lg:grid-cols-2" : ""}`}>
        {visibleTerms.length > 0 && (
          <Reveal>
            <h3 className="text-xl font-semibold">{terms.heading}</h3>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {visibleTerms.map((item) => (
                <div key={item.title} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-medium">{item.title}</dt>
                  <dd className="text-muted">
                    <WithPlaceholders text={item.text} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
        <Reveal delay={80}>
          <h3 id="faq" className="text-xl font-semibold">{faq.heading}</h3>
          <div className="mt-4 divide-y divide-line border-y border-line">
            {faq.items.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-medium [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Plus
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="shrink-0 text-muted transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="pb-4 pr-10 text-muted">
                  <WithPlaceholders text={item.answer} />
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
