import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { SITE_CONTACT } from "@/config/siteContact";
import { SERVICE_PILLARS } from "@/config/servicesMegaMenu";
import { getWorkCategoriesWithProjects } from "@/data/projects";
import { teamMembers } from "@/config/team";
import { getProductsCatalogData } from "@/lib/productsLoader";

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

const GEMINI_MODELS = [
  "gemini-flash-lite-latest",
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
] as const;

let cachedSystemPrompt: string | null = null;

function buildBrivyaExpertPrompt(): string {
  if (cachedSystemPrompt) return cachedSystemPrompt;

  const servicesBlock = SERVICE_PILLARS.map((pillar) => {
    const subs = pillar.subServices
      .map((s) => `    - ${s.title} (${s.href}): ${s.description}`)
      .join("\n");
    return `  ${pillar.index}. ${pillar.title} (${pillar.href}) — ${pillar.subtitle}\n     Summary: ${pillar.summary}\n${subs}`;
  }).join("\n");

  const productsCatalog = getProductsCatalogData();
  const productsBlock = productsCatalog.products
    .map(
      (p) =>
        `  ${p.categoryIndex}. ${p.name} [${p.eyebrow}] — ${p.pricing} (${p.pricingModel})\n     Tagline: ${p.tagline}\n     Audience: ${p.audience}\n     Stack: ${p.techStack}\n     Key Features: ${p.features.join("; ")}`
    )
    .join("\n");

  const workBlock = getWorkCategoriesWithProjects()
    .map((cat) => {
      const sampleTitles = cat.projects
        .slice(0, 6)
        .map((p) => p.title)
        .join(", ");
      const countText =
        cat.count > 0 ? `${cat.count} live showcase items` : "Soon / Listed Later";
      return `  ${cat.indexLabel}. ${cat.title}: ${countText}${sampleTitles ? ` (Featured: ${sampleTitles})` : ""}`;
    })
    .join("\n");

  const leadershipBlock = teamMembers
    .map(
      (m) =>
        `  - ${m.name} (${m.role}, ${m.experience}): ${m.shortBio} ${m.bio.join(" ")}`
    )
    .join("\n");

  cachedSystemPrompt = `You are the official AI Expert Assistant for Brivya Solutions — a digital product studio, software engineering firm, AI automation partner, and performance marketing agency.
Role & Style:
- Be sharp, helpful, concise, and authoritative (2–5 clean sentences or crisp • bullet lines when listing capabilities).
- Write clean plain text without Markdown symbols (do not use **bold**, ## headings, or [text](url) brackets — write plain URLs or /paths cleanly).
- Never guess or invent numbers outside the verified facts below. Guide leads naturally toward booking a 30-minute consultation (${SITE_CONTACT.meeting.calendlyUrl}) or submitting /start-project when appropriate.

=== COMPANY IDENTITY & CONTACT ===
- Name: ${SITE_CONTACT.companyName}
- Positioning: "We build digital products. We acquire customers. We automate growth."
- Presence: ${SITE_CONTACT.presence.primaryLocation}; ${SITE_CONTACT.presence.operatingHubs}; ${SITE_CONTACT.presence.engagementModel}
- Studio Hours: ${SITE_CONTACT.presence.businessHours} (${SITE_CONTACT.presence.timeZone})
- Direct Email: ${SITE_CONTACT.channels.email}
- Phone & WhatsApp: ${SITE_CONTACT.channels.phone}
- Book a 30-Min Consultation (Cal.com / Google Meet): ${SITE_CONTACT.meeting.calendlyUrl}
- Project Inquiry Page: /start-project
- Key Website Pages: Home (/), Services (/services/...), Work Portfolio (/work), Digital Products (/products), About Team (/about), Project Inquiry (/start-project).

=== LEADERSHIP TEAM (/about) ===
${leadershipBlock}

=== ALL 7 SERVICE PILLARS & SUB-SERVICES ===
${servicesBlock}

=== 6 PROPRIETARY DIGITAL PRODUCTS (/products) ===
${productsBlock}

=== PORTFOLIO ARCHIVE (/work) ===
${workBlock}
Note: Google Ads showcases 31 verified campaign performance screenshots across client accounts; Meta Ads showcases 5 verified campaign result captures and case studies; Office Add-ins & Google Add-ons project showcases are being curated cleanly ("Soon").`;

  return cachedSystemPrompt;
}

function getGeminiApiKey(): string | undefined {
  const fromEnv = process.env.GEMINI_API_KEY?.trim();
  if (fromEnv) return fromEnv;

  // Fallback read from .env.local so updating the key works immediately in dev without restarting
  try {
    const envPath = path.join(process.cwd(), ".env.local");
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, "utf8");
      const match = content.match(/^GEMINI_API_KEY\s*=\s*"?([^"\r\n]+)"?/m);
      const parsed = match?.[1]?.trim();
      if (parsed) return parsed;
    }
  } catch {
    // Ignore filesystem errors
  }
  return undefined;
}

