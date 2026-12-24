@AGENTS.md

## Deploy log
- 2026-12-24: Git deploy `6b2d22b26a6c0ec7c436f4c0` from `8f43458` (Dave, 2026-12-23: index every town the site covers, staged; separate checker, round 2 PASS): every pre-built Canadian and US town is indexed (`INDEXED_COUNTRIES` = CA, US in `src/lib/seo/indexing.ts`): 101 towns, sitemap 842 URLs (was 499), 15 region pages. More towns join `src/lib/known-places.json` in weekly batches, biggest cities first, each only once its pages carry their own local data and Google is taking the batch before (portfolio-hq queue `2026-12-24-guidetooutside-town-batches`). A town added to known-places.json in CA or US is indexed at once, so the gate is passed before it is added. The site shows contact@guidetooutside.com in place of hello@ (neither address has a mail server yet: guidetooutside.com has no MX record; the Google Group is being set up with Dave). Shelf: Chelsea Green is part of Rizzoli International Publications since May 2024, Michael Phillips has died, Mountain Press as its own page describes it, Wasps links to Pollination Press, Ollerton 2021. Live: /guide/boston-massachusetts and /fishing/seattle-washington carry no robots line, /the-day/ still noindex, sitemap 842; IndexNow sent for the 334 new US town pages and 15 regions (HTTP 200); sitemap resubmitted in Search Console and indexing requested for the New York and Los Angeles guide pages. Baseline (Search Console, 2026-12-24): 118 indexed, 388 discovered not indexed; 28 days to 2026-12-22: 0 clicks, 226 impressions, position 44.9.
- 2026-12-23: Git deploy `6b2c11973d52dd5a2026ede7` from `dc76efe` (PR #7; Dave's ask of 2026-12-23: endings and questions that fit why someone signed up; reread as an outsider, no separate checker available): nothing sends the Weekly Field Note yet, so the sign-up says so, asks for the town (filled in from the last place looked up; sent as `location`), and ends with a link to the guide for that town. When the first note goes out, change the two "hasn't started going out yet" lines in `src/components/NewsletterForm.jsx` and the llms.txt line.
- 2026-12-22: Git deploy from `a079408` (Dave's yes in chat 2026-12-22, separate checker; checked live at 375 and 1280): /gardening uses the server's date for its first render, so React #418 is gone (no console errors live).
- 2026-12-16: independent shelf live, Git deploy `6b220634ed700a9b2e4114e2` from `43e300c`; /learn/* 301 to /regions. Checked live at 375 and 1280: /foraging, /ground/rocks, /wildlife pass. /gardening logs React #418 (hydration text mismatch) on this deploy and on the one before it (`6b21d77fa8a03c24763499b0`): not caused by the shelf, still to fix.
- 2026-12-15: independent shelf (PR #6, built 2026-12-04, Dave's OK to ship waiting work on 2026-12-15): see "Search visibility log" below.
- 2026-12-15: added /llms.txt (deploy `6b21d77fa8a03c24763499b0`, Git, main, commit d498b54). `public/llms.txt` is a
  hand-written map of the site for AI assistants (llmstxt.org): 49 links to public, indexable pages, descriptions from
  each page's own title and meta description. Update it when a section or hub page is added or renamed. Checked live:
  /llms.txt 200 text/plain, bytes equal the committed file, every link 200 with no redirect and no noindex.
- 2026-12-09, commit c9817fe, deploy `6b19a623121df50e2e04cc41` (Git, main): fixes React hydration error #418 on fishing
  and guide pages. The ground and local-flora freshness stamps were rendered with `timeZone` undefined, so the server (UTC)
  and a visitor's browser printed different times. `GroundSummary` and `LocalFloraSections` now pass the place's IANA zone
  (`data.forecast.timezone`) to `Freshness`. The footer also listed "The ground under you" twice (menu lead and section
  link; duplicate React key): `footerLinks` now lists each address once. Checked live with the browser in Denver and
  Toronto time, at 375 and 1280: /fishing/denver-colorado, /fishing/boise-idaho, /fishing/ottawa-ontario,
  /guide/denver-colorado, /guide/albuquerque-new-mexico all 200, one h1, no sideways scroll, no #418.
  **Any date or time a server component renders must name a time zone**, or it hydrates differently outside UTC.
- 2026-12-09, commit bde5f41, deploy `6b199e54952e4db7819b9c4b` (Git, main): trout-water rows (TROUT_WATERS) reach pages
  without their `names` RegExp. Client components take plain objects only, so every town inside a trout-water circle
  (Boise, Meridian, Albuquerque) answered 500 on its guide and fishing pages. Checked live: all 200 with the agency notes.
  Known then: fishing pages logged React hydration error #418 (fixed in c9817fe, above).

## Search visibility log

- 2026-12-05 baseline (Search Console, URL-prefix property https://guidetooutside.com/): 28 days 0 clicks, 138 impressions, average position 29.9; first impressions 27 Nov 2026 (class: waking). Pages report (updated 29 Nov): 112 indexed; 393 "Discovered, currently not indexed", 122 noindex (by design: small towns), 5 alternate-canonical, 3 crawled-not-indexed, 3 404 (/learn/ecology now redirects to /regions; "/$" and "/&" are junk URLs). Sitemap: 499 URLs, read 3 Dec, 498 discovered. Live crawl 2026-12-05: all 499 sitemap URLs 200, one h1 each, self-canonical, no stray noindex. Diagnosis: discovery and time, not a fault. Next reading: 2026-12-12, then 12-19 and 01-02.
- 2026-12-05 change: independent shelf (books from independent presses and free reading by their authors) on the topic hubs and matching species/crop pages; see src/data/independent-shelf.ts and docs/featured-outreach.md.
- Open idea, not done: the 144 foraging species descriptions share one template sentence; rewriting them per species is the next lever once the pages are indexed.
