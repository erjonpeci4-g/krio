import { CalendarDays, Mail, Phone } from "lucide-react";
import { Eyebrow, Section, SectionHeading, WithPlaceholders, buttonStyles } from "../ui";
import { Reveal } from "../Reveal";
import { ContactForm } from "../ContactForm";
import { isPlaceholder, site } from "@/content/site";

export function Contact() {
  const { contactSection, contact } = site;
  return (
    <Section id="contact" labelledBy="contact-heading">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <SectionHeading id="contact-heading">{contactSection.heading}</SectionHeading>
          <p className="mt-5 max-w-xl text-lg text-muted">{contactSection.line}</p>
        </Reveal>

        <Reveal delay={80}>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <Mail size={20} strokeWidth={1.75} className="text-accent-ink" aria-hidden="true" />
              {isPlaceholder(contact.email) ? (
                <WithPlaceholders text={contact.email} />
              ) : (
                <a href={`mailto:${contact.email}`} className="hover:text-accent-ink">{contact.email}</a>
              )}
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} strokeWidth={1.75} className="text-accent-ink" aria-hidden="true" />
              {isPlaceholder(contact.phone) ? (
                <WithPlaceholders text={contact.phone} />
              ) : (
                <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="hover:text-accent-ink">{contact.phone}</a>
              )}
            </li>
          </ul>

          <div className="mt-6">
            {isPlaceholder(contact.calendarUrl) ? (
              <p className="flex items-center gap-3 text-sm text-muted">
                <CalendarDays size={20} strokeWidth={1.75} aria-hidden="true" />
                <WithPlaceholders text={contact.calendarUrl} />
              </p>
            ) : (
              <a href={contact.calendarUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
                <CalendarDays size={18} strokeWidth={1.75} aria-hidden="true" />
                Pick a time on our calendar
              </a>
            )}
          </div>
        </Reveal>
      </div>

      <div className="mt-12">
        <ContactForm />
      </div>
    </Section>
  );
}
