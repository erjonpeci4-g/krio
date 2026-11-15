import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonStyles } from "../ui";
import { site } from "@/content/site";

/** Brand-built visual: the logo ring over a quiet grid. Purely decorative. */
function HeroRing() {
  return (
    <svg viewBox="0 0 480 480" aria-hidden="true" className="h-auto w-full max-w-[280px] sm:max-w-[360px] md:max-w-[460px]">
      <defs>
        <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#E3E6EA" strokeWidth="1" />
        </pattern>
        <radialGradient id="hero-fade" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#fff" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="480" height="480" fill="url(#hero-grid)" />
      <rect width="480" height="480" fill="url(#hero-fade)" />
      <circle cx="240" cy="240" r="200" fill="none" stroke="#CFD4DA" strokeWidth="1" />
      <circle cx="240" cy="240" r="150" fill="none" stroke="#E3E6EA" strokeWidth="1" />
      <circle cx="240" cy="240" r="96" fill="none" stroke="#2F6BFF" strokeWidth="46" />
      <line x1="40" y1="240" x2="440" y2="240" stroke="#CFD4DA" strokeWidth="1" strokeDasharray="2 6" />
      <line x1="240" y1="40" x2="240" y2="440" stroke="#CFD4DA" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx="440" cy="240" r="4" fill="#0B0D10" />
      <circle cx="240" cy="40" r="4" fill="#0B0D10" />
    </svg>
  );
}

export function Hero() {
  const { hero, cta } = site;
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden bg-white">
      <div className="mx-auto grid w-full max-w-[1376px] items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:px-12 sm:pt-20 md:grid-cols-[1.15fr_1fr] md:pb-28">
        <div>
          <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.2em] text-muted sm:text-xs">{hero.label}</p>
          <h1
            id="hero-heading"
            className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl"
          >
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.subline}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href={cta.href} className={buttonStyles.primary}>
              {cta.label}
            </Link>
            <Link
              href={hero.secondary.href}
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-ink hover:text-accent-ink"
            >
              {hero.secondary.label}
              <ArrowRight size={16} strokeWidth={1.75} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <HeroRing />
        </div>
      </div>
    </section>
  );
}
