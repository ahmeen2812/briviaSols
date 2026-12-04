import type { MetadataRoute } from "next";
import { SERVICE_PILLARS } from "@/config/servicesMegaMenu";
import { getPublishedProjects } from "@/data/projects";
import { SITE_URL, toAbsoluteAssetUrl } from "@/lib/seoSchema";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const corePages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        toAbsoluteAssetUrl("/images/Brivya Solutions Brand Identity Board.png"),
        toAbsoluteAssetUrl("/images/logo.png"),
      ],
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
      images: [
        toAbsoluteAssetUrl("/images/team/ahmed-touqeer-raan-brivya-solutions-ceo.jpg"),
        toAbsoluteAssetUrl("/images/team/aqsa-imran.jpg"),
        toAbsoluteAssetUrl("/images/team/samavia.jpeg"),
        toAbsoluteAssetUrl("/images/team/raheela-ahsan.jpg"),
        toAbsoluteAssetUrl("/images/team/mudassar-hussain.jpeg"),
        toAbsoluteAssetUrl("/images/team/Aleem.png"),
        toAbsoluteAssetUrl("/images/team/team.jpg"),
      ],
    },
    {
      url: `${SITE_URL}/leadership/ahmed-touqeer-raan`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        toAbsoluteAssetUrl("/images/team/ahmed-touqeer-raan-brivya-solutions-ceo.jpg"),
      ],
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
      images: [toAbsoluteAssetUrl(project.coverImage)],
    })
  );

  return [
    ...corePages,
    ...servicePillarPages,
    ...subServicePages,
    ...caseStudyPages,
  ];
}
