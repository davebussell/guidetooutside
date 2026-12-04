import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * AI assistants and answer engines are welcome, as they are on the audit sites: people ask them where to
 * forage, fish and garden, and they can only point to pages they are allowed to read. A named group
 * replaces the `*` group for that crawler, so each one repeats the /api/ rule.
 */
const WELCOME = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];

/** Bulk scrapers and SEO-tool crawlers are still asked to stay out: they send no readers and every fetch costs a request. */
const BLOCKED = ["Bytespider", "Amazonbot", "meta-externalagent", "Diffbot", "omgili", "ImagesiftBot", "AhrefsBot", "SemrushBot", "MJ12bot", "DotBot", "DataForSeoBot", "PetalBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      ...WELCOME.map((userAgent) => ({ userAgent, allow: "/", disallow: ["/api/"] })),
      ...BLOCKED.map((userAgent) => ({ userAgent, disallow: "/" })),
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
