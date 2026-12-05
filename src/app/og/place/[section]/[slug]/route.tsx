import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { placeFromSlug } from "@/lib/geocode";
import { getLocalData } from "@/lib/local-data";

/**
 * The share card for a town page (/guide, /gardening, /fishing, /foraging): the town's name, its section and,
 * where it is known within a few seconds, its hardiness zone and frost dates. Every town page used the one site
 * card before (2026-12-04 audit), so a shared Kingston link looked the same as a shared Tampa one.
 * Colours are the site's night ground and hero ink (src/app/globals.css); type is the site's own.
 */

const SECTIONS = {
  guide: { label: "Your local guide", line: "Gardening · fishing · foraging, this week" },
  gardening: { label: "Gardening", line: "Frost dates, what to pick and what to sow" },
  fishing: { label: "Fishing", line: "What's biting, where and when" },
  foraging: { label: "Foraging", line: "What's ready to pick, and the look-alikes" },
} as const;
type Section = keyof typeof SECTIONS;

const fontDir = join(process.cwd(), "src/app/og/fonts");
const fonts = Promise.all([
  readFile(join(fontDir, "newsreader-latin-600-normal.woff")),
  readFile(join(fontDir, "alegreya-sans-latin-500-normal.woff")),
  readFile(join(fontDir, "alegreya-sans-latin-700-normal.woff")),
]);
const mark = readFile(join(process.cwd(), "public/brand/birds-line.svg")).then((b) => `data:image/svg+xml;base64,${b.toString("base64")}`);

const NIGHT = "#1d2a26";
const ON_NIGHT = "#e9e6dc";
const EYEBROW = "#a9d3a4";
const ACCENT = "#f0a898";
const SOFT = "#c9c4b6";

/** At most this long for the climate; past it the card goes out without the zone rather than keep a crawler waiting. */
const CLIMATE_WAIT_MS = 3500;

async function climateOf(place: NonNullable<Awaited<ReturnType<typeof placeFromSlug>>>) {
  const timeout = new Promise<null>((r) => setTimeout(() => r(null), CLIMATE_WAIT_MS));
  const data = await Promise.race([getLocalData(place).catch(() => null), timeout]);
  return data?.climate ?? null;
}

export async function GET(_req: Request, { params }: { params: Promise<{ section: string; slug: string }> }) {
  const { section, slug } = await params;
  if (!(section in SECTIONS)) return new Response("Not found", { status: 404 });
  const place = await placeFromSlug(slug);
  if (!place) return new Response("Not found", { status: 404 });
  const s = SECTIONS[section as Section];
  const [[display, body, bold], logo, c] = await Promise.all([fonts, mark, climateOf(place)]);

  const facts: string[] = [];
  if (c?.zone) facts.push(`Zone ${c.zone}`);
  if (c && c.lastSpringFrost !== "Rare") facts.push(`Last frost ~${c.lastSpringFrost}`, `First frost ~${c.firstFallFrost}`);
  else if (c) facts.push("Frost is rare");
  const region = [place.admin1, place.country].filter(Boolean).join(", ");
  const nameSize = place.name.length > 22 ? 76 : place.name.length > 14 ? 96 : 120;

  const image = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: NIGHT, color: ON_NIGHT, padding: "64px 72px", fontFamily: "Alegreya Sans" }}>
        <div style={{ display: "flex", fontSize: 26, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: EYEBROW }}>{s.label}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: nameSize, lineHeight: 1.02, letterSpacing: -1 }}>{place.name}</div>
          <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: 44, color: ACCENT, marginTop: 10 }}>{region}</div>
          <div style={{ display: "flex", fontSize: 32, color: SOFT, marginTop: 28 }}>{facts.length ? facts.join("  ·  ") : s.line}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `2px solid #ffffff22`, paddingTop: 28 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse draws plain <img> only */}
            <img src={logo} width={66} height={63} alt="" />
            <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: 36, marginLeft: 18 }}>Guide to Outside</div>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: SOFT }}>guidetooutside.com</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Newsreader", data: display, weight: 600, style: "normal" },
        { name: "Alegreya Sans", data: body, weight: 500, style: "normal" },
        { name: "Alegreya Sans", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
  // A town's card changes when its climate does (rarely): a week at the edge, served stale while it refreshes.
  image.headers.set("Cache-Control", "public, max-age=86400");
  image.headers.set("Netlify-CDN-Cache-Control", c ? "public, s-maxage=604800, stale-while-revalidate=2592000, durable" : "public, s-maxage=3600");
  return image;
}
