import type { Metadata } from "next";
import { CalendarDays, Check, Mail, Phone, User } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageIntro } from "@/components/PageParts";
import { Section, WithPlaceholders, buttonStyles } from "@/components/ui";
import { isPlaceholder, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: site.contactPage.seoDescription,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { contactSection, contactPage, contact } = site;
  const person = contactPage.firstContact;

  return (
    <>
      <PageIntro eyebrow="Contact" title={contactSection.heading} lead={contactSection.line} />
      <Section tone="alt" labelledBy="form-heading">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 id="form-heading" className="sr-only">Send us a message</h2>
            <ContactForm />
          </div>

          <aside className="space-y-6">
            <div className="rounded-xl border border-line bg-white p-6">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{person.label}</p>
              <div className="mt-4 flex items-center gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-alt text-muted" aria-hidden="true">
                  <User size={20} strokeWidth={1.75} />
                </span>
                <div>
                  <p className="font-semibold"><WithPlaceholders text={person.name} /></p>
                  <p className="text-sm text-muted">{person.role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted"><WithPlaceholders text={person.reply} /></p>

              <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
                <li className="flex items-center gap-3">
                  <Mail size={18} strokeWidth={1.75} className="text-accent-ink" aria-hidden="true" />
                  {isPlaceholder(contact.email) ? (
                    <WithPlaceholders text={contact.email} />
                  ) : (
                    <a href={`mailto:${contact.email}`} className="hover:text-accent-ink">{contact.email}</a>
                  )}
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} strokeWidth={1.75} className="text-accent-ink" aria-hidden="true" />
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
                    <CalendarDays size={18} strokeWidth={1.75} aria-hidden="true" />
                    <WithPlaceholders text={contact.calendarUrl} />
                  </p>
                ) : (
                  <a href={contact.calendarUrl} target="_blank" rel="noopener noreferrer" className={`${buttonStyles.secondary} w-full`}>
                    <CalendarDays size={18} strokeWidth={1.75} aria-hidden="true" />
                    Pick a time on our calendar
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-line bg-white p-6">
              <h3 className="font-semibold">{contactPage.whatToInclude.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {contactPage.whatToInclude.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
