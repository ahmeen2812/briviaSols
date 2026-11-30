import type { MetadataRoute } from "next";
import { SERVICE_PILLARS } from "@/config/servicesMegaMenu";
import { getPublishedProjects } from "@/data/projects";
import { SITE_URL } from "@/lib/seoSchema";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const corePages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/work`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/start-project`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  // Top-level service pillar overview URLs (prime Google Sitelinks targets)
  const servicePillarPages: MetadataRoute.Sitemap = SERVICE_PILLARS.map((pillar) => ({
    url: `${SITE_URL}${pillar.href}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // Sub-service landing pages across all 7 pillars
  const subServicePages: MetadataRoute.Sitemap = SERVICE_PILLARS.flatMap((pillar) =>
    pillar.subServices.map((sub) => ({
      url: `${SITE_URL}${sub.href}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    }))
  );

  // Portfolio case study pages
  const caseStudyPages: MetadataRoute.Sitemap = getPublishedProjects().map(
    (project) => ({
      url: `${SITE_URL}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [
    ...corePages,
    ...servicePillarPages,
    ...subServicePages,
    ...caseStudyPages,
  ];
}
