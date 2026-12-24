# SEO backlog

Ranked by expected impact on the mission (CLAUDE.md section 1). **[Jack]** = needs Jack's decision or input
(section 13); the daily run must not do these alone. Mondays: ship the top speed-safe item without [Jack].
Created 21 November 2026 from the Phase 1 audit.

## Ranked
1. **[Jack] First-hand showflat notes and photos** at the 13 Feb 2027 preview: the strongest information gain we can have; add to `/showflat/` and `/review/`.
2. **Stack and facing analysis** once the site plan is released: which stacks face the CTE, the MRT side, the landed estate; sun direction. Unique content no portal has.
3. **`Event` schema** for preview and booking day once the dates are Confirmed (developer release or two reputable outlets).
4. **Rental and exit analysis**: Chuan Park and nearby resale rents and caveat psf, likely rental yield by unit type (information gain for investors).
5. **Comparison vs other 2026-2027 D19 / OCR launches**: only as a section on `/review/` or a real comparison page with data, never a thin page per competitor.
6. **IndexNow ping** after each deploy is in the daily procedure; check Bing Webmaster Tools that submissions are accepted (key file is at the root).
7. **Home title month** "(Nov 2026)": keep the month only while the page truly changes that month (section 5); review on the first daily run in December.

## Declined by Jack (21 Nov 2026)
- Showflat location single-source: leave the wording as it is.
- Person `sameAs` social / YouTube links: not now.

## Done in Phase 1 (21 Nov 2026)
- Internal files (`CLAUDE.md`, `seo-backlog.md`, `data-sources.md`, `ops/`) return 404 via `netlify.toml`.
- Removed the non-standard `claude:viewport-fit-sides` meta tag from every page; removed the 404 page's canonical to a non-existent `/404/`.
- Renamed the "Site plan & facilities" menu and footer link to "Site plan & blocks" (it sat next to a separate "Facilities" link).
- Schema `alternateName` now lists every alias; "Also known as" line on the home key facts table, the FAQ and both llms files.
- Answer-first openings with key figures and dates on `/faq/`, `/news/` and `/facts/`.
- "Related pages" links on 21 pages: Price, Register and 2-3 related pages with descriptive anchors.
- Mobile sticky bar: WhatsApp is now the primary button (label matches the page: "WhatsApp me the price list" on Price, "Floor plans in my budget" on Floor plans), Register secondary; every WhatsApp link's pre-filled message names the page.
- Speed baseline, SEO map, flags and data sources files created.
- Google Tag Manager delayed (Jack, 21 Nov 2026): loads 3 s after page load or on first interaction; thank-you page unchanged. The container had one tag (GA4), so nothing to remove.

## Done on Mondays
- 23 Nov 2026: launch kit in `ops/launch-kit.md` (former item 1): paste-ready price list section for `/price/`, sales results section and balance-unit steps for `/balance-units/`, and the list of pages, schema and files to update on release. Kept in `ops/` (never served) so nothing is indexed or added to page weight before real data exists.
- 14 Dec 2026: desktop nav (former item 7) now shows "Launch date" (after Showflat) instead of "vs Thomson Reserve", on all 25 pages, with the preview two months away. vs Thomson Reserve stays in the mobile menu and related-page links. Same 7 links, shorter label, no layout change from 1280 px up. SERP check of the price / floor plan / launch date queries: no developer, URA or press updates since 3 Dec; results are 99.co listings, agent pages and blogs repeating 13 Feb / 27 Feb and analyst $2,600-2,800 psf. Nothing new to add to the backlog.
- 21 Dec 2026: part of item 5 (competing OCR supply) shipped on `/review/` as one line in the risk table, not a new page: ERA expects about 10,400 OCR homes in 16 condo and EC launches in 2027, 44% in four mega projects including One Chuan Grove (ERA CEO in EdgeProp, 18 Dec 2026; Estimate). Same run fixed the stale "Reserve List site is triggered" risk row (URA 1H2027 Confirmed List, 2 Dec 2026). SERP check (one chuan grove, floor plan / unit mix, vs Chuan Park): still 99.co and PropertyGuru listings, propertynet.sg, syndicated PR pieces (nerdbot, luxurytravelmagazine) and agent blogs; no developer or URA update. propertynet.sg's Chuan Park comparison covers vacant possession (Sep 2028) and 2026 supply; our `/vs-chuan-park/` already has completion and supply. Nothing new for the backlog.
