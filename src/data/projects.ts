/**
 * BRIVYA SOLUTIONS — CENTRAL PROJECT PORTFOLIO CATALOG
 * Single source of truth powering `/work` (Work Hero, Category Navigation,
 * Project Index, Google Ads Results Gallery, Right-Side Presentation) and
 * `/work/[slug]` Case Study pages.
 *
 * Categories with zero published projects display their standby state until assets are added.
 */

export type WorkCategoryId =
  | "web-development"
  | "google-ads"
  | "meta-ads"
  | "ai-business-automation"
  | "cloud-technology-solutions"
  | "office-addin-development"
  | "google-addons-development";

export interface WorkCategoryDefinition {
  readonly id: WorkCategoryId;
  readonly order: number;
  readonly indexLabel: string;
  readonly title: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly heading: string;
  readonly description: string;
  readonly folder: string;
  readonly serviceHref: string;
  readonly standbyNote: string;
}

export interface ProjectGalleryItem {
  readonly src: string;
  readonly label: string;
  readonly caption: string;
  readonly alt: string;
}

export interface ProjectCaseStudy {
  readonly isConceptDemo: boolean;
  readonly conceptNote: string;
  readonly overview: string;
  readonly challenge?: string;
  readonly approach?: string;
  readonly solution?: string;
  readonly keyFeatures?: readonly string[];
  readonly technologies?: readonly string[];
  readonly scopeItems?: readonly string[];
  readonly galleryItems: readonly ProjectGalleryItem[];
}

export interface Project {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly serviceType: string;
  readonly categoryId: WorkCategoryId;
  readonly category: string;
  readonly summary: string;
  readonly coverImage: string;
  readonly coverAlt: string;
  readonly gallery: readonly string[];
  readonly year?: string;
  readonly archiveStatus?: string;
  readonly platform: readonly string[];
  readonly deliverablesLabel: string;
  readonly status: "published" | "draft";
  readonly featured?: boolean;
  readonly caseStudy: ProjectCaseStudy;
}

export interface WorkCategoryWithProjects extends WorkCategoryDefinition {
  readonly count: number;
  readonly projects: readonly Project[];
}

export type WorkCategoryWithCount = WorkCategoryWithProjects;

export interface GoogleAdsResultItem {
  readonly id: string;
  readonly src: string;
  readonly client: string;
  readonly title: string;
  readonly metricHighlight: string;
  readonly caption: string;
  readonly orientation: "landscape" | "portrait";
}

export const workCategories: readonly WorkCategoryDefinition[] = [
  {
    id: "web-development",
    order: 1,
    indexLabel: "01",
    title: "Web Development & Custom Software",
    label: "Web Development & Custom Software",
    shortLabel: "Web Development",
    heading: "Digital experiences built to work beautifully.",
    description:
      "We design and develop interactive WebGL flagships, luxury storefronts, custom web applications, and high-throughput backend platforms that pair editorial craft with reliable engineering.",
    folder: "/projects/web-development/",
    serviceHref: "/services/web-development/custom-websites",
    standbyNote:
      "Upload project screenshots to public/projects/web-development/ and register entries in src/data/projects.ts.",
  },
  {
    id: "google-ads",
    order: 2,
    indexLabel: "02",
    title: "Google Ads & Performance Marketing",
    label: "Google Ads & Performance Marketing",
    shortLabel: "Google Ads",
    heading: "Turn search intent into meaningful opportunities.",
    description:
      "Real client campaign dashboards, lead-form conversions, search auction insights, and verified performance snapshots across regional and international accounts.",
    folder: "/projects/google-ads/",
    serviceHref: "/services/google-ads/search",
    standbyNote:
      "Selected Search, Display, and YouTube campaign visual case records are being prepared in public/projects/google-ads/.",
  },
  {
    id: "meta-ads",
    order: 3,
    indexLabel: "03",
    title: "Meta Ads & Social Growth",
    label: "Meta Ads & Social Growth",
    shortLabel: "Meta Ads",
    heading: "Creative campaigns with a measurable purpose.",
    description:
      "Direct-response Meta advertising, messaging lead acquisition, and e-commerce purchase funnels tracked across Facebook, Instagram, and store revenue dashboards.",
    folder: "/projects/meta-ads/",
    serviceHref: "/services/meta-ads/creative-strategy",
    standbyNote:
      "Selected Meta Ads campaign results are being updated.",
  },
  {
    id: "ai-business-automation",
    order: 4,
    indexLabel: "04",
    title: "AI & Business Automation",
    label: "AI & Business Automation",
    shortLabel: "AI & Automation",
    heading: "Practical automation for growing businesses.",
    description:
      "Autonomous revenue, support, and SRE AI agents alongside visual workflow orchestration, RPA fleets, conversational assistants, WhatsApp sequences, and industry operations platforms.",
    folder: "/projects/ai-business-automation/",
    serviceHref: "/services/ai-automation/agents",
    standbyNote:
      "AI agent and automation showcases will be listed soon.",
  },
  {
    id: "cloud-technology-solutions",
    order: 5,
    indexLabel: "05",
    title: "Cloud & Technology Solutions",
    label: "Cloud & Technology Solutions",
    shortLabel: "Cloud & Systems",
    heading: "Reliable technology behind every connection.",
    description:
      "Multi-cloud infrastructure consoles, Kubernetes cluster orchestration, Infrastructure-as-Code pipelines, distributed observability, FinOps governance, and edge API platforms.",
    folder: "/projects/cloud-technology-solutions/",
    serviceHref: "/services/cloud-technology/cloud-deployment",
    standbyNote:
      "Cloud infrastructure and platform engineering showcases will be listed soon.",
  },
  {
    id: "office-addin-development",
    order: 6,
    indexLabel: "06",
    title: "Office Add-in Development",
    label: "Office Add-in Development",
    shortLabel: "Office Add-ins",
    heading: "Practical tools, right where work happens.",
    description:
      "We develop custom Microsoft Office and Microsoft 365 add-ins that extend familiar applications with useful functionality and streamlined workflows.",
    folder: "/projects/office-addin-development/",
    serviceHref: "/services/office-addins/word",
    standbyNote:
      "Selected Microsoft Word, Excel, Outlook, and Teams add-in projects are currently being curated and will be listed here soon.",
  },
  {
    id: "google-addons-development",
    order: 7,
    indexLabel: "07",
    title: "Google Add-ons Development",
    label: "Google Add-ons Development",
    shortLabel: "Google Add-ons",
    heading: "Extend the tools businesses already use.",
    description:
      "We develop Google Workspace add-ons and integrations that connect everyday applications with practical functionality and more efficient workflows.",
    folder: "/projects/google-addons-development/",
    serviceHref: "/services/google-addons/apps-script",
    standbyNote:
      "Selected Google Docs, Sheets, and Gmail Workspace add-on projects are currently being curated and will be listed here soon.",
  },
] as const;

export const WORK_CATEGORIES = workCategories;

export const WORK_PAGE_CONTENT = {
  seo: {
    title: "Selected Work & Digital Projects | Brivya Solutions",
    description:
      "Explore Brivya Solutions' work across web development, Google Ads, Meta Ads, AI agents & automation, cloud technology, and Google Workspace add-ons.",
  },
  hero: {
    eyebrow: "BRIVYA SOLUTIONS / SELECTED WORK",
    headline: "Where ideas become working systems.",
    description:
      "A considered selection of digital products, interactive web flagships, AI agents, cloud infrastructure and verified performance campaigns built to deliver measurable value.",
    ctaLinkLabel: "Explore selected projects",
    fallbackPrimaryImage: "/projects/hero/hero-main-web-big.png",
    fallbackPrimaryAlt:
      "Brivya Solutions — Veloce GT-X interactive WebGPU flagship preview",
    fallbackSecondaryImage: "/projects/hero/AI-agents-bottom-right-hero.png",
    fallbackSecondaryAlt:
      "Brivya Solutions — Vantage Rev autonomous B2B AI agent preview",
    fallbackTertiaryImage: "/projects/hero/google-ads-top-right-cornor.jpeg",
    fallbackTertiaryAlt:
      "Brivya Solutions — Verified Google Ads campaign performance metrics",
  },
  archive: {
    caseStudyLinkLabel: "View Case Study",
    previousLabel: "Previous Project",
    nextLabel: "Next Project",
  },
  cta: {
    heading: "Let's build something meaningful together.",
    description:
      "Have a product concept, platform architecture or automation workflow in mind? Let's discuss how our engineering and design team can bring it into production.",
    primaryButtonText: "Start a Project",
    secondaryButtonText: "Book a Consultation",
  },
} as const;

const STUDIO_DISCLOSURE =
  "Brivya Solutions Project Archive — Interfaces and campaign metrics reflect our engineering builds and client delivery work across web platforms, AI automation, cloud systems, and performance marketing.";

interface RawProjectSeed {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly serviceType: string;
  readonly categoryId: WorkCategoryId;
  readonly basePath: string;
  readonly screens: readonly string[];
  readonly screenLabels: readonly string[];
  readonly screenCaptions?: readonly string[];
  readonly summary: string;
  readonly platform: readonly string[];
  readonly featured?: boolean;
  readonly isConceptDemo?: boolean;
  readonly challenge: string;
  readonly approach: string;
  readonly solution: string;
  readonly keyFeatures: readonly string[];
  readonly technologies: readonly string[];
  readonly scopeItems: readonly string[];
}

const CATEGORY_LABEL_MAP = new Map<WorkCategoryId, string>(
  WORK_CATEGORIES.map((c) => [c.id, c.label])
);

function buildProject(seed: RawProjectSeed): Project {
  const category = CATEGORY_LABEL_MAP.get(seed.categoryId) ?? "Selected Work";
  const paths = seed.screens.map((file) => `${seed.basePath}/${file}`);

  const galleryItems: ProjectGalleryItem[] = paths.map((src, idx) => {
    const label = seed.screenLabels[idx] ?? `View ${String(idx + 1).padStart(2, "0")}`;
    const caption =
      seed.screenCaptions?.[idx] ??
      `${seed.title} — ${label} module built for ${seed.serviceType.toLowerCase()}.`;
    return {
      src,
      label,
      caption,
      alt: `${seed.title} — ${label}`,
    };
  });

  return {
    id: seed.id,
    slug: seed.slug,
    title: seed.title,
    serviceType: seed.serviceType,
    categoryId: seed.categoryId,
    category,
    summary: seed.summary,
    coverImage: paths[0],
    coverAlt: `${seed.title} (${seed.serviceType}) primary showcase view`,
    gallery: paths,
    year: "2026",
    archiveStatus: "Selected Work · 2026",
    platform: seed.platform,
    deliverablesLabel: `${paths.length} ${paths.length === 1 ? "View" : "Views"}`,
    status: "published",
    featured: seed.featured,
    caseStudy: {
      isConceptDemo: Boolean(seed.isConceptDemo),
      conceptNote: STUDIO_DISCLOSURE,
      overview: seed.summary,
      challenge: seed.challenge,
      approach: seed.approach,
      solution: seed.solution,
      keyFeatures: seed.keyFeatures,
      technologies: seed.technologies,
      scopeItems: seed.scopeItems,
      galleryItems,
    },
  };
}

// ============================================================================
// SHARED SCREEN PATTERNS
// ============================================================================
const WEBGL_7_SCREENS = [
  "01_hero_webgl_reveal.png",
  "02_scroll_dolly_story.png",
  "03_exploded_3d_anatomy.png",
  "04_interactive_3d_configurator.png",
  "05_cinematic_macro_chapter.png",
  "06_engineering_specs_telemetry.png",
  "07_reserve_finale_footer.png",
] as const;

const WEBGL_7_LABELS = [
  "WebGL Hero Reveal",
  "Scroll-Driven Story",
  "Exploded 3D Anatomy",
  "Interactive Configurator",
  "Macro Craft Chapter",
  "Engineering Telemetry",
  "Reservation Finale",
] as const;

const ECOMMERCE_5_SCREENS = [
  "01_Store_Homepage.png",
  "02_Product_Collection.png",
  "03_Product_Detail.png",
  "04_Shopping_Cart.png",
  "05_Checkout.png",
] as const;

const ECOMMERCE_5_LABELS = [
  "Editorial Storefront",
  "Curated Collection",
  "Product Detail & Specs",
  "Slide-Out Cart",
  "Express Checkout",
] as const;

const ASSISTANT_5_SCREENS = [
  "01_Live_Chat_Inbox.png",
  "02_Assistant_Config.png",
  "03_Knowledge_Base.png",
  "04_Human_Handoff.png",
  "05_Chat_Analytics.png",
] as const;

const ASSISTANT_5_LABELS = [
  "Live Chat Inbox",
  "Assistant Rules & Config",
  "Knowledge Base Grounding",
  "Human Handoff Routing",
  "Resolution Analytics",
] as const;

const WHATSAPP_5_SCREENS = [
  "01_WhatsApp_Inbox.png",
  "02_Email_Campaign_Builder.png",
  "03_Template_Manager.png",
  "04_Automation_Sequences.png",
  "05_Delivery_Consent_Analytics.png",
] as const;

const WHATSAPP_5_LABELS = [
  "Verified WhatsApp Inbox",
  "Email Campaign Builder",
  "Approved Template Manager",
  "Automation Sequences",
  "Delivery & Consent Analytics",
] as const;

const WEB_SITE_5_SCREENS = [
  "01_Homepage.png",
  "02_Services_Overview.png",
  "03_Features_Capabilities.png",
  "04_Projects_Portfolio.png",
  "05_About_Contact.png",
] as const;

// ============================================================================
// GOOGLE ADS — ALL 31 VERIFIED RESULT CAPTURES (ORDERED BEST-FIRST)
// ============================================================================
export const GOOGLE_ADS_RESULTS: readonly GoogleAdsResultItem[] = [
  {
    id: "gads-01",
    src: "/projects/google-ads/WhatsApp Image 2026-11-13 at 9.22.56 PM.jpeg",
    client: "MT Enterprise",
    title: "MT Enterprise — 97 Lead Forms in 7 Days",
    metricHighlight: "439 Clicks · 97 Lead Forms · Rs 81 Avg. CPC",
    caption:
      "Seven-day conversion sprint generating 97 qualified lead form submissions from 1,818 impressions at Rs 81 average CPC.",
    orientation: "landscape",
  },
  {
    id: "gads-02",
    src: "/projects/google-ads/WhatsApp Image 2026-11-13 at 9.13.51 PM.jpeg",
    client: "MT Enterprise",
    title: "MT Enterprise — 125 Total Conversions",
    metricHighlight: "641 Clicks · 4.11K Impressions · 125 Conversions",
    caption:
      "Full-funnel Search performance scaling MT Enterprise commercial chiller repair campaigns to 125 tracked conversions.",
    orientation: "landscape",
  },
  {
    id: "gads-03",
    src: "/projects/google-ads/WhatsApp Image 2026-11-13 at 9.18.06 PM.jpeg",
    client: "Himalayan Pink Salt",
    title: "Himalayan Pink Salt — High-Volume Search Scale",
    metricHighlight: "4.86K Clicks · 170K Impressions · Rs 152 Cost/Conv",
    caption:
      "Sustained search acquisition scaling to 170K impressions and 4,860 targeted clicks with disciplined cost-per-conversion.",
    orientation: "landscape",
  },
  {
    id: "gads-04",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.44 PM (1).jpeg",
    client: "Bahrain Movers",
    title: "Bahrain Movers — 313 Tracked Conversion Results",
    metricHighlight: "313 Goal Results · 170 Phone Calls · 128 Contacts",
    caption:
      "Conversion goal breakdown capturing 170 direct phone call leads, 128 contact inquiries, and 15 map direction actions.",
    orientation: "landscape",
  },
  {
    id: "gads-05",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.44 PM.jpeg",
    client: "Bahrain Movers",
    title: "Bahrain Movers — 533 Clicks & 13.2K Impressions",
    metricHighlight: "533 Clicks · 13.2K Impressions · Rs 810 Avg. CPC",
    caption:
      "Regional Bahrain relocation search campaign overview spanning June through September with steady daily click velocity.",
    orientation: "landscape",
  },
  {
    id: "gads-06",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.44 PM (2).jpeg",
    client: "Bahrain Movers",
    title: "Bahrain Movers — 91.67% Search Impression Share",
    metricHighlight: "91.67% Impression Share · #1 Auction Leader",
    caption:
      "Search auction insights outperforming competing moving domains (next highest competitor at 25.00% impression share).",
    orientation: "portrait",
  },
  {
    id: "gads-07",
    src: "/projects/google-ads/WhatsApp Image 2026-11-13 at 9.11.42 PM.jpeg",
    client: "Homexa Kuwait",
    title: "Homexa Kuwait — Appliance Repair Search Campaigns",
    metricHighlight: "326 Clicks · 2.7K Impressions · 2 Active Campaigns",
    caption:
      "Targeted Kuwait home-appliance maintenance campaigns driving high-intent repair calls across washing machine and AC terms.",
    orientation: "landscape",
  },
  {
    id: "gads-08",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.42 PM (1).jpeg",
    client: "MK Movers Dubai",
    title: "MK Movers Dubai — 9.83K Impressions & 3.35% CTR",
    metricHighlight: "329 Clicks · 9.83K Impressions · 3.35% CTR",
    caption:
      "High-CTR relocation campaign across Dubai targeting residential and villa moving keywords.",
    orientation: "landscape",
  },
  {
    id: "gads-09",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.43 PM.jpeg",
    client: "MK Movers Dubai",
    title: "MK Movers Dubai — Auction Dominance Report",
    metricHighlight: "21.77% Impr. Share · 55.59% Top-of-Page Rate",
    caption:
      "Auction insights showing #1 overall impression share (21.77%) ahead of major UAE relocation competitors.",
    orientation: "landscape",
  },
  {
    id: "gads-10",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.43 PM (1).jpeg",
    client: "Asif Kayani Lawyer",
    title: "Asif Kayani Lawyer — Legal Lead Acquisition",
    metricHighlight: "287 Clicks · 4.01K Impressions · Rs 93 Avg. CPC",
    caption:
      "Legal search campaign achieving 81.8% optimization score and 287 qualified client clicks in under 30 days.",
    orientation: "landscape",
  },
  {
    id: "gads-11",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.40 PM (1).jpeg",
    client: "Bahrain Movers",
    title: "Bahrain Movers — 172 Mid-Campaign Lead Results",
    metricHighlight: "172 Results · 81 Contacts · 76 Phone Leads",
    caption:
      "Mid-quarter conversion milestone tracking 81 contact submissions and 76 inbound phone call conversions.",
    orientation: "portrait",
  },
  {
    id: "gads-12",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.41 PM.jpeg",
    client: "Bahrain Movers",
    title: "Bahrain Movers — 131 Conversion Actions",
    metricHighlight: "131 Results · 66 Contacts · 65 Phone Leads",
    caption:
      "Balanced lead split across direct website contact actions and trackable click-to-call leads.",
    orientation: "portrait",
  },
  {
    id: "gads-13",
    src: "/projects/google-ads/WhatsApp Image 2026-11-13 at 9.21.57 PM.jpeg",
    client: "MT Enterprise",
    title: "MT Enterprise — 45 Conversions Milestone",
    metricHighlight: "287 Clicks · 2.77K Impressions · 45 Conversions",
    caption:
      "First-month ramp-up hitting 45 verified conversions with strong ad relevance and steady CPC pacing.",
    orientation: "landscape",
  },
  {
    id: "gads-14",
    src: "/projects/google-ads/WhatsApp Image 2026-11-13 at 9.21.22 PM.jpeg",
    client: "MT Enterprise",
    title: "MT Enterprise — 25 Single-Day Conversions",
    metricHighlight: "114 Clicks · 503 Impressions · 25 Conversions",
    caption:
      "Peak daily conversion burst achieving 21.9% click-to-conversion efficiency on Rs 5.07K daily spend.",
    orientation: "landscape",
  },
  {
    id: "gads-15",
    src: "/projects/google-ads/WhatsApp Image 2026-11-13 at 9.22.29 PM.jpeg",
    client: "MT Enterprise",
    title: "MT Enterprise — High-Efficiency Daily Sprint",
    metricHighlight: "60 Clicks · 18 Conversions · Rs 66 Avg. CPC",
    caption:
      "Ultra-low Rs 66 average cost-per-click delivering 18 conversions from 60 targeted search clicks.",
    orientation: "landscape",
  },
  {
    id: "gads-16",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.39 PM.jpeg",
    client: "Bahrain Movers",
    title: "Bahrain Movers — Growth Phase Overview",
    metricHighlight: "243 Clicks · 5.24K Impressions · Rs 796 CPC",
    caption:
      "Expansion phase capture showing consistent click volume across core Bahrain relocation ad groups.",
    orientation: "landscape",
  },
  {
    id: "gads-17",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.40 PM.jpeg",
    client: "Bahrain Movers",
    title: "Bahrain Movers — First 100 Goal Results",
    metricHighlight: "100 Results · 76 Calls · 12 Directions · 9 Contacts",
    caption:
      "Early 100-result milestone confirming high phone-call intent across mobile searchers.",
    orientation: "portrait",
  },
  {
    id: "gads-18",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.41 PM (1).jpeg",
    client: "Ali Saudia Client",
    title: "Ali Saudia Client — Regional Search Acquisition",
    metricHighlight: "153 Clicks · 755 Impressions · Rs 216 Avg. CPC",
    caption:
      "Focused PKR 5,000/day search campaign generating 153 high-intent clicks at a 20.2% CTR.",
    orientation: "landscape",
  },
  {
    id: "gads-19",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.39 PM (1).jpeg",
    client: "Ali Saudia Client",
    title: "Ali Saudia Client — 50 Tracked Leads",
    metricHighlight: "50 Goal Results · 47 Phone Call Leads",
    caption:
      "Conversion action summary recording 47 direct phone call leads alongside contact and map actions.",
    orientation: "portrait",
  },
  {
    id: "gads-20",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.38 PM (1).jpeg",
    client: "Asif Kayani Lawyer",
    title: "Asif Kayani Lawyer — Campaign Launch Phase",
    metricHighlight: "143 Clicks · 2.02K Impressions · Rs 95 Avg. CPC",
    caption:
      "Initial search campaign ramp generating 143 clicks and 2,020 impressions at Rs 95 average CPC.",
    orientation: "landscape",
  },
  {
    id: "gads-21",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.37 PM (1).jpeg",
    client: "Asif Kayani Lawyer",
    title: "Asif Kayani Lawyer — Mobile Search Live Results",
    metricHighlight: "5 Same-Day Conversions · Rs 1.39K Cost",
    caption:
      "Mobile Google Ads console snapshot showing 5 live daily conversions at Rs 278 per legal inquiry.",
    orientation: "portrait",
  },
  {
    id: "gads-22",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.37 PM.jpeg",
    client: "Lawyers in Lahore",
    title: "Lawyers in Lahore — Ad Group Performance",
    metricHighlight: "4 Same-Day Conversions · Rs 465 Total Spend",
    caption:
      "Targeted Lahore legal services ad group delivering 4 tracked conversions for Rs 465 (~Rs 116 CPA).",
    orientation: "portrait",
  },
  {
    id: "gads-23",
    src: "/projects/google-ads/WhatsApp Image 2026-11-13 at 9.18.59 PM.jpeg",
    client: "MT Enterprise",
    title: "MT Enterprise — Initial 20 Conversions Cohort",
    metricHighlight: "150 Clicks · 20 Conversions · Zero Issues",
    caption:
      "Early campaign validation passing 20 verified conversions with healthy budget pacing.",
    orientation: "landscape",
  },
  {
    id: "gads-24",
    src: "/projects/google-ads/WhatsApp Image 2026-11-13 at 9.19.40 PM.jpeg",
    client: "MT Enterprise",
    title: "MT Enterprise — Early Impressions & CPC Check",
    metricHighlight: "150 Clicks · 1.93K Impressions · Rs 703 CPC",
    caption:
      "Impressions and click curve telemetry across the initial four weeks of campaign optimization.",
    orientation: "landscape",
  },
  {
    id: "gads-25",
    src: "/projects/google-ads/WhatsApp Image 2026-11-13 at 9.20.15 PM.jpeg",
    client: "MT Enterprise",
    title: "MT Enterprise — Zero-Issue Diagnostics Audit",
    metricHighlight: "Account · Ads · Bidding · Goals · Audiences Passed",
    caption:
      "All five Google Ads diagnostic health checks verified green with zero policy or tracking warnings.",
    orientation: "landscape",
  },
  {
    id: "gads-26",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.42 PM (2).jpeg",
    client: "MK Movers Dubai",
    title: "MK Movers Dubai — 7-Day Lead Campaign Launch",
    metricHighlight: "35 Clicks · 753 Impressions · Dubai Search",
    caption:
      "Seven-day Dubai mover lead-generation launch establishing baseline CPC and local search visibility.",
    orientation: "landscape",
  },
  {
    id: "gads-27",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.45 PM.jpeg",
    client: "Bahrain Movers",
    title: "Bahrain Movers — Extended Auction Benchmark",
    metricHighlight: "Outranking 3 Regional Moving Competitors (<10% vs 91%)",
    caption:
      "Extended auction comparison demonstrating dominant share against competing moving providers in Bahrain.",
    orientation: "portrait",
  },
  {
    id: "gads-28",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.42 PM.jpeg",
    client: "Ali Saudia Client",
    title: "Ali Saudia Client — Optimization & Spend Verification",
    metricHighlight: "70.1% Opt. Score · 153 Clicks · Rs 33.1K Spend",
    caption:
      "Secondary workstation verification of Ali Saudia Search campaign performance summary.",
    orientation: "landscape",
  },
  {
    id: "gads-29",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.36 PM.jpeg",
    client: "Conversion Tracking",
    title: "Google Ads Goal Verification — Outbound Clicks",
    metricHighlight: "5 Verified Outbound Click Actions",
    caption:
      "Live Google Ads goal configuration test confirming accurate tracking of outbound conversion clicks.",
    orientation: "portrait",
  },
  {
    id: "gads-30",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.37 PM (2).jpeg",
    client: "Conversion Tracking",
    title: "Goal Diagnostics — Group 1 Actions Active",
    metricHighlight: "Group 1 Goals Verified · 5 Results Logged",
    caption:
      "Conversion goal health verification confirming Group 1 action triggers register inside Google Ads.",
    orientation: "portrait",
  },
  {
    id: "gads-31",
    src: "/projects/google-ads/WhatsApp Image 2026-11-28 at 6.41.38 PM.jpeg",
    client: "Conversion Tracking",
    title: "Goal Diagnostics — Outbound Conversion Audit",
    metricHighlight: "Outbound Tag Firing Confirmed",
    caption:
      "Additional conversion tracking verification snapshot confirming clean event attribution.",
    orientation: "portrait",
  },
] as const;

