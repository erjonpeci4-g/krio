import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Why } from "@/components/sections/Why";
import { Pricing } from "@/components/sections/Pricing";
import { Team } from "@/components/sections/Team";
import { Contact } from "@/components/sections/Contact";
import { PageFrame } from "@/components/layout/PageFrame";
import { site } from "@/content";
import { isPlaceholder } from "@/lib/placeholders";
import { siteUrl } from "@/lib/site-url";

/** Organization structured data. Only true facts from the brief. */
function OrganizationJsonLd() {
  const url = siteUrl();
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url,
    logo: `${url}/icon-512.png`,
    description: site.description,
  };
  if (!isPlaceholder(site.contact.email)) data.email = site.contact.email;
  if (!isPlaceholder(site.contact.linkedinUrl)) data.sameAs = [site.contact.linkedinUrl];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function Home() {
  return (
    <>
      <OrganizationJsonLd />
      {/* Everything up to Pricing sits in one frame; Contact stays outside it. */}
      <PageFrame>
        <Hero />
        <Services />
        <Process />
        <Why tone="alt" />
        <Team tone="page" />
        <Pricing tone="alt" />
      </PageFrame>
      <Contact tone="alt" />
    </>
  );
}
