import { SITE_CONTACT } from "@/config/siteContact";
import { SERVICE_PILLARS, ServicePillar } from "@/config/servicesMegaMenu";
import {
  teamMembers,
  getActiveSocialLinks,
  TeamMember,
} from "@/config/team";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://www.brivyasols.live";

export const SITE_URL = rawSiteUrl.startsWith("http")
  ? rawSiteUrl
  : `https://${rawSiteUrl}`;

export function toAbsoluteAssetUrl(assetPath: string): string {
  if (!assetPath) return SITE_URL;
  if (assetPath.startsWith("http://") || assetPath.startsWith("https://")) {
    return encodeURI(assetPath);
  }
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${SITE_URL}${encodeURI(normalized)}`;
}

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
    alternateName: ["Brivya Tech Studio"],
    url: SITE_URL,
    mainEntityOfPage: SITE_URL,
    slogan: "We build digital products. We acquire customers. We automate growth.",
    description:
      "Brivya Solutions (brivyasols.live) is a digital product studio and customer acquisition engineering agency led by Founder & CEO Ahmed Touqeer Raan — specializing in Web Development, Google Ads, Meta Ads, AI & Business Automation, Cloud Solutions, Microsoft Office Add-ins, and Google Workspace Add-ons.",
    logo: {
      "@type": "ImageObject",
      url: toAbsoluteAssetUrl("/android-chrome-512x512.png"),
      contentUrl: toAbsoluteAssetUrl("/android-chrome-512x512.png"),
      width: 512,
      height: 512,
      caption: "Brivya Solutions Official Logo",
    },
    image: toAbsoluteAssetUrl("/images/Brivya Solutions Brand Identity Board.png"),
    areaServed: "Worldwide",
    knowsAbout: [
      "Web Development & Custom Software",
      "SaaS Product Engineering",
      "Google Ads Performance Marketing",
      "Meta Ads & Social Growth",
      "AI & Business Process Automation",
      "Autonomous AI Agents",
      "Cloud & Technology Solutions",
      "Microsoft Office Add-in Development",
      "Google Workspace Add-ons Development",
    ],
    email: SITE_CONTACT.channels.email,
    telephone: SITE_CONTACT.channels.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sargodha",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    founder: {
      "@id": `${SITE_URL}/#ahmed-toqeer-r`,
    },
    employee: [
      { "@id": `${SITE_URL}/#ahmed-toqeer-r` },
      { "@id": `${SITE_URL}/#aqsa-imran` },
      { "@id": `${SITE_URL}/#samavia-arshad` },
      { "@id": `${SITE_URL}/#raheela-ahsan` },
      { "@id": `${SITE_URL}/#mudassar-hussain` },
      { "@id": `${SITE_URL}/#abdul-aleem-arshad` },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: SITE_CONTACT.channels.email,
      telephone: SITE_CONTACT.channels.phone,
      url: `${SITE_URL}/start-project`,
      availableLanguage: ["English"],
    },
    ...(companySameAs.length > 0 ? { sameAs: companySameAs } : {}),
  };
}