// ============================================================================
// META ADS & SOCIAL GROWTH — ALL 5 VERIFIED RESULT CAPTURES
// ============================================================================
export const META_ADS_RESULTS: readonly GoogleAdsResultItem[] = [
  {
    id: "mads-01",
    src: "/projects/meta-ads/WhatsApp Image 2026-11-28 at 7.01.00 PM1.jpeg",
    client: "UK E-Commerce Sales",
    title: "Meta Sales Campaign — 30 Purchases at £1.11 CPA",
    metricHighlight: "30 Purchases · £1.11 Cost/Purchase · 44.1K Impressions",
    caption:
      "Active UK sales campaign achieving 30 tracked website purchases from £33.39 spend (27,755 reach, 44,124 impressions).",
    orientation: "portrait",
  },
  {
    id: "mads-02",
    src: "/projects/meta-ads/2.jpeg",
    client: "Wobo Digital",
    title: "Wobo Digital — 383 Messaging Conversations Started",
    metricHighlight: "223 + 160 Conversations · PKR 4.50 Min Cost/Message",
    caption:
      "Dual active Meta messaging engagement campaigns driving 160 conversations at PKR 4.50 and 223 at PKR 12.59.",
    orientation: "portrait",
  },
  {
    id: "mads-03",
    src: "/projects/meta-ads/WhatsApp Image 2026-11-28 at 7.01.00 PM.jpeg",
    client: "Regional Call Funnel",
    title: "Meta Call Campaign — 87 Calls Placed (30.5K Impr.)",
    metricHighlight: "87 Calls Placed · BDT 41.09 Cost/Call · 17.3K Reach",
    caption:
      "High-volume engagement campaign delivering 87 direct customer phone calls across 30,526 impressions.",
    orientation: "portrait",
  },
  {
    id: "mads-04",
    src: "/projects/meta-ads/WhatsApp Image 2026-11-28 at 7.01.01 PM.jpeg",
    client: "UK E-Commerce Sales",
    title: "Store Revenue Lift — +256.2% in 31 Days (£2,701.82)",
    metricHighlight: "+256.2% Growth · £2,701.82 (31d) · £3,460.34 (90d)",
    caption:
      "Store sales attribution following Meta acquisition scale-up reaching £2,701.82 in 31 days (+256.2% vs prior period).",
    orientation: "portrait",
  },
  {
    id: "mads-05",
    src: "/projects/meta-ads/WhatsApp Image 2026-11-28 at 7.01.01 PM (1).jpeg",
    client: "UK E-Commerce Sales",
    title: "UK Store Sales — Daily £125.39 Revenue Velocity",
    metricHighlight: "£125.39 Today · £341.48 Last 7 Days",
    caption:
      "Daily sales verification chart capturing sustained £125+ daily revenue velocity from paid social buyers.",
    orientation: "portrait",
  },
] as const;

