/**
 * BRIVYA SOLUTIONS — CANONICAL TEAM & ABOUT PAGE CONFIGURATION
 *
 * Single source of truth for team members, leadership/specialist collections,
 * biographies, focal points, and verified social profiles.
 */

export type TeamCategory = "leadership" | "employee";

export type SocialPlatformKey =
  | "linkedin"
  | "github"
  | "x"
  | "instagram"
  | "tiktok"
  | "facebook"
  | "fiverr"
  | "upwork"
  | "portfolio"
  | "behance"
  | "dribbble";

export interface TeamSocialItem {
  readonly enabled: boolean;
  readonly url: string;
}

export type TeamSocialLinks = Record<SocialPlatformKey, TeamSocialItem>;

export interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly category: TeamCategory;
  readonly gender?: "male" | "female";
  readonly isPlaceholder: boolean;
  readonly image: string;
  readonly imageAlt: string;
  readonly imagePosition: string;
  readonly experience: string;
  readonly shortBio: string;
  readonly bio: readonly string[];
  readonly highlightTerms: readonly string[];
  /** Optional subset of platforms displayed on cards/hover before opening the modal. */
  readonly cardSocialPlatforms?: readonly SocialPlatformKey[];
  readonly socials: TeamSocialLinks;
  readonly displayOrder: number;
}

export interface AboutHeroConfig {
  readonly headlineLine1: string;
  readonly headlineAccentPrefix: string;
  readonly headlineAccentWord: string;
  readonly description: string;
  readonly watermarkLines: readonly [string, string, string];
}

export interface AboutCollectiveConfig {
  readonly eyebrow: string;
  readonly headline: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly watermarkWords: readonly string[];
}

export interface AboutSectionHeadings {
  readonly leadershipEyebrow: string;
  readonly leadershipHeading: string;
  readonly employeeEyebrow: string;
  readonly employeeHeading: string;
}

export interface AboutCtaConfig {
  readonly heading: string;
  readonly description: string;
  readonly primaryButtonText: string;
  readonly secondaryButtonText: string;
}

export interface AboutPageContentConfig {
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
  readonly hero: AboutHeroConfig;
  readonly sections: AboutSectionHeadings;
  readonly collective: AboutCollectiveConfig;
  readonly cta: AboutCtaConfig;
}

export const ABOUT_CONTENT: AboutPageContentConfig = {
  seo: {
    title: "About Brivya Solutions — Leadership & Team | Ahmed Touqeer Raan (CEO)",
    description:
      "Meet Ahmed Touqeer Raan, Founder & CEO of Brivya Solutions, Co-Founder & COO Aqsa Imran, and our digital growth team.",
  },
  hero: {
    headlineLine1: "Great work is never",
    headlineAccentPrefix: "built",
    headlineAccentWord: "alone.",
    description:
      "Brivya Solutions brings together engineering discipline, performance marketing, and intelligent automation under clear leadership—building reliable digital products and scalable growth systems for businesses worldwide.",
    watermarkLines: [
      "Different perspectives, shared craft",
      "Engineering, media & automation",
      "Collective execution & ambition",
    ],
  },
  sections: {
    leadershipEyebrow: "LEADERSHIP",
    leadershipHeading: "The founders shaping our direction.",
    employeeEyebrow: "TEAM MEMBERS",
    employeeHeading: "Specialists driving client growth.",
  },
  collective: {
    eyebrow: "THE COLLECTIVE",
    headline: "Different minds. Shared ambition. Meaningful work.",
    description:
      "Every product we ship, campaign we scale, and workflow we automate reflects the discipline of people who care deeply about getting the details right.",
    image: "/images/team/team.jpg",
    imageAlt: "The Brivya Solutions team",
    watermarkWords: ["Collective", "Craft", "Ambition"],
  },
  cta: {
    heading: "Let's build something meaningful together.",
    description:
      "Have an idea, a challenge or a project in mind? Let's discuss how the right people, technology and strategy can help bring it to life.",
    primaryButtonText: "Start a Project",
    secondaryButtonText: "Book a Consultation",
  },
} as const;

