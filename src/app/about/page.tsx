import type { Metadata } from "next";
import { ABOUT_CONTENT, teamMembers } from "@/config/team";
import { AboutPageClient } from "@/components/about/AboutPageClient";
import { resolveAvailablePublicImages } from "@/lib/teamMedia";
import { buildAboutPageJsonLd } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: ABOUT_CONTENT.seo.title,
  description: ABOUT_CONTENT.seo.description,
  keywords: [
    "Ahmed Touqeer Raan",
    "Ahmed Touqeer",
    "Touqeer Raan",
    "Ahmed Raan",
    "Ahmed",
    "Ahmed Touqeer Raan CEO Brivya Solutions",
    "Ahmed Touqeer Raan Full-Stack & Frontend",
    "Ahmed Touqeer Raan AI Agents & Automation",
    "Aqsa Imran COO Brivya Solutions",
    "Samavia Arshad Google Ads Meta Ads Brivya Solutions",
    "Raheela Ahsan Brivya Solutions",
    "Mudassar Hussain Brivya Solutions",
    "Abdul Aleem Arshad Brivya Solutions",
    "Brivya Solutions Leadership",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: ABOUT_CONTENT.seo.title,
    description: ABOUT_CONTENT.seo.description,
    url: "/about",
    type: "profile",
    images: [
      {
        url: "/images/team/ahmed-touqeer-raan-brivya-solutions-ceo.png",
        width: 960,
        height: 1200,
        alt: "Ahmed Touqeer Raan, Founder and CEO of Brivya Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@ahmedtouqeerr",
    title: ABOUT_CONTENT.seo.title,
    description: ABOUT_CONTENT.seo.description,
    images: ["/images/team/ahmed-touqeer-raan-brivya-solutions-ceo.png"],
  },
};

export default function AboutPage() {
  const imagePaths = [
    ...teamMembers.map((member) => member.image),
    ABOUT_CONTENT.collective.image,
  ];
  const availableImages = resolveAvailablePublicImages(imagePaths);
  const aboutJsonLd = buildAboutPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <AboutPageClient availableImages={availableImages} />
    </>
  );
}
