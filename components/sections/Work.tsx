import Link from "next/link";
import { ArrowUpRight, CalendarCheck, LayoutDashboard, MessageSquare } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "../ui";
import { Reveal } from "../Reveal";
import { site, type Demo } from "@/content/site";

const icons: Record<string, typeof CalendarCheck> = {
  "clinic-booking": CalendarCheck,
  "ai-receptionist": MessageSquare,
  "client-portal": LayoutDashboard,
};

function DemoCardBody({ demo }: { demo: Demo }) {
  const Icon = icons[demo.slug] ?? LayoutDashboard;
  return (
    <>
      <div className="flex items-start justify-between">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-accent-ink">
          <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span className="rounded-md border border-line-strong px-2 py-0.5 text-xs font-medium uppercase tracking-wider text-ink">
          Demo
        </span>
      </div>
      <h3 className="mt-8 text-xl font-semibold">{demo.title}</h3>
      <p className="mt-2 text-muted">{demo.text}</p>
      <p className="mt-auto pt-8 text-sm font-medium">
        {demo.live ? (
          <span className="inline-flex items-center gap-1 text-accent-ink">
            Try the demo <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </span>
        ) : (
          <span className="text-muted">Coming soon</span>
        )}
      </p>
    </>
  );
}

export function Work() {
  const { work } = site;
  const card = "flex h-full flex-col rounded-xl border border-line bg-white p-6 sm:p-7";
  return (
    <Section id="work" labelledBy="work-heading">
      <Reveal>
        <Eyebrow>Work</Eyebrow>
        <SectionHeading id="work-heading">{work.heading}</SectionHeading>
        <p className="mt-5 max-w-2xl text-lg text-muted">{work.line}</p>
      </Reveal>

      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {work.demos.map((demo, i) => (
          <Reveal as="li" key={demo.slug} delay={i * 80}>
            {demo.live ? (
              <Link href={`/demos/${demo.slug}`} className={`${card} transition-colors hover:border-ink`}>
                <DemoCardBody demo={demo} />
              </Link>
            ) : (
              <div className={card}>
                <DemoCardBody demo={demo} />
              </div>
            )}
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
