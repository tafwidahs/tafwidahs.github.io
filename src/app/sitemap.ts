import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { caseStudies } from "@/content/case-studies";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/case-studies/", "/side-projects/", "/about/", "/contact/", "/skills/", "/room/"];
  const now = new Date();
  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.8,
    })),
    ...caseStudies.map((c) => ({
      url: `${SITE_URL}/case-studies/${c.slug}/`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