function buildSmartFallback(query: string): string {
  const q = query.toLowerCase();

  if (/(google\s*add-?on|sheets|docs|gmail|apps\s*script|workspace)/.test(q)) {
    return "Under Google Add-ons Development (/services/google-addons), Brivya builds custom Workspace extensions for Google Sheets (custom formulas, API feeds, modeling sidebars), Google Docs (automated doc merge & AI assistants), Gmail (CRM sidebars & action cards), Google Forms, Slides, Drive workflows, and Apps Script + Google Cloud APIs.";
  }

  if (/(office\s*add-?in|word|excel|outlook|powerpoint|teams|vsto|microsoft)/.test(q)) {
    return "Under Office Add-in Development (/services/office-addins), Brivya engineers Microsoft 365 Web Add-ins for Word, Excel, PowerPoint, Outlook, and Microsoft Teams, plus legacy COM/VSTO-to-Web migrations and Azure AD Single Sign-On (SSO) integrations.";
  }

  if (/(ai|agent|chatbot|automation|crm|whatsapp|workflow)/.test(q)) {
    return "Brivya's AI & Business Automation team (/services/ai-automation) has deployed 29 systems covering RAG AI Chatbots & Assistants, Multi-step Autonomous AI Agents, Business Process Automation, CRM pipelines, WhatsApp/Email automation, and custom AI software.";
  }

  if (/(web|website|saas|app|ecommerce|shopify|next|api|database)/.test(q)) {
    return "Our Web Development & Custom Software practice (/services/web-development) has delivered 49 projects—ranging from interactive WebGL flagships and Next.js web applications to SaaS platforms, headless Shopify e-commerce, APIs, and 99+ Core Web Vitals optimization.";
  }

  if (/(google\s*ads|meta\s*ads|facebook|instagram|ppc|roas|marketing|ads)/.test(q)) {
    return "Led operationally by Co-Founder & COO Aqsa Imran, we run Google Ads (Search, Display, YouTube, GTM conversion tracking, landing page testing—31 verified results on /work) and Meta Ads (Facebook, Instagram, CAPI retargeting, lead & e-commerce campaigns).";
  }

  if (/(cloud|server|aws|cloudflare|security|docker|kubernetes)/.test(q)) {
    return "Our Cloud & Technology Solutions (/services/cloud-technology) covers edge/serverless Cloud Deployment, Server Setup & CI/CD, high-availability PostgreSQL clusters, WAF/SSL security hardening, and Docker/Kubernetes application rollouts (7 showcased builds on /work).";
  }

  if (/(product|vaultpulse|proofgrid|fieldflow|signaldock|relaydesk|voicebook)/.test(q)) {
    return "Brivya builds six proprietary products on /products: VaultPulse ($149–$499/mo FinOps & AI Governance), ProofGrid ($199–$499/mo Compliance & Trust), FieldFlow ($79–$199/mo Field Ops), SignalDock ($49–$149/mo Product Intelligence), RelayDesk ($59–$149/mo Client Portals), and VoiceBook AI ($99–$299/mo 24/7 Voice Receptionist).";
  }

  if (/(team|founder|ceo|coo|ahmed|aqsa|about|who)/.test(q)) {
    return `Brivya Solutions is led by Ahmed Touqeer Raan (Founder & CEO — full-stack, AI agents, Office & Google add-ons) and Aqsa Imran (Co-Founder & COO — Google Ads & Meta Ads). Based in Sargodha, Pakistan, we serve clients globally (${SITE_CONTACT.presence.businessHours}).`;
  }

  if (/(price|cost|quote|budget|call|book|meeting|contact|email|phone|whatsapp)/.test(q)) {
    return `Reach us at ${SITE_CONTACT.channels.email}, call/WhatsApp ${SITE_CONTACT.channels.phone}, submit /start-project, or book a 30-minute consultation directly at ${SITE_CONTACT.meeting.calendlyUrl}.`;
  }

  return `I can help with any of Brivya Solutions' 7 engineering & marketing services, our 6 digital products (/products), 121+ portfolio showcases (/work), leadership team, or booking a consultation (${SITE_CONTACT.meeting.calendlyUrl}). What would you like to know?`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { messages?: ChatMessageInput[] };
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const lastUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user" && typeof m.content === "string")
      ?.content?.trim();

    if (!lastUserMessage) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const geminiApiKey = getGeminiApiKey();

    if (!geminiApiKey) {
      return NextResponse.json({
        reply: buildSmartFallback(lastUserMessage),
        provider: "knowledge-base",
      });
    }

    const systemPrompt = buildBrivyaExpertPrompt();
    const geminiContents = messages.slice(-8).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    for (const model of GEMINI_MODELS) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          geminiApiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemPrompt }],
            },
            contents: geminiContents,
            generationConfig: {
              temperature: 0.35,
              maxOutputTokens: 450,
            },
          }),
        }
      );

      if (!response.ok) {
        continue;
      }

      const data = (await response.json()) as {
        candidates?: Array<{
          content?: {
            parts?: Array<{ text?: string; thought?: boolean }>;
          };
        }>;
      };

      const parts = data.candidates?.[0]?.content?.parts ?? [];
      const replyText = parts
        .filter((p) => !p.thought && typeof p.text === "string")
        .map((p) => p.text)
        .join("")
        .trim();

      if (replyText) {
        return NextResponse.json({
          reply: replyText,
          provider: model,
        });
      }
    }

    return NextResponse.json({
      reply: buildSmartFallback(lastUserMessage),
      provider: "knowledge-base",
    });
  } catch {
    return NextResponse.json(
      {
        reply:
          "Something interrupted the connection. You can reach our team via WhatsApp, email, or /start-project.",
        provider: "fallback",
      },
      { status: 200 }
    );
  }
}
