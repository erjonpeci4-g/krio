import { Eyebrow, Section, SectionHeading, WithPlaceholders } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { Stage } from "@/components/motion/Stage";
import { d } from "@/lib/anim";
import { site } from "@/content";
import { shown } from "@/lib/placeholders";

/**
 * The four steps in one row (a column on phones). A blue line fills from step 1 to step 4
 * as the row scrolls into view, and each number pops in when the line reaches it.
 */
export function Process() {
  const { process } = site;
  const STEP = 350;

  return (
    <Section id="process" tone="alt" labelledBy="process-heading">
      <Reveal>
        <Eyebrow>How it works</Eyebrow>
        <SectionHeading id="process-heading">{process.heading}</SectionHeading>
      </Reveal>

      <Stage as="ol" className="relative mt-8 grid gap-6 md:mt-10 md:grid-cols-4">
        {/* Track and fill: across the top on wide screens, down the left on phones. */}
        <span
          aria-hidden="true"
          className="bg-line-strong absolute top-4 bottom-4 left-4 w-px md:top-4 md:right-[calc(25%-1rem)] md:bottom-auto md:left-4 md:h-px md:w-auto"
        />
        <span
          aria-hidden="true"
          className="m-grow-y bg-accent absolute top-4 bottom-4 left-4 w-px md:hidden"
          style={d(150, { animationDuration: "1200ms", transformOrigin: "top" })}
        />
        <span
          aria-hidden="true"
          className="m-grow-x bg-accent absolute top-4 right-[calc(25%-1rem)] left-4 hidden h-px md:block"
          style={d(150, { animationDuration: "1200ms" })}
        />

        {process.steps.map((step, i) => (
          <li key={step.title} className="relative pl-12 md:pt-12 md:pl-0">
            <span
              className="m-pop border-accent text-accent-ink absolute top-0 left-0 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 bg-white text-sm font-semibold"
              style={d(150 + i * STEP)}
            >
              {i + 1}
            </span>
            <div className="m-rise" style={d(250 + i * STEP)}>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-muted mt-1">{step.text}</p>
              {step.note && shown(step.note) && (
                <p className="text-muted mt-2 hidden text-sm md:block">
                  <WithPlaceholders text={step.note} />
                </p>
              )}
            </div>
          </li>
        ))}
      </Stage>
    </Section>
  );
}
