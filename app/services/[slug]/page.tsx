import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { CtaBand, PageIntro } from "@/components/PageParts";
import { Process } from "@/components/sections/Process";
import { Reveal } from "@/components/Reveal";
import { Section, WithPlaceholders, buttonStyles } from "@/components/ui";
import { servicePages, site } from "@/content/site";
import { OnThisPage } from "@/components/OnThisPage";
import { Stage } from "@/components/motion/Stage";
import { ServiceMock } from "@/components/mocks/ServiceMock";
import { d } from "@/lib/anim";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePages.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: `${service.short} ${service.intro}`.slice(0, 160),
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = servicePages.find((s) => s.slug === slug);
  if (!service) notFound();
  const others = servicePages.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageIntro
        eyebrow={
          <nav aria-label="Breadcrumb">
            <Link href="/#services" className="hover:text-ink">Services</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{service.title}</span>
          </nav>
        }
        title={service.title}
        lead={service.short}
      >
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div>
            <p className="max-w-2xl text-xl leading-relaxed">{service.intro}</p>
            <dl className="mt-8 grid gap-6 rounded-xl border border-line bg-white p-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-muted">Price</dt>
                <dd className="mt-1 font-display text-2xl font-semibold">{service.price}</dd>
                {service.priceNote && <dd className="mt-1 text-sm text-muted">{service.priceNote}</dd>}
              </div>
              <div>
                <dt className="text-sm text-muted">Typical timeline</dt>
                <dd className="mt-1 text-sm">
                  <WithPlaceholders text={service.timeline} />
                </dd>
              </div>
              <Link href={site.cta.href} className={`${buttonStyles.primary} sm:col-span-2`}>
                {site.cta.label}
              </Link>
            </dl>
          </div>
          <Stage className="rounded-xl bg-alt p-4 sm:p-8" aria-hidden="true">
            <ServiceMock slug={service.slug} />
          </Stage>
        </div>
      </PageIntro>

      <OnThisPage
        items={[
          { id: "compare", label: "What changes" },
          { id: "get", label: "What you get" },
          { id: "fit", label: "Who it's for" },
          { id: "process", label: "How it works" },
          { id: "other", label: "Other services" },
        ]}
      />

      <Section id="compare" labelledBy="compare-heading">
        <Reveal>
          <h2 id="compare-heading" className="text-3xl font-semibold sm:text-4xl">What changes</h2>
        </Reveal>
        <div className="mt-10 grid gap-x-10 border-t border-line md:grid-cols-2">
          <p className="hidden py-4 text-sm font-medium text-muted md:block">Today</p>
          <p className="hidden py-4 text-sm font-medium text-accent-ink md:block">With Krio</p>
          {service.compare.map((row, i) => (
            <Stage key={row.today} className="grid gap-x-10 gap-y-2 border-b border-line py-6 md:col-span-2 md:grid-cols-2">
              <p className="text-xl text-muted sm:text-2xl">
                <span className="mb-1 block text-xs font-medium uppercase tracking-[0.18em] md:hidden">Today</span>
                <span className="m-strike" style={d(200 + i * 120)}>{row.today}</span>
              </p>
              <p className="m-rise font-display text-xl font-semibold sm:text-2xl" style={d(700 + i * 120)}>
                <span className="mb-1 block font-sans text-xs font-medium uppercase tracking-[0.18em] text-accent-ink md:hidden">With Krio</span>
                {row.krio}
              </p>
            </Stage>
          ))}
        </div>
      </Section>

      <Section id="get" tone="alt" labelledBy="get-heading">
        <Reveal>
          <h2 id="get-heading" className="text-3xl font-semibold sm:text-4xl">What you get</h2>
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {service.whatYouGet.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 80} className="rounded-xl border border-line bg-white p-6">
              <Check size={20} strokeWidth={2} className="text-accent-ink" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-muted">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="fit" labelledBy="fit-heading">
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <h2 id="fit-heading" className="text-2xl font-semibold sm:text-3xl">Who it&rsquo;s for</h2>
            <p className="mt-4 text-lg text-muted">{service.goodFor}</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="text-2xl font-semibold sm:text-3xl">Tools we use</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {service.tools.map((tool) => (
                <li key={tool} className="rounded-lg border border-line-strong px-3 py-1.5 text-sm">{tool}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">We pick tools for your project, not the other way around.</p>
          </Reveal>
        </div>
      </Section>

      <Process />

      <Section id="other" labelledBy="other-heading">
        <h2 id="other-heading" className="text-2xl font-semibold sm:text-3xl">Other services</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-xl border border-line p-6 transition-colors hover:border-ink"
              >
                <span className="text-lg font-semibold">{s.title}</span>
                <span className="mt-1.5 text-muted">{s.short}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-accent-ink">
                  Learn more
                  <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