const EMPTY_EXTRA_SOCIALS = {
  fiverr: { enabled: false, url: "" },
  upwork: { enabled: false, url: "" },
  portfolio: { enabled: false, url: "" },
  behance: { enabled: false, url: "" },
  dribbble: { enabled: false, url: "" },
} as const;

/**
 * MASTER TEAM MEMBERS ARRAY (3 Active Team Records)
 * All UI cards, social overlays, expanded modals, and SEO structured data derive from here.
 */
export const teamMembers: readonly TeamMember[] = [
  // ===========================================================================
  // 01 — AHMED TOUQEER RAAN (Founder & CEO)
  // ===========================================================================
  {
    id: "ahmed-toqeer-r",
    name: "Ahmed Touqeer Raan",
    role: "Founder & Chief Executive Officer (CEO)",
    category: "leadership",
    gender: "male",
    isPlaceholder: false,

    image: "/images/team/Ahmed Touqeer Raan.png",
    imageAlt:
      "Ahmed Touqeer Raan, Founder & Chief Executive Officer (CEO) at Brivya Solutions",
    imagePosition: "50% 20%",

    experience: "Nearly 5 years in software engineering & digital products",
    shortBio:
      "Founder & CEO of Brivya Solutions — full-stack, frontend & MERN architect building SaaS platforms, AI agents, AI automation workflows, and Google & Microsoft add-on systems.",

    bio: [
      "Ahmed Touqeer Raan is the Founder and Chief Executive Officer (CEO) of Brivya Solutions, bringing nearly five years of hands-on experience in software development, SaaS architecture, and digital product engineering.",
      "He specialises in full-stack development, modern frontend engineering, and the MERN stack alongside Next.js, autonomous AI agents, AI business automation, Google Workspace add-ons, and Microsoft Office add-ins—turning complex operational challenges into dependable commercial software.",
      "As CEO of Brivya Solutions, Ahmed directs technical architecture, proprietary digital products, and client engineering delivery worldwide, pairing clean software craftsmanship with measurable business impact.",
    ],

    highlightTerms: [
      "Founder & Chief Executive Officer (CEO)",
      "Full-Stack Development",
      "Frontend Engineering",
      "MERN Stack",
      "AI Agents",
      "AI Automation",
      "Google & Office Add-ons",
      "Brivya Solutions",
    ],

    // Card displays X, GitHub, and LinkedIn; expanded profile shows all 6 profiles
    cardSocialPlatforms: ["x", "github", "linkedin"],
    socials: {
      linkedin: {
        enabled: true,
        url: "https://www.linkedin.com/in/ahmed-touqeer-raan-4105503a7/",
      },
      github: {
        enabled: true,
        url: "https://github.com/ahmeen2812",
      },
      x: {
        enabled: true,
        url: "https://x.com/ahmedtouqeerr",
      },
      instagram: {
        enabled: true,
        url: "https://www.instagram.com/ahmedtouqeerraan?lqvp=dGp6NGY1M2lwYTNm",
      },
      tiktok: {
        enabled: true,
        url: "https://www.tiktok.com/@ahmedtouqeerraan",
      },
      facebook: {
        enabled: true,
        url: "https://www.facebook.com/ahmedtouqeerraan",
      },
      ...EMPTY_EXTRA_SOCIALS,
    },
    displayOrder: 1,
  },

  // ===========================================================================
  // 02 — AQSA IMRAN (Co-Founder & COO)
  // ===========================================================================
  {
    id: "aqsa-imran",
    name: "Aqsa Imran",
    role: "Co-Founder & Chief Operating Officer (COO)",
    category: "leadership",
    gender: "female",
    isPlaceholder: false,

    image: "/images/team/aqsa-imran.jpg",
    imageAlt: "Aqsa Imran, Co-Founder & Chief Operating Officer (COO) at Brivya Solutions",
    imagePosition: "50% 20%",

    experience: "3+ years in Google Ads, Meta Ads & studio operations",
    shortBio:
      "Co-Founder & Chief Operating Officer (COO) directing high-ROI Google Ads, Meta Ads customer acquisition strategies, client growth scaling, and day-to-day studio operations.",

    bio: [
      "Aqsa Imran is the Co-Founder and Chief Operating Officer (COO) of Brivya Solutions, bringing more than three years of specialized experience in performance marketing, digital advertising, and agency operations.",
      "She architects full-funnel Google Ads and Meta Ads growth systems—overseeing audience segmentation, conversion tracking diagnostics, creative testing, budget allocation, and continuous ROAS optimization across international client accounts.",
      "At Brivya Solutions, Aqsa ensures seamless execution between engineering and paid media teams so every digital product and marketing engagement launches cleanly and scales predictably.",
    ],

    highlightTerms: [
      "Co-Founder & COO",
      "Google Ads",
      "Meta Ads",
      "Campaign Strategy",
      "ROAS Optimization",
      "Studio Operations",
    ],

    cardSocialPlatforms: ["linkedin", "instagram", "facebook"],
    socials: {
      linkedin: {
        enabled: true,
        url: "https://www.linkedin.com/in/aqsa-imran-01362642b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      github: { enabled: false, url: "" },
      x: { enabled: false, url: "" },
      instagram: {
        enabled: true,
        url: "https://www.instagram.com/aqsaimran432?utm_source=qr&bqrl=YjF3YWpxbTFrOHM2",
      },
      tiktok: { enabled: false, url: "" },
      facebook: {
        enabled: true,
        url: "https://www.facebook.com/share/1AWhXL7sxm/",
      },
      ...EMPTY_EXTRA_SOCIALS,
    },
    displayOrder: 2,
  },

  // ===========================================================================
  // 03 — SAMAVIA ARSHAD (Google Ads & Meta Ads Specialist)
  // ===========================================================================
  {
    id: "samavia-arshad",
    name: "Samavia Arshad",
    role: "Google Ads & Meta Ads Specialist",
    category: "employee",
    gender: "female",
    isPlaceholder: false,

    image: "/images/team/samavia.jpeg",
    imageAlt: "Samavia Arshad, Google Ads & Meta Ads Specialist at Brivya Solutions",
    imagePosition: "50% 18%",

    experience: "3–4 years in Google Ads & Meta Ads",
    shortBio:
      "Google Ads and Meta Ads specialist with 3–4 years of live campaign management experience, driving measurable ROI, search intent capture, and transparent live client overviews.",

    bio: [
      "Samavia Arshad is a Google Ads and Meta Ads Specialist at Brivya Solutions with 3 to 4 years of hands-on performance marketing experience managing live multi-region ad accounts.",
      "She runs personal live campaign overviews and account walkthroughs—helping clients see real-time Search, Display, YouTube, Facebook, and Instagram ad performance, conversion tracking health, and cost-per-acquisition improvements firsthand.",
      "Across ecommerce, local service businesses, and B2B lead funnels, Samavia combines structured keyword matrices, disciplined negative-keyword hygiene, and Meta creative split testing to scale profitable return on ad spend.",
    ],

    highlightTerms: [
      "Google Ads",
      "Meta Ads",
      "Live Campaign Overviews",
      "ROAS Scaling",
      "Conversion Diagnostics",
    ],

    cardSocialPlatforms: ["instagram", "facebook", "tiktok"],
    socials: {
      linkedin: { enabled: false, url: "" },
      github: { enabled: false, url: "" },
      x: { enabled: false, url: "" },
      instagram: {
        enabled: true,
        url: "https://www.instagram.com/samaviagoogleadsexpert?gwpx=dmM2M2VwbzRkbWow",
      },
      tiktok: {
        enabled: true,
        url: "https://www.tiktok.com/@samaviagoogleadsexpert?_r=1&_t=ZN-9BqBT4uEijm",
      },
      facebook: {
        enabled: true,
        url: "https://www.facebook.com/share/1Cx64iQDRT/",
      },
      ...EMPTY_EXTRA_SOCIALS,
    },
    displayOrder: 1,
  },

  // ===========================================================================
  // 04 — RAHEELA AHSAN (Client Acquisition & Social Media Manager)
  // ===========================================================================
  {
    id: "raheela-ahsan",
    name: "Raheela Ahsan",
    role: "Client Acquisition & Social Media Manager",
    category: "employee",
    gender: "female",
    isPlaceholder: false,

    image: "/images/team/raheela-ahsan.jpg",
    imageAlt:
      "Raheela Ahsan, Client Acquisition & Social Media Manager at Brivya Solutions",
    imagePosition: "50% 25%",

    experience: "Lead generation, B2B outreach & social media growth",
    shortBio:
      "Client Acquisition & Social Media Manager connecting global businesses with Brivya Solutions and managing brand social presence.",

    bio: [
      "Raheela Ahsan serves as Client Acquisition & Social Media Manager at Brivya Solutions, bridging strategic outbound lead generation with consistent digital brand storytelling.",
      "She oversees prospect research, qualified lead discovery, and client outreach pipelines—connecting growing companies in need of custom software, AI automation, and paid media with our engineering and marketing teams.",
      "Alongside new-business acquisition, Raheela manages Brivya Solutions' social media channels, ensuring portfolio launches, technical insights, and client wins are communicated cleanly across platforms.",
    ],

    highlightTerms: [
      "Client Acquisition & Social Media Manager",
      "Brivya Solutions",
      "lead generation",
      "client outreach pipelines",
      "social media channels",
    ],

    cardSocialPlatforms: ["linkedin", "instagram", "facebook"],
    socials: {
      linkedin: {
        enabled: true,
        url: "https://www.linkedin.com/in/raheela-ahsan-5091aa453",
      },
      github: { enabled: false, url: "" },
      x: { enabled: false, url: "" },
      instagram: {
        enabled: true,
        url: "https://www.instagram.com/raheela0186?avpt=MXg4bTZsZjlmMDNoNA==",
      },
      tiktok: { enabled: false, url: "" },
      facebook: {
        enabled: true,
        url: "https://www.facebook.com/profile.php?id=61597111198167&mibextid=ZbWKwL",
      },
      ...EMPTY_EXTRA_SOCIALS,
    },
    displayOrder: 2,
  },

  // ===========================================================================
  // 05 — MUDASSAR HUSSAIN (Frontend Developer & Client Growth Specialist)
  // ===========================================================================
  {
    id: "mudassar-hussain",
    name: "Mudassar Hussain",
    role: "Frontend Developer & Client Growth Specialist",
    category: "employee",
    gender: "male",
    isPlaceholder: false,

    image: "/images/team/mudassar-hussain.jpeg",
    imageAlt:
      "Mudassar Hussain, Frontend Developer & Client Growth Specialist at Brivya Solutions",
    imagePosition: "50% 20%",

    experience: "Frontend engineering & B2B client acquisition",
    shortBio:
      "Frontend Developer crafting responsive React & Next.js interfaces while driving outbound growth discovery and new client partnerships for Brivya Solutions.",

    bio: [
      "Mudassar Hussain serves as Frontend Developer & Client Growth Specialist at Brivya Solutions, combining modern interface engineering with proactive business development.",
      "On the technical side, he builds clean, responsive frontend experiences in React, Next.js, and Tailwind CSS—turning design systems into fast, accessible production interfaces.",
      "On the growth side, Mudassar actively scouts high-potential client opportunities, manages outbound discovery, and connects founders and businesses with Brivya Solutions' engineering and marketing capabilities.",
    ],

    highlightTerms: [
      "Frontend Development",
      "React & Next.js",
      "Client Acquisition",
      "Growth Discovery",
    ],

    // Temporary dummy socials until real URLs are supplied
    cardSocialPlatforms: ["linkedin", "github", "x"],
    socials: {
      linkedin: {
        enabled: true,
        url: "https://www.linkedin.com/in/mudassar-hussain-brivya-placeholder",
      },
      github: {
        enabled: true,
        url: "https://github.com/mudassar-hussain-brivya-placeholder",
      },
      x: {
        enabled: true,
        url: "https://x.com/mudassar_brivya_placeholder",
      },
      instagram: { enabled: false, url: "" },
      tiktok: { enabled: false, url: "" },
      facebook: { enabled: false, url: "" },
      ...EMPTY_EXTRA_SOCIALS,
    },
    displayOrder: 3,
  },

  // ===========================================================================
  // 06 — ABDUL ALEEM ARSHAD (Junior Front-End Web Developer)
  // ===========================================================================
  {
    id: "abdul-aleem-arshad",
    name: "Abdul Aleem Arshad",
    role: "Junior Front-End Web Developer",
    category: "employee",
    gender: "male",
    isPlaceholder: false,

    image: "/images/team/Aleem.png",
    imageAlt:
      "Abdul Aleem Arshad, Junior Front-End Web Developer at Brivya Solutions",
    imagePosition: "50% 15%",

    experience: "Front-end UI engineering & responsive web interfaces",
    shortBio:
      "Junior Front-End Web Developer building responsive web interfaces, reusable UI components, and modern user experiences at Brivya Solutions.",

    bio: [
      "Abdul Aleem Arshad is a Junior Front-End Web Developer at Brivya Solutions, contributing to clean, responsive user interfaces and modern web experiences across client projects.",
      "He works closely with the engineering team using modern HTML, CSS, Tailwind CSS, JavaScript, and React/Next.js component workflows—translating design layouts into accessible, mobile-ready pages.",
      "At Brivya Solutions, Aleem focuses on front-end precision, cross-browser reliability, and smooth interactive polish across websites and web applications.",
    ],

    highlightTerms: [
      "Front-End Development",
      "Responsive UI",
      "React & Next.js",
      "Tailwind CSS",
    ],

    cardSocialPlatforms: ["linkedin", "instagram", "facebook"],
    socials: {
      linkedin: {
        enabled: true,
        url: "https://www.linkedin.com/in/abdul-aleem-arshad-malik-45156439a/",
      },
      github: { enabled: false, url: "" },
      x: { enabled: false, url: "" },
      instagram: {
        enabled: true,
        url: "https://www.instagram.com/a.aleem_malik018/",
      },
      tiktok: { enabled: false, url: "" },
      facebook: {
        enabled: true,
        url: "https://web.facebook.com/profile.php?id=61574261412098",
      },
      ...EMPTY_EXTRA_SOCIALS,
    },
    displayOrder: 4,
  },
];

/**
 * Derived category collections exported directly from the canonical master array.
 */
export const leadershipMembers: readonly TeamMember[] = teamMembers
  .filter((member) => member.category === "leadership")
  .sort((a, b) => a.displayOrder - b.displayOrder);

export const employeeMembers: readonly TeamMember[] = teamMembers
  .filter((member) => member.category === "employee")
  .sort((a, b) => a.displayOrder - b.displayOrder);

export function getLeadershipMembers(members: readonly TeamMember[] = teamMembers): TeamMember[] {
  return members
    .filter((member) => member.category === "leadership")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getEmployeeMembers(members: readonly TeamMember[] = teamMembers): TeamMember[] {
  return members
    .filter((member) => member.category === "employee")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function isValidSocialUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export const SOCIAL_PLATFORM_ORDER: readonly SocialPlatformKey[] = [
  "linkedin",
  "github",
  "x",
  "instagram",
  "tiktok",
  "facebook",
  "fiverr",
  "upwork",
  "portfolio",
  "behance",
  "dribbble",
] as const;

export interface ActiveSocialLink {
  readonly platform: SocialPlatformKey;
  readonly url: string;
}

/**
 * Resolves verified active social links, optionally restricted to a specific platform order.
 */
export function getActiveSocialLinks(
  socials: TeamSocialLinks,
  allowedPlatforms?: readonly SocialPlatformKey[]
): ActiveSocialLink[] {
  const order = allowedPlatforms ?? SOCIAL_PLATFORM_ORDER;
  return order
    .filter((platform) => {
      const entry = socials[platform];
      return Boolean(entry?.enabled && isValidSocialUrl(entry.url));
    })
    .map((platform) => ({
      platform,
      url: socials[platform].url.trim(),
    }));
}

export function getMemberInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "BS";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}
