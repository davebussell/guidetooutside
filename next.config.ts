import type { NextConfig } from "next";

/**
 * Edge caching on Netlify (cost control, October 2026). Every rendered page is
 * cached at Netlify's edge and in its durable cache, varied by the place
 * cookie, so a page costs one server render per place per cache window
 * instead of one per visitor. Live readings ("Weather read …") can therefore
 * be up to 15 minutes old on place pages and an hour on reference pages.
 * API routes are never cached.
 */
const PLACE_SECTIONS = ["guide", "gardening", "fishing", "foraging", "ground", "homesteading", "resources", "the-day"];

const nextConfig: NextConfig = {
  // The share-card route reads its fonts and the brand mark from disk at run time (src/app/og/place/[section]/[slug]/route.tsx).
  outputFileTracingIncludes: { "/og/place/[section]/[slug]": ["./src/app/og/fonts/*.woff", "./public/brand/birds-line.svg"] },
  async headers() {
    const vary = { key: "Netlify-Vary", value: "cookie=gto_place" };
    return [
      {
        source: `/:section(${PLACE_SECTIONS.join("|")})/:slug`,
        headers: [{ key: "Netlify-CDN-Cache-Control", value: "public, s-maxage=900, stale-while-revalidate=86400, durable" }, vary],
      },
      {
        source: `/((?!api/|_next/|og/|kids/|guide$|(?:${PLACE_SECTIONS.join("|")})/).*)`,
        headers: [{ key: "Netlify-CDN-Cache-Control", value: "public, s-maxage=3600, stale-while-revalidate=604800, durable" }, vary],
      },
      {
        // Security headers on every response (2026-12-03 audit: none were sent). Geolocation stays allowed for
        // "Use my location". No Content-Security-Policy yet: GA and AdSense need an allow-list tested first.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
        ],
      },
      {
        source: "/kids/:path*",
        headers: [{ key: "Netlify-CDN-Cache-Control", value: "public, s-maxage=86400, stale-while-revalidate=604800, durable" }, vary],
      },
    ];
  },
};

export default nextConfig;
