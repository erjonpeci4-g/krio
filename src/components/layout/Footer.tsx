import Link from "next/link";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { WithPlaceholders } from "@/components/ui";
import { site } from "@/content";
import { isPlaceholder, shown } from "@/lib/placeholders";

const heading = "mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-ink";
// Each column is boxed off by a line on its left (on wide screens) so it's clear what belongs together.
const column = "shrink-0 border-l border-line pl-6 text-sm sm:pl-10";

/** LinkedIn's "in" mark (Simple Icons, CC0). */
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="#0A66C2">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

const action = "inline-flex items-center gap-2 font-medium text-accent-ink hover:underline";

export function Footer() {
  const { email, phone, linkedinUrl } = site.contact;
  const year = new Date().getFullYear();

  return (
    <footer className="border-line border-t bg-white">
      <div className="mx-auto flex w-full max-w-[1376px] items-start justify-between gap-6 px-4 py-10 sm:px-6 lg:px-12">
        <div>
          <Logo size={28} />
          <p className="text-muted mt-2 text-[11px] font-medium tracking-[0.16em] uppercase">{site.tagline}</p>
          <p className="text-muted mt-4 flex items-center gap-1.5 text-sm">
            <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
            {site.locations}
          </p>
        </div>

        <div className={column}>
          <h2 className={heading}>Get in touch</h2>
          <ul className="space-y-3">
            <li>
              <Link className={action} href="/contact">
                <MessageSquare size={16} strokeWidth={2} aria-hidden="true" />
                Send us a message
              </Link>
            </li>
            {shown(linkedinUrl) && (
              <li>
                {isPlaceholder(linkedinUrl) ? (
                  <span className="inline-flex items-center gap-2">
                    <LinkedInIcon /> <WithPlaceholders text={linkedinUrl} />
                  </span>
                ) : (
                  <a className={action} href={linkedinUrl} rel="noopener noreferrer" target="_blank">
                    <LinkedInIcon />
                    Follow us on LinkedIn
                  </a>
                )}
              </li>
            )}
            {shown(email) && (
              <li className="text-muted flex items-center gap-2">
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                {isPlaceholder(email) ? (
                  <WithPlaceholders text={email} />
                ) : (
                  <a className="hover:text-ink" href={`mailto:${email}`}>
                    {email}
                  </a>
                )}
              </li>
            )}
            {shown(phone) && (
              <li className="text-muted flex items-center gap-2">
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
                {isPlaceholder(phone) ? (
                  <WithPlaceholders text={phone} />
                ) : (
                  <a className="hover:text-ink" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
                    {phone}
                  </a>
                )}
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
