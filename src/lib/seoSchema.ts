import { SITE_CONTACT } from "@/config/siteContact";
import { SERVICE_PILLARS, ServicePillar } from "@/config/servicesMegaMenu";
import {
  teamMembers,
  getActiveSocialLinks,
  TeamMember,
} from "@/config/team";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://brivya.com";

function isVerifiedPublicUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed.startsWith("https://")) return false;
  if (/placeholder|example\.com|localhost/i.test(trimmed)) return false;
  return true;
}

function getMemberVerifiedSocials(member?: TeamMember): string[] {
  if (!member) return [];
  return getActiveSocialLinks(member.socials)
    .map((item) => item.url)
    .filter(isVerifiedPublicUrl);
}

export function buildOrganizationJsonLd() {
  const companySameAs = Object.values(SITE_CONTACT.socials).filter(isVerifiedPublicUrl);

  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_CONTACT.companyName,
    alternateName: ["Brivya", "Brivya Tech Studio"],
    url: SITE_URL,
    description:
      "Brivya Solutions is a digital product studio and customer acquisition engineering agency led by Founder & CEO Ahmed Touqeer Raan — specializing in Web Development, Google Ads, Meta Ads, AI & Business Automation, Cloud Solutions, Office Add-ins, and Google Workspace Add-ons.",
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/logo.png`,
    },
    email: SITE_CONTACT.channels.email,
    telephone: SITE_CONTACT.channels.phone,
    founder: {
      "@id": `${SITE_URL}/#ahmed-toqeer-r`,
    },
    employee: [
      { "@id": `${SITE_URL}/#ahmed-toqeer-r` },
      { "@id": `${SITE_URL}/#aqsa-imran` },
      { "@id": `${SITE_URL}/#samavia-arshad` },
      { "@id": `${SITE_URL}/#raheela-ahsan` },
      { "@id": `${SITE_URL}/#mudassar-hussain` },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: SITE_CONTACT.channels.email,
      telephone: SITE_CONTACT.channels.phone,
      availableLanguage: ["English"],
    },
    ...(companySameAs.length > 0 ? { sameAs: companySameAs } : {}),
  };
}

export function buildAhmedFounderJsonLd() {
  const ahmed = teamMembers.find((member) => member.id === "ahmed-toqeer-r");
  const activeVerifiedSocials = getMemberVerifiedSocials(ahmed);

  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#ahmed-toqeer-r`,
    name: ahmed?.name ?? "Ahmed Touqeer Raan",
    alternateName: [
      "Ahmed Touqeer",
      "Touqeer Raan",
      "Ahmed Raan",
      "Ahmed",
      "Ahmed Toqeer Raan",
    ],
    givenName: "Ahmed",
    additionalName: "Touqeer",
    familyName: "Raan",
    jobTitle: "Founder & Chief Executive Officer (CEO)",
    disambiguatingDescription:
      "Founder & Chief Executive Officer (CEO) of Brivya Solutions — software architect specializing in full-stack & frontend engineering, MERN stack, AI agents, AI automation, Google Workspace add-ons, and Microsoft Office add-ins.",
    hasOccupation: {
      "@type": "Occupation",
      name: "Chief Executive Officer & Full-Stack Software Architect",
      occupationalCategory: "11-1011.00",
      skills:
        "Full-Stack Development, Frontend Development, MERN Stack, Next.js, TypeScript, AI Agents, AI Automation, Google Workspace Add-ons, Microsoft Office Add-ins, SaaS Engineering",
    },
    worksFor: {
      "@id": `${SITE_URL}/#organization`,
    },
    affiliation: {
      "@id": `${SITE_URL}/#organization`,
    },
    url: `${SITE_URL}/about`,
    mainEntityOfPage: `${SITE_URL}/about`,
    image: `${SITE_URL}${ahmed?.image ?? "/images/team/Ahmed Touqeer Raan.png"}`,
    description:
      ahmed?.shortBio ??
      "Founder & CEO of Brivya Solutions — full-stack, frontend & MERN architect leading software engineering, AI agents, AI automation, and Google & Microsoft add-on systems.",
    knowsAbout: [
      "Full-Stack Development",
      "Frontend Development",
      "MERN Stack Development",
      "Next.js",
      "TypeScript",
      "AI Agents",
      "AI Automation",
      "Business Process Automation",
      "Google Workspace Add-ons",
      "Microsoft Office Add-ins",
      "Custom Software Development",
      "Digital Product Engineering",
      "SaaS Architecture",
    ],
    ...(activeVerifiedSocials.length > 0 ? { sameAs: activeVerifiedSocials } : {}),
  };
}

