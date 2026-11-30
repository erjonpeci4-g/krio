import type { ReactNode } from "react";
import Link from "next/link";
import { Mail, MessageSquare, Phone } from "lucide-react";
import { WithPlaceholders } from "@/components/ui";
import { isPlaceholder } from "@/lib/placeholders";

/** LinkedIn's "in" mark (Simple Icons, CC0). */
function LinkedInIcon({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

type Kind = "message" | "email" | "phone" | "linkedin";

const LABEL: Record<Kind, string> = { message: "Contact form", email: "Email", phone: "Phone", linkedin: "LinkedIn" };

function href(kind: Kind, value: string) {
  if (kind === "email") return `mailto:${value}`;
  if (kind === "phone") return `tel:${value.replace(/[^+\d]/g, "")}`;
  return value;
}

/**
 * One way to reach us, shown the same everywhere: the icon in a soft blue tile, a small label,
 * then the address itself. The whole row is the link.
 */
export function ContactItem({
  kind,
  value,
  text,
  small = false,
}: {
  kind: Kind;
  value: string;
  /** What to show instead of the raw value (e.g. "Follow us on LinkedIn"). */
  text?: string;
  small?: boolean;
}) {
  const iconSize = small ? 15 : 18;
  const icon: ReactNode =
    kind === "message" ? (
      <MessageSquare size={iconSize} strokeWidth={1.75} aria-hidden="true" />
    ) : kind === "email" ? (
      <Mail size={iconSize} strokeWidth={1.75} aria-hidden="true" />
    ) : kind === "phone" ? (
      <Phone size={iconSize} strokeWidth={1.75} aria-hidden="true" />
    ) : (
      <LinkedInIcon size={iconSize - 2} />
    );

  const tile = `${small ? "h-8 w-8 rounded-lg" : "h-10 w-10 rounded-xl"} bg-accent-soft text-accent-ink group-hover:bg-accent inline-flex shrink-0 items-center justify-center transition-colors group-hover:text-white`;
  const body = (
    <>
      <span className={tile}>{icon}</span>
      <span className="flex flex-col leading-tight">
        <span className="text-muted font-mono text-[11px] tracking-wide uppercase">{LABEL[kind]}</span>
        <span className={`${small ? "text-sm" : "text-[15px]"} text-ink group-hover:text-accent-ink font-medium`}>
          {isPlaceholder(value) ? <WithPlaceholders text={value} /> : (text ?? value)}
        </span>
      </span>
    </>
  );

  const row = "group inline-flex items-center gap-3";
  if (isPlaceholder(value)) return <span className={row}>{body}</span>;
  if (kind === "message")
    return (
      <Link className={row} href={value}>
        {body}
      </Link>
    );
  const external = kind === "linkedin";
  return (
    <a className={row} href={href(kind, value)} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {body}
    </a>
  );
}
