import { Eyebrow, Section, SectionHeading, WithPlaceholders } from "../ui";
import { Reveal } from "../Reveal";
import { Stage } from "../motion/Stage";
import { d } from "@/lib/anim";
import { shown, site } from "@/content/site";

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
        <span aria-hidden="true" className="absolute left-4 top-4 bottom-4 w-px bg-line-strong md:bottom-auto md:left-4 md:right-[calc(25%-1rem)] md:top-4 md:h-px md:w-auto" />
        <span
          aria-hidden="true"
          className="m-grow-y absolute left-4 top-4 bottom-4 w-px bg-accent md:hidden"
          style={d(150, { animationDuration: "1200ms", transformOrigin: "top" })}
        />
        <span
          aria-hidden="true"
          className="m-grow-x absolute left-4 right-[calc(25%-1rem)] top-4 hidden h-px bg-accent md:block"
          style={d(150, { animationDuration: "1200ms" })}
        />

        {process.steps.map((step, i) => (
          <li key={step.title} className="relative pl-12 md:pl-0 md:pt-12">
            <span
              className="m-pop absolute left-0 top-0 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent bg-white text-sm font-semibold text-accent-ink"
              style={d(150 + i * STEP)}
            >
              {i + 1}
            </span>
            <div className="m-rise" style={d(250 + i * STEP)}>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-muted">{step.text}</p>
              {step.note && shown(step.note) && (
                <p className="mt-2 hidden text-sm text-muted md:block">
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
