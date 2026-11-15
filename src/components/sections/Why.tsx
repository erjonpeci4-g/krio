import { MapPin, Moon, Phone, ReceiptText } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { LiveClock } from "@/components/motion/LiveClock";
import { site } from "@/content";

const icons = { moon: Moon, phone: Phone, receipt: ReceiptText };

/** Why Krio, with the live Kosovo / Pennsylvania clocks that prove the overnight point. */
export function Why({ tone = "page" }: { tone?: "page" | "alt" }) {
  const { why, locationsSection } = site;
  return (
    <Section id="why" tone={tone} labelledBy="why-heading">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow>Why Krio</Eyebrow>
            <SectionHeading id="why-heading">{why.heading}</SectionHeading>
          </Reveal>
          <ul className="mt-8 space-y-6">
            {why.reasons.map((reason, i) => {
              const Icon = icons[reason.icon];
              return (
                <Reveal as="li" key={reason.title} delay={i * 80} className="flex gap-4">
                  <span className="bg-accent-soft text-accent-ink inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
                    <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{reason.title}</h3>
                    <p className="text-muted mt-1">{reason.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>

        <Reveal delay={120} className="self-center">
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-1">
            {locationsSection.places.map((place) => (
              <li key={place.city} className="border-line rounded-xl border bg-white p-4 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-1.5 text-sm font-semibold sm:gap-2 sm:text-base">
                    <MapPin size={16} strokeWidth={1.75} className="text-muted" aria-hidden="true" />
                    {place.city}
                  </p>
                  <span className="bg-accent-soft text-accent-ink hidden rounded-md px-2 py-0.5 text-xs font-medium sm:inline">
                    {place.role}
                  </span>
                </div>
                <div className="mt-4">
                  <LiveClock tz={place.tz} />
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
