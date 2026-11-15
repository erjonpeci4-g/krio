import { Eyebrow, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactLinks } from "@/components/contact/ContactLinks";
import { site } from "@/content";

export function Contact({ tone = "page" }: { tone?: "page" | "alt" }) {
  const { contactSection } = site;
  return (
    <Section id="contact" tone={tone} labelledBy="contact-heading">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <SectionHeading id="contact-heading">{contactSection.heading}</SectionHeading>
          <p className="text-muted mt-5 max-w-xl text-lg">{contactSection.line}</p>
        </Reveal>
        <Reveal delay={80}>
          <ContactLinks />
        </Reveal>
      </div>
      <div className="mt-10">
        <ContactForm />
      </div>
    </Section>
  );
}