export function buildAhmedFounderJsonLd() {
  const ahmed = teamMembers.find((member) => member.id === "ahmed-toqeer-r");
  const activeVerifiedSocials = getMemberVerifiedSocials(ahmed);
  const portraitUrl = toAbsoluteAssetUrl(
    ahmed?.image ?? "/images/team/ahmed-touqeer-raan-brivya-solutions-ceo.jpg"
  );
  const portraitCaption = "Ahmed Touqeer Raan — Founder & CEO of Brivya Solutions";

  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#ahmed-toqeer-r`,
    identifier: "ahmed-touqeer-raan",
    name: ahmed?.name ?? "Ahmed Touqeer Raan",
    alternateName: [
      "ahmedtouqeerr",
      "ahmedtouqeerraan",
      "ahmeen2812",
      "Ahmed Touqeer",
      "Touqeer Raan",
      "Ahmed Raan",
    ],
    givenName: "Ahmed",
    additionalName: "Touqeer",
    familyName: "Raan",
    jobTitle: "Founder & Chief Executive Officer (CEO)",
    disambiguatingDescription:
      "Founder & Chief Executive Officer (CEO) of Brivya Solutions (www.brivyasols.live) — software architect specializing in full-stack & frontend engineering, MERN stack, AI agents, AI automation, Google Workspace add-ons, and Microsoft Office add-ins.",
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
    brand: {
      "@id": `${SITE_URL}/#organization`,
    },
    url: `${SITE_URL}/leadership/ahmed-touqeer-raan`,
    mainEntityOfPage: `${SITE_URL}/leadership/ahmed-touqeer-raan`,
    image: [
      { url: portraitUrl, width: 1200, height: 1600 },
      {
        url: toAbsoluteAssetUrl("/images/team/ahmed-touqeer-raan-brivya-solutions-ceo-1x1.jpg"),
        width: 1200,
        height: 1200,
      },
      {
        url: toAbsoluteAssetUrl("/images/team/ahmed-touqeer-raan-brivya-solutions-ceo-4x3.jpg"),
        width: 1200,
        height: 900,
      },
      {
        url: toAbsoluteAssetUrl("/images/team/ahmed-touqeer-raan-brivya-solutions-ceo-16x9.jpg"),
        width: 1200,
        height: 675,
      },
    ].map(({ url, width, height }) => ({
      "@type": "ImageObject",
      url,
      contentUrl: url,
      width,
      height,
      caption: portraitCaption,
    })),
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
    image: toAbsoluteAssetUrl(member.image),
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
      description:
        "Explore deployed websites, AI automation systems, cloud builds, and verified ad results by Brivya Solutions.",
      url: `${SITE_URL}/work`,
    },
    {
      name: "Digital Products",
      description:
        "Explore VaultPulse, ProofGrid, FieldFlow, SignalDock, RelayDesk, and VoiceBook AI by Brivya Solutions.",
      url: `${SITE_URL}/products`,
    },
    {
      name: "About Brivya Solutions",
      description:
        "Meet Founder & CEO Ahmed Touqeer Raan, Co-Founder & COO Aqsa Imran, and our team.",
      url: `${SITE_URL}/about`,
    },
    {
      name: "Ahmed Touqeer Raan — CEO Profile",
      description:
        "Official leadership profile of Ahmed Touqeer Raan, Founder & Chief Executive Officer (CEO) of Brivya Solutions.",
      url: `${SITE_URL}/leadership/ahmed-touqeer-raan`,
    },
    {
      name: "Start a Project",
      description:
        "Discuss your custom website, SaaS build, paid ads growth, or AI automation system with Brivya Solutions.",
      url: `${SITE_URL}/start-project`,
    },
  ];

  return [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_CONTACT.companyName,
      alternateName: ["Brivya Solutions", "brivyasols.live", "Brivya"],
      url: SITE_URL,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      creator: {
        "@id": `${SITE_URL}/#ahmed-toqeer-r`,
      },
      about: {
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
  const abdulAleem = buildPersonEntityJsonLd("abdul-aleem-arshad", "abdul-aleem-arshad");

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...(aqsa ? [aqsa] : []),
      ...(samavia ? [samavia] : []),
      ...(raheela ? [raheela] : []),
      ...(mudassar ? [mudassar] : []),
      ...(abdulAleem ? [abdulAleem] : []),
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#page`,
        url: `${SITE_URL}/about`,
        name: "About Brivya Solutions — Leadership, Engineering & Growth Team",
        description:
          "Meet the Brivya Solutions leadership and engineering team led by Founder & CEO Ahmed Touqeer Raan and Co-Founder & COO Aqsa Imran.",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: toAbsoluteAssetUrl("/images/team/ahmed-touqeer-raan-brivya-solutions-ceo.jpg"),
          contentUrl: toAbsoluteAssetUrl("/images/team/ahmed-touqeer-raan-brivya-solutions-ceo.jpg"),
          width: 1200,
          height: 1600,
          caption: "Ahmed Touqeer Raan, Founder and CEO of Brivya Solutions",
        },
        mainEntity: {
          "@id": `${SITE_URL}/#organization`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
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
            name: "About & Leadership",
            item: `${SITE_URL}/about`,
          },
        ],
      },
    ],
  };
}

export function buildProductsPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/products#collection`,
        name: "Digital Products | Brivya Solutions",
        description:
          "Original SaaS platforms, subscription applications, productivity utilities, and digital toolkits crafted by Brivya Solutions under Founder & CEO Ahmed Touqeer Raan.",
        url: `${SITE_URL}/products`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Brivya Solutions", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Digital Products", item: `${SITE_URL}/products` },
        ],
      },
    ],
  };
}

export function buildContactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/start-project#page`,
        name: "Start a Project | Brivya Solutions",
        description:
          "Consult with Brivya Solutions and Founder & CEO Ahmed Touqeer Raan on custom websites, SaaS builds, Google & Meta Ads, AI automation, and Workspace add-ons.",
        url: `${SITE_URL}/start-project`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Brivya Solutions", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Start a Project", item: `${SITE_URL}/start-project` },
        ],
      },
    ],
  };
}

export function buildCaseStudyJsonLd(project: {
  slug: string;
  title: string;
  summary: string;
  coverImage: string;
  discipline?: string;
}) {
  const fullUrl = `${SITE_URL}/work/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${fullUrl}#case-study`,
        name: project.title,
        description: project.summary,
        url: fullUrl,
        image: toAbsoluteAssetUrl(project.coverImage),
        ...(project.discipline ? { genre: project.discipline } : {}),
        creator: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        author: { "@id": `${SITE_URL}/#ahmed-toqeer-r` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Brivya Solutions", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` },
          { "@type": "ListItem", position: 3, name: project.title, item: fullUrl },
        ],
      },
    ],
  };
}

export function buildCeoProfilePageJsonLd() {
  const ceoUrl = `${SITE_URL}/leadership/ahmed-touqeer-raan`;
  const portraitUrl = toAbsoluteAssetUrl(
    "/images/team/ahmed-touqeer-raan-brivya-solutions-ceo.jpg"
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${ceoUrl}#profile`,
        url: ceoUrl,
        dateCreated: "2026-12-03T00:00:00+05:00",
        dateModified: "2026-12-07T23:55:00+05:00",
        name: "Ahmed Touqeer Raan — Founder & CEO of Brivya Solutions",
        description:
          "Official leadership profile of Ahmed Touqeer Raan, Founder & Chief Executive Officer (CEO) of Brivya Solutions — software architect specializing in full-stack & frontend development, MERN stack, AI agents, AI automation, Google Workspace add-ons, and Microsoft Office add-ins.",
        primaryImageOfPage: portraitUrl,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        mainEntity: buildAhmedFounderJsonLd(),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Brivya Solutions", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "About & Leadership", item: `${SITE_URL}/about` },
          { "@type": "ListItem", position: 3, name: "Ahmed Touqeer Raan", item: ceoUrl },
        ],
      },
    ],
  };
}

export function buildWorkPageJsonLd(pageTitle: string, pageDescription: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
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
