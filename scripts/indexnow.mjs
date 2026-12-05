/**
 * Tells the IndexNow search engines (Bing, and through Bing, Copilot and DuckDuckGo; also Yandex, Naver, Seznam)
 * which pages changed, so they recrawl in hours instead of weeks. Google does not take part.
 *
 *   node scripts/indexnow.mjs                 every URL in the live sitemap
 *   node scripts/indexnow.mjs /gardening /zones   only these paths
 *
 * Run it after a deploy that changes pages readers would notice, not after every build: IndexNow asks for
 * changed URLs only. The key is public by design and is served at /<KEY>.txt from public/.
 */
const SITE = "https://guidetooutside.com";
const KEY = "ab256745386d97229796b1ebadd902a7";
const BATCH = 10000; // IndexNow's limit per request

async function sitemapUrls() {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const args = process.argv.slice(2);
const urls = args.length ? args.map((p) => (p.startsWith("http") ? p : `${SITE}${p.startsWith("/") ? "" : "/"}${p}`)) : await sitemapUrls();
if (!urls.length) throw new Error("No URLs to submit");

const keyCheck = await fetch(`${SITE}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) throw new Error(`The key file is not live at ${SITE}/${KEY}.txt yet: deploy first.`);

for (let i = 0; i < urls.length; i += BATCH) {
  const urlList = urls.slice(i, i + BATCH);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  // 200 and 202 both mean accepted; 422 means a URL is not on this host or the key does not match.
  console.log(`${urlList.length} URLs: HTTP ${res.status}`);
  if (!res.ok && res.status !== 202) process.exitCode = 1;
}
