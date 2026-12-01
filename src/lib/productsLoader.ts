import fs from "node:fs";
import path from "node:path";

import type {
  ProductCategoryDefinition,
  ProductCategoryId,
  ProductCategoryWithCount,
  ProductRecord,
  ProductsCatalogPayload,
} from "@/types/products";

export const PRODUCT_CATEGORIES: readonly ProductCategoryDefinition[] = [
  {
    id: "saas-platforms",
    indexLabel: "01",
    folderName: "01_VaultPulse",
    title: "FinOps & AI Governance",
    shortDescription:
      "Real-time AI token telemetry, idle SaaS seat reclamation, and automated renewal alerts.",
  },
  {
    id: "subscription-products",
    indexLabel: "02",
    folderName: "02_ProofGrid",
    title: "Compliance & Trust",
    shortDescription:
      "Automated SOC 2 readiness, cited AI security RFP autopilot, and branded trust portals.",
  },
  {
    id: "digital-tools",
    indexLabel: "03",
    folderName: "03_FieldFlow",
    title: "Vertical Field Ops",
    shortDescription:
      "Voice-to-quote estimating, crew dispatch timelines, and instant SMS tap-to-pay for trades.",
  },
  {
    id: "digital-downloads",
    indexLabel: "04",
    folderName: "04_SignalDock",
    title: "Product Intelligence",
    shortDescription:
      "Revenue-weighted customer feedback clustering, churn drift alerts, and closed-loop roadmaps.",
  },
  {
    id: "other-digital-products",
    indexLabel: "05",
    folderName: "05_RelayDesk",
    title: "Client Portals & Ops",
    shortDescription:
      "White-label client portals, async video walkthroughs, and milestone-triggered billing for agencies.",
  },
  {
    id: "client-operations",
    indexLabel: "06",
    folderName: "06_VoiceBook_AI",
    title: "Voice AI & Booking",
    shortDescription:
      "24/7 natural-voice clinic receptionist, instant EHR calendar booking, and missed-call SMS recovery.",
  },
] as const;

interface CuratedProductSeed {
  readonly id: string;
  readonly folderName: string;
  readonly showcaseFile: string;
  readonly name: string;
  readonly category: ProductCategoryId;
  readonly categoryIndex: string;
  readonly eyebrow: string;
  readonly tagline: string;
  readonly description: string;
  readonly audience: string;
  readonly pricing: string;
  readonly pricingModel: string;
  readonly techStack: string;
  readonly features: readonly string[];
  readonly screens: readonly { readonly file: string; readonly label: string }[];
  readonly featured?: boolean;
}