// ============================================================================
// MASTER PROJECT SEEDS — ORDERED BEST-OF-THE-BEST AT THE FRONT
// ============================================================================
const SEEDS: readonly RawProjectSeed[] = [
  // --------------------------------------------------------------------------
  // 01 — WEB DEVELOPMENT & CUSTOM SOFTWARE (24 Real Projects, Best First)
  // --------------------------------------------------------------------------
  {
    id: "auralis-studio-one",
    slug: "auralis-studio-one-webgl-flagship",
    title: "Auralis Studio One",
    serviceType: "Interactive 3D WebGL Flagship",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium",
    screens: WEBGL_7_SCREENS,
    screenLabels: WEBGL_7_LABELS,
    summary:
      "A 7-chapter WebGPU and scroll-driven 3D acoustic flagship built for planar-magnetic wireless headphones, complete with exploded hardware anatomy and real-time configurator.",
    platform: ["Next.js", "WebGPU / Three.js", "GSAP ScrollTrigger"],
    featured: true,
    challenge:
      "Hardware flagships rarely communicate acoustic engineering precision through flat studio photography alone.",
    approach:
      "Synchronized real-time WebGPU lighting, scroll-choreographed camera dollies, and an interactive exploded driver breakdown at 60 FPS.",
    solution:
      "Seven seamless interactive chapters spanning hero reveal, exploded acoustic chamber, finish configurator, telemetry specs, and direct reservation.",
    keyFeatures: [
      "Real-time WebGPU 3D product stage locked to 60 FPS scroll choreography",
      "Exploded 50mm planar magnetic driver inspection layer",
      "Interactive acoustic finish configurator and engineering spec drawer",
    ],
    technologies: ["Next.js", "Three.js / WebGPU", "GSAP", "TypeScript"],
    scopeItems: ["3D Creative Direction", "WebGL Engineering", "7-Chapter Storytelling"],
  },
  {
    id: "chronos-cal-09",
    slug: "chronos-geneve-haute-horlogerie-webgl",
    title: "Chronos Cal. 09 Genève",
    serviceType: "Luxury 3D WebGL Experience",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium (9)",
    screens: WEBGL_7_SCREENS,
    screenLabels: WEBGL_7_LABELS,
    summary:
      "An haute horlogerie WebGL showcase built for a limited-edition Grade-5 titanium and 18k rose gold flying tourbillon timepiece.",
    platform: ["Next.js", "Real-Time WebGL", "Interactive Configurator"],
    featured: true,
    challenge:
      "Capturing microscopic mechanical watchmaking craft in a digital private salon experience.",
    approach:
      "Pairs editorial serif typography on deep obsidian canvas with an interactive orbitable tourbillon model and macro escapement chapters.",
    solution:
      "Seven bespoke exhibition chapters letting collectors orbit the caliber, inspect exploded gear trains, and reserve private salon viewings.",
    keyFeatures: [
      "Interactive 360° flying tourbillon orbit in WebGL",
      "Exploded mechanical movement and rose-gold case anatomy",
      "Bespoke collector allocation and private salon reservation flow",
    ],
    technologies: ["Next.js", "WebGPU / Three.js", "GSAP", "Tailwind CSS"],
    scopeItems: ["Haute Horlogerie Art Direction", "3D Tourbillon Stage", "Collector Salon UI"],
  },
  {
    id: "veloce-gtx-prototype",
    slug: "veloce-gtx-electric-hypercar-showcase",
    title: "Veloce GT-X Prototype",
    serviceType: "Automotive 3D Configurator",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium (10)",
    screens: WEBGL_7_SCREENS,
    screenLabels: WEBGL_7_LABELS,
    summary:
      "Interactive aerodynamic wind-tunnel and WebGPU configurator crafted for a 1,940 HP quad axial-flux electric hypercar prototype.",
    platform: ["WebGPU 60 FPS", "3D Configurator", "Telemetry UI"],
    challenge:
      "Demonstrating active carbon-fiber ground-effect aerodynamics and powertrain engineering inside a browser.",
    approach:
      "Built a moody wind-tunnel WebGPU hero that transitions smoothly into live CFD airflow visualization, exploded powertrain breakdown, and track spec telemetry.",
    solution:
      "Complete 7-chapter interactive vehicle showcase with live paint/aero configuration and build-slot reservation.",
    keyFeatures: [
      "Active CFD aerodynamic wind-tunnel scroll chapter",
      "Exploded quad axial-flux electric powertrain inspection",
      "Interactive exterior carbon & wheel configurator",
    ],
    technologies: ["WebGPU / Three.js", "Next.js", "GSAP ScrollTrigger", "TypeScript"],
    scopeItems: ["Automotive 3D UI", "Aerodynamic Storytelling", "Interactive Configurator"],
  },
  {
    id: "monolith-fjord-residence",
    slug: "monolith-fjord-residence-architecture-3d",
    title: "Monolith Fjord Residence",
    serviceType: "Architectural 3D Flagship",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium (2)",
    screens: WEBGL_7_SCREENS,
    screenLabels: WEBGL_7_LABELS,
    summary:
      "Spatial architectural showcase for a cantilevered board-formed concrete and structural glass sanctuary in Auriland Fjord, Norway.",
    platform: ["Spatial 3D Web", "Next.js", "Architectural Storytelling"],
    challenge:
      "Translating the dramatic elevation and material restraint of a cliffside fjord residence online.",
    approach:
      "Combines mist-lit dusk fjord cinematography with scroll-driven spatial floorplan dissection and material macro studies.",
    solution:
      "Seven architectural chapters guiding prospective buyers from exterior cliffside arrival to interior stone, timber, and structural engineering telemetry.",
    keyFeatures: [
      "Interactive 3D architectural residence inspection",
      "Material palette chapters featuring concrete, glass, and Nordic oak",
      "Private site-study inquiry and dossier reservation",
    ],
    technologies: ["Next.js", "Three.js", "GSAP", "Editorial Typography"],
    scopeItems: ["Architectural Art Direction", "Spatial 3D Storytelling", "Private Inquiry Flow"],
  },
  {
    id: "solaris-mf100-cinema",
    slug: "solaris-mf100-medium-format-cinema-web",
    title: "Solaris MF-100 Cinema",
    serviceType: "Cinema Hardware 3D Showcase",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium (8)",
    screens: WEBGL_7_SCREENS,
    screenLabels: WEBGL_7_LABELS,
    summary:
      "Hardware flagship for a 100MP medium-format cinema camera engineered with machined magnesium-alloy body and 11-element optical stack.",
    platform: ["WebGPU 3D", "Next.js", "Hardware Showcase"],
    challenge:
      "Presenting complex 11-element cinema optics and 16-bit RAW telemetry cleanly for cinematographers.",
    approach:
      "Paired tactile brass-and-matte-black product lighting with scroll-revealed optical glass separation and dynamic range telemetry.",
    solution:
      "Seven interactive chapters covering sensor architecture, optical stack disassembly, lens mount configurator, and production reservation.",
    keyFeatures: [
      "11-element cinema optical stack exploded 3D sequence",
      "17-stop dynamic range and 16-bit RAW pipeline telemetry",
      "Interactive lens mount and rig configurator",
    ],
    technologies: ["Next.js", "Three.js / WebGPU", "GSAP", "TypeScript"],
    scopeItems: ["Optical Hardware 3D UI", "Telemetry Visualization", "Pre-Order Experience"],
  },
  {
    id: "nocturne-extrait-07",
    slug: "nocturne-extrait-parfum-webgpu",
    title: "Nocturne Extrait N°07",
    serviceType: "Luxury Maison WebGPU Flagship",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium (4)",
    screens: WEBGL_7_SCREENS,
    screenLabels: WEBGL_7_LABELS,
    summary:
      "Real-time WebGPU glass caustics experience crafted for a 38% pure-oil haute parfumerie extrait housed in hand-blown smoked crystal.",
    platform: ["WebGPU Caustics", "Luxury Maison Web", "Next.js"],
    challenge:
      "Evoking scent notes of Omani frankincense, smoked oud, and black saffron through purely visual craft.",
    approach:
      "Rendered warm amber volumetric caustics over obsidian basalt combined with sculptural editorial serif typography.",
    solution:
      "Seven sensory chapters detailing botanical alchemy, crystal flacon sculpting, numbered engraving configuration, and boutique allocation.",
    keyFeatures: [
      "Real-time WebGPU crystal refraction and amber light caustics",
      "Ingredient origin and extraction purity storytelling",
      "Bespoke flacon engraving configurator",
    ],
    technologies: ["WebGPU Shaders", "Next.js", "GSAP", "Tailwind CSS"],
    scopeItems: ["Luxury Maison Direction", "Crystal Caustics Shader", "Bespoke Reservation UI"],
  },
  {
    id: "orbita-vanguard-mk4",
    slug: "orbita-vanguard-spacecraft-3d",
    title: "Orbita Vanguard MK-IV",
    serviceType: "Aerospace 3D Engineering Showcase",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium (3)",
    screens: WEBGL_7_SCREENS,
    screenLabels: WEBGL_7_LABELS,
    summary:
      "Aerospace interactive exhibition for an autonomous reusable LEO crew and cargo spacecraft built for 72-hour turnaround.",
    platform: ["WebGL Spacecraft", "Aerospace Telemetry", "Next.js"],
    challenge:
      "Communicating full-flow staged combustion propulsion and thermal shield tolerances to mission partners.",
    approach:
      "Placed an orbital spacecraft in low Earth orbit above a clean horizon line with scroll-linked propulsion disassembly.",
    solution:
      "Seven mission chapters detailing heat-shield geometry, propulsion modules, payload bay configurator, and manifest booking.",
    keyFeatures: [
      "Orbital vehicle WebGL hero with live mission telemetry cues",
      "Exploded heat-shield and propulsion stage inspection",
      "Interactive payload manifest configuration",
    ],
    technologies: ["Three.js", "Next.js", "GSAP ScrollTrigger", "TypeScript"],
    scopeItems: ["Aerospace Visual System", "3D Vehicle Breakdown", "Manifest Inquiry UI"],
  },
  {
    id: "kineta-k7-robotics",
    slug: "kineta-k7-surgical-robotics-web",
    title: "Kineta K-7 Surgical & Lab",
    serviceType: "Cleanroom Robotics 3D UI",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium (5)",
    screens: WEBGL_7_SCREENS,
    screenLabels: WEBGL_7_LABELS,
    summary:
      "Interactive 7-DoF ceramic-composite robotic arm showcase built for semiconductor and surgical lab automation at 0.01mm repeatability.",
    platform: ["WebGPU Kinematics", "Medical / Lab Tech", "Next.js"],
    challenge:
      "Demonstrating 4 kHz torque-sensing kinematics and cleanroom actuator precision cleanly.",
    approach:
      "Stark bright cleanroom palette paired with cobalt engineering accents and scroll-driven actuator joint breakdown.",
    solution:
      "Seven technical chapters spanning kinematic range, actuator core anatomy, end-effector configurator, and deployment telemetry.",
    keyFeatures: [
      "7-DoF kinematic arm exploration in real-time 3D",
      "Torque-sensing actuator and cleanroom sealing breakdown",
      "End-effector tooling configurator for lab integration",
    ],
    technologies: ["Three.js", "Next.js", "GSAP", "Engineering Telemetry UI"],
    scopeItems: ["Industrial Tech Design", "3D Kinematics", "Deployment Spec System"],
  },
  {
    id: "terra-glacial-sanctuary",
    slug: "terra-glacial-sanctuary-3d-terrain",
    title: "Terra Glacial Sanctuary",
    serviceType: "3D Topographic Hospitality Web",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium (6)",
    screens: WEBGL_7_SCREENS,
    screenLabels: WEBGL_7_LABELS,
    summary:
      "Interactive 3D Arctic topography experience spanning 420 km² of the Lyngen Alps leading to a six-suite glass wilderness sanctuary.",
    platform: ["3D Terrain WebGPU", "Hospitality Flagship", "Next.js"],
    challenge:
      "Letting guests explore remote Arctic expedition routes and elevation topology before booking.",
    approach:
      "Floating 3D topographic mountain diorama traced with illuminated ridge paths and seasonal light transitions.",
    solution:
      "Seven expedition chapters pairing interactive terrain flyovers with suite architecture and seasonal booking.",
    keyFeatures: [
      "Interactive 3D Arctic ridge terrain diorama",
      "Expedition route illumination and weather telemetry",
      "Private six-suite seasonal reservation flow",
    ],
    technologies: ["Three.js Terrain", "Next.js", "GSAP", "TypeScript"],
    scopeItems: ["3D Map Storytelling", "Hospitality UX", "Expedition Booking Flow"],
  },
  {
    id: "forma-atelier-milano",
    slug: "forma-atelier-milano-furniture-3d",
    title: "Forma Atelier Milano",
    serviceType: "Bespoke Furniture 3D Showcase",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium (7)",
    screens: WEBGL_7_SCREENS,
    screenLabels: WEBGL_7_LABELS,
    summary:
      "Gallery-grade architectural furniture showcase featuring hand-carved Italian walnut resting on monolithic honed Roman travertine.",
    platform: ["Next.js", "WebGL Material Inspector", "Gallery UI"],
    challenge:
      "Highlighting joinery craft, stone grain, and bouclé upholstery texture at museum-catalogue fidelity.",
    approach:
      "Warm sunlit architectural gallery aesthetic paired with 3D mortise-joinery disassembly and tactile material swapping.",
    solution:
      "Seven exhibition chapters covering craft heritage, joinery anatomy, stone/timber configurator, and numbered commission inquiry.",
    keyFeatures: [
      "3D mortise-and-tenon walnut joinery inspection",
      "Interactive travertine & upholstery material configurator",
      "Numbered Salone del Mobile commission system",
    ],
    technologies: ["Next.js", "Three.js", "GSAP", "Editorial Serif System"],
    scopeItems: ["Atelier Art Direction", "Material 3D Configurator", "Commission Flow"],
  },
  {
    id: "kestrel-audio-store",
    slug: "kestrel-audio-ecommerce-platform",
    title: "Kestrel Audio",
    serviceType: "Premium E-Commerce Storefront",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium e commerce",
    screens: ECOMMERCE_5_SCREENS,
    screenLabels: ECOMMERCE_5_LABELS,
    summary:
      "Minimalist acoustic hardware storefront engineered for machined aluminum headphones and studio reference speakers.",
    platform: ["Next.js Commerce", "Stripe Checkout", "Responsive UI"],
    challenge:
      "Hardware audio stores often overwhelm buyers with cluttered spec tables and slow multi-step checkouts.",
    approach:
      "Zero visual noise: generous stone studio photography, crisp spec comparison, and instant slide-out bag checkout.",
    solution:
      "Complete 5-screen e-commerce flow spanning flagship storefront, category filtering, hardware specs, bag drawer, and express checkout.",
    keyFeatures: [
      "Editorial product arrival with direct price-anchored CTA",
      "Side-by-side acoustic spec comparison and finish switching",
      "Fast single-page slide-out cart and Stripe checkout",
    ],
    technologies: ["Next.js App Router", "TypeScript", "Tailwind CSS", "Stripe"],
    scopeItems: ["Storefront UX", "Product Detail System", "Express Checkout Flow"],
  },
  {
    id: "atelier-kova-commerce",
    slug: "atelier-kova-luxury-fashion-ecommerce",
    title: "Atelier Kova",
    serviceType: "Luxury Fashion E-Commerce",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium e commerce (2)",
    screens: ECOMMERCE_5_SCREENS,
    screenLabels: ECOMMERCE_5_LABELS,
    summary:
      "Ready-to-wear architectural fashion storefront tailored for small-batch wool outerwear, merino knitwear, and structured silhouettes.",
    platform: ["Headless Commerce", "Next.js", "Editorial Storefront"],
    challenge:
      "Preserving quiet luxury magazine restraint while delivering fast mobile filtering and size selection.",
    approach:
      "Editorial serif headlines paired with gallery plinth lookbook photography and crisp black minimalist navigation.",
    solution:
      "Five cohesive commerce views covering collection arrival, fabric-filtered catalog, size/fit detail page, bag summary, and checkout.",
    keyFeatures: [
      "Lookbook-grade storefront hierarchy and seasonal collections",
      "Fabric composition, fit notes, and size guide drawer",
      "Streamlined bag management and international checkout",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Headless CMS"],
    scopeItems: ["Luxury E-Commerce Design", "Collection Architecture", "Checkout UX"],
  },
  {
    id: "vela-botanicals-store",
    slug: "vela-botanicals-skincare-ecommerce",
    title: "Vela Botanicals",
    serviceType: "DTC Skincare Storefront",
    categoryId: "web-development",
    basePath: "/projects/web-development/premium e commerce (3)",
    screens: ECOMMERCE_5_SCREENS,
    screenLabels: ECOMMERCE_5_LABELS,
    summary:
      "Warm apothecary DTC e-commerce platform built for barrier-first botanical serums, cold-pressed oils, and sensitive-skin formulations.",
    platform: ["Next.js DTC", "Subscription Refills", "Responsive UI"],
    challenge:
      "Educating sensitive-skin shoppers on formulation safety without cluttering the purchase flow.",
    approach:
      "Warm alabaster tones, sage accents, clean ingredient transparency badges, and friction-free bestseller ordering.",
    solution:
      "Five-screen DTC storefront guiding visitors from formulation story through regimen filters, ingredient breakdowns, cart, and checkout.",
    keyFeatures: [
      "Warm apothecary typography and product photography framing",
      "Clean ingredient transparency and skin-concern filtering",
      "Subscription-ready cart and express checkout",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Commerce API"],
    scopeItems: ["DTC Brand Storefront", "Ingredient Filtering UI", "Conversion Checkout"],
  },
  {
    id: "homexa-kuwait",
    slug: "homexa-kuwait-appliance-maintenance-web",
    title: "Homexa Kuwait",
    serviceType: "Client Service Platform (Kuwait)",
    categoryId: "web-development",
    basePath: "/projects/web-development/web1",
    screens: [
      "WhatsApp Image 2026-11-27 at 10.19.08 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 10.19.07 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 10.19.05 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 10.19.08 PM (1).jpeg",
      "WhatsApp Image 2026-11-27 at 10.19.31 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 10.19.44 PM.jpeg",
    ],
    screenLabels: [
      "Homepage Flagship Hero",
      "Appliance Service Suites",
      "Warranty & Standards",
      "Verified Google Reviews",
      "Urgent Dispatch & Footer",
      "Mobile Service Conversion",
    ],
    summary:
      "Bilingual high-converting home appliance maintenance website built for Homexa in Kuwait—pairing 45-minute technician dispatch with instant WhatsApp and phone booking.",
    platform: ["Production Client Site", "Bilingual EN / AR", "WhatsApp CTA"],
    challenge:
      "Kuwait homeowners facing urgent AC, refrigerator, or washing-machine breakdowns need immediate trust signals and 1-tap dispatch contact.",
    approach:
      "Engineered a clean Arabic/English toggleable storefront featuring instant WhatsApp/phone floating actions, warranty pillars, and 184+ verified client reviews.",
    solution:
      "Complete production client website actively paired with Google Ads Search campaigns across all Kuwait governorates.",
    keyFeatures: [
      "Instant WhatsApp & 24/7 direct phone call conversion triggers",
      "Dedicated AC, Refrigerator, and Washing Machine repair breakdown",
      "Verified Google client reviews showcase and written warranty highlights",
    ],
    technologies: ["Next.js", "Tailwind CSS", "Bilingual UI", "Conversion Tracking"],
    scopeItems: ["Client Production Build", "Bilingual Conversion UX", "Ad Landing Integration"],
  },
  {
    id: "mt-enterprise-chiller-repair",
    slug: "mt-enterprise-commercial-chiller-platform",
    title: "MT Enterprise",
    serviceType: "Client Lead-Gen Platform",
    categoryId: "web-development",
    basePath: "/projects/web-development/web2",
    screens: [
      "WhatsApp Image 2026-11-27 at 10.11.22 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 10.11.22 PM (1).jpeg",
      "WhatsApp Image 2026-11-27 at 10.11.43 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 10.11.44 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 10.11.44 PM (1).jpeg",
    ],
    screenLabels: [
      "Commercial Repair Hero",
      "Equipment Services Grid",
      "Client Reviews & Proof",
      "24/7 Dispatch CTA",
      "Contact & Coverage",
    ],
    summary:
      "High-converting commercial chiller, freezer, and refrigeration repair website engineered for 24/7 rapid dispatch and verified Google Ads lead generation.",
    platform: ["Production Client Site", "24/7 Dispatch UI", "Google Ads Funnel"],
    challenge:
      "Restaurants, cold-storage operators, and supermarkets need immediate commercial chiller technicians without slow form bottlenecks.",
    approach:
      "Bold industrial hero framing paired with 24/7 dispatch bar, WhatsApp/call quick triggers, and verified customer social proof.",
    solution:
      "Production lead-generation website integrated directly with MT Enterprise Google Ads campaigns generating 125+ tracked conversions.",
    keyFeatures: [
      "Above-the-fold 24/7 dispatch & WhatsApp booking bar",
      "Commercial chiller, display fridge, and compressor service clarity",
      "Conversion-instrumented with Google Ads lead-form & call tracking",
    ],
    technologies: ["Next.js", "Tailwind CSS", "Google Ads Conversion Tags", "Responsive UI"],
    scopeItems: ["Client Production Build", "Lead-Gen Architecture", "Conversion Instrumentation"],
  },
  {
    id: "riphah-college-kot-momin",
    slug: "riphah-international-college-campus-portal",
    title: "Riphah International College",
    serviceType: "Education & Admissions Portal",
    categoryId: "web-development",
    basePath: "/projects/web-development/college web",
    screens: [
      "WhatsApp Image 2026-11-27 at 10.01.11 PM (4).jpeg",
      "WhatsApp Image 2026-11-27 at 10.06.20 PM (1).jpeg",
      "WhatsApp Image 2026-11-27 at 10.06.20 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 10.06.34 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 10.06.34 PM (1).jpeg",
    ],
    screenLabels: [
      "Campus Hero & Quick Admission",
      "Principal & Legacy Overview",
      "Stats & Campus Notices",
      "Faculty Directory Cards",
      "Admissions FAQ",
    ],
    summary:
      "Institutional web portal built for Riphah International College (Kot Momin Campus)—showcasing academic programs, faculty profiles, campus notices, and quick admissions.",
    platform: ["Education Web Portal", "Admissions Flow", "Production Build"],
    challenge:
      "Prospective students and parents needed a structured, mobile-accessible campus portal for admissions, faculty credentials, and announcements.",
    approach:
      "Clear academic navy hierarchy featuring quick-admission sticky actions, structured department stats, faculty cards, and expandable admissions FAQs.",
    solution:
      "Production multi-section institutional website guiding families smoothly from academic discovery to direct admission inquiries.",
    keyFeatures: [
      "Floating Quick Admission, Call, and WhatsApp student inquiry bar",
      "Structured educator directory with qualifications and profiles",
      "Live campus updates, exam notices, and accordion FAQ section",
    ],
    technologies: ["React / Next.js", "Tailwind CSS", "Responsive Layout", "SEO Metadata"],
    scopeItems: ["Institutional Web Design", "Faculty & Program Sections", "Admission Funnel"],
  },
  {
    id: "sultan-uae-residency",
    slug: "sultan-travel-uae-residency-hub",
    title: "Sultan Travel & Tourism",
    serviceType: "UAE Visa & Residency Portal",
    categoryId: "web-development",
    basePath: "/projects/web-development/web5",
    screens: [
      "WhatsApp Image 2026-11-27 at 9.54.35 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 9.54.35 PM (1).jpeg",
      "WhatsApp Image 2026-11-27 at 9.54.36 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 9.54.36 PM (1).jpeg",
    ],
    screenLabels: [
      "Dubai Residency Hero",
      "Eligibility & Visa Tiers",
      "Transparent Fee Breakdown",
      "Application & FAQ Flow",
    ],
    summary:
      "Executive UAE 2-Year Freelance & Residence Visa portal engineered for Sultan Travel & Tourism with structured eligibility steps and direct WhatsApp intake.",
    platform: ["Production Client Site", "Residency Funnel", "Vercel"],
    challenge:
      "International freelancers relocating to Dubai face confusing paperwork and opaque agency fee structures.",
    approach:
      "Luxury gold-and-obsidian editorial positioning pairing clear residency requirements, timeline transparency, and instant WhatsApp consultation.",
    solution:
      "Live production residency application hub guiding applicants from initial eligibility check through document submission.",
    keyFeatures: [
      "High-contrast Dubai skyline editorial hero with instant Start Application CTA",
      "Clear 2-year residency eligibility, pricing, and timeline tables",
      "Direct WhatsApp residency hub integration",
    ],
    technologies: ["Next.js", "Tailwind CSS", "Vercel Deployment", "Conversion Tracking"],
    scopeItems: ["Executive Portal UI", "Visa Pricing Architecture", "Direct Lead Capture"],
  },
  {
    id: "dall-travel-executive-portal",
    slug: "dall-travel-tourism-uae-visa-portal",
    title: "DALL Travel & Tourism LLC",
    serviceType: "Executive Residency Portal",
    categoryId: "web-development",
    basePath: "/projects/web-development/wen4",
    screens: [
      "WhatsApp Image 2026-11-27 at 10.01.10 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 10.01.11 PM.jpeg",
      "WhatsApp Image 2026-11-27 at 10.01.11 PM (1).jpeg",
      "WhatsApp Image 2026-11-27 at 10.01.11 PM (2).jpeg",
      "WhatsApp Image 2026-11-27 at 10.01.11 PM (3).jpeg",
    ],
    screenLabels: [
      "Executive Residency Hero",
      "Residency Programs & Scope",
      "Transparent Pricing Plans",
      "Client Reviews & Trust",
      "FAQ & Consultation Hub",
    ],
    summary:
      "Corporate UAE 2-Year Freelance & Family Union Residency portal crafted for DALL Travel & Tourism LLC with crisp cobalt visual authority.",
    platform: ["Production Client Site", "UAE Residency Portal", "Responsive UI"],
    challenge:
      "Establishing institutional trust for corporate relocation, freelance permits, and UAE family union filings.",
    approach:
      "Sharp cobalt and deep navy executive aesthetic featuring step-by-step permit workflows, transparent fees, and instant WhatsApp support.",
    solution:
      "Five structured sections converting international professionals into qualified UAE visa consultations.",
    keyFeatures: [
      "Clean cobalt-accented executive residency hero and navigation",
      "Step-by-step UAE permit & family union breakdown",
      "Direct WhatsApp & Call Hub lead actions",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive Grid"],
    scopeItems: ["Corporate Portal UI", "Residency Roadmap", "Consultation Funnel"],
  },
  {
    id: "payrail-api-console",
    slug: "payrail-developer-payment-api-console",
    title: "PayRail API Console",
    serviceType: "Developer API Workbench",
    categoryId: "web-development",
    basePath: "/projects/web-development/payment API",
    screens: [
      "01_API_Workspace.png",
      "02_Endpoint_Explorer.png",
      "03_Auth_Headers.png",
      "04_Webhook_Config.png",
      "05_API_Logs.png",
    ],
    screenLabels: [
      "Interactive Request Builder",
      "Endpoint Explorer",
      "Auth & Bearer Keys",
      "Webhook Subscriptions",
      "Live API Telemetry Logs",
    ],
    summary:
      "A dark-mode developer payment API console allowing engineering teams to construct requests, inspect JSON responses, rotate bearer keys, and replay webhooks.",
    platform: ["Developer Portal", "REST / Webhook API", "Next.js"],
    challenge:
      "Payment integrations stall when developers must switch constantly between static docs, Postman, and dashboard logs.",
    approach:
      "Unified split-screen JSON request/response runner paired with live webhook verification and request trace logs.",
    solution:
      "Five-module developer workspace spanning sandbox request testing, endpoint docs, scoped API keys, webhook signing, and request logs.",
    keyFeatures: [
      "Live interactive POST/GET sandbox request runner with latency badge",
      "Copy-ready cURL & JSON payload inspection",
      "HMAC webhook event testing and status trace logs",
    ],
    technologies: ["Next.js", "TypeScript", "Monaco / JSON Viewer", "REST APIs"],
    scopeItems: ["Developer Experience UX", "Interactive Sandbox", "Webhook Tooling"],
  },
  {
    id: "streamvault-realtime-engine",
    slug: "streamvault-realtime-event-ingestion",
    title: "StreamVault Engine",
    serviceType: "Real-Time Backend Architecture",
    categoryId: "web-development",
    basePath: "/projects/web-development/realtime backend dashboards",
    screens: [
      "01_Stream_Topology.png",
      "02_Topics_Queues.png",
      "03_Schema_Registry.png",
      "04_Consumer_Groups.png",
      "05_Dead_Letter_Queue.png",
    ],
    screenLabels: [
      "Event Ingestion Topology",
      "Topics & Partitions",
      "Schema Registry",
      "Consumer Group Lag",
      "Dead-Letter Queue Inspector",
    ],
    summary:
      "Real-time distributed event streaming dashboard monitoring HTTP/gRPC edge ingestion, partitioned logs, consumer lag, and ClickHouse/S3 sinks.",
    platform: ["Distributed Systems UI", "Kafka / ClickHouse", "Dark Telemetry"],
    challenge:
      "Pinpointing consumer lag spikes and dead-letter schema mismatches across 4,800+ events/sec pipelines.",
    approach:
      "Built a clear 4-stage pipeline topology graph backed by partition throughput metrics and one-click DLQ inspection.",
    solution:
      "Five telemetry modules covering live ingestion topology, topic partitions, Avro/JSON schema registry, consumer groups, and DLQ replay.",
    keyFeatures: [
      "Live HTTP/gRPC ingest-to-ClickHouse pipeline topology graph",
      "Real-time consumer lag (< 50 ms) and partition saturation metrics",
      "Dead-letter queue payload inspection and replay controls",
    ],
    technologies: ["React / Next.js", "Kafka Telemetry", "ClickHouse OLAP", "TypeScript"],
    scopeItems: ["Backend Control Plane", "Stream Visualization", "DLQ Diagnostics"],
  },
  {
    id: "tenantcore-backend-ops",
    slug: "tenantcore-multitenant-backend-console",
    title: "TenantCore Backend Ops",
    serviceType: "Multi-Tenant Backend Console",
    categoryId: "web-development",
    basePath: "/projects/web-development/realtime backend dashboards (2)",
    screens: [
      "01_Backend_Services.png",
      "02_API_Routes.png",
      "03_Auth_RBAC.png",
      "04_Job_Queues.png",
      "05_Service_Logs.png",
    ],
    screenLabels: [
      "Service Nodes & Health",
      "API Route Telemetry",
      "Tenant Auth & RBAC",
      "Background Job Queues",
      "Structured Service Logs",
    ],
    summary:
      "Multi-tenant SaaS operations console monitoring Go/Node microservices, PgBouncer connection pooling, strict PostgreSQL RLS, and async worker queues.",
    platform: ["SaaS Backend Ops", "Go / Node / PostgreSQL", "Telemetry"],
    challenge:
      "Operating multi-tenant clusters safely requires instant visibility into connection pools, RLS isolation, and 5xx error rates.",
    approach:
      "Emerald-on-obsidian engineering cockpit surfacing pod health, PgBouncer pool pressure, RBAC policies, and worker queue backlogs.",
    solution:
      "Five backend operational views empowering SREs to inspect routes, tenant isolation, async workers, and structured JSON logs.",
    keyFeatures: [
      "Live API pod health, CPU/RAM metrics, and PgBouncer pool gauge",
      "Tenant-isolated RBAC and PostgreSQL Row-Level Security status",
      "Async job queue monitor and structured service log viewer",
    ],
    technologies: ["Go 1.23", "Node 22", "PostgreSQL RLS / PgBouncer", "Next.js"],
    scopeItems: ["SRE Admin Console", "Pool & Queue Telemetry", "RBAC Governance UI"],
  },
  {
    id: "bookwell-service-marketplace",
    slug: "bookwell-booking-marketplace-platform",
    title: "Bookwell Marketplace",
    serviceType: "Full-Stack Web Application",
    categoryId: "web-development",
    basePath: "/projects/web-development/API booking dashboard",
    screens: WEB_SITE_5_SCREENS,
    screenLabels: [
      "Service Marketplace",
      "Provider Directory",
      "Real-Time Availability",
      "Bookings Console",
      "Marketplace Admin",
    ],
    summary:
      "Two-sided local service booking application featuring real-time provider slot availability, instant slot preview drawers, and automated calendar confirmation.",
    platform: ["Next.js Web App", "Booking API", "Calendar Sync"],
    challenge:
      "Local service marketplaces lose bookings when users have to submit blind contact forms instead of seeing live open slots.",
    approach:
      "Pairs location-filtered provider cards and inline time chips with a persistent right-hand booking summary drawer.",
    solution:
      "Complete five-screen web application connecting service seekers, providers, availability schedules, and admin operations.",
    keyFeatures: [
      "Category search with live provider time-slot chips",
      "Persistent real-time slot selection and booking confirmation drawer",
      "Provider availability management and booking operations console",
    ],
    technologies: ["Next.js", "TypeScript", "Calendar Sync APIs", "PostgreSQL"],
    scopeItems: ["Marketplace Web App", "Slot Booking Engine", "Provider Dashboard"],
  },
  {
    id: "dispatchgrid-fleet-platform",
    slug: "dispatchgrid-fleet-field-service-platform",
    title: "DispatchGrid Field Ops",
    serviceType: "Fleet & Field Service Software",
    categoryId: "web-development",
    basePath: "/projects/web-development/02_Fleet_Field_Service_Platform",
    screens: WEB_SITE_5_SCREENS,
    screenLabels: [
      "Live Fleet Telemetry",
      "Job Dispatch Timeline",
      "Technician Roster",
      "Customer Directory",
      "Operations Audit Log",
    ],
    summary:
      "Real-time vehicle routing, active service-zone mapping, and live work-order dispatch console built for multi-van field engineering teams.",
    platform: ["Web Application", "Live Fleet Map", "Operations UI"],
    challenge:
      "Dispatch coordinators need instant spatial clarity on which vans are en route, on-site, or standby.",
    approach:
      "Clean split-panel interface uniting active unit route telemetry with a chronological live job feed.",
    solution:
      "Five-module operations workspace spanning fleet map telemetry, job assignment, technician statuses, customer history, and logs.",
    keyFeatures: [
      "Live van telemetry map with En Route / On Site / Standby status",
      "Real-time work-order completion and parts verification feed",
      "Technician dispatch queue and customer site history",
    ],
    technologies: ["React / Next.js", "TypeScript", "Live Telemetry", "Tailwind CSS"],
    scopeItems: ["Field Ops Software", "Dispatch Interface", "Fleet Tracking UI"],
  },
  {
    id: "ecommerce-core-web-vitals",
    slug: "ecommerce-speed-core-web-vitals-optimization",
    title: "Commerce Speed & CWV Audit",
    serviceType: "Performance Optimization",
    categoryId: "web-development",
    basePath: "/projects/web-development/01_Ecommerce_Speed_Optimization",
    screens: ["01_Lighthouse_Audit.png", "02_Core_Web_Vitals.png"],
    screenLabels: ["Lighthouse 94–100 Audit", "Core Web Vitals Telemetry"],
    summary:
      "Full Core Web Vitals optimization bringing storefront Lighthouse scores to 94+ Performance, 98 Accessibility, 100 Best Practices, and 96 SEO.",
    platform: ["Performance Engineering", "Core Web Vitals", "Lighthouse"],
    challenge:
      "Bloated third-party scripts and unoptimized hero media caused sluggish LCP (>4s) and layout shifts hurting ad conversion.",
    approach:
      "Eliminated render-blocking assets, tuned font loading and image sizing, and stabilized layout geometry.",
    solution:
      "Verified 1.8s LCP, 115ms INP, 0.02 CLS, and 210ms TTFB passing all Google Core Web Vitals thresholds.",
    keyFeatures: [
      "94 Performance / 98 Accessibility / 100 Best Practices / 96 SEO",
      "LCP reduced to 1.8s and CLS stabilized at 0.02",
      "Server TTFB optimized to 210ms",
    ],
    technologies: ["Next.js Image & Font", "Critical Rendering Path", "Lighthouse CI", "Caching"],
    scopeItems: ["CWV Bottleneck Audit", "Asset & Bundle Tuning", "Verification Telemetry"],
  },
  {
    id: "hotel-solenne-flagship",
    slug: "hotel-solenne-boutique-hospitality-website",
    title: "Hotel Solenne",
    serviceType: "Custom Hospitality Website",
    categoryId: "web-development",
    basePath: "/projects/web-development/01_Boutique_Hotel_Website",
    screens: WEB_SITE_5_SCREENS,
    screenLabels: ["Hospitality Hero", "Suites & Facilities", "Dining & Wellness", "Property Gallery", "Direct Concierge Inquiry"],
    summary:
      "Bespoke architectural hospitality website built to showcase Mediterranean suites, wellness spaces, and inline room availability inquiries.",
    platform: ["Next.js", "Editorial Web", "Direct Booking UI"],
    challenge: "Luxury boutique hotels lose direct bookings when heavy video embeds obscure simple room availability checks.",
    approach: "Anchored an inline check-in/out and guest count strip seamlessly beneath serene editorial suite photography.",
    solution: "Five structured hospitality pages guiding travelers smoothly to direct concierge stay requests.",
    keyFeatures: ["Inline room availability bar", "Dedicated suite & wellness architecture", "Direct concierge inquiry funnel"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive Typography"],
    scopeItems: ["Hospitality Art Direction", "5-Page Architecture", "Direct Booking Flow"],
  },
  {
    id: "northshore-dental-studio",
    slug: "northshore-dental-studio-website",
    title: "Northshore Dental Studio",
    serviceType: "Healthcare Practice Website",
    categoryId: "web-development",
    basePath: "/projects/web-development/02_Dental_Clinic_Website",
    screens: WEB_SITE_5_SCREENS,
    screenLabels: ["Clinic Hero", "Treatments Overview", "Patient Comfort & Tech", "Smile Gallery", "Book Consultation"],
    summary:
      "Calm, reassuring dental studio website showcasing restorative care, digital imaging technology, and transparent patient booking.",
    platform: ["Healthcare Web", "Next.js", "Patient Booking"],
    challenge: "New dental patients often hesitate due to clinical anxiety and opaque appointment scheduling.",
    approach: "Warm natural palette paired with clear treatment explanations and low-friction new patient booking.",
    solution: "Five patient-centric pages structuring preventive treatments, digital dentistry highlights, and booking.",
    keyFeatures: ["Gentle editorial patient tone", "Structured treatment & technology overview", "Fast mobile appointment booking"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "WCAG Accessibility"],
    scopeItems: ["Healthcare UX", "Treatment Directory", "Patient Inquiry Flow"],
  },
  {
    id: "oakridge-builders-renovation",
    slug: "oakridge-builders-home-renovation-website",
    title: "Oakridge Builders",
    serviceType: "Architecture & Renovation Website",
    categoryId: "web-development",
    basePath: "/projects/web-development/03_Home_Renovation_Website",
    screens: WEB_SITE_5_SCREENS,
    screenLabels: ["Architectural Hero", "Renovation Services", "Craft Standards", "Completed Residences", "Estimate Request"],
    summary:
      "Custom residential design-build and renovation website highlighting kitchen, extension, and full-home architectural craftsmanship.",
    platform: ["Design-Build Web", "Next.js", "Project Portfolio"],
    challenge: "High-end renovation contractors struggle to communicate structural quality and permit rigor online.",
    approach: "Paired before-and-after architectural galleries with clear design-build phases and estimate scoping.",
    solution: "Five structured pages converting homeowners into qualified architectural renovation consultations.",
    keyFeatures: ["Curated residential portfolio gallery", "Transparent 4-phase design-build process", "Structured project estimate intake"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive Galleries"],
    scopeItems: ["Contractor Brand Web", "Portfolio Showcase", "Estimate Funnel"],
  },
  {
    id: "bookwell-marketplace-samples",
    slug: "appointment-booking-marketplace-web-app",
    title: "ApexSlot Booking Marketplace",
    serviceType: "Full-Stack Web Application",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/02_Full_Stack_Web_Applications/01_Appointment_Booking_Marketplace",
    screens: WEB_SITE_5_SCREENS,
    screenLabels: ["Marketplace Discovery", "Service Directory", "Live Slot Picker", "Provider Portfolio", "Booking Confirmation"],
    summary:
      "Full-stack multi-provider appointment marketplace connecting local specialists with instant real-time slot confirmation.",
    platform: ["Full-Stack Next.js", "PostgreSQL", "Booking Engine"],
    challenge: "Preventing double-booked slots across independent service providers working across varied time zones.",
    approach: "Transactional Postgres slot locking paired with clean single-page filtering and calendar sync.",
    solution: "Five full-stack views spanning marketplace search, provider schedules, slot reservation, and confirmations.",
    keyFeatures: ["Real-time provider slot locking", "Multi-category service filters", "Automated confirmation alerts"],
    technologies: ["Next.js", "PostgreSQL", "TypeScript", "Tailwind CSS"],
    scopeItems: ["Marketplace UI", "Transactional Booking", "Provider Scheduling"],
  },
  {
    id: "scholaris-education-portal",
    slug: "scholaris-education-management-portal",
    title: "Scholaris Education Portal",
    serviceType: "EdTech Web Application",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/02_Full_Stack_Web_Applications/03_Education_Management_Portal",
    screens: WEB_SITE_5_SCREENS,
    screenLabels: ["Academic Hub", "Courses & Cohorts", "Grading & Progress", "Faculty Modules", "Student Admissions"],
    summary:
      "Comprehensive academic management web application unifying course cohorts, instructor grading workflows, and student enrollment.",
    platform: ["EdTech Web App", "Role-Based Portal", "Next.js"],
    challenge: "Institutions juggling spreadsheets for attendance, assignments, and parent progress updates.",
    approach: "Unified student, instructor, and admin portals with role-based permissions and clean cohort views.",
    solution: "Five cohesive educational web views managing admissions, active courses, coursework, and faculty portals.",
    keyFeatures: ["Cohort attendance and gradebook views", "Student assignment submission workflow", "Admissions & enrollment management"],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "RBAC Auth"],
    scopeItems: ["Education Web App", "Cohort Portal", "Admissions Flow"],
  },
  {
    id: "saas-subscription-billing-platform",
    slug: "saas-subscription-billing-web-platform",
    title: "RevScale Billing SaaS",
    serviceType: "SaaS Product Development",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/03_SaaS_Product_Development/01_Subscription_Billing_SaaS",
    screens: ["01_Billing_Dashboard.png", "02_Subscriptions_List.png", "03_Invoices_Ledger.png", "04_Plans_Catalog.png", "05_Billing_Settings.png"],
    screenLabels: ["Revenue Dashboard", "Subscriptions Directory", "Invoices Ledger", "Metered Plans", "Dunning & Settings"],
    summary:
      "Multi-tenant SaaS subscription billing engine supporting usage metering, proration, automated dunning, and audit-ready invoice ledgers.",
    platform: ["SaaS Platform", "Stripe Metering", "Next.js"],
    challenge: "B2B SaaS teams outgrow basic checkout links when enterprise clients demand custom seat proration and Net-30 invoicing.",
    approach: "Engineered a modular subscription ledger handling seat tiers, overages, and automated retry schedules.",
    solution: "Five SaaS billing screens uniting MRR telemetry, active subscriptions, invoice logs, plan catalogs, and tax rules.",
    keyFeatures: ["Automated metered billing & proration", "Smart dunning retry policies", "Audit-ready multi-currency invoice ledger"],
    technologies: ["Next.js", "Stripe Billing", "PostgreSQL", "TypeScript"],
    scopeItems: ["SaaS Product UI", "Billing Ledger", "Plan Management"],
  },
  {
    id: "saas-project-collaboration-hub",
    slug: "saas-project-collaboration-workspace",
    title: "SprintCraft Collaboration SaaS",
    serviceType: "SaaS Product Development",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/03_SaaS_Product_Development/02_Project_Collaboration_SaaS",
    screens: ["01_Cycle_Dashboard.png", "02_Backlog_Issues.png", "03_Project_Timeline.png", "04_Team_Workload.png", "05_Workspace_Settings.png"],
    screenLabels: ["Cycle Dashboard", "Backlog Triage", "Project Timeline", "Team Workload", "Workspace Settings"],
    summary:
      "Real-time collaborative engineering and product roadmap workspace built for fast triage, sprint cycles, and capacity visibility.",
    platform: ["SaaS Web App", "Keyboard-First UI", "Next.js"],
    challenge: "Distributed product squads lose momentum across disconnected issue trackers and static roadmap slides.",
    approach: "Crisp dark telemetry workspace synchronizing sprint cycles, backlog priorities, and team capacity in real time.",
    solution: "Five collaboration screens covering sprint boards, backlog grooming, Gantt timelines, load balancing, and workspace config.",
    keyFeatures: ["Sub-50ms optimistic UI state updates", "Real-time sprint cycle & timeline views", "Squad workload capacity telemetry"],
    technologies: ["Next.js", "TypeScript", "WebSockets", "Tailwind CSS"],
    scopeItems: ["Product Workspace UI", "Timeline & Cycle Views", "Team Capacity"],
  },
  {
    id: "saas-hr-workforce-suite",
    slug: "saas-hr-workforce-management-platform",
    title: "PeopleGrid HR SaaS",
    serviceType: "SaaS Product Development",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/03_SaaS_Product_Development/03_HR_Workforce_SaaS",
    screens: ["01_HR_Dashboard.png", "02_Employee_Directory.png", "03_Onboarding_Tracker.png", "04_Leave_Attendance.png", "05_Payroll_Overview.png"],
    screenLabels: ["People Overview", "Employee Directory", "Onboarding Flows", "Leave & Attendance", "Payroll Summary"],
    summary:
      "Modern people-operations SaaS centralizing employee directories, multi-step onboarding checklists, PTO approvals, and payroll readiness.",
    platform: ["HRIS SaaS", "Next.js", "Role Permissions"],
    challenge: "Mid-size teams struggle with fragmented onboarding spreadsheets and slow manual PTO tracking.",
    approach: "Designed a clear self-serve HR console pairing manager approval queues with automated IT/HR onboarding tasks.",
    solution: "Five people-ops views supporting executive overview, staff directory, onboarding tracking, PTO, and payroll runs.",
    keyFeatures: ["Automated new-hire onboarding workflows", "Manager leave & attendance queue", "Departmental payroll variance checks"],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    scopeItems: ["HRIS Product UI", "Onboarding Tracker", "Payroll Console"],
  },
  {
    id: "ecom-maison-kova-fashion",
    slug: "ecom-maison-kova-fashion-storefront",
    title: "Maison Fashion Store",
    serviceType: "E-Commerce Development",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/04_Ecommerce_Development/01_Premium_Fashion_Store",
    screens: ECOMMERCE_5_SCREENS,
    screenLabels: ECOMMERCE_5_LABELS,
    summary:
      "High-converting luxury apparel storefront engineered with instant variant switching, lookbook curation, and streamlined express checkout.",
    platform: ["Headless Commerce", "Next.js", "Stripe"],
    challenge: "Slow image-heavy fashion sites suffer high mobile bounce rates before shoppers reach the product detail view.",
    approach: "Sub-second collection filtering paired with editorial lookbook imagery and persistent slide-over bag checkout.",
    solution: "Five seamless retail screens from collection arrival through size selection, bag updates, and checkout.",
    keyFeatures: ["Instant color/size variant switching", "Slide-over bag with free-shipping bar", "Mobile-optimized express checkout"],
    technologies: ["Next.js Commerce", "Stripe", "TypeScript", "Tailwind CSS"],
    scopeItems: ["Fashion E-Commerce", "Collection Filtering", "Checkout Optimization"],
  },
  {
    id: "ecom-verve-beauty-skincare",
    slug: "ecom-verve-beauty-skincare-storefront",
    title: "Verve Skincare Store",
    serviceType: "E-Commerce Development",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/04_Ecommerce_Development/02_Beauty_Skincare_Store",
    screens: ECOMMERCE_5_SCREENS,
    screenLabels: ECOMMERCE_5_LABELS,
    summary:
      "Clean botanical beauty e-commerce storefront featuring skin-concern filtering, ingredient breakdowns, and subscription replenishment.",
    platform: ["DTC Commerce", "Subscriptions", "Next.js"],
    challenge: "Skincare buyers need clear formulation proof and routine guidance without friction at checkout.",
    approach: "Warm tactile aesthetic presenting active ingredient callouts, routine bundles, and 1-click cart replenishment.",
    solution: "Five DTC commerce views built to lift AOV through routine bundling and fast mobile checkout.",
    keyFeatures: ["Skin-concern & ingredient faceted catalog", "Routine bundle upsells in cart drawer", "Subscription refill cadence toggle"],
    technologies: ["Next.js", "Shopify / Headless API", "TypeScript", "Tailwind CSS"],
    scopeItems: ["Beauty Storefront UX", "Ingredient Storytelling", "Bundle Cart Flow"],
  },
  {
    id: "ecom-voltline-electronics",
    slug: "ecom-voltline-electronics-tech-store",
    title: "VoltLine Tech Store",
    serviceType: "E-Commerce Development",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/04_Ecommerce_Development/03_Electronics_Technology_Store",
    screens: ECOMMERCE_5_SCREENS,
    screenLabels: ECOMMERCE_5_LABELS,
    summary:
      "Precision consumer hardware e-commerce storefront pairing clean technical comparison grids with rapid accessory cross-selling.",
    platform: ["Tech Hardware Store", "Next.js", "Fast Checkout"],
    challenge: "Audio and hardware shoppers hesitate when technical specifications and warranty coverage are buried.",
    approach: "Crisp industrial gallery layout pairing key hardware specs cleanly with compatibility checks and express checkout.",
    solution: "Five conversion-focused retail pages spanning flagship hardware launch, spec filtering, cart, and order completion.",
    keyFeatures: ["Structured hardware specification tables", "Smart accessory compatibility cross-sells", "High-speed global checkout flow"],
    technologies: ["Next.js", "TypeScript", "Stripe Elements", "Tailwind CSS"],
    scopeItems: ["Hardware E-Commerce", "Spec Comparison UI", "Express Checkout"],
  },
  {
    id: "api-gateway-payment-platform",
    slug: "api-gateway-payment-integration-platform",
    title: "NexusPay API Platform",
    serviceType: "API Development & Integration",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/05_API_Development_Integration/01_Payment_API_Platform",
    screens: ["01_API_Workspace.png", "02_Endpoint_Explorer.png", "03_Auth_Headers.png", "04_Webhook_Config.png", "05_API_Logs.png"],
    screenLabels: ["API Request Studio", "Endpoint Reference", "Auth & Scoped Keys", "Webhook Signing", "Request Telemetry"],
    summary:
      "Developer-first payment gateway API workbench supporting live sandbox execution, HMAC webhook testing, and trace logs.",
    platform: ["REST API Portal", "Developer UX", "Webhook Gateway"],
    challenge: "Reducing partner integration time from weeks of trial-and-error to a single afternoon.",
    approach: "Built an interactive sandbox console where developers execute live requests and verify webhook payloads immediately.",
    solution: "Five developer modules governing sandbox execution, endpoint specs, key rotation, webhooks, and trace diagnostics.",
    keyFeatures: ["Interactive sandbox request runner", "Scoped API key & header management", "Real-time webhook retry inspector"],
    technologies: ["Node.js / TypeScript", "REST & Webhooks", "Next.js", "OpenAPI 3.1"],
    scopeItems: ["Developer Portal", "Sandbox Console", "Webhook Engine"],
  },
  {
    id: "api-shipping-logistics-hub",
    slug: "api-shipping-logistics-carrier-integration",
    title: "FreightLink Carrier API",
    serviceType: "API Development & Integration",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/05_API_Development_Integration/02_Shipping_Logistics_API_Platform",
    screens: ["01_API_Workspace.png", "02_Carrier_Integrations.png", "03_Tracking_Events.png", "04_Webhook_Config.png", "05_API_Logs.png"],
    screenLabels: ["Rates & Labels API", "Multi-Carrier Connectors", "Live Tracking Stream", "Webhook Events", "Carrier Sync Logs"],
    summary:
      "Unified multi-carrier shipping API aggregating DHL, FedEx, UPS, and regional courier rate shopping, label generation, and tracking webhooks.",
    platform: ["Logistics API", "Carrier Connectors", "Event Streaming"],
    challenge: "E-commerce warehouses maintaining separate brittle XML/REST integrations for every freight carrier.",
    approach: "Standardized rate-quote, airwaybill label, and normalized milestone events behind one clean REST API schema.",
    solution: "Five operational API views monitoring carrier connectors, normalized tracking timelines, webhooks, and SLA logs.",
    keyFeatures: ["Single normalized schema across global & local carriers", "Automated rate-shopping & label printing endpoints", "Normalized parcel tracking webhook stream"],
    technologies: ["TypeScript", "REST API Gateway", "Queue Workers", "Next.js"],
    scopeItems: ["Carrier API Hub", "Tracking Stream UI", "Webhook Reliability"],
  },
  {
    id: "api-business-data-sync-hub",
    slug: "api-business-data-integration-platform",
    title: "SyncMesh Data API",
    serviceType: "API Development & Integration",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/05_API_Development_Integration/03_Business_Data_Integration_Platform",
    screens: ["01_API_Workspace.png", "02_OAuth_Connections.png", "03_Field_Mapping.png", "04_Sync_Jobs.png", "05_Error_Logs.png"],
    screenLabels: ["Integration Workspace", "OAuth2 Connections", "Schema Field Mapping", "Bi-Directional Sync Jobs", "Sync Error Logs"],
    summary:
      "Bi-directional enterprise API middleware synchronizing CRM, ERP, and accounting records with visual schema mapping and OAuth token refresh.",
    platform: ["Enterprise Middleware", "OAuth2 Sync", "Field Mapping"],
    challenge: "Manual CSV exports between sales CRMs and finance ERPs introduce billing discrepancies and stale pipeline metrics.",
    approach: "Built resilient OAuth2 token lifecycle management paired with typed schema mapping and idempotent sync jobs.",
    solution: "Five integration views configuring connected OAuth apps, field transforms, scheduled sync jobs, and retry queues.",
    keyFeatures: ["Managed OAuth2 token refresh across enterprise APIs", "Visual JSON schema field transformation mapper", "Idempotent bi-directional sync & dead-letter logs"],
    technologies: ["Node.js", "PostgreSQL", "OAuth2 / REST", "Next.js"],
    scopeItems: ["Middleware Portal", "Field Mapper UI", "Job Telemetry"],
  },
  {
    id: "db-multitenant-booking-backend",
    slug: "db-multitenant-booking-postgresql-backend",
    title: "CoreSlot Booking Backend",
    serviceType: "Database & Backend Systems",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/06_Database_Backend_Systems/01_Multi_Tenant_Booking_Backend",
    screens: ["01_Backend_Services.png", "02_API_Routes.png", "03_Auth_RBAC.png", "04_Job_Queues.png", "05_Service_Logs.png"],
    screenLabels: ["Cluster Nodes & Pool", "API Endpoints", "Tenant RBAC Policies", "Async Job Queues", "Structured Logs"],
    summary:
      "High-concurrency multi-tenant booking backend engineered on PostgreSQL Row-Level Security, PgBouncer pooling, and idempotent worker queues.",
    platform: ["PostgreSQL RLS", "Go / Node Backend", "PgBouncer"],
    challenge: "Ensuring strict tenant data isolation under heavy concurrent booking load without connection exhaustion.",
    approach: "Enforced database-level RLS policies behind pooled PgBouncer transactions and dedicated calendar-sync daemons.",
    solution: "Five backend telemetry views monitoring API health, route latency, RLS policies, worker queues, and logs.",
    keyFeatures: ["Database-enforced PostgreSQL Row-Level Security", "Transaction-mode PgBouncer connection pooling", "Zero-drop async reminder & webhook workers"],
    technologies: ["PostgreSQL 16", "PgBouncer", "Go / Node.js", "RBAC"],
    scopeItems: ["Multi-Tenant DB Design", "Connection Pooling", "Worker Architecture"],
  },
  {
    id: "db-inventory-order-backend",
    slug: "db-inventory-order-outbox-backend",
    title: "StockLedger Order Backend",
    serviceType: "Database & Backend Systems",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/06_Database_Backend_Systems/02_Inventory_Order_Backend",
    screens: ["01_Backend_Overview.png", "02_Order_Pipeline.png", "03_Warehouse_Sync.png", "04_Outbox_Queue.png", "05_System_Health.png"],
    screenLabels: ["Order Engine Overview", "Transactional Pipeline", "Multi-Warehouse Sync", "Transactional Outbox", "System Health"],
    summary:
      "ACID-compliant inventory allocation and order orchestration backend eliminating overselling via transactional outbox queues across warehouses.",
    platform: ["Distributed Backend", "Transactional Outbox", "Inventory Sync"],
    challenge: "Flash-sale traffic bursts cause race conditions that oversell SKU counts across multiple fulfillment centers.",
    approach: "Paired optimistic inventory reservation locks with an atomic PostgreSQL transactional outbox pattern.",
    solution: "Five backend operations views overseeing warehouse allocation, order state transitions, outbox queues, and health.",
    keyFeatures: ["Race-free SKU stock reservation & warehouse routing", "Guaranteed event delivery via Transactional Outbox", "Real-time inventory sync across sales channels"],
    technologies: ["PostgreSQL", "Transactional Outbox", "Redis Locks", "Node.js / Go"],
    scopeItems: ["Order State Engine", "Warehouse Allocation", "Outbox Telemetry"],
  },
  {
    id: "db-realtime-stream-processing",
    slug: "db-realtime-event-stream-processing",
    title: "PulseStream OLAP Backend",
    serviceType: "Database & Backend Systems",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/06_Database_Backend_Systems/03_Realtime_Data_Processing_Platform",
    screens: ["01_Stream_Topology.png", "02_Topics_Queues.png", "03_Schema_Registry.png", "04_Consumer_Groups.png", "05_Dead_Letter_Queue.png"],
    screenLabels: ["Ingestion Topology", "Partitioned Topics", "Schema Registry", "Consumer Lag", "Dead-Letter Queue"],
    summary:
      "High-throughput real-time event ingestion and analytical sink backend routing validated HTTP/gRPC streams into ClickHouse and S3.",
    platform: ["Event Streaming", "ClickHouse OLAP", "Schema Registry"],
    challenge: "Processing thousands of events per second while guaranteeing schema validation and sub-second analytical queries.",
    approach: "Partitioned stream ingestion backed by strict schema registry contracts and batch OLAP ClickHouse sinks.",
    solution: "Five stream engineering views supervising topology throughput, partition lag, schema versions, and DLQ recovery.",
    keyFeatures: ["Sub-50ms consumer lag across partitioned topics", "Strict schema validation before warehouse ingestion", "Automated Dead-Letter Queue inspection & replay"],
    technologies: ["Kafka / Redpanda", "ClickHouse", "gRPC Edge", "TypeScript"],
    scopeItems: ["Stream Ingestion", "OLAP Sink Design", "DLQ Diagnostics"],
  },
  {
    id: "perf-media-publishing-speed",
    slug: "media-publishing-core-web-vitals-speed",
    title: "Editorial Media Speed Suite",
    serviceType: "Performance Optimization",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/07_Website_Performance_Optimization/02_Media_Publishing_Performance",
    screens: ["01_Lighthouse_Audit.png", "02_Core_Web_Vitals.png", "03_Network_Waterfall.png", "04_Asset_Optimization.png", "05_Before_After_Sample.png"],
    screenLabels: ["Lighthouse Audit", "Core Web Vitals", "Network Waterfall", "Asset Compression", "Before vs After"],
    summary:
      "End-to-end Core Web Vitals overhaul for a high-traffic digital publication cutting ad-tag blocking and stabilizing layout shifts.",
    platform: ["Web Performance", "CWV Tuning", "Edge Caching"],
    challenge: "Editorial publications packed with embeds and fonts often fail mobile INP and CLS thresholds.",
    approach: "Deferred third-party scripts, preloaded critical typography, and locked media aspect ratios.",
    solution: "Five diagnostic performance views proving sub-2s LCP, near-zero CLS, and trimmed critical network waterfalls.",
    keyFeatures: ["Zero layout shift across responsive article embeds", "Main-thread JS blocking reduced by 64%", "Edge stale-while-revalidate caching rules"],
    technologies: ["Next.js", "Edge CDN", "Font Subsetting", "Lighthouse CI"],
    scopeItems: ["CWV Remediation", "Waterfall Profiling", "Cache Strategy"],
  },
  {
    id: "perf-enterprise-consultancy-audit",
    slug: "enterprise-web-performance-consultancy",
    title: "Enterprise Performance Audit",
    serviceType: "Performance Optimization",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/07_Website_Performance_Optimization/03_Enterprise_Performance_Consultancy",
    screens: ["01_Lighthouse_Audit.png", "02_Core_Web_Vitals.png", "03_Network_Waterfall.png", "04_Asset_Optimization.png", "05_Before_After_Sample.png"],
    screenLabels: ["Executive Audit Score", "Field CrUX Telemetry", "Critical Path Trim", "Bundle & Image Split", "Verified Gains"],
    summary:
      "Full-stack bundle splitting, SSR streaming, and asset pipeline optimization eliminating multi-second enterprise portal cold loads.",
    platform: ["Enterprise Web Perf", "SSR Streaming", "Bundle Tuning"],
    challenge: "Monolithic SPA dashboards forcing mobile field users to download megabytes of unused JavaScript.",
    approach: "Migrated heavy routes to Server Components, tree-shook legacy packages, and enabled granular image sizing.",
    solution: "Five performance engineering benchmarks tracking bundle reductions and real-user Core Web Vitals.",
    keyFeatures: ["70% initial JavaScript payload reduction", "Sub-250ms TTFB via edge caching & streaming", "Real-user CrUX telemetry monitoring"],
    technologies: ["React Server Components", "Next.js", "Webpack/Turbopack", "CrUX API"],
    scopeItems: ["Bundle Architecture", "SSR Streaming", "CrUX Benchmarking"],
  },
  {
    id: "sec-web-application-security",
    slug: "web-application-security-hardening-platform",
    title: "ShieldApp Security Posture",
    serviceType: "Web Security & Hardening",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/18_Security_Performance_Optimization/01_Web_Application_Security",
    screens: ["01_Security_Posture.png", "02_Vulnerability_Findings.png", "03_WAF_Rules.png", "04_Auth_Audit_Logs.png", "05_Remediation_Tracker.png"],
    screenLabels: ["Security Posture", "Vulnerability Findings", "WAF Rule Engine", "Auth Audit Logs", "Remediation Tracker"],
    summary:
      "Application security hardening console enforcing CSP headers, automated OWASP dependency scanning, WAF rate-limiting, and immutable auth logs.",
    platform: ["AppSec Platform", "WAF & CSP", "OWASP Audit"],
    challenge: "Rapidly shipped SaaS apps often expose permissive CORS rules, weak rate limits, and unmonitored auth anomalies.",
    approach: "Unified static vulnerability findings, Cloudflare/edge WAF policies, and session audit logs in one security desk.",
    solution: "Five security engineering views tracking posture score, CVEs, WAF rules, auth audits, and remediation SLAs.",
    keyFeatures: ["OWASP Top 10 automated policy & header verification", "Edge WAF rate-limiting and bot mitigation rules", "Immutable session & privilege-escalation audit logs"],
    technologies: ["Next.js Security", "Cloudflare WAF", "CSP / HSTS", "SIEM Logging"],
    scopeItems: ["AppSec Audit", "WAF Rule Engineering", "Auth Audit Trail"],
  },
  {
    id: "sec-cloud-infrastructure-hardening",
    slug: "cloud-infrastructure-security-posture",
    title: "VaultGuard Cloud Security",
    serviceType: "Cloud Security Engineering",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/18_Security_Performance_Optimization/02_Cloud_Infrastructure_Security",
    screens: ["01_Cloud_Posture.png", "02_IAM_Access.png", "03_Storage_VPC.png", "04_CloudTrail_Logs.png", "05_Compliance_Checks.png"],
    screenLabels: ["Cloud Posture Score", "IAM Least Privilege", "VPC & Storage Locks", "CloudTrail Audit", "Compliance Checks"],
    summary:
      "Cloud infrastructure security suite auditing IAM least-privilege roles, private VPC storage buckets, KMS encryption, and compliance baselines.",
    platform: ["CSPM Security", "IAM Governance", "VPC Isolation"],
    challenge: "Wildcard IAM permissions and accidentally exposed storage buckets create critical cloud breach vectors.",
    approach: "Continuous posture scanning highlighting overly broad IAM keys, unencrypted volumes, and public ingress rules.",
    solution: "Five CSPM security dashboards automating IAM cleanup, VPC perimeter checks, and CIS compliance audits.",
    keyFeatures: ["Automated IAM stale-key & wildcard permission alerts", "Private storage bucket & VPC egress verification", "SOC 2 / CIS benchmark compliance checks"],
    technologies: ["AWS / GCP IAM", "CloudTrail", "VPC Firewalls", "Compliance Engine"],
    scopeItems: ["IAM Hardening", "VPC Security", "Compliance Posture"],
  },
  {
    id: "sec-application-reliability-sre",
    slug: "application-reliability-slo-observability",
    title: "UptimeCore SLO Engineering",
    serviceType: "Reliability & SLO Engineering",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/18_Security_Performance_Optimization/03_Application_Reliability_Performance",
    screens: ["01_SLO_Dashboard.png", "02_Trace_Waterfall.png", "03_Error_Monitoring.png", "04_Load_Testing.png", "05_Alert_Policies.png"],
    screenLabels: ["SLO Error Budgets", "Request Trace Waterfall", "Error Triage", "Load Test Telemetry", "Alert Policies"],
    summary:
      "Production reliability engineering platform tracking 99.95% SLO error budgets, k6 load testing benchmarks, and burn-rate alerting.",
    platform: ["SRE Reliability", "SLO / Error Budgets", "Load Testing"],
    challenge: "Teams discover scaling bottlenecks only when peak traffic collapses checkout or login endpoints.",
    approach: "Combined continuous k6 stress tests with strict endpoint SLO error budgets and multi-window burn-rate alerts.",
    solution: "Five reliability views correlating SLO health, trace latency, exception spikes, load tests, and PagerDuty rules.",
    keyFeatures: ["Real-time 99.95% SLO error budget burn monitoring", "Automated pre-release k6 load stress benchmarking", "Zero-noise alert routing on actionable tail latency"],
    technologies: ["OpenTelemetry", "k6 Load Testing", "SLO Monitoring", "Next.js"],
    scopeItems: ["SLO Engineering", "Load Stress Suite", "Alert Governance"],
  },
  {
    id: "routecraft-field-mobile-app",
    slug: "routecraft-field-service-mobile-app",
    title: "RouteCraft Field Mobile App",
    serviceType: "Mobile App Development",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/19_Application_Development/01_Field_Service_Mobile_App",
    screens: ["01_Onboarding_Login.png", "02_Main_Dashboard.png", "03_Core_Job_Execution.png", "04_Customer_Signoff.png", "05_Profile_Settings.png"],
    screenLabels: ["Technician Sign-In", "Daily Route Queue", "On-Site Job Checklist", "Customer Sign-Off", "Offline Sync Config"],
    summary:
      "Offline-first iOS & Android mobile app empowering HVAC and maintenance technicians with ordered stops, equipment checklists, and digital sign-off.",
    platform: ["iOS & Android", "React Native", "Offline Sync"],
    challenge: "Technicians working in basements and mechanical rooms need legible single-hand workflows that survive zero signal.",
    approach: "High-contrast thumb-friendly UI backed by local SQLite queue sync and instant signature/photo capture.",
    solution: "Five native mobile screens covering shift sign-in, daily stop queue, parts inspection, digital sign-off, and sync health.",
    keyFeatures: ["Offline-resilient job checklists and photo capture", "One-tap En Route / Arrived customer notifications", "Digital signature sign-off triggering instant office invoicing"],
    technologies: ["React Native / Expo", "Offline SQLite Sync", "Digital Signatures", "TypeScript"],
    scopeItems: ["Mobile Field UX", "5-Screen App Flow", "Dispatch Sync"],
  },
  {
    id: "lumina-learn-mobile-app",
    slug: "lumina-education-learning-mobile-app",
    title: "Lumina Learn Mobile App",
    serviceType: "Mobile App Development",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/19_Application_Development/02_Education_Learning_App",
    screens: ["01_Onboarding_Login.png", "02_Main_Dashboard.png", "03_Lesson_Player.png", "04_Assignment_Detail.png", "05_Profile_Settings.png"],
    screenLabels: ["Cohort Sign-In", "Study Focus Hub", "Interactive Lesson Player", "Assignment Feedback", "Offline Study Config"],
    summary:
      "Focused iOS & Android mobile learning companion supporting offline video lessons, synced transcripts, and clear assignment feedback.",
    platform: ["iOS & Android", "EdTech Mobile", "Offline Media"],
    challenge: "Noisy gamified badges distract mobile learners from reading transcripts and meeting assignment deadlines.",
    approach: "Calm single-task viewports focusing each screen on module continuation, transcript playback, or rubric feedback.",
    solution: "Five clean student app screens spanning cohort login, study dashboard, lesson reader, assignments, and offline sync.",
    keyFeatures: ["Distraction-free lesson player with synced transcripts", "Clear upcoming deadline and rubric breakdown", "Offline lesson download management"],
    technologies: ["React Native", "Offline Media Caching", "Progress Sync", "TypeScript"],
    scopeItems: ["Student Mobile UX", "Lesson Reader Flow", "Assignment Feedback"],
  },
  {
    id: "parcelgrid-driver-mobile-app",
    slug: "parcelgrid-delivery-logistics-mobile-app",
    title: "ParcelGrid Driver App",
    serviceType: "Mobile App Development",
    categoryId: "web-development",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/19_Application_Development/03_Delivery_Logistics_App",
    screens: ["01_Onboarding_Login.png", "02_Route_Dashboard.png", "03_Barcode_Scanner.png", "04_Proof_Of_Delivery.png", "05_Profile_Settings.png"],
    screenLabels: ["Driver Shift Check-In", "Turn-Ordered Manifest", "Barcode Scanner", "Proof of Delivery", "Vehicle & Sync"],
    summary:
      "Last-mile courier driver mobile application streamlining barcode parcel verification, gate-code routing, and timestamped Proof of Delivery.",
    platform: ["iOS & Android", "Camera Barcode Scan", "Geofenced POD"],
    challenge: "Couriers handling 80+ timed stops per shift cannot afford nested menus during doorstep drop-offs.",
    approach: "Turn-ordered stop manifest paired with rapid camera barcode confirmation and one-tap photo + signature POD.",
    solution: "Five field driver views covering vehicle inspection, route manifest, barcode scanning, POD capture, and sync telemetry.",
    keyFeatures: ["Instant camera barcode matching against van manifest", "Prominent gate access & delivery instruction cards", "Geofenced photo + recipient signature Proof of Delivery"],
    technologies: ["React Native", "Camera Barcode Vision", "Geofenced POD", "Offline Sync"],
    scopeItems: ["Courier Mobile UX", "Barcode Scanner Flow", "POD Telemetry"],
  },

  // --------------------------------------------------------------------------
  // 02 — GOOGLE ADS & PERFORMANCE MARKETING (Campaign Case Records)
  // --------------------------------------------------------------------------
  {
    id: "gads-mt-enterprise",
    slug: "google-ads-mt-enterprise-lead-generation",
    title: "MT Enterprise — Lead Form & Search Scale",
    serviceType: "Google Ads Search & Lead Forms",
    categoryId: "google-ads",
    basePath: "/projects/google-ads",
    screens: [
      "WhatsApp Image 2026-11-13 at 9.22.56 PM.jpeg",
      "WhatsApp Image 2026-11-13 at 9.13.51 PM.jpeg",
      "WhatsApp Image 2026-11-13 at 9.21.57 PM.jpeg",
      "WhatsApp Image 2026-11-13 at 9.21.22 PM.jpeg",
      "WhatsApp Image 2026-11-13 at 9.22.29 PM.jpeg",
    ],
    screenLabels: [
      "97 Lead Forms in 7 Days",
      "125 Conversions Scale-Up",
      "45 Conversions Checkpoint",
      "25 Single-Day Conversions",
      "Rs 66 CPC High-Efficiency Sprint",
    ],
    summary:
      "Full-funnel Google Search and Lead Form campaign architecture generating 125+ verified commercial chiller & fridge repair conversions—including 97 lead forms in a single 7-day burst at Rs 81 CPC.",
    platform: ["Google Search Ads", "Lead Form Assets", "Conversion Tracking"],
    featured: true,
    challenge:
      "Commercial cooling repair is emergency-driven; poorly structured broad-match ads waste daily budget on residential queries.",
    approach:
      "Built tightly segmented commercial intent ad groups paired with native Lead Form extensions and clean conversion diagnostics.",
    solution:
      "Delivered 641 clicks, 4.11K impressions, and 125 tracked conversions with zero campaign serving issues.",
    keyFeatures: [
      "97 qualified lead forms captured in a single 7-day window (Rs 81 Avg. CPC)",
      "125+ cumulative conversions at peak 21.9% click-to-conversion efficiency",
      "100% green diagnostics across Account, Ads, Bidding, Goals, and Audiences",
    ],
    technologies: ["Google Ads Search", "Lead Form Extensions", "GA4 / GTM Tracking"],
    scopeItems: ["Keyword Architecture", "Conversion Instrumentation", "Bid Optimization"],
  },
  {
    id: "gads-bahrain-movers",
    slug: "google-ads-bahrain-movers-auction-dominance",
    title: "Bahrain Movers — 91.67% Impression Share & 313 Leads",
    serviceType: "Google Search & Call Lead Acquisition",
    categoryId: "google-ads",
    basePath: "/projects/google-ads",
    screens: [
      "WhatsApp Image 2026-11-28 at 6.41.44 PM (1).jpeg",
      "WhatsApp Image 2026-11-28 at 6.41.44 PM.jpeg",
      "WhatsApp Image 2026-11-28 at 6.41.44 PM (2).jpeg",
      "WhatsApp Image 2026-11-28 at 6.41.40 PM (1).jpeg",
      "WhatsApp Image 2026-11-28 at 6.41.41 PM.jpeg",
    ],
    screenLabels: [
      "313 Goal Results Breakdown",
      "533 Clicks & 13.2K Impressions",
      "91.67% Auction Impression Share",
      "172 Mid-Quarter Lead Results",
      "131 Verified Inquiries",
    ],
    summary:
      "Dominant Bahrain relocation Search campaign achieving 91.67% search auction impression share and 313 tracked goal conversions (170 direct phone call leads & 128 contacts).",
    platform: ["Google Search", "Call & Contact Tracking", "Auction Optimization"],
    challenge:
      "Competitive moving keywords in Bahrain require aggressive top-of-page visibility without inflating cost per booked move.",
    approach:
      "Segmented villa, office, and international packing intent with high-CTR responsive search ads and call-only/extension tracking.",
    solution:
      "Captured #1 auction impression share (91.67% vs 25% nearest rival) and generated 313 tracked customer actions across June–September.",
    keyFeatures: [
      "313 Group 1 goal conversions (170 phone call leads + 128 contacts + 15 directions)",
      "91.67% Search auction impression share dominating regional competitors",
      "13,200+ high-intent impressions across Bahrain relocation searches",
    ],
    technologies: ["Google Search Ads", "Auction Insights Optimization", "Call Conversion Tracking"],
    scopeItems: ["Regional Search Dominance", "Call Lead Funnel", "Competitor Outranking"],
  },
  {
    id: "gads-himalayan-pink-salt",
    slug: "google-ads-himalayan-pink-salt-high-volume",
    title: "Himalayan Pink Salt — 170K Impressions & 4.86K Clicks",
    serviceType: "High-Volume Google Search",
    categoryId: "google-ads",
    basePath: "/projects/google-ads",
    screens: [
      "WhatsApp Image 2026-11-13 at 9.18.06 PM.jpeg",
      "WhatsApp Image 2026-11-13 at 9.11.42 PM.jpeg",
      "WhatsApp Image 2026-11-28 at 6.41.42 PM (1).jpeg",
      "WhatsApp Image 2026-11-28 at 6.41.43 PM.jpeg",
    ],
    screenLabels: [
      "Himalayan Salt — 170K Impressions",
      "Homexa Kuwait — 326 Clicks",
      "MK Movers Dubai — 9.83K Impr.",
      "Dubai Auction Share — 21.77%",
    ],
    summary:
      "Multi-market performance marketing scaling Himalayan Pink Salt to 170,000 impressions and 4,860 clicks at Rs 152 cost-per-conversion, alongside Kuwait and Dubai Search accounts.",
    platform: ["Google Search", "International Markets", "CPA Control"],
    challenge:
      "Scaling impression volume past 150K while keeping cost-per-conversion tightly bounded across export and regional niches.",
    approach:
      "Iterative negative-keyword pruning, geo-bid modifiers, and continuous ad-copy testing across Pakistan, Kuwait, and UAE accounts.",
    solution:
      "Sustained 170K impressions and 4.86K clicks at Rs 152 CPA alongside 3.35% CTR and #1 auction share in Dubai.",
    keyFeatures: [
      "4.86K targeted clicks & 170K impressions at Rs 152 cost per conversion",
      "MK Movers Dubai achieving 3.35% CTR and 21.77% top auction share",
      "Homexa Kuwait multi-campaign search coverage driving direct service calls",
    ],
    technologies: ["Google Ads", "Negative Keyword Mining", "Geo-Targeted Search"],
    scopeItems: ["Multi-Region Search Ops", "CPA Optimization", "Auction Strategy"],
  },
  {
    id: "gads-legal-and-regional",
    slug: "google-ads-legal-and-regional-acquisition",
    title: "Legal & Regional Services — High-Intent Leads",
    serviceType: "Local & Legal Search Marketing",
    categoryId: "google-ads",
    basePath: "/projects/google-ads",
    screens: [
      "WhatsApp Image 2026-11-28 at 6.41.43 PM (1).jpeg",
      "WhatsApp Image 2026-11-28 at 6.41.38 PM (1).jpeg",
      "WhatsApp Image 2026-11-28 at 6.41.37 PM (1).jpeg",
      "WhatsApp Image 2026-11-28 at 6.41.37 PM.jpeg",
      "WhatsApp Image 2026-11-28 at 6.41.41 PM (1).jpeg",
    ],
    screenLabels: [
      "Asif Kayani Lawyer — 287 Clicks",
      "Initial 143 Clicks Ramp",
      "Mobile 5 Daily Conversions",
      "Lahore Lawyers Ad Group",
      "Ali Saudia Client — 20.2% CTR",
    ],
    summary:
      "Hyper-targeted legal and regional search campaigns delivering Rs 93–95 average CPC, 81.8% optimization scores, and immediate same-day phone & consultation leads.",
    platform: ["Legal Search Ads", "Mobile Call Leads", "Local Intent"],
    challenge:
      "Legal queries have high noise from informational researchers who never book consultations.",
    approach:
      "Restricted delivery to high-intent transactional terms in Lahore and regional hubs with mobile-first call extensions.",
    solution:
      "Delivered 287 legal clicks at Rs 93 CPC, 4–5 daily verified phone/form conversions on mobile, and 50+ tracked leads for regional accounts.",
    keyFeatures: [
      "81.8% Google Ads Optimization Score on legal search account",
      "Same-day legal conversions at Rs 116–278 cost per acquisition",
      "20.2% click-through rate on regional Saudi/Gulf client search campaign",
    ],
    technologies: ["Google Search Ads", "Call Extensions", "Exact/Phrase Match Funnels"],
    scopeItems: ["Legal Lead Generation", "Mobile Ad Optimization", "CTR Tuning"],
  },

  // --------------------------------------------------------------------------
  // 03 — META ADS & SOCIAL GROWTH (Campaign Case Records)
  // --------------------------------------------------------------------------
  {
    id: "mads-uk-ecommerce-sales",
    slug: "meta-ads-uk-ecommerce-purchases-growth",
    title: "UK E-Commerce — 30 Purchases at £1.11 CPA & +256% Sales Lift",
    serviceType: "Meta Ads Conversion & Store Growth",
    categoryId: "meta-ads",
    basePath: "/projects/meta-ads",
    screens: [
      "WhatsApp Image 2026-11-28 at 7.01.00 PM1.jpeg",
      "WhatsApp Image 2026-11-28 at 7.01.01 PM.jpeg",
      "WhatsApp Image 2026-11-28 at 7.01.01 PM (1).jpeg",
    ],
    screenLabels: [
      "30 Website Purchases (£1.11 CPA)",
      "+256.2% 31-Day Revenue Growth",
      "Daily Sales Velocity (£125+/day)",
    ],
    summary:
      "Direct-response Meta conversion campaign scaling UK store purchases to £1.11 cost per website purchase across 44,124 impressions and lifting 31-day store revenue by +256.2% (£2,701.82).",
    platform: ["Meta Ads Sales", "Pixel & CAPI", "UK E-Commerce"],
    featured: true,
    challenge:
      "Scaling paid social purchases profitably on modest daily budgets (£9/day) without rising CPA.",
    approach:
      "Focused creative testing on high-converting product hooks paired with clean Meta Pixel purchase attribution.",
    solution:
      "Achieved 30 website purchases at £1.11 CPA and drove +256.2% 31-day revenue growth reaching £3,460+ over 90 days.",
    keyFeatures: [
      "£1.11 average Cost per Website Purchase across 44.1K impressions",
      "+256.2% 31-day store sales lift (£2,701.82) synced with Meta acquisition",
      "27,755 targeted UK reach on efficient £9.00/day budget",
    ],
    technologies: ["Meta Ads Manager", "Conversion API (CAPI)", "Creative Testing Matrix"],
    scopeItems: ["Purchase Optimization", "CPA Governance", "Revenue Attribution"],
  },
  {
    id: "mads-messaging-and-calls",
    slug: "meta-ads-messaging-conversations-and-calls",
    title: "Wobo Digital & Call Funnels — 383 Messages & 87 Calls",
    serviceType: "Meta Messaging & Call Lead Ads",
    categoryId: "meta-ads",
    basePath: "/projects/meta-ads",
    screens: [
      "2.jpeg",
      "WhatsApp Image 2026-11-28 at 7.01.00 PM.jpeg",
    ],
    screenLabels: [
      "383 Messaging Conversations Started",
      "87 Direct Calls Placed",
    ],
    summary:
      "High-volume Meta engagement and messaging lead campaigns generating 383 qualified inbox conversations at PKR 4.50–12.59 per conversation alongside 87 direct call leads.",
    platform: ["Meta Messaging Ads", "Click-to-Call Ads", "Lead Acquisition"],
    challenge:
      "Service and training brands convert fastest when prospects can message or call directly from Facebook and Instagram feeds.",
    approach:
      "Paired regional audience segmentation with direct Messenger/WhatsApp and click-to-call campaign objectives.",
    solution:
      "Generated 160 conversations at PKR 4.50, 223 conversations at PKR 12.59, and 87 direct calls across 30.5K impressions.",
    keyFeatures: [
      "383 total messaging conversations started at PKR 4.50 minimum cost",
      "87 direct customer phone calls placed at BDT 41.09 average cost",
      "30,526+ regional reach with repeatable creative engagement",
    ],
    technologies: ["Meta Engagement Ads", "Messenger / WhatsApp Funnels", "Call Lead Tracking"],
    scopeItems: ["Messaging Funnel", "Call Lead Ads", "Cost-Per-Lead Scaling"],
  },

  // --------------------------------------------------------------------------
  // 04 — AI & BUSINESS AUTOMATION (26 Real Projects, Best First)
  // --------------------------------------------------------------------------
  {
    id: "vantage-rev-agent",
    slug: "vantage-rev-autonomous-revenue-ai-agent",
    title: "Vantage Rev",
    serviceType: "Autonomous AI Revenue Agent",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/AI agents",
    screens: [
      "01_pipeline_overview.png",
      "02_account_research_dossier.png",
      "03_playbooks_and_sequences.png",
    ],
    screenLabels: [
      "Pipeline & Signal Overview",
      "Account Research Dossier",
      "Playbooks & Outreach Flows",
    ],
    summary:
      "Autonomous B2B revenue intelligence agent monitoring funding rounds, C-suite hires, and tech-stack shifts to synthesize grounded account dossiers and HubSpot outreach.",
    platform: ["Autonomous AI Agent", "HubSpot Sync", "Buying Signal Feeds"],
    featured: true,
    challenge:
      "Generic AI outbound emails tank reply rates because reps lack time to synthesize SEC filings, hiring velocity, and DNS tech stacks.",
    approach:
      "Built a multi-source research waterfall grounding every outreach draft in verified funding, hiring, and tech-stack triggers with human-in-the-loop approval.",
    solution:
      "Generates $1.42M in agent-sourced pipeline, 18.4% positive reply rate (3.1× average), and 4.2-day signal-to-demo velocity.",
    keyFeatures: [
      "Live funding, executive hire, and DNS tech-stack buying signal detection",
      "4-source verified account research dossier and buying committee mapping",
      "Bi-directional HubSpot deal stage sync and playbook guardrails",
    ],
    technologies: ["LLM Multi-Step Agents", "Next.js", "HubSpot API", "Signal Enrichment"],
    scopeItems: ["Revenue Agent UI", "Research Waterfall", "CRM Synchronization"],
  },
  {
    id: "relay-cx-support-agent",
    slug: "relay-cx-autonomous-support-ai-agent",
    title: "Relay CX",
    serviceType: "Autonomous Support AI Agent",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/AI agents (2)",
    screens: [
      "01_overview_dashboard.png",
      "02_live_agent_threads.png",
      "03_knowledge_and_guardrails.png",
    ],
    screenLabels: [
      "Autonomous Resolution Overview",
      "Live Agent Tool Execution",
      "Knowledge & Policy Guardrails",
    ],
    summary:
      "Production customer operations AI agent resolving 84.6% of Tier-1 and billing tickets autonomously in 1.4s median response time with Stripe and Okta tool execution.",
    platform: ["Support AI Agent", "Tool Execution", "Zendesk & Stripe"],
    featured: true,
    challenge:
      "Basic FAQ bots frustrate SaaS customers when tickets require real actions like prorated refunds, SAML checks, or seat provisioning.",
    approach:
      "Equipped Relay CX with audited Stripe, Okta, and log-query tools constrained by strict refund thresholds and policy guardrails.",
    solution:
      "Achieves 84.6% end-to-end resolution across 6,412+ tickets with 4.92/5 CSAT and transparent human escalation.",
    keyFeatures: [
      "Scoped tool execution (`stripe.refund_invoice`, `auth.verify_saml_cert`, `billing.update_seats`)",
      "Confidence scoring with automatic human approval gates for large overrides",
      "Web Messenger, Email, and Zendesk multi-channel unification",
    ],
    technologies: ["Tool-Use AI Agents", "Stripe / Okta APIs", "Next.js", "RAG Guardrails"],
    scopeItems: ["Autonomous Support Ops", "Tool-Gated Actions", "Policy Guardrails"],
  },
  {
    id: "kestrel-ops-sre-agent",
    slug: "kestrel-ops-autonomous-sre-ai-agent",
    title: "Kestrel Ops",
    serviceType: "Autonomous SRE & Incident Agent",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/AI agents (3)",
    screens: [
      "01_command_center.png",
      "02_incident_execution_trace.png",
      "03_integrations_and_permissions.png",
    ],
    screenLabels: [
      "SRE Command Center",
      "Incident Execution Trace",
      "Cluster Tools & Permissions",
    ],
    summary:
      "Autonomous on-call SRE agent performing root-cause triage across Kubernetes clusters, synthesizing verified fix PRs, and cutting Mean Time to Remediate by 62%.",
    platform: ["SRE AI Agent", "Kubernetes", "GitHub PR Synthesis"],
    featured: true,
    challenge:
      "Production P99 latency spikes and connection-pool exhaustion incidents burn senior engineering hours on repetitive log triage.",
    approach:
      "Paired live Kubernetes/APM anomaly detection with step-by-step trace verification and gated Pull Request approvals.",
    solution:
      "Drops MTTR from 11m 24s to 4m 18s across production clusters with 92.6% automated remediation.",
    keyFeatures: [
      "Live P99 latency telemetry and service health matrix across Kubernetes clusters",
      "Step-by-step autonomous incident triage and root-cause execution trace",
      "Unit, load, and canary-verified Pull Request drafting with approval gates",
    ],
    technologies: ["Autonomous SRE Agents", "Kubernetes / Prometheus", "GitHub API", "Next.js"],
    scopeItems: ["SRE Command Center", "Incident Triage Trace", "RBAC Tool Guardrails"],
  },
  {
    id: "flowforge-workflow-engine",
    slug: "flowforge-visual-erp-workflow-automation",
    title: "FlowForge Engine",
    serviceType: "Visual Workflow Automation",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness automations",
    screens: [
      "01_visual_workflow_canvas.png",
      "02_execution_runs_history.png",
      "03_connectors_and_webhooks.png",
      "04_error_recovery_and_dlq.png",
    ],
    screenLabels: [
      "Visual Workflow Canvas",
      "Execution Runs History",
      "Connectors & Webhooks",
      "Error Recovery & DLQ",
    ],
    summary:
      "Node-based business process engine automating Stripe-to-NetSuite invoice reconciliation with SQL enrichment, conditional routing, and Slack MFA controller sign-offs.",
    platform: ["Visual Workflow Studio", "ERP / NetSuite", "Webhook Engine"],
    challenge:
      "Enterprise finance automations break silently when webhooks lack idempotency keys, retry backoff, and human-in-the-loop approval gates.",
    approach:
      "Built a deterministic DAG workflow canvas featuring encrypted vault credentials, idempotency expressions, Slack approval nodes, and full step-level trace logs.",
    solution:
      "Executes multi-step financial reconciliations in ~412ms with 100% node auditability and automated DLQ recovery.",
    keyFeatures: [
      "Interactive DAG canvas pairing Webhook triggers, PostgreSQL queries, and NetSuite ERP nodes",
      "Slack MFA controller sign-off gate for transactions exceeding policy thresholds",
      "Payload diff inspector, exponential retry, and Dead-Letter Queue replay",
    ],
    technologies: ["Workflow DAG Engine", "PostgreSQL", "NetSuite / Stripe APIs", "TypeScript"],
    scopeItems: ["Visual Studio Canvas", "ERP Connectors", "Execution Telemetry"],
  },
  {
    id: "processlens-iq-mining",
    slug: "processlens-iq-sap-process-mining-automation",
    title: "ProcessLens IQ",
    serviceType: "Process Mining & Action Flows",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness automations (4)",
    screens: [
      "01_process_explorer_graph.png",
      "02_bottleneck_roi_tracker.png",
      "03_conformance_audit.png",
      "04_automated_action_flows.png",
    ],
    screenLabels: [
      "Live Order-to-Cash Graph",
      "Bottleneck ROI Tracker",
      "Conformance Audit",
      "Automated Action Flows",
    ],
    summary:
      "Enterprise SAP S/4HANA process mining suite reconstructing 142,840 Order-to-Cash cases to pinpoint $4.28M in trapped working capital and deploy automated remediation flows.",
    platform: ["Enterprise Process Mining", "SAP S/4HANA CDC", "Action Flows"],
    challenge:
      "Manufacturing leaders struggle to see where manual price-change rework and credit holds delay cash conversion across plants.",
    approach:
      "Reconstructs real-time event logs into weighted variant graphs paired with dollar-quantified bottleneck levers and automated SAP sync flows.",
    solution:
      "Surfaces exact rework loops ($1.42M value leakage), conformance drift, and automated action flows cutting throughput delays.",
    keyFeatures: [
      "Live SAP S/4HANA CDC event-log reconstruction across 142K+ cases",
      "Weighted bottleneck highlighting with dollar impact quantification",
      "One-click automated action flows eliminating manual table re-entry",
    ],
    technologies: ["Process Mining Graph", "SAP CDC Stream", "Next.js", "TypeScript"],
    scopeItems: ["Process Explorer UI", "ROI Modeling", "Automated Action Triggers"],
  },
  {
    id: "ledgerflow-ap-automation",
    slug: "ledgerflow-ap-touchless-invoice-automation",
    title: "LedgerFlow AP",
    serviceType: "Accounts Payable AI Automation",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness automations (3)",
    screens: [
      "01_ap_command_overview.png",
      "02_ocr_three_way_match.png",
      "03_approval_routing_rules.png",
      "04_vendor_payments_and_erp.png",
    ],
    screenLabels: [
      "AP Command Overview",
      "OCR & 3-Way PO Match",
      "Approval Routing Rules",
      "Vendor Payments & NetSuite",
    ],
    summary:
      "Touchless Accounts Payable automation platform delivering 89.4% straight-through invoice processing, automated 3-way PO matching, and 1.8-day approval cycles.",
    platform: ["Finance Automation", "OCR 3-Way Match", "NetSuite Sync"],
    challenge:
      "Manual PDF invoice entry and 3-way PO verification stretch approval cycles past 9 days and forfeit early-pay vendor discounts.",
    approach:
      "Combines automated OCR line-item extraction and tolerance matching with instant Slack/web VP approval cards.",
    solution:
      "Processes 2,060+ multi-entity invoices (USD, GBP, EUR) with zero duplicate flags and captures $64,210 in early-pay rebates.",
    keyFeatures: [
      "89.4% touchless STP rate across multi-entity NetSuite subsidiaries",
      "Automated 3-way PO/receipt/invoice tolerance matching",
      "Live right-rail VP approval queue and ACH/Wire cash outflow forecast",
    ],
    technologies: ["Document OCR", "3-Way Match Engine", "NetSuite / Slack APIs", "Next.js"],
    scopeItems: ["AP Command Hub", "OCR Matching Workbench", "Approval Matrix"],
  },
  {
    id: "axiom-rpa-cloud",
    slug: "axiom-rpa-cloud-bot-orchestrator",
    title: "AxiomRPA Cloud",
    serviceType: "Enterprise RPA Orchestrator",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness automations (2)",
    screens: [
      "01_bot_fleet_overview.png",
      "02_work_queues_and_sla.png",
      "03_scheduled_triggers_calendar.png",
      "04_roi_and_compliance_audit.png",
    ],
    screenLabels: [
      "Bot Fleet Monitor",
      "Work Queues & SLA",
      "Scheduled Triggers Calendar",
      "ROI & Compliance Audit",
    ],
    summary:
      "Enterprise RPA control plane orchestrating 44 unattended and GPU OCR bots across Finance, Supply Chain EDI, and KYC pools—reclaiming 3,120 FTE hours monthly.",
    platform: ["RPA Orchestrator", "Azure VMSS Fleet", "99.6% SLA"],
    challenge:
      "Scaling unattended ERP/EDI bots requires centralized heartbeat telemetry, queue starvation prevention, and audit compliance.",
    approach:
      "Built an ops-grade control plane monitoring VM CPU/RAM utilization, queue SLAs, cron schedules, and ROI reclamation metrics.",
    solution:
      "Coordinates 14,820+ daily bot executions across production machine pools with 99.6% completion accuracy.",
    keyFeatures: [
      "2-second heartbeat telemetry across Finance, EDI, and GPU OCR bot pools",
      "SLA work-queue prioritization and zero-starvation autoscaling",
      "Monthly FTE hours & dollar savings audit ledger",
    ],
    technologies: ["RPA Orchestration", "Azure VMSS", "OCR GPU Workers", "Next.js"],
    scopeItems: ["Fleet Control Plane", "Queue & Schedule UI", "Compliance Reporting"],
  },
  {
    id: "loom-concierge-assistant",
    slug: "loom-concierge-ecommerce-ai-assistant",
    title: "Loom Concierge",
    serviceType: "Storefront AI Assistant",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/AI assistances",
    screens: ASSISTANT_5_SCREENS,
    screenLabels: ASSISTANT_5_LABELS,
    summary:
      "Embedded e-commerce AI concierge handling live product discovery, cart context awareness, stock checks, and seamless human studio handoff.",
    platform: ["Conversational AI", "Storefront Chat", "Human Handoff"],
    challenge:
      "Shoppers abandon high-consideration homeware carts when sizing, care, or custom gifting questions go unanswered.",
    approach:
      "Injected live cart value and purchase history into a warm brand-matched assistant console with 1-click specialist escalation.",
    solution:
      "Unifies live inbox threads, prompt guardrails, catalog knowledge indexing, handoff routing, and chat conversion analytics.",
    keyFeatures: [
      "Real-time customer cart and order-history context sidebar",
      "Catalog-grounded inventory responses without hallucinations",
      "Instant human studio handoff preserving full transcript",
    ],
    technologies: ["RAG Assistant", "Next.js", "Streaming Chat UI", "Commerce Webhooks"],
    scopeItems: ["Assistant Inbox", "Catalog RAG Console", "Escalation Routing"],
  },
  {
    id: "clearview-desk-healthcare-ai",
    slug: "clearview-desk-clinic-scheduling-ai",
    title: "Clearview Desk",
    serviceType: "Healthcare Scheduling AI Assistant",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/AI assistances (2)",
    screens: ASSISTANT_5_SCREENS,
    screenLabels: ASSISTANT_5_LABELS,
    summary:
      "Safety-guarded non-diagnostic patient scheduling AI assistant automating clinic rescheduling and lab prep FAQs while immediately escalating clinical symptoms.",
    platform: ["Healthcare AI", "Safety Guardrails", "Clinic Scheduling"],
    challenge:
      "Healthcare chatbots must never offer medical advice and must reliably detect urgent symptom keywords for immediate nurse handoff.",
    approach:
      "Implemented strict non-diagnostic safety guardrails paired with automatic symptom-keyword flagging and nurse desk transfer.",
    solution:
      "Automates routine Dr. appointment rescheduling while protecting patient safety across every clinical web portal thread.",
    keyFeatures: [
      "Deterministic non-diagnostic safety guardrail on clinical keywords",
      "Automated calendar slot verification and appointment rescheduling",
      "One-click nurse/reception desk warm transfer with patient record context",
    ],
    technologies: ["Guardrailed LLM", "Next.js", "EHR Calendar Sync", "Safety Classifiers"],
    scopeItems: ["Patient Chat Console", "Clinical Safety Rules", "Nurse Escalation"],
  },
  {
    id: "harborview-desk-realestate-ai",
    slug: "harborview-desk-real-estate-ai-concierge",
    title: "Harborview Desk",
    serviceType: "Real Estate AI Concierge",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/AI assistances (3)",
    screens: ASSISTANT_5_SCREENS,
    screenLabels: ASSISTANT_5_LABELS,
    summary:
      "Property listing and private tour AI concierge qualifying buyer timelines, financing readiness, and tentatively reserving viewings for senior advisors.",
    platform: ["PropTech AI", "Lead Qualification", "Advisor Handoff"],
    challenge:
      "Brokerages lose high-intent pre-approved buyers when weekend tour requests sit in email inboxes until Monday.",
    approach:
      "Built a refined concierge inbox matching MLS property availability to buyer pre-approval timelines and notifying the assigned advisor instantly.",
    solution:
      "Captures buyer context, tentative Saturday tour holds, and advisor handoff across active property inquiries.",
    keyFeatures: [
      "Buyer timeline and pre-approval qualification in natural dialogue",
      "Tentative private tour slot holds synced with senior advisor calendars",
      "HOA, tax, and property specification RAG knowledge base",
    ],
    technologies: ["Conversational AI", "CRM Webhooks", "Next.js", "Knowledge Indexing"],
    scopeItems: ["Buyer Inquiry Inbox", "Tour Booking Flows", "Advisor Routing"],
  },
  {
    id: "cartpulse-whatsapp-hub",
    slug: "cartpulse-ecommerce-whatsapp-automation",
    title: "CartPulse Hub",
    serviceType: "WhatsApp & Email Automation",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/whatsapp automations",
    screens: WHATSAPP_5_SCREENS,
    screenLabels: WHATSAPP_5_LABELS,
    summary:
      "Opt-in verified WhatsApp Business and email lifecycle hub automating shipping notifications, delivery gate-code collection, and post-purchase retention.",
    platform: ["WhatsApp Business API", "Email Sequences", "Consent Governance"],
    challenge:
      "E-commerce support teams drown in 'Where is my order?' tickets and failed courier deliveries due to missing access codes.",
    approach:
      "Paired verified Meta WhatsApp utility templates with interactive buyer reply capture and strict opt-in/STOP compliance.",
    solution:
      "Five-module messaging suite uniting WhatsApp shared inbox, email builder, template approval manager, sequences, and delivery analytics.",
    keyFeatures: [
      "Verified 24h WhatsApp Business Service Window shared inbox",
      "Opt-in logged & STOP-compliant template management",
      "Automated order-shipped triggers and delivery instruction capture",
    ],
    technologies: ["WhatsApp Cloud API", "Next.js", "Sequence Engine", "Consent Ledger"],
    scopeItems: ["Omnichannel Inbox", "Template Governance", "Retention Sequences"],
  },
  {
    id: "remindwell-clinic-whatsapp",
    slug: "remindwell-clinic-whatsapp-reminders",
    title: "RemindWell Hub",
    serviceType: "Clinic Appointment Automation",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/whatsapp automations  (2)",
    screens: WHATSAPP_5_SCREENS,
    screenLabels: WHATSAPP_5_LABELS,
    summary:
      "Two-way WhatsApp appointment confirmation and rescheduling hub slashing clinic no-shows through instant patient reply routing.",
    platform: ["WhatsApp Healthcare", "Appointment Sync", "Automated Follow-Up"],
    challenge:
      "One-way SMS reminders leave patients unable to reschedule smoothly, resulting in empty clinical chairs.",
    approach:
      "Enabled simple reply-1-confirm / reply-2-reschedule WhatsApp threads connected directly to front-desk rescheduling queues.",
    solution:
      "Complete 5-screen messaging console spanning live inbox, patient email fallback, approved templates, sequences, and consent logs.",
    keyFeatures: [
      "Two-way WhatsApp appointment confirmation and instant reschedule intake",
      "Automated 48-hour & same-day reminder sequences",
      "HIPAA/consent-aware opt-out tracking and delivery analytics",
    ],
    technologies: ["WhatsApp Business API", "Calendar Webhooks", "Next.js", "TypeScript"],
    scopeItems: ["Patient Messaging UI", "No-Show Reduction Flow", "Consent Analytics"],
  },
  {
    id: "cadencereach-b2b-whatsapp",
    slug: "cadencereach-b2b-whatsapp-email-automation",
    title: "CadenceReach Hub",
    serviceType: "B2B Outreach Automation",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/whatsapp automations  (3)",
    screens: WHATSAPP_5_SCREENS,
    screenLabels: WHATSAPP_5_LABELS,
    summary:
      "Opt-in B2B lead follow-up orchestrator automatically pausing drip sequences the instant a prospect replies to schedule a technical Q&A.",
    platform: ["B2B Sequences", "WhatsApp + Email", "AE Handoff"],
    challenge:
      "Automated outbound campaigns embarrass teams when drip follow-ups keep firing after a prospect already replied.",
    approach:
      "Built reply-aware sequence pausing that routes warm replies straight to the assigned account executive with zero lag.",
    solution:
      "Five-module campaign and inbox console synchronizing WhatsApp templates, email drip builders, and reply-pause rules.",
    keyFeatures: [
      "Instant sequence auto-pause upon prospect reply",
      "Unified WhatsApp + Email multi-touch sequence builder",
      "Opt-in provenance and delivery rate telemetry",
    ],
    technologies: ["WhatsApp API", "Email SMTP/API", "Sequence State Machine", "Next.js"],
    scopeItems: ["B2B Drip Engine", "Auto-Pause Logic", "AE Inbox Routing"],
  },
  {
    id: "kindred-hr-automation",
    slug: "kindred-hr-workforce-onboarding-automation",
    title: "Kindred HR",
    serviceType: "HR & Onboarding Automation SaaS",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/simple saas dashboards",
    screens: [
      "01_HR_Dashboard.png",
      "02_Employee_Directory.png",
      "03_Onboarding_Tracker.png",
      "04_Leave_Attendance.png",
      "05_Payroll_Overview.png",
    ],
    screenLabels: [
      "Workforce Overview",
      "Employee Directory",
      "Onboarding Tracker",
      "Leave & Attendance",
      "Payroll Run Overview",
    ],
    summary:
      "Clean people-ops and HRIS dashboard automating new-hire IT kit checklists, manager leave approvals, and monthly payroll variance checks.",
    platform: ["HRIS SaaS", "Onboarding Automation", "Payroll Ops"],
    challenge:
      "Growing remote companies lose visibility across IT provisioning, PTO approvals, and monthly payroll cut-offs.",
    approach:
      "Action-first HR overview surfacing pending manager approvals and onboarding cohorts cleanly without visual clutter.",
    solution:
      "Five structured modules covering workforce overview, directory, cohort onboarding, leave queues, and payroll ledgers.",
    keyFeatures: [
      "Prioritized Pending HR Actions queue (Leave, IT Kit, Payroll Check)",
      "Cohort onboarding checklist automation",
      "Department directory and payroll cut-off variance alerts",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    scopeItems: ["HRIS Product Design", "Onboarding Workflows", "Payroll Summary UI"],
  },
  {
    id: "ledgerflow-billing-saas",
    slug: "ledgerflow-subscription-billing-automation",
    title: "LedgerFlow Billing",
    serviceType: "Subscription & Revenue SaaS",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/simple saas dashboards (2)",
    screens: [
      "01_Billing_Dashboard.png",
      "02_Subscriptions_List.png",
      "03_Invoices_Ledger.png",
      "04_Plans_Catalog.png",
      "05_Billing_Settings.png",
    ],
    screenLabels: [
      "Subscription & MRR Overview",
      "Active Subscriptions",
      "Invoices Ledger",
      "Metered Plans Catalog",
      "Dunning & Billing Settings",
    ],
    summary:
      "Subscription billing and smart-retry revenue console tracking metered enterprise plans, ACH settlements, open invoices, and automated dunning recovery.",
    platform: ["Billing SaaS", "Smart Retry Dunning", "ACH / Card"],
    challenge:
      "Involuntary churn from expired cards and unmonitored Wire Net-30 invoices silently erodes SaaS MRR.",
    approach:
      "Clean blue-accented financial ledger surfacing MRR, failed-payment smart retries, and per-plan settlement status.",
    solution:
      "Five billing modules managing subscriptions, invoice settlement ledgers, metered tier catalogs, and automated retry policies.",
    keyFeatures: [
      "Live MRR, active subscription mix, and failed payment smart-retry counter",
      "Enterprise metered & annual seat plan ledger",
      "Automated invoice dunning and payment method management",
    ],
    technologies: ["Next.js", "Stripe Billing", "PostgreSQL", "TypeScript"],
    scopeItems: ["Billing Console UI", "Dunning Workflow", "Ledger Architecture"],
  },
  {
    id: "cadence-sprint-ops",
    slug: "cadence-engineering-sprint-automation",
    title: "Cadence Sprint Ops",
    serviceType: "Engineering Workflow SaaS",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/simple saas dashboards (3)",
    screens: [
      "01_Cycle_Dashboard.png",
      "02_Backlog_Issues.png",
      "03_Project_Timeline.png",
      "04_Team_Workload.png",
      "05_Workspace_Settings.png",
    ],
    screenLabels: [
      "Active Sprint Cycle Board",
      "Backlog & Issue Triage",
      "Roadmap Timeline",
      "Team Workload Balance",
      "Workspace Settings",
    ],
    summary:
      "Keyboard-first dark-mode engineering cycle board automating sprint progress tracking, PR-review status sync, and workload distribution.",
    platform: ["Engineering SaaS", "Dark UI", "Sprint Automation"],
    challenge:
      "Bloated project management suites slow engineering teams down with sluggish page loads and noisy forms.",
    approach:
      "High-contrast Linear-inspired dark canvas focusing on cycle scope, In-Review PR queues, and balanced team load.",
    solution:
      "Five rapid modules spanning active cycle board, backlog triage, timeline milestones, workload view, and workspace settings.",
    keyFeatures: [
      "Crisp sprint cycle board with automated PR review transitions",
      "Command-bar navigation (`⌘K`) and project stream tags",
      "Capacity and workload telemetry across engineering squads",
    ],
    technologies: ["Next.js", "TypeScript", "GitHub Sync", "Tailwind CSS"],
    scopeItems: ["Sprint Board UX", "Command-K Interface", "Workload Analytics"],
  },
  {
    id: "ironhaul-trucks-portal",
    slug: "ironhaul-commercial-truck-fleet-portal",
    title: "IronHaul Trucks",
    serviceType: "Commercial Fleet & Finance App",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness apps",
    screens: [
      "01_truck_dealer_homepage.png",
      "02_inventory_listings.png",
      "03_truck_detail_financing.png",
      "04_dealer_inventory_portal.png",
    ],
    screenLabels: [
      "Fleet Inventory Hero",
      "Searchable Truck Catalog",
      "Specs & Fleet Financing",
      "Dealer Inventory Portal",
    ],
    summary:
      "Heavy-duty sleeper & day-cab commercial truck marketplace with DOT 180-point inspection specs, instant fleet financing calculator, and dealer inventory portal.",
    platform: ["B2B Marketplace", "Financing Flow", "Dealer Portal"],
    challenge:
      "Commercial fleet buyers need instant access to engine hours, Cummins/Volvo specs, and same-day pre-approval.",
    approach:
      "Multi-filter hero search paired with DOT inspection badges, monthly fleet payment calculators, and a dealer backend.",
    solution:
      "Four end-to-end views linking public inventory discovery, financing pre-approval, and dealer stock management.",
    keyFeatures: [
      "Instant Make / Category / Year inventory search across 428+ units",
      "DOT inspection verification badges and fleet financing estimator",
      "Dealer inventory and pre-approval operations portal",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Financing Calculator"],
    scopeItems: ["B2B Fleet Marketplace", "Financing UX", "Dealer Admin Portal"],
  },
  {
    id: "driveline-uk-rentals",
    slug: "driveline-uk-car-hire-automation",
    title: "DriveLine UK",
    serviceType: "UK Car Hire & Fleet System",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness apps (2)",
    screens: [
      "01_rental_homepage.png",
      "02_fleet_listings.png",
      "03_booking_checkout.png",
      "04_fleet_operations_dashboard.png",
    ],
    screenLabels: [
      "Airport Pickup & Search",
      "UK Fleet Listings",
      "4-Minute Booking Checkout",
      "Fleet Operations Dashboard",
    ],
    summary:
      "Executive and everyday UK car rental platform supporting Heathrow T5, Gatwick, and Manchester airport digital key handovers and fleet operations.",
    platform: ["Booking Platform", "UK Mobility", "Ops Dashboard"],
    challenge:
      "Airport travelers demand transparent daily GBP pricing, ULEZ compliance clarity, and rapid mobile booking.",
    approach:
      "Inline pickup-date search bar paired with clear per-day GBP pricing cards and an internal fleet utilization dashboard.",
    solution:
      "Four integrated screens covering terminal booking search, live vehicle availability, express checkout, and operations telemetry.",
    keyFeatures: [
      "Airport-specific availability search with instant pickup windows",
      "ULEZ-compliant hybrid & executive vehicle filtering",
      "Internal fleet maintenance, handover, and utilization console",
    ],
    technologies: ["Next.js", "TypeScript", "Booking Calendar", "Stripe Checkout"],
    scopeItems: ["Mobility Storefront", "Checkout Flow", "Fleet Ops Console"],
  },
  {
    id: "sungrid-solar-platform",
    slug: "sungrid-solar-net-metering-estimator",
    title: "SunGrid Solar",
    serviceType: "Solar Quote & Monitoring App",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness apps (3)",
    screens: [
      "01_solar_homepage.png",
      "02_solar_packages_pkr.png",
      "03_net_metering_calculator.png",
      "04_inverter_monitoring_portal.png",
    ],
    screenLabels: [
      "Turnkey Solar Quote Hero",
      "5kW–20kW Turnkey Packages",
      "Net-Metering ROI Calculator",
      "Live Inverter Monitoring",
    ],
    summary:
      "Turnkey N-Type solar system configurator, LESCO/IESCO net-metering payback calculator, and live inverter monitoring portal.",
    platform: ["Energy Tech App", "ROI Calculator", "Inverter Portal"],
    challenge:
      "Homeowners and factories hesitate on solar investments without transparent turnkey pricing and kWh payback math.",
    approach:
      "Placed an instant 10kW turnkey estimate card beside clear system tiers and an interactive bill-offset calculator.",
    solution:
      "Four cohesive screens uniting package pricing, net-metering savings projections, engineer site visits, and inverter telemetry.",
    keyFeatures: [
      "Instant turnkey kW sizing, monthly kWh generation, and annual savings card",
      "Residential net-metering, hybrid lithium, and industrial EPC tiers",
      "Live inverter generation and grid-export monitoring portal",
    ],
    technologies: ["Next.js", "Interactive Calculators", "Inverter Telemetry", "Tailwind CSS"],
    scopeItems: ["Solar Sales Funnel", "Payback Calculator", "Monitoring Portal"],
  },
  {
    id: "thamesheat-uk-dispatch",
    slug: "thamesheat-uk-plumbing-engineer-dispatch",
    title: "ThamesHeat UK",
    serviceType: "UK Emergency Plumbing App",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness apps (4)",
    screens: [
      "01_plumbing_homepage.png",
      "02_fixed_uk_rates.png",
      "03_boiler_quote_builder.png",
      "04_engineer_dispatch_board.png",
    ],
    screenLabels: [
      "Postcode Emergency Dispatch",
      "Fixed Upfront UK Rates",
      "Boiler Quote Builder",
      "Gas Safe Engineer Board",
    ],
    summary:
      "London & Surrey 24/7 Gas Safe heating and emergency plumbing platform with instant postcode engineer matching, fixed GBP pricing, and live dispatch board.",
    platform: ["UK Home Services", "Postcode Dispatch", "Quote Builder"],
    challenge:
      "London homeowners with winter boiler faults need verified Gas Safe arrival times and upfront transparent rates.",
    approach:
      "Built an instant postcode + fault-code widget showing nearest available engineer arrival window and fixed £89 diagnostic fee.",
    solution:
      "Four connected screens handling postcode intake, transparent UK rate cards, combi-boiler quotes, and engineer dispatch.",
    keyFeatures: [
      "Live London postcode availability & ETA slot confirmation",
      "Fixed GBP rate transparency with zero hidden callout fees",
      "Gas Safe engineer dispatch and CP12 certificate automation",
    ],
    technologies: ["Next.js", "Postcode API", "Quote Engine", "Tailwind CSS"],
    scopeItems: ["Booking Funnel", "Boiler Quote Builder", "Engineer Dispatch UI"],
  },
  {
    id: "brightsmile-austin-dental",
    slug: "brightsmile-austin-dental-patient-portal",
    title: "BrightSmile Austin",
    serviceType: "Healthcare Clinic & Patient App",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness apps (5)",
    screens: [
      "01_clinic_homepage.png",
      "02_treatments_and_ppo_fees.png",
      "03_online_appointment_booking.png",
      "04_patient_portal.png",
    ],
    screenLabels: [
      "Dental Studio Overview",
      "Treatments & PPO Fees",
      "Online Visit Booking",
      "Patient Records Portal",
    ],
    summary:
      "Modern downtown dental clinic platform offering transparent cash/PPO pricing, instant insurance verification, online booking, and patient portal access.",
    platform: ["Healthcare Web App", "PPO Verification", "Patient Portal"],
    challenge:
      "Dental patients delay appointments due to unclear insurance acceptance and tedious phone-tag scheduling.",
    approach:
      "Warm calm clinical aesthetics featuring transparent $99 new-patient specials, PPO insurer chips, and online booking.",
    solution:
      "Four patient-first screens uniting treatment pricing transparency, PPO check, online appointment booking, and post-visit portal.",
    keyFeatures: [
      "Instant Delta, Cigna, MetLife, Aetna & BlueCross PPO verification",
      "Transparent preventive, implant, and Invisalign treatment pricing",
      "Self-serve online booking and patient portal",
    ],
    technologies: ["Next.js", "TypeScript", "Appointment Sync", "Tailwind CSS"],
    scopeItems: ["Clinic Experience", "Booking Flow", "Patient Portal UI"],
  },
  {
    id: "saffron-grill-ordering",
    slug: "saffron-grill-hospitality-ordering-tracker",
    title: "Saffron Grill",
    serviceType: "Restaurant Ordering & Reservation App",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness apps (6)",
    screens: [
      "01_restaurant_homepage.png",
      "02_online_menu_and_cart.png",
      "03_table_reservation.png",
      "04_live_order_tracker.png",
    ],
    screenLabels: [
      "Culinary Flagship Hero",
      "Direct Menu & Bag",
      "Dinner Table Reservation",
      "Live Kitchen Order Tracker",
    ],
    summary:
      "Commission-free direct restaurant ordering, table reservation, and live kitchen dispatch tracker engineered for Saffron Grill (Lahore & London).",
    platform: ["Hospitality App", "Direct Ordering", "Live Order Tracker"],
    challenge:
      "Third-party delivery aggregators take 30% commission while stripping restaurants of customer relationships.",
    approach:
      "Rich dark-warm culinary presentation paired with 1-tap menu ordering, instant table reservations, and real-time order progress.",
    solution:
      "Four integrated dining screens driving direct delivery orders, table bookings, and live rider tracking.",
    keyFeatures: [
      "Commission-free direct menu cart and express delivery checkout",
      "Real-time dinner table availability and reservation flow",
      "Live kitchen prep and courier dispatch status tracker",
    ],
    technologies: ["Next.js", "Stripe Payments", "Live Order WebSockets", "Tailwind CSS"],
    scopeItems: ["Direct Ordering Store", "Table Booking", "Live Order Tracker"],
  },
  {
    id: "bazaarpk-electronics-commerce",
    slug: "bazaarpk-electronics-cod-tracking-app",
    title: "BazaarPK Electronics",
    serviceType: "Electronics Commerce & Order Tracker",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness apps (7)",
    screens: [
      "01_homepage_storefront.png",
      "02_category_catalog_filters.png",
      "03_product_detail_checkout.png",
      "04_customer_orders_tracker.png",
    ],
    screenLabels: [
      "Flagship Tech Storefront",
      "Category & Spec Filters",
      "PTA / EMI Product Checkout",
      "Open-Parcel Order Tracker",
    ],
    summary:
      "High-velocity consumer electronics platform featuring PTA-approved stock verification, 0% bank installment calculators, and TCS/Leopards parcel tracking.",
    platform: ["Regional E-Commerce", "EMI Calculator", "Order Tracking"],
    challenge:
      "Smartphone buyers require rock-solid warranty assurance, open-parcel COD transparency, and local bank installment plans.",
    approach:
      "Clean blue retail hierarchy highlighting PTA seals, 0% 12-month EMI callouts, and tracked parcel status.",
    solution:
      "Four-screen retail platform spanning mega-deals storefront, multi-spec catalog filters, EMI checkout, and live order tracking.",
    keyFeatures: [
      "Open-Parcel Cash on Delivery & PTA authenticity assurance badges",
      "0% Bank installment calculator and warranty breakdown",
      "Real-time shipment tracking integration",
    ],
    technologies: ["Next.js", "TypeScript", "Search & Filtering", "Courier Tracking API"],
    scopeItems: ["Retail Storefront", "Catalog Filtering", "Order Tracker Portal"],
  },
  {
    id: "zameenedge-property-crm",
    slug: "zameenedge-property-marketplace-dealer-crm",
    title: "ZameenEdge.pk",
    serviceType: "Property Marketplace & Dealer CRM",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness apps (8)",
    screens: [
      "01_property_homepage.png",
      "02_listings_search_results.png",
      "03_property_detail_view.png",
      "04_agent_crm_dashboard.png",
    ],
    screenLabels: [
      "Verified Property Search",
      "Map & Sector Listings",
      "Property Dossier & Call CTA",
      "Dealer CRM Dashboard",
    ],
    summary:
      "Verified DHA, Bahria Town & CDA property marketplace paired with a dedicated real estate dealer CRM pipeline and WhatsApp lead routing.",
    platform: ["PropTech Marketplace", "Dealer CRM", "Verified Listings"],
    challenge:
      "Real estate buyers waste hours sifting through duplicate or expired listings without direct verified agent response.",
    approach:
      "Marla/Kanal multi-filter search paired with verified badge provenance, direct WhatsApp/call cards, and an agent CRM.",
    solution:
      "Four PropTech modules linking public home discovery, search results, full listing detail views, and dealer CRM lead management.",
    keyFeatures: [
      "City, Sector, Marla/Kanal, and PKR budget faceted property search",
      "1-tap Call Agent and WhatsApp lead handoff per verified listing",
      "Integrated Dealer CRM tracking buyer visits and deal stages",
    ],
    technologies: ["Next.js", "TypeScript", "Search Indexing", "CRM Pipeline"],
    scopeItems: ["Property Marketplace", "Listing Filters", "Dealer CRM Console"],
  },
  {
    id: "crownpath-visas-portal",
    slug: "crownpath-visas-immigration-case-portal",
    title: "CrownPath Visas",
    serviceType: "Immigration Eligibility & Case Portal",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness apps (9)",
    screens: [
      "01_visa_homepage.png",
      "02_visa_categories_fees.png",
      "03_eligibility_calculator.png",
      "04_applicant_case_portal.png",
    ],
    screenLabels: [
      "Immigration Hero & Assessment",
      "UK / CA / AU Visa Tiers",
      "Points Eligibility Calculator",
      "Applicant Case Portal",
    ],
    summary:
      "Regulated UK, Canada, and Australia immigration platform pairing an instant free eligibility assessment with transparent legal fees and an applicant case portal.",
    platform: ["Legal / Immigration App", "Points Calculator", "Case Portal"],
    challenge:
      "Visa applicants struggle to judge Skilled Worker or Express Entry eligibility before paying steep consultation retainers.",
    approach:
      "Built an interactive above-the-fold assessment intake, transparent fee tables, points calculator, and live document tracker.",
    solution:
      "Four structured modules moving prospective migrants cleanly from points check to active OISC/RCIC case portal tracking.",
    keyFeatures: [
      "Above-the-fold Free Eligibility Assessment generating a 24h written report",
      "Interactive UK Skilled Worker & Canada Express Entry points calculator",
      "Applicant document vault and milestone case tracker",
    ],
    technologies: ["Next.js", "TypeScript", "Eligibility Rules Engine", "Document Portal"],
    scopeItems: ["Immigration Web App", "Points Calculator", "Client Case Portal"],
  },
  {
    id: "coolfix-hvac-dispatch",
    slug: "coolfix-hvac-technician-dispatch-app",
    title: "CoolFix HVAC",
    serviceType: "HVAC Dispatch & Booking App",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/bussiness apps (10)",
    screens: [
      "01_hvac_homepage.png",
      "02_services_and_pricing.png",
      "03_booking_and_technician.png",
      "04_dispatch_ops_dashboard.png",
    ],
    screenLabels: [
      "45-Min AC Booking Hero",
      "Transparent Service Pricing",
      "Technician Assignment",
      "Live Dispatch Ops Board",
    ],
    summary:
      "Rapid 45-minute inverter AC repair and maintenance platform featuring fixed PKR service bundles, live arrival-slot booking, and technician dispatch board.",
    platform: ["Field Service App", "Slot Booking", "Dispatch Board"],
    challenge:
      "Peak-summer AC emergencies require guaranteed arrival slots, transparent gas-refill pricing, and rapid technician routing.",
    approach:
      "Put an instant slot-and-bundle booking form right beside police-verified trust credentials and a real-time dispatch backend.",
    solution:
      "Four connected screens automating service selection, arrival-window reservation, technician verification, and live ops tracking.",
    keyFeatures: [
      "Instant AC unit, neighborhood, and 1-hour arrival slot booking",
      "Fixed upfront pricing for Jet-Wash, R410A refill, and PCB repair",
      "Live dispatch operations board tracking technician ETAs",
    ],
    technologies: ["Next.js", "Booking Engine", "Dispatch State Sync", "Tailwind CSS"],
    scopeItems: ["Customer Booking UI", "Fixed Pricing Tiers", "Dispatch Ops Board"],
  },
  {
    id: "helix-digital-health-longevity",
    slug: "helix-longevity-preventive-biomarker-portal",
    title: "Helix Longevity",
    serviceType: "Preventive Health & Biomarker AI",
    categoryId: "ai-business-automation",
    basePath: "/projects/ai-business-automation/05_Helix_Digital_Health",
    screens: [
      "01_clinic_homepage.png",
      "02_biomarker_patient_portal.png",
      "03_telehealth_care_plan.png",
    ],
    screenLabels: [
      "Biological Age & Clinic Overview",
      "110+ Biomarker Patient Portal",
      "MD-Reviewed Telehealth Care Plan",
    ],
    summary:
      "HIPAA & CLIA-certified preventive medicine platform pairing 110+ clinical lab biomarkers, biological-age scoring, and HL7 FHIR wearable sync with MD-reviewed care plans.",
    platform: ["Digital Health AI", "HL7 FHIR Sync", "Biomarker Portal"],
    challenge:
      "Lab portals dump raw PDF reference ranges on patients without translating longitudinal trends into actionable protocols.",
    approach:
      "Synthesizes ApoB, hs-CRP, HbA1c, and 110+ panels into a clear biological-age score paired with physician telehealth actions.",
    solution:
      "Three cohesive clinical modules uniting baseline testing intake, longitudinal biomarker portals, and personalized care plans.",
    keyFeatures: [
      "Automated biological age vs. chronological assessment across 110+ biomarkers",
      "HL7 FHIR, Apple Health & Oura longitudinal telemetry integration",
      "48-hour MD-reviewed protocol & telehealth care coordination",
    ],
    technologies: ["Next.js", "HL7 FHIR APIs", "HIPAA Architecture", "TypeScript"],
    scopeItems: ["Patient Biomarker Portal", "Clinical Intake UI", "Telehealth Care Plan"],
  },
  {
    id: "docintel-custom-ai-extraction",
    slug: "document-intelligence-ocr-extraction-ai",
    title: "DocuMind AI Extraction",
    serviceType: "Custom AI Document Intelligence",
    categoryId: "ai-business-automation",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/14_Custom_AI_Solutions/01_Document_Intelligence_Platform",
    screens: [
      "01_Document_Extraction.png",
      "02_Extracted_Table.png",
      "03_Human_Review.png",
      "04_Model_Evaluation.png",
      "05_JSON_Export.png",
    ],
    screenLabels: [
      "Multi-Page PDF Extraction",
      "Structured Table Parser",
      "Human-in-the-Loop Review",
      "Model Confidence Eval",
      "Typed JSON Export",
    ],
    summary:
      "Custom multimodal document intelligence platform extracting line-item tables from complex invoices, bills of lading, and contracts into typed JSON.",
    platform: ["Document AI", "OCR + LLM", "Human Review Queue"],
    challenge:
      "Traditional template OCR breaks whenever suppliers alter PDF table layouts or scan rotated multi-page schedules.",
    approach:
      "Paired layout-aware vision extraction with field-level confidence thresholds and split-screen human verification.",
    solution:
      "Five enterprise document AI screens spanning ingestion, table parsing, exception review, accuracy evaluation, and ERP JSON export.",
    keyFeatures: [
      "Layout-agnostic multi-page table and entity extraction",
      "Confidence-gated human-in-the-loop side-by-side verifier",
      "Deterministic JSON schema validation for ERP pipelines",
    ],
    technologies: ["Vision / Document AI", "Python", "Next.js", "JSON Schema Validation"],
    scopeItems: ["Document AI Workbench", "Human Review Queue", "ERP JSON Pipeline"],
  },
  {
    id: "visioncheck-quality-inspection-ai",
    slug: "visual-quality-inspection-computer-vision-ai",
    title: "VisionCheck Quality AI",
    serviceType: "Computer Vision Inspection AI",
    categoryId: "ai-business-automation",
    basePath: "/images/projects/Service_Portfolio_Website_Samples_2026/14_Custom_AI_Solutions/02_Visual_Quality_Inspection_AI",
    screens: [
      "01_Live_Inspection.png",
      "02_Defect_Queue.png",
      "03_Part_Analysis.png",
      "04_Shift_Report.png",
      "05_Model_Config.png",
    ],
    screenLabels: [
      "Live Assembly Line Feed",
      "Defect Classification Queue",
      "Micro Part Analysis",
      "Shift Yield Report",
      "Edge Model Thresholds",
    ],
    summary:
      "Real-time industrial computer vision inspection dashboard detecting surface defects, solder faults, and assembly tolerances at line speed.",
    platform: ["Computer Vision AI", "Edge Inference", "Manufacturing Ops"],
    challenge:
      "Manual end-of-line visual inspection misses hairline micro-defects during high-speed manufacturing shifts.",
    approach:
      "Deployed edge-accelerated vision inference feeding a clear operator defect queue and shift yield analytics.",
    solution:
      "Five plant-floor AI screens spanning live camera overlays, defect triage, zoom inspection, shift reporting, and sensitivity controls.",
    keyFeatures: [
      "Sub-30ms edge camera defect bounding-box detection",
      "Operator verification queue feeding continuous model retraining",
      "Automated per-shift yield and defect-rate reporting",
    ],
    technologies: ["PyTorch Vision", "ONNX Edge Runtime", "Next.js", "TypeScript"],
    scopeItems: ["Factory Vision UI", "Defect Queue", "Shift Telemetry"],
  },

  // --------------------------------------------------------------------------
  // 05 — CLOUD & TECHNOLOGY SOLUTIONS (All 7 Real Cloud Platforms)
  // --------------------------------------------------------------------------
  {
    id: "cloudpulse-gcp-console",
    slug: "cloudpulse-gcp-enterprise-infrastructure-console",
    title: "CloudPulse GCP Console",
    serviceType: "Multi-Region Cloud Architecture",
    categoryId: "cloud-technology-solutions",
    basePath: "/projects/cloud-technology-solutions/01_CloudPulse_GCP_Console",
    screens: [
      "01_project_overview.png",
      "02_compute_engine_vms.png",
      "03_vpc_network_topology.png",
      "04_cloud_monitoring_metrics.png",
      "05_iam_security_admin.png",
    ],
    screenLabels: [
      "Project & Throughput Overview",
      "Compute Engine VMs",
      "VPC Network Topology",
      "Cloud Monitoring Metrics",
      "IAM & Security Posture",
    ],
    summary:
      "Enterprise Google Cloud control plane overseeing 48 Compute Engine VMs, 6 GKE Autopilot clusters, 18.42M daily API requests, VPC peering, and CIS 2.0 security scoring.",
    platform: ["Google Cloud (GCP)", "GKE / Cloud SQL", "CIS Security"],
    featured: true,
    challenge:
      "Engineering leaders managing multi-region GCP workloads need unified visibility into compute saturation, DB QPS, VPC peering, and IAM compliance.",
    approach:
      "Designed a crisp light-mode enterprise cloud cockpit surfacing cross-region failover health, PostgreSQL HA QPS, and security scores at a glance.",
    solution:
      "Five cohesive cloud management views covering project telemetry, Compute Engine fleets, VPC peering topology, monitoring charts, and IAM governance.",
    keyFeatures: [
      "Multi-region failover visibility (us-central1 primary + europe-west1 failover)",
      "Real-time ingress API throughput (26.8k/s peak) & Cloud SQL PostgreSQL QPS telemetry",
      "CIS 2.0 security compliance score (96/100) and IAM policy controls",
    ],
    technologies: ["Google Cloud Platform", "GKE Autopilot", "Cloud SQL PostgreSQL 16", "VPC Peering"],
    scopeItems: ["GCP Control Plane UI", "Network Topology", "IAM Governance"],
  },
  {
    id: "kubevanguard-cluster-manager",
    slug: "kubevanguard-multicloud-kubernetes-fleet",
    title: "KubeVanguard Cluster Manager",
    serviceType: "Kubernetes & Service Mesh",
    categoryId: "cloud-technology-solutions",
    basePath: "/projects/cloud-technology-solutions/02_KubeVanguard_Cluster_Manager",
    screens: [
      "01_cluster_fleet_overview.png",
      "02_workloads_pods.png",
      "03_service_mesh_topology.png",
      "04_helm_releases_catalog.png",
      "05_node_autoscaling_logs.png",
    ],
    screenLabels: [
      "Multi-Cloud Cluster Fleet",
      "Workloads & Pod Health",
      "Istio Service Mesh",
      "Helm Releases Catalog",
      "Node Autoscaling & Logs",
    ],
    summary:
      "Federated Kubernetes control plane uniting Google GKE, Amazon EKS, and Azure AKS clusters (62 nodes, 842 pods) with strict Istio mTLS and Prometheus telemetry.",
    platform: ["GKE · EKS · AKS", "Istio Service Mesh", "Kubernetes v1.31"],
    featured: true,
    challenge:
      "Managing federated clusters across GCP, AWS, and Azure without fragmented tooling or spot-node preemption blind spots.",
    approach:
      "Built a unified dark Kubernetes fleet cockpit showing allocatable CPU/memory rings, HPA scaling events, and Istio service mesh health.",
    solution:
      "Five Kubernetes operational modules governing multi-cloud clusters, workload pods, mTLS mesh routing, Helm charts, and node autoscaling.",
    keyFeatures: [
      "Unified GCP GKE, AWS EKS, and Azure AKS cluster federation",
      "Strict Istio mTLS enforcement and live Prometheus 15s saturation charts",
      "HPA autoscaling event stream and zero-downtime spot GPU preemption handling",
    ],
    technologies: ["Kubernetes v1.31", "Istio Service Mesh", "Helm", "Prometheus"],
    scopeItems: ["Multi-Cloud K8s Ops", "Service Mesh UI", "Cluster Autoscaling"],
  },
  {
    id: "terragrid-iac-platform",
    slug: "terragrid-terraform-iac-governance",
    title: "TerraGrid IaC Platform",
    serviceType: "Infrastructure as Code & Policy",
    categoryId: "cloud-technology-solutions",
    basePath: "/projects/cloud-technology-solutions/03_TerraGrid_IaC_Platform",
    screens: [
      "01_workspaces_overview.png",
      "02_plan_apply_run.png",
      "03_state_resource_graph.png",
      "04_private_module_registry.png",
      "05_opa_policy_guardrails.png",
    ],
    screenLabels: [
      "IaC Workspaces Overview",
      "Plan & Apply Execution",
      "State Dependency Graph",
      "Private Module Registry",
      "OPA Policy Guardrails",
    ],
    summary:
      "Infrastructure-as-Code orchestration platform managing 24 Terraform / OpenTofu workspaces, 1,482 cloud resources, automated drift detection, and 48 OPA policy guardrails.",
    platform: ["Terraform v1.10 / OpenTofu", "OPA Policy", "Drift Detection"],
    challenge:
      "Manual console hotfixes create silent configuration drift and security misconfigurations across cloud accounts.",
    approach:
      "Automated VCS-linked Plan/Apply runs backed by encrypted KMS state, scheduled drift scans, and Open Policy Agent pre-apply checks.",
    solution:
      "Five IaC governance views spanning workspace health, live plan diffs, resource graphs, private modules, and 99.4% OPA policy compliance.",
    keyFeatures: [
      "24 VCS-synced Terraform workspaces across GCP, AWS, and Azure",
      "Automated 15-minute infrastructure drift detection alerts",
      "48 OPA policy-as-code security & tagging guardrails",
    ],
    technologies: ["Terraform / OpenTofu", "Open Policy Agent (OPA)", "KMS Encrypted State", "GitHub VCS"],
    scopeItems: ["IaC Workspace UI", "Drift Detection", "Policy-as-Code Guardrails"],
  },
  {
    id: "tracepulse-observability",
    slug: "tracepulse-apm-distributed-tracing",
    title: "TracePulse Observability",
    serviceType: "APM & Distributed Tracing",
    categoryId: "cloud-technology-solutions",
    basePath: "/projects/cloud-technology-solutions/04_TracePulse_Cloud_Observability",
    screens: [
      "01_apm_service_health.png",
      "02_distributed_trace_waterfall.png",
      "03_log_explorer_analytics.png",
      "04_slo_error_budgets.png",
      "05_incident_alert_matrix.png",
    ],
    screenLabels: [
      "APM Service Health",
      "Distributed Trace Waterfall",
      "Log Explorer Analytics",
      "SLO & Error Budgets",
      "Incident Alert Matrix",
    ],
    summary:
      "OpenTelemetry OTLP observability platform ingesting 148k spans/s and 24.8k req/s with sub-25ms P99 latency monitoring, trace waterfalls, and SLO burn-rate alerts.",
    platform: ["OpenTelemetry OTLP", "Distributed Tracing", "SLO Telemetry"],
    challenge:
      "Microservice tail-latency regressions vanish between separate metrics, logs, and error dashboards.",
    approach:
      "Correlated RED golden signals, Apdex service scores, endpoint P50/P95/P99 tables, and span waterfalls in a single high-speed query cockpit.",
    solution:
      "Five full-stack observability modules linking service health, trace waterfalls, log analytics, SLO error budgets, and alert routing.",
    keyFeatures: [
      "24.8k req/s global telemetry with 0.03% 5xx error rate and 0.984 Apdex",
      "Endpoint-level P50 / P95 / P99 tail-latency breakdown",
      "OpenTelemetry OTLP ingestion (148k spans/s, 42 GB/hr logs)",
    ],
    technologies: ["OpenTelemetry", "ClickHouse / Tempo", "RED Signals", "Next.js"],
    scopeItems: ["APM Cockpit UI", "Distributed Trace Waterfall", "SLO Error Budgets"],
  },
  {
    id: "finopsledger-cloud-cost",
    slug: "finopsledger-multicloud-cost-governance",
    title: "FinOpsLedger Cloud Cost",
    serviceType: "Multi-Cloud FinOps Governance",
    categoryId: "cloud-technology-solutions",
    basePath: "/projects/cloud-technology-solutions/05_FinOpsLedger_Cloud_Cost",
    screens: [
      "01_executive_spend_overview.png",
      "02_service_cost_breakdown.png",
      "03_rightsizing_recommendations.png",
      "04_committed_use_discounts.png",
      "05_anomaly_budget_alerts.png",
    ],
    screenLabels: [
      "Executive Multi-Cloud Spend",
      "Service Cost Breakdown",
      "AI Rightsizing Engine",
      "CUDs & Committed Discounts",
      "Anomaly & Budget Alerts",
    ],
    summary:
      "FOCUS 1.1 certified multi-cloud FinOps platform unifying GCP, AWS, and Azure spend ($142.8K MTD), delivering $28,450/month in CUD and rightsizing savings.",
    platform: ["FOCUS 1.1 FinOps", "GCP · AWS · Azure", "Unit Economics"],
    challenge:
      "Engineering and finance teams lack normalized cross-cloud unit economics across Kubernetes, AI inference pools, and data warehouses.",
    approach:
      "Normalizes GCP Billing, AWS CUR, and Azure Cost exports under FOCUS 1.1 tagging to surface cost per 1M requests and instant rightsizing wins.",
    solution:
      "Five executive FinOps modules tracking multi-cloud spend trajectories, cost centers, rightsizing actions, CUD utilization, and budget anomalies.",
    keyFeatures: [
      "Unified GCP (55%), AWS (32%), and Azure (13%) FOCUS 1.1 cost allocation",
      "$28,450 MTD realized savings via CUDs, autoscaling, and spot nodes",
      "98.2% tag compliance (< 1.8% untagged spend ratio)",
    ],
    technologies: ["FOCUS 1.1 Spec", "GCP Billing / AWS CUR", "Unit Cost Telemetry", "Next.js"],
    scopeItems: ["Executive FinOps UI", "Rightsizing Analytics", "CUD Optimization"],
  },
  {
    id: "argoflow-gitops-cicd",
    slug: "argoflow-gitops-cicd-canary-delivery",
    title: "ArgoFlow GitOps CI/CD",
    serviceType: "GitOps & Progressive Delivery",
    categoryId: "cloud-technology-solutions",
    basePath: "/projects/cloud-technology-solutions/06_ArgoFlow_GitOps_CICD",
    screens: [
      "01_gitops_applications.png",
      "02_pipeline_dag_execution.png",
      "03_canary_progressive_delivery.png",
      "04_artifact_registry_security.png",
      "05_environments_release_history.png",
    ],
    screenLabels: [
      "GitOps Applications Fleet",
      "CI/CD Pipeline DAG",
      "Canary Progressive Delivery",
      "Artifact Registry & SBOM",
      "Environments & DORA Metrics",
    ],
    summary:
      "Declarative ArgoCD + Cloud Build GitOps delivery platform syncing 24 microservices across 4 Kubernetes clusters with automated 48-second canary rollbacks.",
    platform: ["ArgoCD GitOps", "Canary Delivery", "DORA Metrics"],
    challenge:
      "Manual deployment scripts cause configuration drift between staging and production and turn bad releases into prolonged outages.",
    approach:
      "Paired declarative Git-commit reconciliation with progressive canary traffic shifting and automated SLO-triggered rollback.",
    solution:
      "Five delivery engineering modules uniting GitOps sync status, build DAGs, canary weight gauges, container SBOM scanning, and DORA metrics.",
    keyFeatures: [
      "24 GitOps applications synced across US, EU, and APAC Kubernetes clusters",
      "Automated progressive canary delivery with 48-second auto-rollback",
      "Auto-prune, self-heal reconciliation, and signed artifact verification",
    ],
    technologies: ["ArgoCD", "Cloud Build", "Kubernetes Canary", "SBOM Security"],
    scopeItems: ["GitOps Control UI", "Canary Rollout Controls", "Release Audit Ledger"],
  },
  {
    id: "edgescale-serverless-api",
    slug: "edgescale-global-anycast-serverless-api",
    title: "EdgeScale Serverless API",
    serviceType: "Global Edge & Serverless Cloud",
    categoryId: "cloud-technology-solutions",
    basePath: "/projects/cloud-technology-solutions/07_EdgeScale_Serverless_API",
    screens: [
      "01_edge_network_overview.png",
      "02_cloud_run_services.png",
      "03_api_gateway_routes.png",
      "04_secrets_env_manager.png",
      "05_realtime_edge_analytics.png",
    ],
    screenLabels: [
      "38-PoP Edge Network Overview",
      "Cloud Run Gen2 Services",
      "API Gateway Routes",
      "Secrets & KMS Vault",
      "Real-Time Edge Analytics",
    ],
    summary:
      "Global Anycast serverless platform processing 14.28M daily edge invocations at 18.2ms P50 latency across 38 PoPs with 0ms cold starts and 94.6% cache hit ratio.",
    platform: ["Edge V8 Isolates", "Cloud Run Gen2", "HTTP/3 QUIC"],
    challenge:
      "Centralized origin APIs introduce 150ms+ latency penalties for international users across Europe, the Middle East, and Asia.",
    approach:
      "Executed auth verification and CDN optimization at 38 Anycast Rust/WASM edge PoPs backed by scale-to-zero Cloud Run Go services.",
    solution:
      "Five serverless control modules spanning global PoP RTT telemetry, Cloud Run autoscaling, API gateway routing, KMS secrets, and live analytics.",
    keyFeatures: [
      "18.2ms global P50 latency across Ashburn, Frankfurt, Singapore, and Dubai PoPs",
      "V8 Rust/WASM Isolates delivering 0ms cold starts and 94.6% edge cache hit ratio",
      "Atomic global rollouts under 3 seconds with HTTP/3 QUIC",
    ],
    technologies: ["Rust / WASM Edge Isolates", "Google Cloud Run Gen2", "HTTP/3 QUIC", "KMS Vault"],
    scopeItems: ["Edge Runtime Console", "API Gateway & WAF", "Global PoP Telemetry"],
  },

  // --------------------------------------------------------------------------
  // 07 — GOOGLE ADD-ONS DEVELOPMENT (39 Workspace Add-ons · 82 Verified Captures)
  // --------------------------------------------------------------------------
  ...[
    {
      id: "ga-client-interpreter",
      slug: "google-docs-ai-client-requirement-interpreter",
      title: "AI Client Requirement Interpreter Pro",
      serviceType: "Google Docs AI Flagship",
      host: "Google Docs · Apps Script",
      screens: [
        "Screenshot 2026-02-01 145828.png",
        "Screenshot 2026-02-01 150439.png",
        "Screenshot 2026-02-01 170733.png",
      ],
      labels: ["Client Intelligence Report", "Strategic Proposal Draft", "Prompt Analysis Sidebar"],
      summary:
        "Translates raw multilingual client briefs (including Roman Urdu) into structured technical feasibility breakdowns, risk matrices, and winning response proposals directly inside Google Docs.",
      features: [
        "Parses unstructured client requirements into technical scope and risk matrices",
        "Generates win-oriented client proposals directly inside the active Google Doc",
        "One-click sidebar prompt input with persistent executive formatting",
      ],
    },
    {
      id: "ga-competitor-ad-spy",
      slug: "google-sheets-ai-competitor-ad-spy-strategist",
      title: "AI Competitor Ad-Spy & Strategist",
      serviceType: "Google Sheets + Slides Add-on",
      host: "Google Sheets & Slides API",
      screens: [
        "Screenshot 2026-02-02 160347.png",
        "Screenshot 2026-02-02 160423.png",
        "Screenshot 2026-02-02 160443.png",
        "Screenshot 2026-02-02 160507.png",
      ],
      labels: ["Competitor URL Scanner", "Value Proposition Extract", "Market Strategy & SEO", "Build Slides Map"],
      summary:
        "Scans competitor domains from Google Sheets to extract value propositions, positioning angles, and SEO keywords before building a client strategy deck in Google Slides.",
      features: [
        "Scrapes competitor URLs and writes value propositions into sheet columns",
        "Synthesizes market strategy and commercial SEO keyword tags",
        "Generates an executive Strategy Map presentation via Slides API",
      ],
    },
    {
      id: "ga-pitch-deck-architect",
      slug: "google-docs-slides-ai-pitch-deck-architect",
      title: "AI Pitch Deck Architect",
      serviceType: "Google Docs → Slides Add-on",
      host: "Google Docs & Slides API",
      screens: [
        "Screenshot 2026-02-04 164335.png",
        "Screenshot 2026-02-04 164356.png",
        "Screenshot 2026-02-04 164425.png",
        "Screenshot 2026-02-04 164518.png",
      ],
      labels: ["Concept Definition", "Industry Pitch Input", "Slide Structuring Progress", "Generated Deck Ready"],
      summary:
        "Transforms short founder concept notes into structured multi-slide pitch decks complete with problem-solution narrative and deployed visual assets.",
      features: [
        "Converts 2–3 line concept definitions into structured pitch narratives",
        "Live slide-structuring pipeline with visual asset deployment",
        "Direct one-click Open Generated Slides handoff",
      ],
    },
    {
      id: "ga-inventory-oracle",
      slug: "google-sheets-inventory-oracle-auto-reorder",
      title: "Inventory Oracle Pro — Forecast & Reorder",
      serviceType: "Google Sheets + Gmail Add-on",
      host: "Google Sheets & Gmail Drafts API",
      screens: [
        "Screenshot 2026-02-01 153644.png",
        "Screenshot 2026-02-01 164932.png",
        "Screenshot 2026-02-01 164954.png",
      ],
      labels: ["Live Inventory Health", "Neural Forecast Engine", "Vendor Drafts Prepared"],
      summary:
        "Calculates days of stock remaining per SKU from sales velocity and automatically prepares vendor quotation request drafts inside Gmail when items fall below reorder thresholds.",
      features: [
        "Real-time stockout countdown bars per SKU row",
        "Automated vendor quotation email drafting into Gmail",
        "Updates sheet status columns cleanly when reorder drafts are queued",
      ],
    },
    {
      id: "ga-talent-analytics",
      slug: "google-sheets-ai-talent-analytics-architect",
      title: "AI Talent-Analytics & Performance Architect",
      serviceType: "Google Sheets HR Intelligence",
      host: "Google Sheets · Apps Script",
      screens: [
        "Screenshot 2026-02-04 111904.png",
        "Screenshot 2026-02-04 111943.png",
        "Screenshot 2026-02-04 112059.png",
      ],
      labels: ["Personnel Record Selector", "9/10 Executive Audit", "Employee Coaching Switch"],
      summary:
        "Evaluates monthly sales targets and manager notes from Google Sheets to score individual team members and generate structured performance audit reports.",
      features: [
        "Dropdown employee selector tied to live target attainment rows",
        "Generates objective 1–10 performance ratings and coaching takeaways",
        "One-click audit report export in Google Docs/Drive",
      ],
    },
    {
      id: "ga-docs-wordpress",
      slug: "google-docs-wordpress-publisher-pro",
      title: "WordPress Publisher Pro",
      serviceType: "Google Docs Publishing Add-on",
      host: "Google Docs · WordPress REST API",
      screens: [
        "Screenshot 2026-01-27 170958.png",
        "Screenshot 2026-01-27 172240.png",
        "Screenshot 2026-01-27 172313.png",
      ],
      labels: ["Publisher Configuration", "Post Formatting Options", "Direct API Publishing"],
      summary:
        "Publishes formatted Google Docs drafts straight to WordPress websites with custom post titles, append sections, categories, and draft/publish status controls.",
      features: [
        "Eliminates HTML copy-paste cleanup between Google Docs and WordPress",
        "Supports category IDs, custom titles, and draft/live status toggles",
        "Secure WordPress Application Password REST endpoint connection",
      ],
    },
    {
      id: "ga-gmail-sentiment",
      slug: "gmail-ai-sentiment-analyst-reply-drafter",
      title: "AI Sentiment Analyst & Reply Drafter",
      serviceType: "Gmail Workspace Add-on",
      host: "Gmail Add-on · CardService",
      screens: [
        "Screenshot 2026-01-29 131209.png",
        "Screenshot 2026-01-29 131255.png",
        "Screenshot 2026-01-29 131322.png",
      ],
      labels: ["Sender Sentiment Analysis", "Recommended Actions Draft", "Create Reply Draft"],
      summary:
        "Reads incoming Gmail threads inside the sidebar, classifies sender sentiment and urgency, recommends next steps, and inserts tailored reply drafts in one click.",
      features: [
        "Real-time mood & urgency classification (Positive, Urgent, Escalation)",
        "Context-aware strategic summary and action checklist",
        "Native Create Reply Draft button integrated inside Gmail threads",
      ],
    },
    {
      id: "ga-ai-data-scientist",
      slug: "google-sheets-ai-data-scientist",
      title: "AI Data Scientist for Sheets",
      serviceType: "Google Sheets Analytics Add-on",
      host: "Google Sheets · Apps Script",
      screens: [
        "Screenshot 2026-01-29 133014.png",
        "Screenshot 2026-01-29 133054.png",
        "Screenshot 2026-01-29 133128.png",
      ],
      labels: ["Statistical Summary", "Neural Analysis Prompt", "Anomaly & Forecast Alerts"],
      summary:
        "Turns plain-English analytics requests inside Google Sheets into statistical summaries, anomaly flags, and short-term revenue forecasts without manual formulas.",
      features: [
        "Natural-language question input over active sheet ranges",
        "Automatic outlier and negative variance detection across rows",
        "Generates plain-English statistical summaries and forward forecasts",
      ],
    },
    {
      id: "ga-resume-tailor",
      slug: "google-docs-ai-resume-cover-letter-tailor",
      title: "AI Resume & Cover Letter Tailor",
      serviceType: "Google Docs Career Suite",
      host: "Google Docs · Apps Script",
      screens: [
        "Screenshot 2026-01-30 030827.png",
        "Screenshot 2026-01-30 032051.png",
        "Screenshot 2026-01-30 032128.png",
      ],
      labels: ["92% ATS Match Audit", "Live Score Recalibration", "Optimization Action Steps"],
      summary:
        "Audits resumes inside Google Docs against target job descriptions, calculates real-time ATS match ratings, highlights missing keywords, and lists step-by-step optimizations.",
      features: [
        "Circular ATS match gauge showing exact alignment percentage",
        "Critical missing keyword chips extracted from job descriptions",
        "Guided optimization checklist tailored to role requirements",
      ],
    },
    {
      id: "ga-script-architect",
      slug: "google-sheets-ai-script-architect",
      title: "AI Script Architect",
      serviceType: "Google Apps Script Code Assistant",
      host: "Google Sheets · Apps Script",
      screens: [
        "Screenshot 2026-01-30 173031.png",
        "Screenshot 2026-01-30 173616.png",
        "Screenshot 2026-01-30 173640.png",
      ],
      labels: ["Requirements Engine", "Generated Apps Script", "Architect Code Explanation"],
      summary:
        "Converts natural-language automation requests directly inside Google Sheets into clean, copy-ready Google Apps Script code paired with architectural notes.",
      features: [
        "Dark-mode script output inspector built inside the Sheets sidebar",
        "Generates custom Sheets, Gmail, and Docs automation functions",
        "Includes plain-English Architect's Analysis explaining edge cases",
      ],
    },
    {
      id: "ga-receipt-architect",
      slug: "google-sheets-freelance-receipt-architect-pro",
      title: "Receipt Architect Pro",
      serviceType: "Google Sheets Billing Automation",
      host: "Google Sheets · PDF Export",
      screens: [
        "Screenshot 2026-01-31 211506.png",
        "Screenshot 2026-01-31 211623.png",
        "Screenshot 2026-01-31 213116.png",
      ],
      labels: ["Client Billing Target", "Pending Scan & Queue", "Authenticated PDF Ready"],
      summary:
        "Scans pending client billing rows in Google Sheets, generates branded PDF receipts automatically, and updates row status with direct download controls.",
      features: [
        "Detects pending invoice rows and formats client line items",
        "Generates authenticated PDF receipts directly to Google Drive",
        "Updates sheet status columns and provides instant PDF download",
      ],
    },
    {
      id: "ga-tone-reviewer",
      slug: "google-docs-feedback-tone-reviewer",
      title: "Document Feedback & Tone Reviewer",
      serviceType: "Google Docs Editorial Add-on",
      host: "Google Docs · Apps Script",
      screens: [
        "Screenshot 2026-02-01 115103.png",
        "Screenshot 2026-02-01 115144.png",
        "Screenshot 2026-02-01 115206.png",
      ],
      labels: ["Detected Tone & Clarity", "Suggested Refinement", "Critical Review Notes"],
      summary:
        "Evaluates selected passages or full Google Docs manuscripts for tone consistency, clarity score (out of 100), suggested refinements, and critical editorial feedback.",
      features: [
        "Tone classification plus numeric Clarity Score gauge",
        "Context-aware rewrite recommendations in the sidebar",
        "Paragraph-level critical feedback for technical or academic clarity",
      ],
    },
    {
      id: "ga-real-estate-roi",
      slug: "google-sheets-real-estate-roi-predictor",
      title: "Real Estate Investment ROI Predictor",
      serviceType: "Google Sheets Investment Intelligence",
      host: "Google Sheets · Apps Script",
      screens: [
        "Screenshot 2026-02-05 105325.png",
        "Screenshot 2026-02-05 105850.png",
        "Screenshot 2026-02-05 105922.png",
      ],
      labels: ["Property Parameters", "10Y ROI & Yield Gauges", "Analyst Buy Verdict"],
      summary:
        "Models regional property appreciation and rental yield inside Google Sheets from location and capital inputs, delivering ROI gauges and a written investment verdict.",
      features: [
        "Location and capital input controls built cleanly into the sidebar",
        "Live 10-year ROI percentage and rental yield breakdown",
        "Generates qualitative analyst rationale alongside STRONG BUY/HOLD signal",
      ],
    },
    {
      id: "ga-executive-briefing",
      slug: "google-sheets-gmail-executive-daily-briefing",
      title: "Morning Intelligence — Daily Briefing Agent",
      serviceType: "Google Sheets + Gmail Add-on",
      host: "Gmail & Sheets API",
      screens: [
        "Screenshot 2026-02-05 121720.png",
        "Screenshot 2026-02-05 121754.png",
        "Screenshot 2026-02-05 122011.png",
      ],
      labels: ["Briefing Launcher", "Executive Inbox Digest", "Urgent Action Priorities"],
      summary:
        "Scans unread Gmail messages to produce a crisp morning executive digest surfacing financial alerts, meeting reminders, and urgent action items inside Workspace.",
      features: [
        "One-click Launch Briefing Scan aggregating unread threads",
        "Distills long threads into financial, meeting, and partner alerts",
        "Highlights red Action Required deadlines at the top",
      ],
    },
    {
      id: "ga-slides-report-gen",
      slug: "google-sheets-slides-automatic-report-generator",
      title: "Monthly Report Generator (Sheets → Slides)",
      serviceType: "Google Sheets Automation Panel",
      host: "Google Sheets, Slides & Drive API",
      screens: [
        "Screenshot 2026-01-27 160843.png",
        "Screenshot 2026-01-27 043631.png",
      ],
      labels: ["Automation Control Panel", "Report Completed & Drive Sync"],
      summary:
        "Extracts monthly sales and profit figures from Google Sheets to generate formatted executive decks and PDFs saved automatically into designated Drive folders.",
      features: [
        "Smart sheet data extraction across Sales and Profit columns",
        "Automated PDF/Slides deck generation and Google Drive archiving",
        "One-click Open Reports Folder workflow completion",
      ],
    },
    {
      id: "ga-ghostwriter-pro",
      slug: "google-docs-ai-ghostwriter-editor-pro",
      title: "GhostWriter Professional",
      serviceType: "Google Docs AI Writing Suite",
      host: "Google Docs · Apps Script",
      screens: [
        "Screenshot 2026-01-28 174455.png",
        "Screenshot 2026-01-28 174537.png",
      ],
      labels: ["Editor & Expert Chat", "Tone & Multilingual Apply"],
      summary:
        "Embeds a tone-controlled AI ghostwriter and Q&A assistant right inside Google Docs, supporting tone adjustments, expert doc Q&A, and target language rewrites.",
      features: [
        "Combined Editor and Expert Chat modes inside the Docs sidebar",
        "Tone selector (Professional, Creative, Concise) and multilingual output",
        "Applies context-aware edits directly into active document sections",
      ],
    },
    {
      id: "ga-slide-designer-pro",
      slug: "google-slides-ai-presentation-designer-pro",
      title: "AI Slide Designer Pro",
      serviceType: "Google Slides AI Builder",
      host: "Google Slides · Apps Script",
      screens: [
        "Screenshot 2026-01-29 230229.png",
        "Screenshot 2026-01-29 232719.png",
      ],
      labels: ["Slide Brief Input", "Presentation Generated State"],
      summary:
        "Turns short topic prompts directly inside Google Slides into multi-slide presentation layouts ready for review and delivery.",
      features: [
        "Topic-to-deck prompt builder integrated inside Google Slides",
        "Builds slide hierarchy and bullet structure automatically",
        "Direct Open Generated Slides state confirmation",
      ],
    },
    {
      id: "ga-multilingual-support",
      slug: "google-sheets-multilingual-support-bot",
      title: "Multi-Lingual Customer Support Bot",
      serviceType: "Google Sheets + Gmail Add-on",
      host: "Google Sheets & Gmail API",
      screens: [
        "Screenshot 2026-01-30 013857.png",
        "Screenshot 2026-01-30 014404.png",
      ],
      labels: ["Inbound Intelligence Profile", "Recommended Multilingual Reply"],
      summary:
        "Translates incoming customer emails into English inside Google Sheets, profiles sender intent, and drafts context-accurate replies in the customer's language.",
      features: [
        "Ingests inbound threads into structured sheet logs with language tags",
        "Sidebar intelligence profile summarizing customer context",
        "Drafts ready-to-send replies preserving original thread language",
      ],
    },
    {
      id: "ga-meeting-minutes",
      slug: "google-docs-automated-meeting-minutes",
      title: "AI Meeting Minutes Generator",
      serviceType: "Google Docs Productivity Add-on",
      host: "Google Docs · Apps Script",
      screens: [
        "Screenshot 2026-01-30 133450.png",
        "Screenshot 2026-01-30 133521.png",
      ],
      labels: ["Transcript Draft Preview", "Inserted Structured Minutes"],
      summary:
        "Converts raw meeting transcripts into structured Google Docs reports organized by Executive Summary, Key Decisions, and Action Items.",
      features: [
        "Sidebar preview before inserting formatted minutes into Docs",
        "Extracts Key Decisions and owner-assigned Action Items",
        "Clean heading hierarchy synced with Google Docs outline tabs",
      ],
    },
    {
      id: "ga-research-assistant",
      slug: "google-docs-ai-research-assistant",
      title: "AI Research Assistant",
      serviceType: "Google Docs Research Add-on",
      host: "Google Docs · Research Tools",
      screens: [
        "Screenshot 2026-01-30 144322.png",
        "Screenshot 2026-01-30 144414.png",
      ],
      labels: ["Research Processing Panel", "Structured Citation Insert"],
      summary:
        "Researches technical topics from the Google Docs sidebar and inserts structured findings with formatted references directly into the manuscript.",
      features: [
        "Dedicated research panel inside Google Docs workspace",
        "Organizes findings into numbered technical explanations",
        "One-click Insert Result straight at cursor location",
      ],
    },
    {
      id: "ga-email-marketing-pro",
      slug: "google-sheets-gmail-email-marketing-pro",
      title: "Email Marketing Pro Campaigner",
      serviceType: "Google Sheets + Gmail Outreach",
      host: "Google Sheets & Gmail API",
      screens: [
        "Screenshot 2026-01-30 152526.png",
        "Screenshot 2026-01-30 152611.png",
      ],
      labels: ["Recipient List & Offer Brief", "Personalized Campaign Sent"],
      summary:
        "Reads contact interests from Google Sheets, writes personalized campaign emails per recipient, and tracks live send status per row.",
      features: [
        "Counts active recipients and reads per-row interest tags",
        "Customizes offer copy for each prospect automatically",
        "Marks row Status as Sent immediately upon dispatch",
      ],
    },
    {
      id: "ga-bi-strategist",
      slug: "google-sheets-ai-business-intelligence-strategist",
      title: "AI Business Intelligence Strategist",
      serviceType: "Google Sheets Multi-Tab BI",
      host: "Google Sheets · Apps Script",
      screens: [
        "Screenshot 2026-01-30 214706.png",
        "Screenshot 2026-01-30 214806.png",
      ],
      labels: ["Variance & Recovery Tabs", "Executive Strategy Generator"],
      summary:
        "Evaluates multi-quarter product sales variance inside Sheets to populate dedicated Analysis, Trends, Predictions, Recovery, and Marketing tabs.",
      features: [
        "Automated Q1 vs Q2 variance scoring across SKU categories",
        "Populates 5 structured workbook tabs from raw sales tables",
        "One-click Generate Executive Report strategy workflow",
      ],
    },
    {
      id: "ga-cold-outreach",
      slug: "google-sheets-personalized-cold-outreach-architect",
      title: "Personalized Cold-Outreach Architect",
      serviceType: "Google Sheets Sales Automation",
      host: "Google Sheets · Gmail",
      screens: [
        "Screenshot 2026-01-30 222611.png",
        "Screenshot 2026-01-30 225015.png",
      ],
      labels: ["Prospect Bio Inspector", "Role-Tone & Spam Avoidance"],
      summary:
        "Reads prospect LinkedIn bios inside Google Sheets to compose hyper-personalized outreach tailored to CEO or Manager tone with built-in spam avoidance.",
      features: [
        "Contextual achievement extraction from prospect bio columns",
        "Adapts messaging tone automatically by decision-maker role",
        "Prevents generic blast phrasing with Fetch Next Profile stepping",
      ],
    },
    {
      id: "ga-docs-ghost-medium",
      slug: "google-docs-ghost-medium-publisher",
      title: "Docs to Ghost / Medium Publisher",
      serviceType: "Google Docs Blog Publisher",
      host: "Google Docs · Ghost Admin API",
      screens: [
        "Screenshot 2026-01-31 211947.png",
        "Screenshot 2026-01-31 212602.png",
      ],
      labels: ["Ghost & Medium Integration", "Draft Published Confirmation"],
      summary:
        "Pushes Google Docs articles directly into Ghost.io or Medium publications as clean drafts ready for one-click review.",
      features: [
        "Platform switcher supporting Ghost.io and Medium endpoints",
        "Authenticated Admin API key configuration inside sidebar",
        "Instant Preview Article confirmation after draft push",
      ],
    },
    {
      id: "ga-dynamic-slide-deck",
      slug: "google-sheets-slides-dynamic-deck-generator",
      title: "Dynamic Slide Deck Generator",
      serviceType: "Google Sheets → Slides Automator",
      host: "Google Sheets & Slides API",
      screens: [
        "Screenshot 2026-01-31 221537.png",
        "Screenshot 2026-01-31 221608.png",
      ],
      labels: ["Slide Title & Body Sheet", "Deck Created Confirmation"],
      summary:
        "Transforms structured slide titles and body columns in Google Sheets directly into a branded Google Slides presentation on click.",
      features: [
        "Maps Sheet rows directly into slide titles and content blocks",
        "Custom presentation title naming prior to build",
        "Displays immediate View Generated Report link on completion",
      ],
    },
    {
      id: "ga-scientific-auditor",
      slug: "google-docs-ai-scientific-citation-auditor",
      title: "AI Scientific Citation & Fact-Checker",
      serviceType: "Google Docs Academic Auditor",
      host: "Google Docs · Academic APIs",
      screens: [
        "Screenshot 2026-02-04 223352.png",
        "Screenshot 2026-02-04 223431.png",
      ],
      labels: ["Claim Audit Verdict", "Verified Citations & Flags"],
      summary:
        "Scans research manuscripts in Google Docs to separate supported scientific claims from false statements and appends verified journal citations.",
      features: [
        "Color-coded audit verdicts marking mixed and unsupported claims",
        "Matches statements against published peer-reviewed citations",
        "One-click Append All Citations into manuscript references",
      ],
    },
    {
      id: "ga-course-creator",
      slug: "google-sheets-ai-course-creator-syllabus",
      title: "AI Course Creator & Syllabus Designer",
      serviceType: "Google Sheets → Docs EdTech Add-on",
      host: "Google Sheets & Docs API",
      screens: [
        "Screenshot 2026-02-05 111950.png",
        "Screenshot 2026-02-05 112115.png",
      ],
      labels: ["Curriculum Topic Input", "12-Week Syllabus Created"],
      summary:
        "Generates complete 12-week course roadmaps, weekly topics, and structured Google Docs syllabi directly from a single curriculum topic.",
      features: [
        "Transforms concise topic prompts into structured 12-week curricula",
        "Creates formatted Google Docs course outlines in Drive",
        "Provides instant View Full Syllabus link in sidebar",
      ],
    },
    {
      id: "ga-whatsapp-automator",
      slug: "google-sheets-whatsapp-automator",
      title: "WhatsApp Automator for Sheets",
      serviceType: "Google Sheets Messaging Add-on",
      host: "Google Sheets · WhatsApp API",
      screens: ["Screenshot 2026-01-25 014435.png"],
      labels: ["Bulk Personalized Sender"],
      summary:
        "Dispatches personalized WhatsApp messages directly from Google Sheets phone-number columns with dynamic `{Name}` template variables and live Sent status logging.",
      features: [
        "Reads recipient names and phone numbers straight from sheet rows",
        "Supports dynamic personalization tags and live Sent tracking",
        "Eliminates manual contact saving before client alerts",
      ],
    },
    {
      id: "ga-data-cleaner",
      slug: "google-sheets-smart-data-validator-cleaner",
      title: "Smart Data Validator & Cleaner",
      serviceType: "Google Sheets Hygiene Utility",
      host: "Google Sheets · Apps Script",
      screens: ["Screenshot 2026-01-25 144155.png"],
      labels: ["One-Click Sheet Sanitizer"],
      summary:
        "Scans spreadsheets to highlight invalid email formats, apply proper-case name formatting, trim whitespace, deduplicate records, and purge empty rows.",
      features: [
        "Highlights malformed emails directly in color-coded cells",
        "Toggleable Proper Case, Trim Spaces, Deduplicate, and Purge rules",
        "Instant Clean & Validate execution reporting row counts",
      ],
    },
    {
      id: "ga-currency-converter",
      slug: "google-sheets-universal-currency-converter",
      title: "Universal Currency & Crypto Converter",
      serviceType: "Google Sheets FX Utility",
      host: "Google Sheets · Live FX Feeds",
      screens: ["Screenshot 2026-01-27 023247.png"],
      labels: ["Multi-Currency Conversion Panel"],
      summary:
        "Calculates real-time global FX rates inside Google Sheets (USD, PKR, EUR, crypto) with side-by-side conversion logging tabs.",
      features: [
        "Interactive sidebar quick-converter plus one-click Convert to Sheet",
        "Multi-tab architecture separating daily rates, logs, and alerts",
        "Real-time FX feed updates built for trade teams",
      ],
    },
    {
      id: "ga-meeting-scheduler",
      slug: "google-sheets-calendar-meeting-scheduler",
      title: "Meeting Pro — Calendar & Meet Scheduler",
      serviceType: "Google Sheets + Calendar Add-on",
      host: "Google Sheets, Calendar & Meet API",
      screens: ["Screenshot 2026-01-27 160040.png"],
      labels: ["Conflict Engine & Meet Links"],
      summary:
        "Reads attendee emails and time slots from Sheets, detects Google Calendar scheduling conflicts automatically, and writes live Google Meet links back to each row.",
      features: [
        "Conflict Engine flags double-booked time windows before sending",
        "Generates and inserts live meet.google.com links into sheet rows",
        "Supports scheduled manual runs and Auto-Sync triggers",
      ],
    },
    {
      id: "ga-global-translator",
      slug: "google-docs-global-language-translator",
      title: "Global Translate for Google Docs",
      serviceType: "Google Docs Translation Add-on",
      host: "Google Docs · Translation Engine",
      screens: ["Screenshot 2026-01-27 222627.png"],
      labels: ["RTL & Glossary Translator"],
      summary:
        "Translates full documents or selected passages (including RTL scripts like Arabic) while preserving formatting, glossary consistency, and optional new-doc output.",
      features: [
        "Supports Selection-Only mode, Create New Document, and Glossary Shield",
        "Preserves RTL and document layout structure cleanly",
        "Built for multilingual business and legal teams",
      ],
    },
    {
      id: "ga-gmail-file-organizer",
      slug: "gmail-attachment-file-organizer-drive",
      title: "File Organizer (Gmail → Drive)",
      serviceType: "Gmail Attachment Add-on",
      host: "Gmail & Google Drive API",
      screens: ["Screenshot 2026-01-29 131428.png"],
      labels: ["One-Click Drive Sync"],
      summary:
        "Inspects open Gmail threads for attached files and saves all attachments cleanly into organized Google Drive folders in one click.",
      features: [
        "Lists all email attachments right inside the Gmail side card",
        "One-click Save All to Drive workflow with duplicate hygiene",
        "Ideal for finance teams archiving vendor invoices",
      ],
    },
    {
      id: "ga-gmail-link-checker",
      slug: "gmail-ai-link-phishing-auditor",
      title: "AI Link Checker — Phishing Shield",
      serviceType: "Gmail Security Add-on",
      host: "Gmail Security CardService",
      screens: ["Screenshot 2026-01-29 131926.png"],
      labels: ["Safe / Warning / Dangerous Audit"],
      summary:
        "Audits every hyperlink in an opened Gmail message, classifying trusted domains, URL shorteners, and suspected phishing hosts before users click.",
      features: [
        "Categorizes links cleanly into SAFE, WARNING, and DANGEROUS verdicts",
        "Flags IP-based URLs and suspicious shortened redirects",
        "Displays overall email risk summary inside Gmail",
      ],
    },
    {
      id: "ga-product-copywriter",
      slug: "google-sheets-ai-product-copywriter",
      title: "AI Product Copywriter Lab",
      serviceType: "Google Sheets E-Commerce Add-on",
      host: "Google Sheets · Apps Script",
      screens: ["Screenshot 2026-01-31 154333.png"],
      labels: ["HTML Product Copy Generator"],
      summary:
        "Writes structured HTML ecommerce product titles, bullet specs, and persuasive descriptions directly into Google Sheets rows from product names and key benefits.",
      features: [
        "Outputs Shopify/WooCommerce-ready formatted HTML blocks",
        "Tone selector and Core Features prompt inputs in sidebar",
        "Bulk Generate & Insert Copy directly into active sheet rows",
      ],
    },
    {
      id: "ga-appointment-reminder",
      slug: "google-sheets-appointment-reminder-bot-pro",
      title: "Reminder Bot Pro (Sheets → WhatsApp)",
      serviceType: "Google Sheets Clinic & Booking",
      host: "Google Sheets · WhatsApp Web/API",
      screens: ["Screenshot 2026-01-31 171915.png"],
      labels: ["Queued Patient Reminder Card"],
      summary:
        "Queues appointment rows from Google Sheets with patient phone numbers and slot times to launch pre-filled WhatsApp confirmation reminders in one click.",
      features: [
        "Steps sequentially through patient appointment queues",
        "Displays phone number and scheduled time prior to dispatch",
        "Direct Open WhatsApp and Skip Patient workflow controls",
      ],
    },
    {
      id: "ga-global-trade-fx",
      slug: "google-sheets-global-trade-currency-tracker",
      title: "Global Trade & Currency Tracker",
      serviceType: "Google Sheets FX Telemetry",
      host: "Google Sheets · Exchange Feed",
      screens: ["Screenshot 2026-01-31 214230.png"],
      labels: ["Live PKR/USD Rate Card"],
      summary:
        "Tracks real-time PKR/USD exchange conversions beside active sheet pricing tables with copy buttons and manual refresh triggers.",
      features: [
        "Pinned clean rate card synced with active sheet cells",
        "One-click Copy value buttons and timestamped refresh logs",
        "Lightweight interface built for import/export spreadsheets",
      ],
    },
    {
      id: "ga-cloud-folder-organizer",
      slug: "google-sheets-drive-cloud-folder-organizer",
      title: "Cloud File & Folder Organizer",
      serviceType: "Google Sheets + Drive Manager",
      host: "Google Sheets & Drive API",
      screens: ["Screenshot 2026-01-31 224204.png"],
      labels: ["Drive Index & Quick Folder"],
      summary:
        "Inventories Google Drive directories directly inside Google Sheets with clickable preview cards and a Quick Folder Architect to spin up client folders cleanly.",
      features: [
        "Displays total indexed Drive repository counts and folder URLs",
        "Quick Folder Architect creates standardized Drive folders on click",
        "Maintains folder audit trails cleanly inside spreadsheet rows",
      ],
    },
    {
      id: "ga-legal-translator",
      slug: "google-docs-legal-document-translator",
      title: "Legal Document Translator",
      serviceType: "Google Docs Legal Precision Engine",
      host: "Google Docs · Apps Script",
      screens: ["Screenshot 2026-01-31 225653.png"],
      labels: ["Legal Terminology Precision Mode"],
      summary:
        "Translates agreements and legal correspondence inside Google Docs using specialized legal-terminology preservation across target languages.",
      features: [
        "Precision Engine tuned for legal clauses and formal syntax",
        "Supports Spanish and international commercial target languages",
        "Runs non-destructively from the Google Docs sidebar",
      ],
    },
  ].map((g): RawProjectSeed => ({
    id: g.id,
    slug: g.slug,
    title: g.title,
    serviceType: g.serviceType,
    categoryId: "google-addons-development",
    basePath: "/projects/google-addons-development",
    screens: g.screens,
    screenLabels: g.labels,
    summary: g.summary,
    platform: [g.host, "Google Workspace API", "Apps Script"],
    challenge:
      "Manual switching between spreadsheets, documents, inbox threads, and external tools slows operational teams and causes repetitive data entry errors.",
    approach:
      "Built a dedicated Google Workspace sidebar and backend automation workflow executing directly inside native Docs, Sheets, Slides, and Gmail views.",
    solution: g.summary,
    keyFeatures: g.features,
    technologies: ["Google Apps Script", g.host, "CardService / HTML Sidebar", "OAuth2 APIs"],
    scopeItems: ["Sidebar UI Engineering", "Workspace API Automation", "Production Testing"],
  })),
];

export const projects: readonly Project[] = SEEDS.map(buildProject);

export function getPublishedProjects(): readonly Project[] {
  return projects.filter((p) => p.status === "published");
}

export function getWorkCategoriesWithProjects(): readonly WorkCategoryWithProjects[] {
  const published = getPublishedProjects();
  return [...workCategories]
    .sort((a, b) => a.order - b.order)
    .map((category) => {
      const matched = published.filter((p) => p.categoryId === category.id);
      const count =
        category.id === "google-ads"
          ? GOOGLE_ADS_RESULTS.length
          : category.id === "meta-ads"
            ? META_ADS_RESULTS.length
            : matched.length;
      return {
        ...category,
        count,
        projects: matched,
      };
    });
}

export function getAvailableWorkCategories(): readonly WorkCategoryWithCount[] {
  return getWorkCategoriesWithProjects().filter((category) => category.count > 0);
}

export function getProjectsByCategory(categoryId: "all" | WorkCategoryId): readonly Project[] {
  const published = getPublishedProjects();
  if (categoryId === "all") return published;
  return published.filter((p) => p.categoryId === categoryId);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}

export function getRelatedProjects(project: Project, limit = 3): readonly Project[] {
  return getPublishedProjects()
    .filter((p) => p.categoryId === project.categoryId && p.id !== project.id)
    .slice(0, limit);
}

export function getFeaturedHeroProjects(): readonly Project[] {
  const featured = getPublishedProjects().filter((p) => p.featured);
  return featured.length > 0 ? featured : getPublishedProjects().slice(0, 3);
}
