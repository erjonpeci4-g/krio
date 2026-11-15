import Link from "next/link";
import { Logo } from "./Logo";
import { WithPlaceholders } from "./ui";
import { isPlaceholder, servicePages, shown, site } from "@/content/site";

const heading = "mb-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-muted";
const link = "hover:text-accent-ink";

export function Footer() {
  const { email, phone, linkedinUrl } = site.contact;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid w-full max-w-[1376px] gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:px-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo size={30} />
          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.28em] text-muted">{site.tagline}</p>
          <p className="mt-6 text-sm text-muted">{site.locations}</p>
        </div>

        <div className="text-sm">
          <h2 className={heading}>Services</h2>
          <ul className="space-y-2">
            {servicePages.map((s) => (
              <li key={s.slug}>
                <Link className={link} href={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-sm">
          <h2 className={heading}>Company</h2>
          <ul className="space-y-2">
            <li><Link className={link} href="/about">About</Link></li>
            <li><Link className={link} href="/about#team">Team</Link></li>
            <li><Link className={link} href="/careers">Careers</Link></li>
            <li><Link className={link} href="/contact">Contact</Link></li>
            <li><Link className={link} href="/privacy">Privacy policy</Link></li>
          </ul>
        </div>

        <div className="text-sm">
          <h2 className={heading}>Contact</h2>
          <ul className="space-y-2">
            {shown(email) && (
              <li>
                {isPlaceholder(email) ? <WithPlaceholders text={email} /> : <a className={link} href={`mailto:${email}`}>{email}</a>}
              </li>
            )}
            {shown(phone) && (
              <li>
                {isPlaceholder(phone) ? (
                  <WithPlaceholders text={phone} />
                ) : (
                  <a className={link} href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
                )}
              </li>
            )}
            {shown(linkedinUrl) && (
              <li>
                {isPlaceholder(linkedinUrl) ? (
                  <>LinkedIn <WithPlaceholders text={linkedinUrl} /></>
                ) : (
                  <a className={link} href={linkedinUrl} rel="noopener noreferrer" target="_blank">LinkedIn</a>
                )}
              </li>
            )}
            <li>
              <Link className={link} href="/contact">Send a message</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-[1376px] px-4 py-6 text-xs text-muted sm:px-6 lg:px-12">
          © {year} <WithPlaceholders text={site.legalEntity} fallback={site.name} />. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
