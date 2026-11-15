import type { Metadata } from "next";
import { CtaBand, PageIntro } from "@/components/layout/PageParts";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui";
import { Locations } from "@/components/sections/Locations";
import { Team } from "@/components/sections/Team";
import { site } from "@/content";

export const metadata: Metadata = {
  title: "About",
  description: site.about.seoDescription,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { about } = site;
  return (
    <>
      <PageIntro eyebrow="About" title={about.heading} lead={about.lead} />

      <Section tone="alt" labelledBy="name-heading">
        <div className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <h2 id="name-heading" className="text-3xl font-semibold sm:text-4xl">
              {about.nameStory.title}
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-xl leading-relaxed">{about.nameStory.text}</p>
          </Reveal>
        </div>
      </Section>

      <Section labelledBy="principles-heading">
        <Reveal>
          <h2 id="principles-heading" className="text-3xl font-semibold sm:text-4xl">
            {about.principles.title}
          </h2>
        </Reveal>
        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {about.principles.items.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="border-ink border-t pt-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-muted mt-2">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Locations tone="alt" />
      <Team tone="page" />
      <CtaBand />
    </>
  );
}