function buildPersonEntityJsonLd(memberId: string, fragmentId: string) {
  const member = teamMembers.find((m) => m.id === memberId);
  if (!member) return null;

  const sameAs = getMemberVerifiedSocials(member);
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#${fragmentId}`,
    name: member.name,
    jobTitle: member.role,
    worksFor: {
      "@id": `${SITE_URL}/#organization`,
    },
    url: `${SITE_URL}/about`,
    image: `${SITE_URL}${member.image}`,
    description: member.shortBio,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteAndSitelinksJsonLd() {
  const sitelinkEntries = [
    ...SERVICE_PILLARS.map((pillar) => ({
      name: pillar.title,
      description: pillar.summary,
      url: `${SITE_URL}${pillar.href}`,
    })),
    {
      name: "Selected Work & Case Studies",
      description: "Explore deployed websites, AI automation systems, cloud builds, and verified ad results.",
      url: `${SITE_URL}/work`,
    },
    {
      name: "Digital Products",
      description: "Explore VaultPulse, ProofGrid, FieldFlow, SignalDock, RelayDesk, and VoiceBook AI.",
      url: `${SITE_URL}/products`,
    },
    {
      name: "About Brivya Solutions",
      description: "Meet Founder & CEO Ahmed Touqeer Raan, Co-Founder & COO Aqsa Imran, and our team.",
      url: `${SITE_URL}/about`,
    },
  ];

  return [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_CONTACT.companyName,
      url: SITE_URL,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-US",
      hasPart: sitelinkEntries.map((item) => ({
        "@type": "WebPage",
        name: item.name,
        description: item.description,
        url: item.url,
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#sitelinks`,
      name: "Brivya Solutions Primary Navigation",
      itemListElement: sitelinkEntries.map((item, idx) => ({
        "@type": "SiteNavigationElement",
        position: idx + 1,
        name: item.name,
        description: item.description,
        url: item.url,
      })),
    },
  ];
}

export function buildSiteWideSeoJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(),
      buildAhmedFounderJsonLd(),
      ...buildWebSiteAndSitelinksJsonLd(),
    ],
  };
}

export function buildAboutPageJsonLd() {
  const aqsa = buildPersonEntityJsonLd("aqsa-imran", "aqsa-imran");
  const samavia = buildPersonEntityJsonLd("samavia-arshad", "samavia-arshad");
  const raheela = buildPersonEntityJsonLd("raheela-ahsan", "raheela-ahsan");
  const mudassar = buildPersonEntityJsonLd("mudassar-hussain", "mudassar-hussain");

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(),
      buildAhmedFounderJsonLd(),
      ...(aqsa ? [aqsa] : []),
      ...(samavia ? [samavia] : []),
      ...(raheela ? [raheela] : []),
      ...(mudassar ? [mudassar] : []),
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#page`,
        url: `${SITE_URL}/about`,
        name: "About Brivya Solutions — Ahmed Touqeer Raan (CEO) & Leadership",
        description:
          "Leadership profile of Ahmed Touqeer Raan, Founder & CEO of Brivya Solutions, alongside Co-Founder & COO Aqsa Imran and Raheela Ahsan.",
        mainEntity: {
          "@id": `${SITE_URL}/#ahmed-toqeer-r`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export function buildWorkPageJsonLd(pageTitle: string, pageDescription: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(),
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/work#collection`,
        name: pageTitle,
        description: pageDescription,
        url: `${SITE_URL}/work`,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export function buildServicePillarJsonLd(pillar: ServicePillar) {
  const fullUrl = `${SITE_URL}${pillar.href}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${fullUrl}#service`,
        name: pillar.title,
        serviceType: pillar.subtitle,
        description: pillar.summary,
        url: fullUrl,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${pillar.title} Capabilities`,
          itemListElement: pillar.subServices.map((sub) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: sub.title,
              description: sub.description,
              url: `${SITE_URL}${sub.href}`,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Brivya Solutions",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: pillar.title,
            item: fullUrl,
          },
        ],
      },
    ],
  };
}
