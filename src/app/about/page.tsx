import type { Metadata } from "next";
import { CtaBand, PageIntro } from "@/components/layout/PageParts";
import { Team } from "@/components/sections/Team";
import { site } from "@/content";

export const metadata: Metadata = {
  title: "About",
  description: site.about.seoDescription,
  alternates: { canonical: "/about" },
};

/** About: one short intro, then the real people. */
export default function AboutPage() {
  const { about } = site;
  return (
    <>
      <PageIntro title={about.heading} lead={about.lead}>
        <p className="text-muted mt-3 text-sm">{about.name}</p>
      </PageIntro>
      <Team tone="alt" />
      <CtaBand />
    </>
  );
}
