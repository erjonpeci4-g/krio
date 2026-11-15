import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Work } from "@/components/sections/Work";
import { Process } from "@/components/sections/Process";
import { Why } from "@/components/sections/Why";
import { Team } from "@/components/sections/Team";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Locations } from "@/components/sections/Locations";
import { Terms } from "@/components/sections/Terms";
import { isPlaceholder, site } from "@/content/site";
import { siteUrl } from "@/lib/siteUrl";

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
    founder: { "@type": "Person", name: site.founder },
  };
  if (!isPlaceholder(site.contact.email)) data.email = site.contact.email;
  if (!isPlaceholder(site.contact.linkedinUrl)) data.sameAs = [site.contact.linkedinUrl];
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export default function Home() {
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <Services />
      <Work />
      <Process />
      <Why />
      <Locations tone="alt" />
      <Team tone="page" />
      <Pricing tone="alt" />
      <Terms tone="page" />
      <Faq />
      <Contact />
    </>
  );
}
