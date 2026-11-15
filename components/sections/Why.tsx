import { Moon, Phone, ReceiptText } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "../ui";
import { Reveal } from "../Reveal";
import { site } from "@/content/site";

const icons = { moon: Moon, phone: Phone, receipt: ReceiptText };

export function Why() {
  const { why } = site;
  return (
    <Section id="why" labelledBy="why-heading">
      <Reveal>
        <Eyebrow>Why Krio</Eyebrow>
        <SectionHeading id="why-heading">{why.heading}</SectionHeading>
      </Reveal>

      <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        {why.reasons.map((reason, i) => {
          const Icon = icons[reason.icon];
          return (
            <Reveal as="li" key={reason.title} delay={i * 80} className="border-t border-ink pt-6">
              <Icon size={22} strokeWidth={1.75} className="text-accent-ink" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">{reason.title}</h3>
              <p className="mt-2 text-muted">{reason.text}</p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
