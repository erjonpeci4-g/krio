import Link from "next/link";
import { ArrowRight, MapPin, Moon, Phone, ReceiptText } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "../ui";
import { Reveal } from "../Reveal";
import { LiveClock } from "../motion/LiveClock";
import { site } from "@/content/site";

const icons = { moon: Moon, phone: Phone, receipt: ReceiptText };

/** Why Krio, with the live Pristina / New Jersey clocks that prove the overnight point. */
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
          <ul className="mt-10 space-y-6">
            {why.reasons.map((reason, i) => {
              const Icon = icons[reason.icon];
              return (
                <Reveal as="li" key={reason.title} delay={i * 80} className="flex gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-ink">
                    <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{reason.title}</h3>
                    <p className="mt-1 text-muted">{reason.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
          <Reveal delay={240}>
            <Link href="/about#team" className="group mt-8 inline-flex items-center gap-1.5 font-medium text-accent-ink">
              Meet the team
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={120} className="self-center">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {locationsSection.places.map((place) => (
              <li key={place.city} className="rounded-xl border border-line bg-white p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 font-semibold">
                    <MapPin size={16} strokeWidth={1.75} className="text-muted" aria-hidden="true" />
                    {place.city}
                  </p>
                  <span className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent-ink">{place.role}</span>
                </div>
                <div className="mt-4">
                  <LiveClock tz={place.tz} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{locationsSection.line}</p>
        </Reveal>
      </div>
    </Section>
  );
}
