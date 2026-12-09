@AGENTS.md

## Deploy log
- 2026-12-09, commit bde5f41, deploy `6b199e54952e4db7819b9c4b` (Git, main): trout-water rows (TROUT_WATERS) reach pages
  without their `names` RegExp. Client components take plain objects only, so every town inside a trout-water circle
  (Boise, Meridian, Albuquerque) answered 500 on its guide and fishing pages. Checked live: all 200 with the agency notes.
  Known, not fixed here: fishing pages log React hydration error #418 (a text mismatch), Denver included.
