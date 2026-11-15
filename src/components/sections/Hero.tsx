import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonStyles } from "@/components/ui";
import { HeroGlobe } from "@/components/visuals/HeroGlobe";
import { Stage } from "@/components/motion/Stage";
import { TypeCycle } from "@/components/motion/TypeCycle";
import { d } from "@/lib/anim";
import { site } from "@/content";

export function Hero() {
  const { hero, cta } = site;
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden bg-white">
      <div className="mx-auto grid w-full max-w-[1376px] items-center gap-10 px-4 pt-10 pb-10 sm:px-6 sm:pt-14 md:grid-cols-[1.15fr_1fr] md:pb-14 lg:px-12">
        <Stage>
          <p className="m-rise text-muted mb-6 text-[11px] font-medium tracking-[0.2em] uppercase sm:text-xs">
            {hero.label.split(" · ")[0]}
            <span className="hidden sm:inline"> · {hero.label.split(" · ").slice(1).join(" · ")}</span>
          </p>
          <h1
            id="hero-heading"
            className="text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-7xl"
          >
            <span className="sr-only">{hero.headline}</span>
            {/* Three lines reserved so the page below doesn't jump while the words change length. */}
            <span aria-hidden="true" className="block min-h-[3.06em]">
              <TypeCycle words={hero.typed} once /> <span className="text-muted">{hero.typedTail}</span>
            </span>
          </h1>
          <p className="m-rise text-muted mt-6 max-w-xl text-lg leading-relaxed" style={d(250)}>
            <span className="sm:hidden">{hero.sublineShort}</span>
            <span className="hidden sm:inline">{hero.subline}</span>
          </p>
          <div className="m-rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" style={d(350)}>
            <Link href={cta.href} className={buttonStyles.primary}>
              {cta.label}
            </Link>
            <Link
              href={hero.secondary.href}
              className="group text-ink hover:text-accent-ink inline-flex items-center gap-1.5 text-[15px] font-medium"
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
