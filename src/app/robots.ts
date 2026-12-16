import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seoSchema";

const ALLOWED_SEARCH_BOTS = [
  "*",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Claude-SearchBot",
  "Claude-User",
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ALLOWED_SEARCH_BOTS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/api/"],
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
