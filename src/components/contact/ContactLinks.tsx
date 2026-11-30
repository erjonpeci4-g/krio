import { ArrowRight, CalendarDays, Mail, Phone } from "lucide-react";
import { WithPlaceholders, buttonStyles } from "@/components/ui";
import { site } from "@/content";
import { isPlaceholder, shown } from "@/lib/placeholders";

/** Email, phone and calendar link. Unfilled ones are hidden on the live site. */
export function ContactLinks() {
  const { salesEmail: email, phone, calendarUrl } = site.contact;
  const icon = "shrink-0 text-accent-ink";
  return (
    <div>
      <ul className="space-y-3">
        {shown(email) && (
          <li className="flex items-center gap-3">
            <Mail size={18} strokeWidth={1.75} className={icon} aria-hidden="true" />
            {isPlaceholder(email) ? (
              <WithPlaceholders text={email} />
            ) : (
              <a href={`mailto:${email}`} className="hover:text-accent-ink">
                {email}
              </a>
            )}
          </li>
        )}
        {shown(phone) && (
          <li className="flex items-center gap-3">
            <Phone size={18} strokeWidth={1.75} className={icon} aria-hidden="true" />
            {isPlaceholder(phone) ? (
              <WithPlaceholders text={phone} />
            ) : (
              <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hover:text-accent-ink">
                {phone}
              </a>
            )}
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
