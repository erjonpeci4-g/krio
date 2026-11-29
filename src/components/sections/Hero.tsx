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
    <section aria-labelledby="hero-heading" className="bg-page overflow-hidden">
      <div className="grid items-center gap-8 px-5 py-8 sm:px-10 sm:py-12 md:grid-cols-[1.15fr_1fr]">
        <Stage>
          <p className="m-rise text-muted mb-6 text-sm sm:text-base">{hero.label}</p>
          <h1
            id="hero-heading"
            className="text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-7xl"
          >
            <span className="sr-only">{hero.headline}</span>
            {/* Three lines reserved so the page below doesn't jump while the words change length. */}
            <span aria-hidden="true" className="block min-h-[3.06em]">
              <TypeCycle words={hero.typed} once tail={<span className="text-muted">{hero.typedTail}</span>} />
            </span>
          </h1>
          <div className="m-rise mt-7 flex flex-wrap items-center gap-x-6 gap-y-4" style={d(350)}>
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
          {/* What every client gets, in the editor style of the frame. */}
          <ul
            className="m-rise text-muted mt-8 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs sm:text-[13px]"
            style={d(500)}
          >
            {hero.promises.map((p) => (
              <li key={p} className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="text-emerald-600">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Stage>
        <div className="flex justify-center md:justify-end">
          <HeroGlobe />
        </div>
      </div>
    </section>
  );
}
