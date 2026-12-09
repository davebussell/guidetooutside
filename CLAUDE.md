@AGENTS.md

## Deploy log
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
