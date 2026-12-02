import type { Metadata } from "next";
import {
  WORK_PAGE_CONTENT,
  getWorkCategoriesWithProjects,
} from "@/data/projects";
import { resolveWorkHeroMedia } from "@/lib/workMedia";
import { buildWorkPageJsonLd } from "@/lib/seoSchema";
import { WorkPageClient } from "@/components/work/WorkPageClient";

export const metadata: Metadata = {
  title: WORK_PAGE_CONTENT.seo.title,
  description: WORK_PAGE_CONTENT.seo.description,
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: WORK_PAGE_CONTENT.seo.title,
    description: WORK_PAGE_CONTENT.seo.description,
    url: "/work",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: WORK_PAGE_CONTENT.seo.title,
    description: WORK_PAGE_CONTENT.seo.description,
  },
};

export default function WorkPage() {
  const heroMedia = resolveWorkHeroMedia();
  const categoriesWithProjects = getWorkCategoriesWithProjects();
  const workJsonLd = buildWorkPageJsonLd(
    WORK_PAGE_CONTENT.seo.title,
    WORK_PAGE_CONTENT.seo.description
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workJsonLd) }}
      />
      <WorkPageClient
        heroMedia={heroMedia}
        categoriesWithProjects={categoriesWithProjects}
      />
    </>
  );
}