const CURATED_PRODUCTS: readonly CuratedProductSeed[] = [
  {
    id: "vaultpulse",
    folderName: "01_VaultPulse",
    showcaseFile: "vaultpulse-showcase.jpg",
    name: "VaultPulse",
    category: "saas-platforms",
    categoryIndex: "01",
    eyebrow: "FINOPS & AI GOVERNANCE",
    tagline:
      "Real-time AI token telemetry, idle SaaS seat reclamation, and automated renewal alerts.",
    description:
      "Modern teams stack dozens of per-seat SaaS subscriptions alongside unpredictable LLM API bills across OpenAI, Anthropic, Gemini, and Cursor. VaultPulse gives finance and engineering leaders live token telemetry, automated circuit-breakers for runaway agent loops, and silent renewal protection.",
    audience:
      "VP Finance, CTOs, and IT/FinOps leads at 25–500 person startups and digital agencies",
    pricing: "$149 – $499 / month",
    pricingModel: "Flat tiers by company headcount",
    techStack:
      "Next.js, TypeScript, Tailwind CSS, PostgreSQL, Plaid / Stripe / Okta SCIM APIs, Slack Webhooks",
    features: [
      "Live LLM API spend telemetry with hourly circuit-breaker throttling for runaway loops",
      "Okta SCIM & Google Workspace idle seat detection with one-click license reclamation",
      "30/60/90-day contract renewal calendar with opt-out cutoff reminders",
      "Shadow AI Radar detecting unapproved AI tools from corporate cards and OAuth grants",
      "Department budget caps and real-time Slack anomaly webhooks",
    ],
    screens: [
      { file: "01_overview.png", label: "FinOps Command Overview" },
      { file: "02_ai_token_usage.png", label: "LLM API Token Telemetry" },
      { file: "03_saas_licenses.png", label: "SaaS License Reclamation" },
      { file: "04_renewal_calendar.png", label: "Renewal Calendar" },
      { file: "05_shadow_ai.png", label: "Shadow AI Radar" },
      { file: "06_budget_alerts.png", label: "Department Budget Alerts" },
      { file: "07_integrations_settings.png", label: "Identity & Billing Connectors" },
    ],
    featured: true,
  },
  {
    id: "proofgrid",
    folderName: "02_ProofGrid",
    showcaseFile: "proofgrid-showcase.jpg",
    name: "ProofGrid",
    category: "subscription-products",
    categoryIndex: "02",
    eyebrow: "COMPLIANCE & TRUST",
    tagline:
      "Automated SOC 2 readiness, cited AI security RFP autopilot, and branded trust portals.",
    description:
      "Enterprise buyers demand SOC 2 Type II readiness and 150-question security spreadsheets before signing contracts. ProofGrid continuously verifies cloud and identity controls, auto-fills security questionnaires with exact policy citations, and hosts your NDA-gated public Trust Center.",
    audience:
      "Seed-to-Series A B2B SaaS founders, security leads, and software agencies closing enterprise deals",
    pricing: "$199 – $499 / month",
    pricingModel: "Flat subscription (zero per-questionnaire upsells)",
    techStack:
      "Next.js, TypeScript, PostgreSQL, AWS / GitHub / Okta SDKs, RAG Policy Citation Engine",
    features: [
      "Continuous hourly control monitoring across AWS, GitHub, Okta, and Google Workspace",
      "Split-screen AI Security RFP Autopilot with exact policy & live-control citations",
      "Immutable SHA-256 timestamped Evidence Vault with one-click auditor ZIP export",
      "Self-serve branded Trust Center with automated NDA-gated SOC 2 report sharing",
      "Subprocessor & third-party Vendor Risk Register plus employee policy sign-offs",
    ],
    screens: [
      { file: "01_compliance_radar.png", label: "Compliance Readiness Radar" },
      { file: "02_controls_matrix.png", label: "Cloud & Identity Controls" },
      { file: "03_rfp_autopilot.png", label: "AI Security RFP Autopilot" },
      { file: "04_evidence_vault.png", label: "SHA-256 Evidence Vault" },
      { file: "05_trust_center.png", label: "Branded Trust Center" },
      { file: "06_vendor_risk.png", label: "Vendor Risk Register" },
      { file: "07_policies_auditors.png", label: "Policy Sign-Offs & Auditors" },
    ],
    featured: true,
  },
  {
    id: "fieldflow",
    folderName: "03_FieldFlow",
    showcaseFile: "fieldflow-showcase.jpg",
    name: "FieldFlow",
    category: "digital-tools",
    categoryIndex: "03",
    eyebrow: "VERTICAL FIELD OPS",
    tagline:
      "Voice-to-quote estimating, crew dispatch timelines, and instant SMS tap-to-pay for trades.",
    description:
      "Trade businesses lose 10–15 hours every week chasing manual estimates, juggling van schedules, and following up on unpaid invoices. FieldFlow turns a 30-second technician voice note into an itemized quote, dispatches crews on a live timeline, and settles deposits via SMS Tap-to-Pay.",
    audience:
      "HVAC, solar, plumbing, electrical, and home-service SMB owners",
    pricing: "$79 – $199 / month",
    pricingModel: "Per crew · Two-way QuickBooks sync included",
    techStack:
      "Next.js, React Native (Expo offline-first), Whisper Voice AI, Stripe Terminal, Twilio SMS",
    features: [
      "Drag-free single-tap Crew Dispatch Timeline for multi-van scheduling",
      "Voice-to-Quote AI Builder turning a 30-second tech voice note into an itemized quote",
      "Instant SMS/WhatsApp tap-to-approve quote cards with Apple Pay deposit checkout",
      "Sun-readable offline-first technician mobile app with photo checklists & Tap-to-Pay",
      "Automated arrival texts, 5-star review boosters, and two-way QuickBooks Online sync",
    ],
    screens: [
      { file: "01_dispatch_board.png", label: "Crew Dispatch Timeline" },
      { file: "02_voice_quotes.png", label: "Voice-to-Quote AI Builder" },
      { file: "03_active_jobs.png", label: "Active Jobs & Checklists" },
      { file: "04_mobile_field_app.png", label: "Technician Mobile & SMS" },
      { file: "05_invoices_payments.png", label: "Instant Stripe Settlement" },
      { file: "06_customers_properties.png", label: "Property & Equipment History" },
      { file: "07_crew_analytics.png", label: "Gross Margin & Revenue" },
    ],
    featured: true,
  },
  {
    id: "signaldock",
    folderName: "04_SignalDock",
    showcaseFile: "signaldock-showcase.jpg",
    name: "SignalDock",
    category: "digital-downloads",
    categoryIndex: "04",
    eyebrow: "PRODUCT INTELLIGENCE",
    tagline:
      "Revenue-weighted customer feedback clustering, churn drift alerts, and closed-loop roadmaps.",
    description:
      "Customer feedback scatters across Intercom, Slack Connect, call transcripts, and G2 reviews—causing product teams to ship low-impact tweaks while high-ARR accounts quietly churn. SignalDock clusters every customer signal, weights feature demand by live Stripe MRR, and closes the loop automatically.",
    audience:
      "Product managers, founders, and customer success leaders at B2B SaaS and DTC brands",
    pricing: "$49 – $149 / month",
    pricingModel: "Workspace tier · Unlimited feedback sources",
    techStack:
      "Next.js, TypeScript, pgvector semantic clustering, Stripe API, Intercom / Slack / Linear webhooks",
    features: [
      "Automatic feedback ingestion from Intercom, Slack Connect, Zoom/Gong, and G2",
      "Stripe MRR/ARR domain matching so every feature theme is ranked by real revenue",
      "Churn Risk Radar flagging negative sentiment drift 30+ days before renewal",
      "Verbatim evidence drawers linking AI themes to exact tickets and call timestamps",
      "Closed-loop changelog that automatically emails requesting customers when features ship",
    ],
    screens: [
      { file: "01_signal_home.png", label: "Revenue Signal Overview" },
      { file: "02_feature_requests.png", label: "MRR-Weighted Feature Board" },
      { file: "03_churn_radar.png", label: "Churn Drift Radar" },
      { file: "04_feedback_inbox.png", label: "Multi-Channel Feedback Inbox" },
      { file: "05_theme_deep_dive.png", label: "AI Synthesis & Verbatim Clips" },
      { file: "06_roadmap_changelog.png", label: "Closed-Loop Roadmap" },
      { file: "07_sources_routing.png", label: "Channel & Stripe MRR Sync" },
    ],
  },
  {
    id: "relaydesk",
    folderName: "05_RelayDesk",
    showcaseFile: "relaydesk-showcase.jpg",
    name: "RelayDesk",
    category: "other-digital-products",
    categoryIndex: "05",
    eyebrow: "CLIENT PORTALS & OPS",
    tagline:
      "White-label client portals, async video walkthroughs, and milestone-triggered billing for agencies.",
    description:
      "Agencies lose client trust when deliverables, Figma prototypes, approvals, and invoices scatter across Slack, WhatsApp, email threads, and messy folders. RelayDesk gives every client a custom-domain gallery portal with timestamped sign-offs, async Loom walkthroughs, and automatic milestone billing.",
    audience:
      "Web design, branding, software development, and performance marketing agencies",
    pricing: "$59 – $149 / month",
    pricingModel: "White-label custom domain included on Pro",
    techStack:
      "Next.js App Router, Custom Domain SSL (Cloudflare for SaaS), Stripe Invoicing, Mux Video Embeds",
    features: [
      "Custom-domain white-label client portals with zero third-party branding",
      "Formal timestamped Deliverable Sign-Off Queue with embedded Figma & staging previews",
      "Async video updates with AI chapters and stakeholder view tracking",
      "Transparent monthly retainer hour/credit tracker eliminating scope disputes",
      "Automatic Stripe milestone invoicing triggered the moment a client approves a phase",
    ],
    screens: [
      { file: "01_client_overview.png", label: "Client Project Hub" },
      { file: "02_deliverables_approval.png", label: "Deliverable Sign-Off Queue" },
      { file: "03_async_updates.png", label: "Async Video Walkthroughs" },
      { file: "04_asset_library.png", label: "Figma & Brand Asset Vault" },
      { file: "05_retainer_hours.png", label: "Retainer Utilization Tracker" },
      { file: "06_invoices_billing.png", label: "Milestone Stripe Invoicing" },
      { file: "07_portal_branding.png", label: "White-Label Portal Settings" },
    ],
  },
  {
    id: "voicebook-ai",
    folderName: "06_VoiceBook_AI",
    showcaseFile: "voicebook-ai-showcase.jpg",
    name: "VoiceBook AI",
    category: "client-operations",
    categoryIndex: "06",
    eyebrow: "VOICE AI & BOOKING",
    tagline:
      "24/7 natural-voice clinic receptionist, instant EHR calendar booking, and missed-call SMS recovery.",
    description:
      "Clinics miss 20–35% of inbound phone calls during peak hours and after closing—losing high-value patients while front-desk staff burn out on rescheduling. VoiceBook AI answers in under one second with natural speech, books directly into clinic calendars, and recovers overflow calls via SMS/WhatsApp.",
    audience:
      "Dental clinics, med-spas, physiotherapy practices, and boutique salons",
    pricing: "$99 – $299 / month",
    pricingModel: "Base desk + captured booking outcome tier",
    techStack:
      "Next.js, Twilio Voice + Realtime Voice AI, Dentrix / JaneApp / Google Calendar APIs, WhatsApp API",
    features: [
      "24/7 natural-voice AI receptionist picking up in under 1 second",
      "Two-way real-time calendar booking synced with Dentrix, JaneApp, and Google Calendar",
      "4-second automated SMS & WhatsApp text-back if phone lines ever overflow",
      "Instant warm transfer to front-desk staff with live call summary for urgent triage",
      "Plain-English FAQ & voice persona controls plus monthly captured-revenue ROI analytics",
    ],
    screens: [
      { file: "01_reception_live.png", label: "Live Inbound Call Feed" },
      { file: "02_call_transcripts.png", label: "Transcript & EHR Extraction" },
      { file: "03_booking_calendar.png", label: "Practitioner Booking Strip" },
      { file: "04_missed_call_recovery.png", label: "SMS & WhatsApp Recovery" },
      { file: "05_patient_directory.png", label: "Patient Directory & Reminders" },
      { file: "06_agent_scripts.png", label: "Voice Persona & Guardrails" },
      { file: "07_clinic_analytics.png", label: "Captured Revenue Analytics" },
    ],
  },
] as const;

