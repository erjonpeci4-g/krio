import { Plus } from "lucide-react";
import { Eyebrow, Section, SectionHeading, WithPlaceholders } from "../ui";
import { Reveal } from "../Reveal";
import { site } from "@/content/site";

export function Faq() {
  const { faq } = site;
  return (
    <Section id="faq" tone="alt" labelledBy="faq-heading">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <SectionHeading id="faq-heading">{faq.heading}</SectionHeading>
        </Reveal>
        <Reveal>
          <div className="divide-y divide-line border-y border-line">
            {faq.items.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Plus
                    size={20}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="shrink-0 text-muted transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="pb-6 pr-10 text-muted">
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
