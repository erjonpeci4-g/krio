import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Plus } from "lucide-react";
import { CtaBand } from "@/components/layout/PageParts";
import { Section, buttonStyles } from "@/components/ui";
import { servicePages, site } from "@/content";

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

/** A service page kept short: what it is, what you get, see it working, price, get a quote. */
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = servicePages.find((s) => s.slug === slug);
  if (!service) notFound();
  const others = servicePages.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="bg-page">
        <div className="mx-auto grid w-full max-w-[1376px] gap-10 px-4 pt-8 pb-10 sm:px-6 sm:pt-10 sm:pb-12 lg:px-12">
          <div>
            <nav aria-label="Breadcrumb" className="text-muted text-sm">
              <Link href="/#services" className="hover:text-ink">
                Services
              </Link>
            </nav>
            <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-6xl">
              {service.title}
            </h1>
            <p className="text-muted mt-4 max-w-lg text-xl">{service.short}</p>

            <ul className="mt-6 grid max-w-lg gap-3 sm:grid-cols-2">
              {service.whatYouGet.slice(0, 4).map((item) => (
                <li key={item.title} className="flex items-center gap-2.5 font-medium">
                  <Check size={18} strokeWidth={2.5} className="text-accent-ink shrink-0" aria-hidden="true" />
                  {item.title}
                </li>
              ))}
              <li className="text-muted flex items-center gap-2.5 font-medium">
                <Plus size={18} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
                {site.andMore.tag}
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href={site.cta.href} className={buttonStyles.primary}>
                {site.cta.label}
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
              <p>
                <span className="block text-lg font-semibold">{service.price}</span>
                {service.priceNote && <span className="text-muted block text-sm">{service.priceNote}</span>}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section labelledBy="other-heading">
        <h2 id="other-heading" className="text-2xl font-semibold sm:text-3xl">
          Other services
        </h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="border-line-strong hover:border-ink bg-page inline-flex items-center gap-2 rounded-full border px-4 py-2 font-medium transition-colors"
              >
                {s.title}
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
