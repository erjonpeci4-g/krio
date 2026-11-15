import Link from "next/link";
import { ArrowUpRight, CalendarCheck, LayoutDashboard, MessageSquare } from "lucide-react";
import { Eyebrow, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { Stage } from "@/components/motion/Stage";
import { BookingMock, ChatMock, PortalMock } from "@/components/visuals/ServiceMocks";
import { site, type Demo } from "@/content";

const icons: Record<string, typeof CalendarCheck> = {
  "clinic-booking": CalendarCheck,
  "ai-receptionist": MessageSquare,
  "client-portal": LayoutDashboard,
};

const previews: Record<string, () => React.ReactElement> = {
  "clinic-booking": () => <BookingMock />,
  "ai-receptionist": () => <ChatMock compact />,
  "client-portal": () => <PortalMock />,
};

function DemoCardBody({ demo }: { demo: Demo }) {
  const Icon = icons[demo.slug] ?? LayoutDashboard;
  const Preview = previews[demo.slug];
  return (
    <>
      <Stage className="bg-alt relative h-56 overflow-hidden rounded-lg p-4" aria-hidden="true">
        <div className="origin-top scale-[0.92]">{Preview ? <Preview /> : null}</div>
        <span className="from-alt pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t to-transparent" />
      </Stage>
      <div className="mt-6 flex items-start justify-between gap-3">
        <div className="inline-flex items-center gap-2">
          <Icon size={18} strokeWidth={1.75} className="text-accent-ink" aria-hidden="true" />
          <h3 className="text-xl font-semibold">{demo.title}</h3>
        </div>
        <span className="border-line-strong text-ink rounded-md border px-2 py-0.5 text-xs font-medium tracking-wider uppercase">
          Demo
        </span>
      </div>
      <p className="text-muted mt-2">{demo.text}</p>
      <p className="mt-auto pt-6 text-sm font-medium">
        {demo.live ? (
          <span className="text-accent-ink inline-flex items-center gap-1">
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
        <p className="text-muted mt-5 max-w-2xl text-lg">{work.line}</p>
      </Reveal>

      <ul className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
        {work.demos.map((demo) => (
          <li key={demo.slug} className="w-[82%] shrink-0 snap-start md:w-auto">
            {demo.live ? (
              <Link href={`/demos/${demo.slug}`} className={`${card} hover:border-ink transition-colors`}>
                <DemoCardBody demo={demo} />
              </Link>
            ) : (
              <div className={card}>
                <DemoCardBody demo={demo} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
