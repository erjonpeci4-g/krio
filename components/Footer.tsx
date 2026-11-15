import Link from "next/link";
import { Logo } from "./Logo";
import { WithPlaceholders } from "./ui";
import { isPlaceholder, site } from "@/content/site";

export function Footer() {
  const { email, phone, linkedinUrl } = site.contact;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo size={30} />
          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.28em] text-muted">{site.tagline}</p>
          <p className="mt-6 text-sm text-muted">{site.locations}</p>
        </div>

        <div className="text-sm">
          <h2 className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted">Contact</h2>
          <ul className="space-y-2">
            <li>
              {isPlaceholder(email) ? (
                <WithPlaceholders text={email} />
              ) : (
                <a className="hover:text-accent-ink" href={`mailto:${email}`}>{email}</a>
              )}
            </li>
            <li>
              {isPlaceholder(phone) ? (
                <WithPlaceholders text={phone} />
              ) : (
                <a className="hover:text-accent-ink" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
              )}
            </li>
          </ul>
        </div>

        <div className="text-sm">
          <h2 className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted">Company</h2>
          <ul className="space-y-2">
            <li>
              {isPlaceholder(linkedinUrl) ? (
                <>LinkedIn <WithPlaceholders text={linkedinUrl} /></>
              ) : (
                <a className="hover:text-accent-ink" href={linkedinUrl} rel="noopener noreferrer" target="_blank">
                  LinkedIn
                </a>
              )}
            </li>
            <li>
              <Link className="hover:text-accent-ink" href="/privacy">Privacy policy</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-6xl px-4 py-6 text-xs text-muted sm:px-6">
          © {year} <WithPlaceholders text={site.legalEntity} />. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
