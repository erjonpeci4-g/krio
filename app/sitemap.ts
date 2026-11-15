import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/siteUrl";
import { servicePages } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl();
  return [
    { url: `${url}/`, changeFrequency: "monthly", priority: 1 },
    ...servicePages.map((s) => ({ url: `${url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${url}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${url}/contact`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${url}/careers`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
