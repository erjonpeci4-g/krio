import Link from "next/link";
import { ContactItem } from "@/components/contact/ContactItem";
import { Logo } from "@/components/brand/Logo";
import { WithPlaceholders } from "@/components/ui";
import { site } from "@/content";
import { shown } from "@/lib/placeholders";

const heading = "mb-4 font-sans text-sm font-semibold text-ink";
// Each column is boxed off by a line on its left (on wide screens) so it's clear what belongs together.
const column = "shrink-0 border-l border-line pl-6 text-sm sm:pl-10";

export function Footer() {
  const { email, phone, linkedinUrl } = site.contact;
  const year = new Date().getFullYear();

  return (
    <footer className="border-line bg-page border-t">
      <div className="mx-auto flex w-full max-w-[1376px] items-start justify-between gap-6 px-4 py-10 sm:px-6 lg:px-12">
        <div>
          <Logo size={28} />
          <p className="text-muted mt-2 text-sm">{site.tagline}</p>
          <p className="text-muted mt-4 flex items-center gap-1.5 text-sm">{site.locations}</p>
        </div>

        <div className={column}>
          <h2 className={heading}>Get in touch</h2>
          <ul className="space-y-3">
            <li>
              <ContactItem kind="message" value="/contact" text="Send us a message" small />
            </li>
            {shown(email) && (
              <li>
                <ContactItem kind="email" value={email} small />
              </li>
            )}
            {shown(phone) && (
              <li>
                <ContactItem kind="phone" value={phone} small />
              </li>
            )}
            {shown(linkedinUrl) && (
              <li>
                <ContactItem kind="linkedin" value={linkedinUrl} text="Follow Krio" small />
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-line border-t">
        <div className="text-muted mx-auto flex w-full max-w-[1376px] flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs sm:px-6 lg:px-12">
          <p>
            © {year} <WithPlaceholders text={site.legalEntity} fallback={site.name} />. All rights reserved.
          </p>
          <Link className="hover:text-ink" href="/privacy">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
