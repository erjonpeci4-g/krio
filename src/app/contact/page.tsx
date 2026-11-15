import type { Metadata } from "next";
import { User } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactLinks } from "@/components/contact/ContactLinks";
import { PageIntro } from "@/components/layout/PageParts";
import { Section, WithPlaceholders } from "@/components/ui";
import { site } from "@/content";
import { shown } from "@/lib/placeholders";

export const metadata: Metadata = {
  title: "Contact",
  description: site.contactPage.seoDescription,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { contactSection, contactPage } = site;
  const person = contactPage.firstContact;
  const photo = site.team.members.find((m) => m.name === person.name)?.photo;

  return (
    <>
      <PageIntro eyebrow="Contact" title={contactSection.heading} lead={contactSection.line}>
        <div className="mt-10 flex flex-wrap items-start gap-x-16 gap-y-8">
          {shown(person.name) && (
            <div className="flex items-center gap-4">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photo}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span
                  className="bg-alt text-muted inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                  aria-hidden="true"
                >
                  <User size={20} strokeWidth={1.75} />
                </span>
              )}
              <div>
                <p className="text-muted text-xs font-medium tracking-[0.18em] uppercase">{person.label}</p>
                <p className="mt-1 font-semibold">
                  <WithPlaceholders text={person.name} />, <span className="text-muted font-normal">{person.role}</span>
                </p>
                {shown(person.reply) && (
                  <p className="text-muted text-sm">
                    <WithPlaceholders text={person.reply} />
                  </p>
                )}
              </div>
            </div>
          )}
          <ContactLinks />
        </div>
      </PageIntro>
      <Section tone="alt" labelledBy="form-heading">
        <h2 id="form-heading" className="sr-only">
          Send us a message
        </h2>
        <ContactForm />
      </Section>
    </>
  );
}
