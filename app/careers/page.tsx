import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PageIntro } from "@/components/PageParts";
import { Section, WithPlaceholders } from "@/components/ui";
import Link from "next/link";
import { isPlaceholder, shown, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers",
  description: site.careers.seoDescription,
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  const { careers, contact } = site;
  return (
    <>
      <PageIntro eyebrow="Careers" title={careers.heading} lead={careers.lead} />
      <Section tone="alt" labelledBy="roles-heading">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
            <h2 id="roles-heading" className="text-2xl font-semibold">{careers.openRolesTitle}</h2>
            <p className="mt-3 text-muted">
              {shown(careers.openRoles) ? <WithPlaceholders text={careers.openRoles} /> : careers.noOpenRoles}
            </p>
          </div>
          <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-semibold">{careers.applyTitle}</h2>
            <p className="mt-3 text-muted">{careers.apply}</p>
            <p className="mt-4 flex items-center gap-2 font-medium">
              <Mail size={18} strokeWidth={1.75} className="text-accent-ink" aria-hidden="true" />
              {!shown(contact.email) ? (
                <Link href="/contact" className="hover:text-accent-ink">Send us a message</Link>
              ) : isPlaceholder(contact.email) ? (
                <WithPlaceholders text={contact.email} />
              ) : (
                <a href={`mailto:${contact.email}?subject=Application`} className="hover:text-accent-ink">{contact.email}</a>
              )}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
