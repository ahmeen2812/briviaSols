import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICE_PILLARS } from "@/config/servicesMegaMenu";
import { ServicePillarOverview } from "@/components/services/ServicePillarOverview";
import { buildServicePillarJsonLd, SITE_URL } from "@/lib/seoSchema";

function getPillarById(pillarId: string) {
  return SERVICE_PILLARS.find((p) => p.id === pillarId);
}

export function getServicePillarMetadata(pillarId: string): Metadata {
  const pillar = getPillarById(pillarId);
  if (!pillar) {
    return { title: "Services" };
  }

  const title = `${pillar.title} | Brivya Solutions`;
  const description = `${pillar.summary} Explore ${pillar.subServices
    .map((s) => s.title)
    .join(", ")} by Brivya Solutions.`;

  return {
    title: pillar.title,
    description,
    keywords: [
      pillar.title,
      pillar.subtitle,
      ...pillar.subServices.map((s) => s.title),
      "Brivya Solutions",
      "Ahmed Touqeer Raan",
    ],
    alternates: {
      canonical: pillar.href,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${pillar.href}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function renderServicePillarPage(pillarId: string) {
  const pillar = getPillarById(pillarId);
  if (!pillar) {
    notFound();
  }

  const jsonLd = buildServicePillarJsonLd(pillar);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicePillarOverview pillar={pillar} />
    </>
  );
}
