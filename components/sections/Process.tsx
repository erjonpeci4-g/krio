import { Eyebrow, Section, SectionHeading, WithPlaceholders } from "../ui";
import { Reveal } from "../Reveal";
import { site } from "@/content/site";

export function Process() {
  const { process } = site;
  return (
    <Section id="process" tone="alt" labelledBy="process-heading">
      <Reveal>
        <Eyebrow>How it works</Eyebrow>
        <SectionHeading id="process-heading">{process.heading}</SectionHeading>
      </Reveal>

      <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {process.steps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 80} className="flex flex-col bg-white p-6 sm:p-7">
            <span className="font-display text-sm font-medium text-accent-ink">0{i + 1}</span>
            <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 text-muted">{step.text}</p>
            {step.note && (
              <p className="mt-3 text-sm text-muted">
                <WithPlaceholders text={step.note} />
              </p>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
