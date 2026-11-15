import Link from "next/link";
import { ArrowRight, Code2, Sparkles } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "../ui";
import { Reveal } from "../Reveal";
import { ServiceTabs } from "./ServiceTabs";
import { site } from "@/content/site";

const icons = { code: Code2, sparkles: Sparkles };

export function Services() {
  const { services } = site;
  return (
    <Section id="services" tone="alt" labelledBy="services-heading">
      <Reveal>
        <Eyebrow>{services.heading}</Eyebrow>
        <SectionHeading id="services-heading">{services.intro}</SectionHeading>
      </Reveal>

      <Reveal className="mt-14">
        <ServiceTabs />
      </Reveal>

      <h3 className="mt-20 text-2xl font-semibold">Everything we build</h3>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {services.groups.map((group, gi) => {
          const Icon = icons[group.icon];
          return (
            <Reveal key={group.title} delay={gi * 80} className="rounded-xl border border-line bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-accent-ink">
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="text-xl font-semibold">{group.title}</h3>
              </div>
              <ul className="mt-6 divide-y divide-line">
                {group.items.map((item) => (
                  <li key={item.title}>
                    <Link
                      href={`/services/${item.page}`}
                      className="group grid gap-1 py-4 sm:grid-cols-[11rem_1fr_auto] sm:gap-6"
                    >
                      <span className="font-medium group-hover:text-accent-ink">{item.title}</span>
                      <span className="text-muted">{item.text}</span>
                      <ArrowRight
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="hidden self-center text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent-ink sm:block"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-10">
        <p className="text-lg">
          {services.closing.split(". ")[0]}.{" "}
          <span className="text-muted">{services.closing.split(". ").slice(1).join(". ")}</span>
        </p>
      </Reveal>
    </Section>
  );
}
