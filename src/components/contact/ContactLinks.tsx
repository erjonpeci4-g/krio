import { ArrowRight, CalendarDays } from "lucide-react";
import { WithPlaceholders, buttonStyles } from "@/components/ui";
import { ContactItem } from "@/components/contact/ContactItem";
import { site } from "@/content";
import { isPlaceholder, shown } from "@/lib/placeholders";

/** Email, phone, LinkedIn and the calendar button. Unfilled ones are hidden on the live site. */
export function ContactLinks() {
  const { salesEmail: email, phone, linkedinUrl, calendarUrl } = site.contact;
  return (
    <div>
      <ul className="space-y-3">
        {shown(email) && (
          <li>
            <ContactItem kind="email" value={email} />
          </li>
        )}
        {shown(phone) && (
          <li>
            <ContactItem kind="phone" value={phone} />
          </li>
        )}
        {shown(linkedinUrl) && (
          <li>
            <ContactItem kind="linkedin" value={linkedinUrl} text="Follow Krio on LinkedIn" />
          </li>
        )}
      </ul>
      {shown(calendarUrl) &&
        (isPlaceholder(calendarUrl) ? (
          <p className="text-muted mt-4 flex items-center gap-3 text-sm">
            <CalendarDays size={18} strokeWidth={1.75} aria-hidden="true" />
            <WithPlaceholders text={calendarUrl} />
          </p>
        ) : (
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonStyles.primary} group mt-5 shadow-sm`}
          >
            <CalendarDays size={18} strokeWidth={1.75} aria-hidden="true" />
            Pick a time on our calendar
            <ArrowRight
              size={16}
              strokeWidth={2}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
        ))}
    </div>
  );
}
