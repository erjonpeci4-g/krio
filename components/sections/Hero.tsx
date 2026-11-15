import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonStyles } from "../ui";
import { HeroGlobe } from "../HeroGlobe";
import { Stage } from "../motion/Stage";
import { TypeCycle } from "../motion/TypeCycle";
import { d } from "@/lib/anim";
import { site } from "@/content/site";

export function Hero() {
  const { hero, cta } = site;
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden bg-white">
      <div className="mx-auto grid w-full max-w-[1376px] items-center gap-10 px-4 pb-10 pt-10 sm:px-6 sm:pt-14 md:grid-cols-[1.15fr_1fr] md:pb-14 lg:px-12">
        <Stage>
          <p className="m-rise mb-6 text-[11px] font-medium uppercase tracking-[0.2em] text-muted sm:text-xs">{hero.label.split(" · ")[0]}
            <span className="hidden sm:inline"> · {hero.label.split(" · ").slice(1).join(" · ")}</span>
          </p>
          <h1
            id="hero-heading"
            className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl"
          >
            <span className="sr-only">{hero.headline}</span>
            {/* Three lines reserved so the page below doesn't jump while the words change length. */}
            <span aria-hidden="true" className="block min-h-[3.06em]">
              <TypeCycle words={hero.typed} once />{" "}
              <span className="text-muted">{hero.typedTail}</span>
            </span>
          </h1>
          <p className="m-rise mt-6 max-w-xl text-lg leading-relaxed text-muted" style={d(250)}>
            <span className="sm:hidden">{hero.sublineShort}</span>
            <span className="hidden sm:inline">{hero.subline}</span>
          </p>
          <div className="m-rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" style={d(350)}>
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
        </Stage>
        <div className="flex justify-center md:justify-end">
          <HeroGlobe />
        </div>
      </div>
    </section>
  );
}