function publicAssetExists(publicRoot: string, webPath: string): boolean {
  if (!webPath.startsWith("/")) return false;
  const relativePath = webPath.replace(/^\/+/, "");
  return fs.existsSync(path.join(publicRoot, relativePath));
}

/**
 * Loads the six curated Brivia Solutions digital products from `public/products/`,
 * pairing each product's editorial `*-showcase.jpg` cover image on the catalogue cards
 * with its full 7-screen interface suite inside the inspection modal.
 */
export function getProductsCatalogData(): ProductsCatalogPayload {
  const publicRoot = path.join(process.cwd(), "public");
  const products: ProductRecord[] = [];

  for (const seed of CURATED_PRODUCTS) {
    const baseWebDir = `/products/${seed.folderName}`;
    const showcaseWebPath = `${baseWebDir}/${seed.showcaseFile}`;

    const validScreens: { src: string; label: string }[] = [];
    for (const screen of seed.screens) {
      const candidate = `${baseWebDir}/${screen.file}`;
      if (publicAssetExists(publicRoot, candidate)) {
        validScreens.push({ src: candidate, label: screen.label });
      }
    }

    const coverPath = publicAssetExists(publicRoot, showcaseWebPath)
      ? showcaseWebPath
      : validScreens[0]?.src ?? showcaseWebPath;

    const categoryMeta =
      PRODUCT_CATEGORIES.find((cat) => cat.id === seed.category) ??
      PRODUCT_CATEGORIES[0];

    products.push({
      id: seed.id,
      folderName: seed.folderName,
      categoryFolder: seed.folderName,
      name: seed.name,
      category: seed.category,
      categoryLabel: categoryMeta.title,
      categoryIndex: seed.categoryIndex,
      eyebrow: seed.eyebrow,
      tagline: seed.tagline,
      description: seed.description,
      audience: seed.audience,
      features: seed.features,
      pricing: seed.pricing,
      pricingModel: seed.pricingModel,
      techStack: seed.techStack,
      status: "published",
      isDemo: false,
      visibleOnSite: true,
      featured: Boolean(seed.featured),
      links: {
        website: null,
        demo: null,
        purchase: null,
      },
      media: {
        cover: coverPath,
        icon: "",
        screenshots:
          validScreens.length > 0
            ? validScreens.map((s) => s.src)
            : [coverPath],
        screenshotLabels:
          validScreens.length > 0
            ? validScreens.map((s) => s.label)
            : ["Product Showcase"],
        mobile: null,
      },
    });
  }

  const featuredCandidates = products.filter((product) => product.featured);
  const featuredProducts = (
    featuredCandidates.length > 0 ? featuredCandidates : products
  ).slice(0, 3);

  const heroShowcaseScreens = products
    .map((product) => product.media.cover)
    .slice(0, 6);

  const categories: ProductCategoryWithCount[] = PRODUCT_CATEGORIES.map(
    (category) => ({
      ...category,
      count: products.filter((product) => product.category === category.id).length,
    })
  );

  return {
    categories,
    products,
    featuredProducts,
    heroShowcaseScreens,
  };
}
