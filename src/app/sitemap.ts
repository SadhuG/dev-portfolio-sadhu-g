import { siteUrl } from "@/lib/seo";
import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";

const base = siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    ...caseStudies.map((c) => ({
      url: `${base}/work/${c.slug}`,
      priority: 0.8,
    })),
    { url: `${base}/contact`, priority: 0.8 },
    { url: `${base}/how-i-work`, priority: 0.4 },
    { url: `${base}/privacy`, priority: 0.3 },
    { url: `${base}/terms`, priority: 0.3 },
  ];
}
