import { Eyebrow, Section, SectionHeading, WithPlaceholders } from "../ui";
import { Reveal } from "../Reveal";
import { site } from "@/content/site";

export function Terms({ tone = "alt" }: { tone?: "page" | "alt" }) {
  const { terms } = site;
  return (
    <Section id="terms" tone={tone} labelledBy="terms-heading">
      <Reveal>
        <Eyebrow>Working with us</Eyebrow>
        <SectionHeading id="terms-heading">{terms.heading}</SectionHeading>
        <p className="mt-5 max-w-2xl text-lg text-muted">{terms.line}</p>
      </Reveal>
      <dl className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {terms.items.map((item, i) => (
          <Reveal key={item.title} delay={(i % 3) * 80} className="bg-white p-6 sm:p-7">
            <dt className="text-lg font-semibold">{item.title}</dt>
            <dd className="mt-2 text-muted">
              <WithPlaceholders text={item.text} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
